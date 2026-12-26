import { fixedPoint } from "./anderson.js";
import { attractionVolume, makeFluidFilm } from "./surface-models.js";

// Chains of m tangent spheres, freely jointed. Length unit: bead diameter. Energy unit: kT. beta = ε/kT between beads.
// Uniform fluid: hard spheres (Carnahan-Starling), average attraction, and the chain term of first-order perturbation theory.
const contact = eta => (1 - eta / 2) / (1 - eta) ** 3;
const contactSlope = eta => 3 / (1 - eta) - .5 / (1 - eta / 2); // d ln g / dη

// beads: beads per σ³. push is the work of adding one bead, pressure is over kT.
export function chainBulk(m, beads, beta = 0) {
  const eta = Math.PI / 6 * beads, bonds = (m - 1) / m;
  const spheres = eta * (4 - 3 * eta) / (1 - eta) ** 2;
  const perBead = spheres - bonds * Math.log(contact(eta)) - beta * attractionVolume * beads / 2;
  const slope = (4 - 2 * eta) / (1 - eta) ** 3 - bonds * contactSlope(eta);
  const push = perBead + eta * slope - beta * attractionVolume * beads / 2;
  return { push, chemical: Math.log(beads / m) + m * push, pressure: beads * (1 / m + eta * slope - beta * attractionVolume * beads / 2) };
}
const stiffness = (m, beads, beta) => { const h = 1e-5 * beads; return (chainBulk(m, beads + h, beta).pressure - chainBulk(m, beads - h, beta).pressure) / (2 * h); };
const bisect = (f, low, high, steps = 70) => { const sign = f(low) > 0; for (let i = 0; i < steps; i++) { const mid = (low + high) / 2; if (f(mid) > 0 === sign) low = mid; else high = mid; } return (low + high) / 2; };

// Critical point: the highest temperature at which the pressure stops rising with density.
export function chainCritical(m) {
  let best = { density: 0, temperature: 0 };
  for (let i = 1; i < 3000; i++) {
    const density = .6 * i / 3000, temperature = attractionVolume * density / stiffness(m, density, 0);
    if (temperature > best.temperature) best = { density, temperature };
  }
  return best;
}
export function chainCoexistence(m, temperature, critical = chainCritical(m)) {
  if (temperature >= critical.temperature) return undefined;
  const beta = 1 / temperature, soft = density => stiffness(m, density, beta);
  const left = bisect(x => soft(Math.exp(x)), -40, Math.log(critical.density)), right = bisect(soft, critical.density, 1.3);
  const gasAt = mu => Math.exp(bisect(x => chainBulk(m, Math.exp(x), beta).chemical - mu, -200, left));
  const liquidAt = mu => bisect(x => chainBulk(m, x, beta).chemical - mu, right, 1.5);
  const excess = mu => chainBulk(m, liquidAt(mu), beta).pressure - chainBulk(m, gasAt(mu), beta).pressure;
  const mu = bisect(excess, Math.max(-180, chainBulk(m, right, beta).chemical), chainBulk(m, Math.exp(left), beta).chemical);
  return { mu, gas: gasAt(mu), liquid: liquidAt(mu), pressure: chainBulk(m, gasAt(mu), beta).pressure, spinodal: [Math.exp(left), right] };
}
// Density of the gas, or of the only phase, at a pressure over kT.
export const chainDensityAt = (m, pressure, beta, top = 1.2) => Math.exp(bisect(x => chainBulk(m, Math.exp(x), beta).pressure - pressure, -60, Math.log(top)));

// The chain term for a fluid that is not uniform: contact value and density of neighborhoods (Yu and Wu 2002).
export const chainTerm = m => (n2, n3, nv) => {
  const free = 1 - n3, even = 1 - (nv / n2) ** 2, scale = -(m - 1) / (m * Math.PI);
  const y = 1 / free + n2 * even / (4 * free ** 2) + n2 * n2 * even / (72 * free ** 3), log = Math.log(y), amount = n2 - nv * nv / n2;
  const evenBy2 = 2 * nv * nv / n2 ** 3, evenByV = -2 * nv / n2 ** 2, weight = n2 / (4 * free ** 2) + n2 * n2 / (72 * free ** 3);
  const y2 = even / (4 * free ** 2) + n2 * even / (36 * free ** 3) + weight * evenBy2;
  const y3 = 1 / free ** 2 + n2 * even / (2 * free ** 3) + n2 * n2 * even / (24 * free ** 4);
  return [scale * amount * log, scale * ((1 + (nv / n2) ** 2) * log + amount * y2 / y), scale * amount * y3 / y, scale * (-2 * nv / n2 * log + amount * weight * evenByV / y)];
};

