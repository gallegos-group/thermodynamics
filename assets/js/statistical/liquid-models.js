import { seededRandom } from "./models.js";

// Periodic two-dimensional Monte Carlo of round particles with unit diameter. Energies are in units of the well depth.
// energy(r²) gives the pair energy. A fixed seed makes every result reproducible.
export function monteCarloDisks({ density, temperature = Infinity, count = 96, sweeps = 700, bins = 60, seed = 7 }) {
  const height = Math.sqrt(count * Math.sqrt(3) / 2 / 1.5 / density);
  const width = count / density / height;
  const columns = 12, rows = count / columns;
  const x = Float64Array.from({ length: count }, (_, i) => (i % columns + (Math.floor(i / columns) % 2) / 2) * width / columns);
  const y = Float64Array.from({ length: count }, (_, i) => Math.floor(i / columns) * height / rows);
  const random = seededRandom(seed);
  const attractive = Number.isFinite(temperature);
  const reach = Math.min(height / 2, attractive ? 2.5 : 1), reach2 = reach * reach;
  const energyAt = (index, px, py) => {
    let sum = 0;
    for (let j = 0; j < count; j++) {
      if (j === index) continue;
      let dx = Math.abs(px - x[j]), dy = Math.abs(py - y[j]);
      if (dx > width / 2) dx = width - dx;
      if (dy > height / 2) dy = height - dy;
      const d2 = dx * dx + dy * dy;
      if (d2 >= reach2) continue;
      if (!attractive) return Infinity;
      const s = 1 / (d2 * d2 * d2);
      sum += 4 * s * (s - 1);
      if (sum > 1e6) return Infinity;
    }
    return sum;
  };
  const energies = Float64Array.from({ length: count }, (_, i) => energyAt(i, x[i], y[i]));
  const cutoff = Math.min(height / 2, 4), histogram = new Float64Array(bins);
  let step = .3, samples = 0, energySum = 0;
  const warm = Math.floor(sweeps / 3);
  for (let sweep = 0; sweep < sweeps; sweep++) {
    let accepted = 0;
    for (let n = 0; n < count; n++) {
      const i = Math.floor(random() * count);
      const px = (x[i] + step * (2 * random() - 1) + width) % width;
      const py = (y[i] + step * (2 * random() - 1) + height) % height;
      const before = attractive ? energyAt(i, x[i], y[i]) : 0;
      const change = energyAt(i, px, py) - before;
      if (change <= 0 || attractive && random() < Math.exp(-change / temperature)) {
        x[i] = px; y[i] = py; accepted++;
      }
    }
    if (sweep < warm) step = Math.max(.02, Math.min(height / 4, step * (accepted / count > .4 ? 1.05 : .95)));
    else if (sweep % 4 === 0) {
      samples++;
      for (let i = 0; i < count; i++) {
        if (attractive) energySum += energyAt(i, x[i], y[i]) / 2;
        for (let j = i + 1; j < count; j++) {
          let dx = Math.abs(x[i] - x[j]), dy = Math.abs(y[i] - y[j]);
          if (dx > width / 2) dx = width - dx;
          if (dy > height / 2) dy = height - dy;
          const r = Math.hypot(dx, dy);
          if (r < cutoff) histogram[Math.floor(r / cutoff * bins)]++;
        }
      }
    }
  }
  const size = cutoff / bins;
  const g = Array.from(histogram, (value, i) => {
    const ring = Math.PI * size * size * ((i + 1) ** 2 - i * i);
    return [(i + .5) * size, 2 * value / (samples * count * density * ring)];
  });
  return { width, height, positions: Array.from(x, (value, i) => [value, y[i]]), g, energy: energySum / samples / count };
}

// Average number of neighbors closer than radius, from the pair distribution in two dimensions.
export const neighborsWithin = (g, density, radius) => {
  const size = g[1][0] - g[0][0];
  return g.reduce((sum, [r, value]) => r < radius ? sum + density * value * 2 * Math.PI * r * size : sum, 0);
};

// Hard spheres, as functions of the filled fraction η.
export const hardSphere = {
  compressibility: eta => (1 + eta + eta ** 2 - eta ** 3) / (1 - eta) ** 3,
  freeEnergy: eta => eta * (4 - 3 * eta) / (1 - eta) ** 2,
  contact: eta => (1 - eta / 2) / (1 - eta) ** 3,
  vanDerWaals: eta => 1 / (1 - 4 * eta),
  virials: [4, 10, 18.365, 28.224, 39.82, 53.34, 68.54],
  freezing: .494, melting: .545, closePacked: Math.PI / (3 * Math.SQRT2)
};
export const hardSphereSeries = (eta, terms) =>
  hardSphere.virials.slice(0, terms).reduce((sum, value, i) => sum + value * eta ** (i + 1), 1);

