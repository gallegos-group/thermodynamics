import { fixedPoint } from "./anderson.js";

// Adsorbed amount over one full layer. layers limits the height of the piles; Infinity gives the equation of Brunauer, Emmett, and Teller.
export function layeredCoverage(x, c, layers = Infinity) {
  if (layers === Infinity) return c * x / ((1 - x) * (1 - x + c * x));
  let sum = 0, weighted = 0, weight = 1;
  for (let n = 1; n <= layers; n++) { weight *= x; sum += weight; weighted += n * weight; }
  return c * weighted / (1 + c * sum);
}
// Straight-line fit of x/(n(1-x)) against x, as in the laboratory. Returns the apparent full layer and the constant c.
export function betFit(points) {
  const data = points.map(([x, n]) => [x, x / (n * (1 - x))]), size = data.length;
  const mx = data.reduce((s, p) => s + p[0], 0) / size, my = data.reduce((s, p) => s + p[1], 0) / size;
  const slope = data.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / data.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
  const intercept = my - slope * mx;
  return { slope, intercept, monolayer: 1 / (slope + intercept), c: 1 + slope / intercept };
}

// Graphite as stacked planes (Steele). Lengths in nm, energies in kelvin; z is the distance to the first plane of carbon nuclei.
export const graphite = { sigma: .34, epsilon: 28, density: 114, spacing: .335 };
export const guests = {
  methane: { name: "Methane", sigma: .373, epsilon: 148, mass: 16.043 },
  nitrogen: { name: "Nitrogen", sigma: .3615, epsilon: 101.5, mass: 28.013 }
};
export function graphiteWall({ sigma, epsilon }, strength = 1) {
  const s = (sigma + graphite.sigma) / 2, e = strength * Math.sqrt(epsilon * graphite.epsilon), d = graphite.spacing;
  const scale = 2 * Math.PI * graphite.density * e * s * s * d;
  return z => { if (z <= 0) return Infinity; const q = (s / z) ** 4; return scale * (.4 * q * q * (s / z) ** 2 - q - s ** 4 / (3 * d * (z + .61 * d) ** 3)); };
}
export const slitField = (wall, width) => z => z > 0 && z < width ? wall(z) + wall(width - z) : Infinity;

// Ideal gas in a field: extra molecules per area over the gas density (a length), and the energy they give off.
export function henryConstant(field, width, temperature, points = 4000) {
  const dz = width / points;
  let extra = 0, weight = 0, energy = 0;
  for (let i = 0; i < points; i++) {
    const v = field((i + .5) * dz) / temperature, w = v < 200 ? Math.exp(-v) : 0;
    extra += (w - 1) * dz; weight += w * dz; energy += w ? w * v * dz : 0;
  }
  return { excess: extra, inside: weight, energy: energy / weight * temperature };
}

// Hard rods of unit length on a line between two walls, open to a reservoir. Exact.
export const rodActivity = density => { const p = density / (1 - density); return p * Math.exp(p); };
export function rodPartition(length, z) {
  if (length < 0) return 0;
  let sum = 1, factorial = 1;
  for (let n = 1; n <= length; n++) { factorial *= n; sum += (z * (length - n)) ** n / factorial; }
  return sum;
}
export function rodProfile(length, density, points = 400) {
  const z = rodActivity(density), total = rodPartition(length, z);
  return Array.from({ length: points + 1 }, (_, i) => {
    const x = length * i / points;
    return [x, x < .5 || x > length - .5 ? 0 : z * rodPartition(x - .5, z) * rodPartition(length - x - .5, z) / total];
  });
}

// ---- Density functional theory in planar geometry. Length unit: molecular diameter. Energy unit: kT.
// Hard spheres: White Bear version of fundamental measure theory (Roth, Evans, Lang, Kahl 2002). Attraction: average field.
const attraction = 2 ** (1 / 6);
const pairTail = r => 2 * Math.PI * (.4 / r ** 10 - 1 / r ** 4);
// Lennard-Jones attraction of one sheet at distance z, in units of ε. The part inside the minimum is flat at -ε.
export const sheetAttraction = z => { const r = Math.abs(z); return r >= attraction ? pairTail(r) : pairTail(attraction) - Math.PI * (attraction ** 2 - r * r); };
export const attractionVolume = 32 * Math.SQRT2 * Math.PI / 9;

