import { seededRandom } from "./models.js";

// Lennard-Jones molecules in reduced units: lengths in σ, energies in ε, masses in m, k = 1. Boxes are periodic.
// Chemical potentials are given without the wavelength term, so that an ideal gas has μ = T ln ρ.

// One coordinate on a ladder of equal steps. A rule turns the energy change and the temperature into a chance to accept.
export const rules = {
  boltzmann: { name: "Downhill always, uphill with chance exp(−ΔE/kT)", chance: (change, t) => change <= 0 ? 1 : Math.exp(-change / t) },
  downhill: { name: "Downhill always, uphill never", chance: change => change <= 0 ? 1 : 0 },
  always: { name: "Always yes", chance: () => 1 },
  half: { name: "Downhill always, uphill half of the time", chance: change => change <= 0 ? 1 : .5 },
  shy: { name: "Chance 1/(1 + exp(ΔE/kT)) both ways", chance: (change, t) => 1 / (1 + Math.exp(change / t)) }
};
export function climb({ rule, t, moves, levels = 12, seed = 11, start = 0 }) {
  const random = seededRandom(seed), counts = Array(levels).fill(0), { chance } = rules[rule];
  let level = start;
  for (let i = 0; i < moves; i++) {
    const next = level + (random() < .5 ? -1 : 1);
    // A step off the ladder is refused, and the old state is counted again.
    if (next >= 0 && next < levels && random() < chance(next - level, t)) level = next;
    counts[level]++;
  }
  return counts.map(count => count / moves);
}
export function ladderShares(t, levels = 12) {
  const weights = Array.from({ length: levels }, (_, i) => Math.exp(-i / t)), sum = weights.reduce((a, b) => a + b);
  return weights.map(weight => weight / sum);
}

// Second virial coefficient of the Lennard-Jones pair, by integrating (1 − exp(−u/T)) in reduced volume.
export function pairVirial(t) {
  let sum = 0;
  const steps = 4000, end = 12, h = end / steps;
  for (let i = 0; i <= steps; i++) {
    const r = i * h, s = r ? r ** -6 : 0, value = r < .3 ? r * r : r * r * -Math.expm1(-4 * s * (s - 1) / t);
    sum += value * (i === 0 || i === steps ? 1 : i % 2 ? 4 : 2);
  }
  return 2 * Math.PI * (sum * h / 3 - 4 / (3 * t) / end ** 3);
}
// The same molecule in the equation of van der Waals: excluded volume and average attraction beyond σ.
export const crudeA = 16 * Math.PI / 9, crudeB = 2 * Math.PI / 3;
export const crudePressure = (density, t) => density * t / (1 - crudeB * density) - crudeA * density * density;

// Molecules beyond the cutoff see an even fog. These terms add their share of energy, pressure, and insertion energy.
export const beyond = (density, cutoff) => {
  const s3 = cutoff ** -3, s9 = s3 ** 3;
  return { energy: 8 / 3 * Math.PI * density * (s9 / 3 - s3), pressure: 16 / 3 * Math.PI * density ** 2 * (2 * s9 / 3 - s3), insertion: 16 / 3 * Math.PI * density * (s9 / 3 - s3) };
};

const cubic = (count, side) => {
  const sites = Math.ceil(Math.cbrt(count / 4) - 1e-9), a = side / sites, list = [];
  for (let i = 0; i < sites; i++) for (let j = 0; j < sites; j++) for (let k = 0; k < sites; k++)
    for (const [u, v, w] of [[0, 0, 0], [.5, .5, 0], [.5, 0, .5], [0, .5, .5]]) if (list.length < count) list.push([(i + u) * a, (j + v) * a, (k + w) * a]);
  return list;
};
// Mean and standard error from ten blocks, because neighboring samples resemble each other.
export function blocks(values, parts = 10) {
  const size = Math.floor(values.length / parts), means = Array.from({ length: parts }, (_, i) => values.slice(i * size, (i + 1) * size).reduce((a, b) => a + b, 0) / size);
  const mean = means.reduce((a, b) => a + b) / parts;
  return { mean, error: Math.sqrt(means.reduce((sum, x) => sum + (x - mean) ** 2, 0) / parts / (parts - 1)) };
}