// A square-well fluid with range λ (in diameters), built one feature at a time.
// Free energies are per molecule and in units of kT; η is the filled fraction and t is kT/ε.
const mean = (eta, range) => {
  const c1 = 2.25855 - 1.50349 * range + .249434 * range ** 2;
  const c2 = -.66927 + 1.40049 * range - .827739 * range ** 2;
  const c3 = 10.1576 - 15.0427 * range + 5.30827 * range ** 2;
  return -4 * eta * (range ** 3 - 1) * hardSphere.contact(c1 * eta + c2 * eta ** 2 + c3 * eta ** 3);
};
const slope = (f, x, h) => (f(x + h) - f(x - h)) / (2 * h);

export function squareWellTerms(eta, t, { range = 1.5, chain = 1, sites = 0, bond = 0, order = 2 } = {}) {
  const h = 1e-5 * Math.max(eta, 1e-3);
  const first = mean(eta, range);
  const firstSlope = slope(value => mean(value, range), eta, h);
  const squeeze = (1 - eta) ** 4 / (1 + 4 * eta + 4 * eta ** 2);
  const contact = hardSphere.contact(eta)
    + (firstSlope - range / (3 * eta) * slope(value => mean(eta, value), range, 1e-5)) / (4 * t);
  // Sites of two kinds: half donate and half accept. κ is the bonding volume in units of σ³.
  let association = 0, unbonded = 1;
  if (sites > 0) {
    const strength = 6 * eta / Math.PI / chain * .02 * contact * (Math.exp(bond / t) - 1) * sites / 2;
    unbonded = 2 / (1 + Math.sqrt(1 + 4 * strength));
    association = sites * (Math.log(unbonded) - unbonded / 2 + .5);
  }
  return {
    repulsion: chain * hardSphere.freeEnergy(eta),
    attraction: chain * (first / t + (order > 1 ? 1 : 0) * .5 * squeeze * eta * firstSlope / t ** 2),
    connection: chain > 1 ? -(chain - 1) * Math.log(contact) : 0,
    association, unbonded, contact, firstOrder: chain * first / t
  };
}

export const squareWellFluid = (t, options = {}) => ({
  // Molecules per σ³ for a given filled fraction.
  density: eta => 6 * eta / Math.PI / (options.chain ?? 1),
  residual: eta => {
    const terms = squareWellTerms(eta, t, options);
    return terms.repulsion + terms.attraction + terms.connection + terms.association;
  }
});

// Compressibility factor and chemical potential (over kT, without the temperature-only part) of any fluid
// that supplies its residual free energy per molecule.
export function fluidState(fluid, eta) {
  const residual = fluid.residual(eta);
  const z = 1 + eta * slope(fluid.residual, eta, 1e-5 * eta);
  const density = fluid.density(eta);
  return { z, density, pressure: density * z, mu: Math.log(density) + residual + z - 1 };
}

// The same well treated as van der Waals treated it: excluded volume 4η and a uniform attraction.
export const vanDerWaalsWell = (t, range = 1.5) => ({
  density: eta => 6 * eta / Math.PI,
  residual: eta => -Math.log(1 - 4 * eta) - 4 * (range ** 3 - 1) * eta / t
});

// Coexisting filled fractions. Returns undefined at or above the critical temperature.
export function coexistence(fluid, { maximum = .6, points = 240 } = {}) {
  const grid = Array.from({ length: points }, (_, i) => maximum * Math.exp(-14 * (1 - i / (points - 1)) ** 1.6));
  const pressure = eta => fluidState(fluid, eta).pressure;
  const values = grid.map(pressure);
  const top = values.findIndex((value, i) => i > 0 && values[i + 1] < value);
  if (top < 1) return undefined;
  let bottom = top + 1;
  while (bottom < points - 1 && values[bottom + 1] < values[bottom]) bottom++;
  if (bottom >= points - 1) return undefined;
  const solve = (target, low, high) => {
    for (let i = 0; i < 60; i++) {
      const middle = (low + high) / 2;
      if (pressure(middle) < target) low = middle; else high = middle;
    }
    return (low + high) / 2;
  };
  let low = Math.max(values[bottom], values[0]), high = values[top];
  if (!(low < high)) return undefined;
  low = Math.log(low); high = Math.log(high);
  let gas, liquid;
  for (let i = 0; i < 50; i++) {
    const target = Math.exp((low + high) / 2);
    gas = solve(target, 0, grid[top]);
    liquid = solve(target, grid[bottom], maximum);
    if (fluidState(fluid, gas).mu > fluidState(fluid, liquid).mu) high = (low + high) / 2; else low = (low + high) / 2;
  }
  return { gas, liquid, pressure: Math.exp((low + high) / 2), gasState: fluidState(fluid, gas), liquidState: fluidState(fluid, liquid) };
}

// Highest temperature with two phases, by bisection.
export function criticalPoint(makeFluid, low, high, options) {
  let last;
  for (let i = 0; i < 22; i++) {
    const middle = (low + high) / 2, pair = coexistence(makeFluid(middle), options);
    if (pair) { low = middle; last = pair; } else high = middle;
  }
  return { temperature: low, eta: (last.gas + last.liquid) / 2, pressure: last.pressure };
}