export const bulkFluid = {
  excess(rho, beta = 0) { const eta = Math.PI / 6 * rho; return eta * (8 - 9 * eta + 3 * eta * eta) / (1 - eta) ** 3 - beta * attractionVolume * rho; },
  chemical(rho, beta = 0) { return Math.log(rho) + this.excess(rho, beta); },
  pressure(rho, beta = 0) { const eta = Math.PI / 6 * rho; return rho * (1 + eta + eta * eta - eta ** 3) / (1 - eta) ** 3 - beta * attractionVolume * rho * rho / 2; }
};
// Critical point of this fluid: η = 0.1304, kT/ε = 1.415.
export const bulkCritical = (() => {
  // Largest T with a flat point in P(ρ): maximize the temperature at which dP/dρ = 0.
  let best = [0, 0];
  for (let i = 1; i < 4000; i++) {
    const rho = i / 4000, h = 1e-5, hard = (bulkFluid.pressure(rho + h) - bulkFluid.pressure(rho - h)) / (2 * h), t = attractionVolume * rho / hard;
    if (t > best[1]) best = [rho, t];
  }
  return { density: best[0], temperature: best[1] };
})();
export function bulkCoexistence(temperature) {
  if (temperature >= bulkCritical.temperature) return undefined;
  const beta = 1 / temperature, slope = rho => { const h = 1e-6 * rho; return (bulkFluid.pressure(rho + h, beta) - bulkFluid.pressure(rho - h, beta)) / (2 * h); };
  const bisect = (f, low, high) => { const sign = f(low) > 0; for (let i = 0; i < 80; i++) { const mid = (low + high) / 2; if (f(mid) > 0 === sign) low = mid; else high = mid; } return (low + high) / 2; };
  const left = bisect(slope, 1e-9, bulkCritical.density), right = bisect(slope, bulkCritical.density, 1.3);
  const gasAt = mu => { const value = bisect(x => bulkFluid.chemical(Math.exp(x), beta) - mu, -60, Math.log(left)); return Math.exp(value); };
  const liquidAt = mu => bisect(rho => bulkFluid.chemical(rho, beta) - mu, right, 1.6);
  const high = bulkFluid.chemical(left, beta), low = Math.max(bulkFluid.chemical(right, beta), -40);
  const mu = bisect(m => bulkFluid.pressure(liquidAt(m), beta) - bulkFluid.pressure(gasAt(m), beta), low, high);
  return { mu, gas: gasAt(mu), liquid: liquidAt(mu), pressure: bulkFluid.pressure(gasAt(mu), beta), spinodal: [left, right], gasAt };
}
// Density of the gas (or of the only phase) at a given pressure over kT.
export function densityAt(pressure, beta, top = 1.2) {
  let low = 0, high = top;
  for (let i = 0; i < 80; i++) { const mid = (low + high) / 2; if (bulkFluid.pressure(mid, beta) < pressure) low = mid; else high = mid; }
  return (low + high) / 2;
}

