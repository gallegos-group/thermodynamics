import { boltzmann } from "./gas-models.js";
import { freeEnergyDensity, vanDerWaalsCoexistence } from "./phase-models.js";

export function randomSource(seed) {
  let state = seed >>> 0 || 1;
  return () => { state = (state + 0x6d2b79f5) >>> 0; let t = state; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// Exact distribution of walkers that start at one site. push is the bias toward lower sites; a floor reflects.
export function walkers({ steps, push = 0, start = 40, size = 81, floor = true }) {
  let p = Array(size).fill(0);
  p[start] = 1;
  for (let n = 0; n < steps; n++) {
    const next = Array(size).fill(0);
    p.forEach((share, i) => {
      const down = i > 0 || !floor ? (1 + push) / 4 : 0, up = i < size - 1 ? (1 - push) / 4 : 0;
      if (i > 0) next[i - 1] += share * down;
      if (i < size - 1) next[i + 1] += share * up;
      next[i] += share * (1 - (i > 0 ? down : 0) - up);
    });
    p = next;
  }
  const mean = p.reduce((sum, share, i) => sum + share * i, 0);
  return { p, mean, spread: Math.sqrt(p.reduce((sum, share, i) => sum + share * (i - mean) ** 2, 0)) };
}
export const stokesEinstein = (radius, viscosity, temperature) => boltzmann * temperature / (6 * Math.PI * viscosity * radius);

// Composition wave in a regular solution with an interface cost, in units of the site spacing.
export const waveRate = ({ x, chi, wavelength }) => {
  const q2 = 2 * (1 - Math.cos(2 * Math.PI / wavelength));
  return -q2 * (1 - 2 * chi * x * (1 - x) + chi * x * (1 - x) * q2);
};
export function compositionWave({ x, chi, wavelength, time, amplitude = .05, size = 60 }) {
  const cells = Math.max(1, Math.round(size / wavelength)) * wavelength, dt = .04;
  let u = Array.from({ length: cells }, (_, i) => x + amplitude * Math.cos(2 * Math.PI * i / wavelength));
  const potential = values => values.map((value, i) => {
    const curvature = values[(i + 1) % cells] + values[(i + cells - 1) % cells] - 2 * value;
    return Math.log(value / (1 - value)) + chi * (1 - 2 * value) - chi * curvature;
  });
  for (let n = 0; n < Math.round(time / dt); n++) {
    const mu = potential(u);
    const flux = u.map((value, i) => { const j = (i + 1) % cells, m = (value + u[j]) / 2; return -m * (1 - m) * (mu[j] - mu[i]); });
    u = u.map((value, i) => Math.min(1 - 1e-6, Math.max(1e-6, value - dt * (flux[i] - flux[(i + cells - 1) % cells]))));
  }
  return { u, mu: potential(u) };
}

// Square-gradient interface of a van der Waals fluid. Lengths in molecular diameters, tension in critical pressure times diameter.
export function interfaceProfile(t, points = 400) {
  const { gas, liquid } = vanDerWaalsCoexistence(t), step = 1e-5;
  const slope = (freeEnergyDensity(t, liquid * (1 + step)) - freeEnergyDensity(t, liquid * (1 - step))) / (2 * step * liquid);
  const level = freeEnergyDensity(t, liquid) - slope * liquid;
  const excess = d => Math.max(0, freeEnergyDensity(t, d) - slope * d - level);
  let tension = 0, z = 0;
  const middle = (gas + liquid) / 2, half = (liquid - gas) / 2, profile = [];
  // d = middle + half tanh(s) removes the slow approach at both ends.
  const reach = 4, ds = 2 * reach / points;
  for (let i = 0; i <= points; i++) {
    const s = -reach + i * ds, d = middle + half * Math.tanh(s), rate = half / Math.cosh(s) ** 2, cost = Math.sqrt(6 * excess(d));
    profile.push([z, d]);
    tension += cost * rate * ds * (i === 0 || i === points ? .5 : 1);
    if (i < points) { const next = s + ds / 2, dm = middle + half * Math.tanh(next); z += half / Math.cosh(next) ** 2 * ds * Math.sqrt(3 / (2 * excess(dm))); }
  }
  const center = profile[points / 2][0], maximum = Math.max(...profile.slice(1).map((item, i) => (item[1] - profile[i][1]) / (item[0] - profile[i][0])));
  return { gas, liquid, tension, profile: profile.map(([position, d]) => [center - position, d]), width: (liquid - gas) / maximum, excess };
}

export const waterTension = temperature => { const tau = 1 - temperature / 647.096; return .2358 * tau ** 1.256 * (1 - .625 * tau); };
export const waterVaporPressure = temperature => 1e5 * Math.exp(11.6834 - 3816.44 / (temperature - 46.13));
// Classical nucleation of water droplets. The prefactor is an order-of-magnitude choice, in drops per cubic centimeter and second.
export function droplet(temperature, saturation, volume = 2.99e-29, prefactor = 1e25) {
  const gamma = waterTension(temperature), kt = boltzmann * temperature, drive = kt * Math.log(saturation);
  const radius = saturation > 1 ? 2 * gamma * volume / drive : Infinity;
  const cost = r => (4 * Math.PI * r * r * gamma - 4 * Math.PI / 3 * r ** 3 / volume * drive) / kt;
  const barrier = saturation > 1 ? 4 * Math.PI / 3 * radius ** 2 * gamma / kt : Infinity;
  return { gamma, radius, barrier, cost, count: 4 * Math.PI / 3 * radius ** 3 / volume, logRate: Math.log10(prefactor) - barrier / Math.LN10 };
}

// Lattice gas on a square lattice with nearest-neighbor attraction, open to a reservoir that favors neither phase.
export const latticeCritical = 2 / Math.log(1 + Math.SQRT2);
export const latticeDensity = reduced => reduced >= 1 ? .5 : .5 + .5 * (1 - Math.sinh(2 / (latticeCritical * reduced)) ** -4) ** .125;
export function latticeGas({ reduced, width = 144, height = 48, sweeps = 500, seed = 3 }) {
  const random = randomSource(seed), beta = 1 / (latticeCritical * reduced), n = width * height;
  const s = new Int8Array(n).map(() => reduced < 1 || random() < .5 ? 1 : -1), fill = [-4, -2, 0, 2, 4].map(h => 1 / (1 + Math.exp(-2 * beta * h)));
  let sum = 0, squares = 0, count = 0;
  for (let sweep = 0; sweep < sweeps; sweep++) {
    for (let parity = 0; parity < 2; parity++) for (let i = 0; i < height; i++) for (let j = (i + parity) % 2; j < width; j += 2) {
      const h = s[(i ? i - 1 : height - 1) * width + j] + s[(i + 1 < height ? i + 1 : 0) * width + j] + s[i * width + (j ? j - 1 : width - 1)] + s[i * width + (j + 1 < width ? j + 1 : 0)];
      s[i * width + j] = random() < fill[(h + 4) / 2] ? 1 : -1;
    }
    if (sweep >= sweeps / 3) {
      let total = 0;
      for (const v of s) total += v;
      const m = Math.abs(total / n);
      sum += m; squares += m * m; count++;
    }
  }
  const mean = sum / count, correlation = [1, 2, 4, 8, 16].map(r => {
    let total = 0;
    for (let i = 0; i < height; i++) for (let j = 0; j < width; j++) total += s[i * width + j] * s[i * width + (j + r) % width];
    return [r, total / n];
  });
  return { sites: s, width, height, order: mean, fluctuation: n * (squares / count - mean * mean) / 4, correlation };
}
// Replace each square of 3 by 3 sites by its majority: one step of looking from farther away.
export function blocked({ sites, width, height }) {
  const w = width / 3, h = height / 3;
  return { width: w, height: h, sites: Int8Array.from({ length: w * h }, (_, index) => {
    const i = Math.floor(index / w), j = index % w;
    let total = 0;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) total += sites[(3 * i + a) * width + 3 * j + b];
    return Math.sign(total);
  }) };
}