// Chains between two walls. length is the room for bead centers, field(z) acts on each bead, in kT.
export function makeChainFilm({ m, length, field, beta = 0, dz = .05 }) {
  const film = makeFluidFilm({ length, field, beta, dz, connect: m > 1 ? chainTerm(m) : undefined });
  const { step, potential } = film, cells = potential.length, reach = Math.round(1 / step);
  // A bond of length one in a random direction: every height difference up to one is equally likely.
  const bond = Array.from({ length: 2 * reach + 1 }, (_, k) => (k === 0 || k === 2 * reach ? .5 : 1) / (2 * reach));
  const grow = Array.from({ length: m }, () => new Float64Array(cells)), weight = new Float64Array(cells), rho = new Float64Array(cells), ends = new Float64Array(cells);
  let chains = 0;
  // Sum over all shapes of a chain in the field w: grow it from both ends.
  function shapes(w, mu) {
    for (let i = 0; i < cells; i++) { weight[i] = potential[i] < 60 ? Math.exp(-w[i]) : 0; grow[0][i] = 1; }
    for (let n = 1; n < m; n++) for (let i = 0; i < cells; i++) {
      let sum = 0;
      for (let k = Math.max(0, reach - i); k <= Math.min(2 * reach, cells - 1 - i + reach); k++) { const j = i + k - reach; sum += bond[k] * weight[j] * grow[n - 1][j]; }
      grow[n][i] = sum;
    }
    const activity = Math.exp(mu);
    chains = 0;
    for (let i = 0; i < cells; i++) {
      let sum = 0;
      for (let n = 0; n < m; n++) sum += grow[n][i] * grow[m - 1 - n][i];
      rho[i] = activity * weight[i] * sum;
      ends[i] = m > 1 ? 2 * activity * weight[i] * grow[m - 1][i] : rho[i];
      chains += rho[i] * step / m;
    }
  }
  // mu: chemical potential of a chain. start: a field from an earlier solution, or the uniform push of a bulk fluid.
  function solveAt(mu, start) {
    const map = w => {
      shapes(w, mu);
      const forces = rho.every(value => value < 60) && film.pushOf(rho);
      return forces ? forces.push.map((push, i) => potential[i] < 60 ? push + potential[i] : 0) : undefined;
    };
    let first = typeof start === "number" ? Float64Array.from(potential, v => v < 60 ? start + v : 0) : Float64Array.from(start);
    for (let i = 0; i < 80 && !map(first); i++) first = first.map(value => value + .15);
    let state = fixedPoint(map, first, { mix: .05, depth: 8, tolerance: 1e-7, limit: 250, largest: .5 });
    for (let round = 0; round < 5 && !state.converged; round++) {
      const slide = fixedPoint(map, round ? state.x : first, { mix: .03, depth: 1, tolerance: 1e-7, limit: 250 * (round + 1), largest: .2 });
      state = slide.converged ? slide : fixedPoint(map, slide.x, { mix: .05, depth: 5, tolerance: 1e-7, limit: 150, largest: .2 });
    }
    shapes(state.x, mu);
    const { push, energy } = film.pushOf(rho);
    let count = 0, omega = energy - chains;
    for (let i = 0; i < cells; i++) { count += rho[i] * step; omega -= rho[i] * push[i] * step; }
    return { rho: Array.from(rho), ends: Array.from(ends), count, omega, field: state.x, converged: state.converged, iterations: state.iterations };
  }
  return { solveAt, z: film.z, step, length };
}

// Chains between hard walls, open to a reservoir of beads per σ³.
export function hardChainFilm(m, length, beads, dz = .05) {
  const film = makeChainFilm({ m, length, field: () => 0, dz }), bulk = chainBulk(m, beads), state = film.solveAt(bulk.chemical, bulk.push);
  return { ...state, bulk: beads, pressure: bulk.pressure, profile: state.rho.map((value, i) => [film.z[i], value]) };
}

// Filling and emptying of a slit by chains. pressures are fractions of saturation.
export function chainIsotherm({ m, length, field, temperature, pressures, dz = .05, emptying = true }) {
  const beta = 1 / temperature, film = makeChainFilm({ m, length, field, beta, dz }), two = chainCoexistence(m, temperature);
  const bulk = pressures.map(p => chainDensityAt(m, p * two.pressure, beta, two.spinodal[0])), mu = bulk.map(beads => chainBulk(m, beads, beta).chemical);
  const run = (order, first) => { const out = []; let last = first; for (const i of order) { const state = film.solveAt(mu[i], last); last = state.field; out[i] = { pressure: pressures[i], bulk: bulk[i], ...state }; } return out; };
  const order = pressures.map((_, i) => i);
  return { film, coexistence: two, up: run(order, 0), down: emptying ? run([...order].reverse(), chainBulk(m, .9 * two.liquid, beta).push) : undefined };
}

// Our own Monte Carlo results for hard chains in a slit with room 8 for the bead centers. Keys: beads per chain | filled share of the reservoir
// at which the theory holds the same number of beads. Beads per σ³ at distances 0.05, 0.15, ... from the wall.
export const simulatedChains = {
  "4|0.053": [.040, .044, .050, .055, .062, .067, .074, .079, .086, .092, .098, .099, .101, .102, .101, .103, .102, .104, .104, .105, .106, .104, .103, .102, .102, .102, .101, .102, .102, .102, .101, .103, .101, .101, .101, .101, .101, .101, .102, .101],
  "4|0.198": [.418, .410, .406, .398, .393, .392, .390, .392, .403, .422, .420, .403, .387, .380, .373, .369, .367, .366, .372, .372, .370, .370, .371, .372, .373, .373, .374, .376, .375, .376, .373, .376, .374, .376, .374, .377, .374, .375, .373, .373],
  "4|0.33": [1.552, 1.182, .908, .731, .610, .539, .510, .519, .580, .686, .722, .676, .634, .608, .597, .590, .593, .612, .630, .648, .643, .639, .630, .624, .617, .619, .623, .625, .627, .628, .628, .628, .629, .628, .623, .624, .626, .621, .627, .628],
  "8|0.2": [.343, .358, .367, .374, .381, .390, .390, .395, .406, .425, .428, .415, .399, .390, .384, .384, .379, .378, .380, .378, .375, .375, .380, .378, .374, .377, .380, .381, .379, .378, .379, .381, .379, .378, .380, .379, .379, .378, .379, .378]
};