// length: room between the walls, field(z): energy over kT. beta = ε/kT; zero leaves hard spheres.
// connect(n2, n3, nv) may add a free energy to the crowd. It returns the value and its three derivatives.
export function makeFluidFilm({ length, field = () => 0, beta = 0, dz = .05, connect }) {
  const m = Math.round(.5 / dz), h = .5 / m, cells = Math.max(1, Math.round(length / h)), step = length / cells;
  const size = 2 * m + 1, k2 = new Float64Array(size), k3 = new Float64Array(size), kv = new Float64Array(size);
  let sum = 0;
  for (let k = -m; k <= m; k++) {
    const w = Math.abs(k) === m ? .5 : 1, z = k * h;
    k2[k + m] = Math.PI * w * step; k3[k + m] = Math.PI * (.25 - z * z) * step; kv[k + m] = 2 * Math.PI * z * w * step;
    sum += k3[k + m];
  }
  // The discrete sum of the volume weight must give the volume of one sphere, and the surface weight its surface.
  const surface = k2.reduce((a, b) => a + b, 0);
  for (let k = 0; k < size; k++) { k3[k] *= Math.PI / 6 / sum; k2[k] *= Math.PI / surface; }
  const potential = Float64Array.from({ length: cells }, (_, i) => field((i + .5) * step));
  const open = potential.map(v => v < 60 ? 1 : 0), sheet = new Float64Array(cells);
  if (beta) for (let i = 0; i < cells; i++) sheet[i] = beta * sheetAttraction(i * step) * step;
  const wide = cells + 2 * m, n2 = new Float64Array(wide), n3 = new Float64Array(wide), nv = new Float64Array(wide);
  const d2 = new Float64Array(wide), d3 = new Float64Array(wide), dv = new Float64Array(wide), pull = new Float64Array(cells);
  let hard = 0;

  // Weighted densities, the free energy per area of the crowd, and its derivatives. False if any place is overfull.
  function weigh(rho) {
    hard = 0;
    for (let j = 0; j < wide; j++) {
      let a = 0, b = 0, v = 0;
      const from = Math.max(0, 2 * m - j), to = Math.min(size - 1, cells + 2 * m - 1 - j);
      for (let k = from; k <= to; k++) { const r = rho[j - 2 * m + k]; a += k2[k] * r; b += k3[k] * r; v += kv[k] * r; }
      n2[j] = a; n3[j] = b; nv[j] = v;
      if (b >= .98) return false;
      const free = 1 - b, log = Math.log(free), a2 = a * a - v * v;
      // Below, n0 = n2/π, n1 = n2/(2π), and f3 multiplies n2³ - 3 n2 nv².
      const f3 = b > 1e-3 ? (b + free * free * log) / (36 * Math.PI * b * b * free * free) : (1.5 + 8 / 3 * b) / (36 * Math.PI);
      const cube = a * a * a - 3 * a * v * v;
      const g3 = b > 1e-3
        ? ((1 - 2 * free * log - free) / (b * b * free * free) - 2 * (b + free * free * log) / (b ** 3 * free * free) + 2 * (b + free * free * log) / (b * b * free ** 3)) / (36 * Math.PI)
        : 8 / 3 / (36 * Math.PI);
      hard += (-a / Math.PI * log + a2 / (2 * Math.PI * free) + cube * f3) * step;
      d2[j] = -log / Math.PI + a / (Math.PI * free) + 3 * a2 * f3;
      d3[j] = a / (Math.PI * free) + a2 / (2 * Math.PI * free * free) + cube * g3;
      dv[j] = -v / (Math.PI * free) - 6 * a * v * f3;
      if (connect && a > 0) { const [f, fa, fb, fv] = connect(a, b, v); hard += f * step; d2[j] += fa; d3[j] += fb; dv[j] += fv; }
    }
    return true;
  }
  function attract(rho) {
    if (!beta) return;
    for (let i = 0; i < cells; i++) {
      let s = 0;
      for (let j = 0; j < cells; j++) s += rho[j] * sheet[i > j ? i - j : j - i];
      pull[i] = s;
    }
  }
  // Change of the free energy when one more particle center is added at each place, and the free energy itself. Undefined if overfull.
  function pushOf(rho) {
    if (!weigh(rho)) return undefined;
    attract(rho);
    const push = Float64Array.from(pull);
    let energy = hard;
    for (let i = 0; i < cells; i++) {
      for (let k = 0; k < size; k++) { const j = i + 2 * m - k; push[i] += d2[j] * k2[k] + d3[j] * k3[k] + dv[j] * kv[k]; }
      energy += rho[i] * pull[i] / 2 * step;
    }
    return { push, energy };
  }
  // Chemical potential in kT; start is a density profile.
  function solveAt(mu, start, options = {}) {
    const rho = new Float64Array(cells);
    const map = x => {
      for (let i = 0; i < cells; i++) rho[i] = open[i] ? Math.exp(Math.min(x[i], 6)) : 0;
      const forces = pushOf(rho);
      return forces && forces.push.map((push, i) => open[i] ? mu - potential[i] - push : 0);
    };
    const first = Float64Array.from({ length: cells }, (_, i) => open[i] ? Math.log(Math.max(1e-30, start[i])) : 0);
    // Fast mixing first. Where a phase has just lost its stability, slow plain steps slide down to the next stable state.
    let state = fixedPoint(map, first, { mix: .08, depth: 8, tolerance: 1e-7, limit: 200, largest: .7, ...options }), iterations = state.iterations;
    for (let round = 0; round < 12 && !state.converged; round++) {
      const slide = fixedPoint(map, round ? state.x : first, { mix: .04, depth: 1, tolerance: 1e-7, limit: 250 * (round + 1), largest: .3 });
      state = slide.converged ? slide : fixedPoint(map, slide.x, { mix: .06, depth: 5, tolerance: 1e-7, limit: 120, largest: .3 });
      iterations += slide.iterations + state.iterations;
    }
    const { x, converged } = state;
    map(x);
    let count = 0, omega = hard;
    for (let i = 0; i < cells; i++) {
      if (!open[i]) { rho[i] = 0; continue; }
      count += rho[i] * step;
      omega += rho[i] * (x[i] - 1 + potential[i] - mu + pull[i] / 2) * step;
    }
    return { rho: Array.from(rho), count, omega, converged, iterations };
  }
  const uniform = density => Array.from(open, value => value * density);
  return { solveAt, uniform, pushOf, z: Array.from({ length: cells }, (_, i) => (i + .5) * step), step, length, potential };
}