// Monte Carlo at fixed number, volume, and temperature. Insertions are only tried, never carried out.
export function simulate({ density, t, count = 108, warm = 400, sweeps = 1000, insertions = 0, seed = 5, cutoff = 3 }) {
  const side = Math.cbrt(count / density), half = side / 2, reach = Math.min(cutoff, half), reach2 = reach * reach, random = seededRandom(seed);
  const start = cubic(count, side), x = Float64Array.from(start, p => p[0]), y = Float64Array.from(start, p => p[1]), z = Float64Array.from(start, p => p[2]);
  let virial = 0;
  const energyAt = (skip, px, py, pz) => {
    let sum = 0;
    virial = 0;
    for (let j = 0; j < count; j++) {
      if (j === skip) continue;
      let dx = Math.abs(px - x[j]), dy = Math.abs(py - y[j]), dz = Math.abs(pz - z[j]);
      if (dx > half) dx = side - dx;
      if (dy > half) dy = side - dy;
      if (dz > half) dz = side - dz;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 >= reach2) continue;
      const s = 1 / (d2 * d2 * d2);
      sum += 4 * s * (s - 1);
      virial += 24 * s * (2 * s - 1);
    }
    return sum;
  };
  let step = Math.min(.12 / density, half), taken = 0, tried = 0;
  const energies = [], pressures = [], weights = [], tail = beyond(density, reach);
  for (let sweep = 0; sweep < warm + sweeps; sweep++) {
    let accepted = 0;
    for (let n = 0; n < count; n++) {
      const i = Math.floor(random() * count), old = energyAt(i, x[i], y[i], z[i]);
      const px = (x[i] + step * (2 * random() - 1) + side) % side, py = (y[i] + step * (2 * random() - 1) + side) % side, pz = (z[i] + step * (2 * random() - 1) + side) % side;
      const change = energyAt(i, px, py, pz) - old;
      if (change <= 0 || random() < Math.exp(-change / t)) { x[i] = px; y[i] = py; z[i] = pz; accepted++; }
    }
    if (sweep < warm) { step = Math.min(half, Math.max(.01, step * (accepted / count > .4 ? 1.05 : .95))); continue; }
    taken += accepted; tried += count;
    if (sweep % 2) {
      let energy = 0, push = 0;
      for (let i = 0; i < count; i++) { energy += energyAt(i, x[i], y[i], z[i]) / 2; push += virial / 2; }
      energies.push(energy / count + tail.energy);
      pressures.push(density * t + push / 3 / side ** 3 + tail.pressure);
    }
    for (let k = 0; k < insertions; k++) weights.push(Math.exp(-(energyAt(-1, random() * side, random() * side, random() * side) + tail.insertion) / t));
  }
  const welcome = weights.length ? blocks(weights) : null;
  return {
    energy: blocks(energies), pressure: blocks(pressures), accepted: taken / tried, side,
    ...(welcome && { welcome, price: t * Math.log(density) - t * Math.log(welcome.mean), priceError: t * welcome.error / welcome.mean, useful: weights.filter(w => w > 1).length / weights.length })
  };
}

// Newton's equations for Lennard-Jones molecules in two or three dimensions (velocity Verlet). The force and energy are
// shifted to reach zero smoothly at the cutoff, so that a molecule crossing it does not create energy. With fill < 1 all
// molecules start in the left part of the box.
export function dance({ count, density, t, dimensions = 2, seed = 3, dt = .005, cutoff = 2.5, sides, fill = 1 }) {
  const D = dimensions, random = seededRandom(seed), normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  const box = sides ?? Array(D).fill((count / density) ** (1 / D)), reach = Math.min(cutoff, Math.min(...box) / 2), reach2 = reach * reach;
  const place = new Float64Array(count * D), wander = new Float64Array(count * D), speed = new Float64Array(count * D), force = new Float64Array(count * D);
  if (D === 3) cubic(count, box[0]).forEach((p, i) => place.set(p, 3 * i));
  else {
    const columns = Math.round(Math.sqrt(count * fill * box[0] / box[1] * Math.sqrt(3) / 2)), rows = Math.ceil(count / columns);
    for (let i = 0; i < count; i++) { place[2 * i] = ((i % columns) + .25 + .5 * (Math.floor(i / columns) % 2)) * box[0] / columns; place[2 * i + 1] = (Math.floor(i / columns) + .5) * box[1] / rows; }
  }
  if (fill < 1) for (let i = 0; i < count; i++) place[D * i] *= fill;
  const s0 = reach ** -6, edgeForce = 24 * s0 * (2 * s0 - 1) / reach, edgeEnergy = 4 * s0 * (s0 - 1);
  const state = { count, dimensions, box, place, wander, speed, time: 0, potential: 0, virial: 0 };
  const push = () => {
    force.fill(0);
    let energy = 0, virial = 0;
    const d = [0, 0, 0];
    for (let i = 0; i < count; i++) for (let j = i + 1; j < count; j++) {
      let d2 = 0;
      for (let a = 0; a < D; a++) { let v = place[D * i + a] - place[D * j + a]; const L = box[a]; if (v > L / 2) v -= L; else if (v < -L / 2) v += L; d[a] = v; d2 += v * v; }
      if (d2 >= reach2) continue;
      const r = Math.sqrt(d2), s = 1 / (d2 * d2 * d2), f = 24 * s * (2 * s - 1) / r - edgeForce;
      energy += 4 * s * (s - 1) - edgeEnergy + (r - reach) * edgeForce;
      virial += f * r;
      for (let a = 0; a < D; a++) { const v = f * d[a] / r; force[D * i + a] += v; force[D * j + a] -= v; }
    }
    state.potential = energy; state.virial = virial;
  };
  state.kinetic = () => speed.reduce((sum, v) => sum + v * v / 2, 0);
  state.temperature = () => 2 * state.kinetic() / (D * (count - 1));
  state.setTemperature = value => { const factor = Math.sqrt(value / Math.max(1e-9, state.temperature())); for (let i = 0; i < speed.length; i++) speed[i] *= factor; };
  state.reverse = () => { for (let i = 0; i < speed.length; i++) speed[i] = -speed[i]; };
  state.pressure = () => (2 * state.kinetic() + state.virial) / D / box.reduce((a, b) => a * b);
  state.step = () => {
    for (let i = 0; i < speed.length; i++) {
      speed[i] += dt / 2 * force[i];
      const move = dt * speed[i], L = box[i % D];
      wander[i] += move;
      place[i] = (place[i] + move + L) % L;
    }
    push();
    for (let i = 0; i < speed.length; i++) speed[i] += dt / 2 * force[i];
    state.time += dt;
  };
  for (let i = 0; i < speed.length; i++) speed[i] = normal();
  for (let a = 0; a < D; a++) { let mean = 0; for (let i = 0; i < count; i++) mean += speed[D * i + a] / count; for (let i = 0; i < count; i++) speed[D * i + a] -= mean; }
  state.setTemperature(t);
  push();
  return state;
}
// Share of molecules with a given speed in two dimensions, for unit mass.
export const flatSpeeds = (v, t) => v / t * Math.exp(-v * v / 2 / t);