// Hard spheres between two smooth walls that only forbid entry. gap is the free distance of the centers.
export function hardSphereFilm(gap, eta, dz = .025) {
  const rho = 6 * eta / Math.PI, film = makeFluidFilm({ length: gap, dz }), state = film.solveAt(bulkFluid.chemical(rho), film.uniform(rho * .8), { mix: .05 });
  return { ...state, bulk: rho, profile: state.rho.map((value, i) => [film.z[i], value]), pressure: bulkFluid.pressure(rho) };
}

// Filling and emptying of a slit pore. field in kT; pressures are fractions of saturation, or in units of ε/σ³ above the critical point.
export function poreIsotherm({ length, field, temperature, pressures, dz = .05, emptying = true }) {
  const beta = 1 / temperature, film = makeFluidFilm({ length, field, beta, dz }), two = bulkCoexistence(temperature);
  const scale = two ? two.pressure : 1;
  const bulk = pressures.map(p => two ? densityAt(p * scale, beta, two.spinodal[0]) : densityAt(p * beta, beta));
  const mu = bulk.map(rho => bulkFluid.chemical(rho, beta));
  const up = [], down = [];
  let last = Array.from(film.potential, v => bulk[0] * Math.exp(Math.min(3, -v)));
  if (bulk[0] * Math.exp(3) > .3) last = film.uniform(.3);
  mu.forEach((value, i) => { const state = film.solveAt(value, last); last = state.rho; up.push({ pressure: pressures[i], bulk: bulk[i], ...state }); });
  if (emptying) {
    let from = film.uniform(two ? two.liquid * .9 : .5);
    for (let i = mu.length - 1; i >= 0; i--) { const state = film.solveAt(mu[i], from); from = state.rho; down[i] = { pressure: pressures[i], bulk: bulk[i], ...state }; }
  }
  return { film, up, down, coexistence: two };
}
// The density at a hard wall equals the pressure over kT. It is read off by a straight line through the first two cells.
export const contactDensity = rho => 1.5 * rho[0] - .5 * rho[1];

// Uptake of a surface made of patches: a bell curve of wall strengths applied to a table of flat walls.
export function patchySurface(walls, mean, spread) {
  const weights = walls.map(([strength]) => spread > 0 ? Math.exp(-(((strength - mean) / spread) ** 2) / 2) : Math.max(0, 1 - Math.abs(strength - mean) / .1));
  const total = weights.reduce((a, b) => a + b, 0);
  return walls[0].slice(1).map((_, i) => walls.reduce((sum, row, j) => sum + weights[j] * row[i + 1], 0) / total);
}
