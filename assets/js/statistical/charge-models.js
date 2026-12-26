import { fixedPoint } from "./anderson.js";
import { bjerrumLength, debyeLength } from "./mixture-models.js";

export const thermalVoltage = 25.693; // kT/e in mV at 298.15 K
const perCubicNanometer = .602214076; // one mole per liter

// Ions near a flat charged wall, 1:1 salt in water at 25 °C. Potential in units of kT/e, lengths in nm, salt in mol/L.
// size is the spacing of the ions at closest packing; zero gives the theory of Gouy and Chapman, otherwise Bikerman's correction.
export function chargedWall({ potential, salt, size = 0, points = 300 }) {
  const lb = bjerrumLength(), length = debyeLength(salt), crowd = 2 * size ** 3 * salt * perCubicNanometer;
  const room = y => 1 + 2 * crowd * Math.sinh(y / 2) ** 2;
  const slope = y => (crowd > 0 ? Math.sqrt(2 / crowd * Math.log1p(room(y) - 1)) : 2 * Math.sinh(Math.abs(y) / 2)) / length;
  const charge = y => Math.sign(y) * slope(y) / (4 * Math.PI * lb), h = 1e-4;
  const at = y => ({ counter: salt * Math.exp(Math.abs(y)) / room(y), co: salt * Math.exp(-Math.abs(y)) / room(y) });
  // Integrate dx = -dy / slope from the wall; steps shrink geometrically with the remaining potential.
  const profile = [];
  let y = Math.abs(potential), x = 0;
  for (let i = 0; i <= points && y > 1e-4; i++) {
    profile.push({ x, potential: Math.sign(potential) * y, ...at(y) });
    const next = y * (1 - 9 / points);
    x += (y - next) / 6 * (1 / slope(y) + 4 / slope((y + next) / 2) + 1 / slope(next));
    y = next;
  }
  const e = 1.602176634e-19;
  return {
    profile, length, charge: 16.02176634 * charge(potential), // µC/cm²
    // Differential capacitance in µF/cm².
    capacitance: 16.02176634 * (charge(potential + h) - charge(potential - h)) / (2 * h) / (thermalVoltage / 1000),
    wall: at(potential).counter, limit: size > 0 ? 1 / (size ** 3 * perCubicNanometer) : Infinity, e
  };
}

// ---- Two oppositely charged polymers in salt water (Voorn and Overbeek). One lattice site holds one water molecule.
export const site = .31; // nm
const siteVolume = site ** 3;
export const saltMolar = phi => phi / 2 / siteVolume / perCubicNanometer; // both ions counted in phi
export const saltFraction = molar => 2 * molar * siteVolume * perCubicNanometer;
// Debye-Hückel free energy per site: -strength (σφp + φs)^(3/2). At 25 °C in water the strength follows from the Bjerrum length.
export const couplingStrength = (lb = bjerrumLength()) => (4 * Math.PI * lb / site) ** 1.5 / (12 * Math.PI);

export function coacervateModel({ length, charge = 1, strength = couplingStrength(), chi = 0 }) {
  const glow = (p, s) => charge * p + s;
  // Contributions without the ideal chain and salt terms.
  const excess = (p, s) => { const w = 1 - p - s; return w * Math.log(w) - strength * glow(p, s) ** 1.5 + chi * p * w; };
  const polymerPush = (p, s) => { const w = 1 - p - s; return -Math.log(w) - 1 - 1.5 * strength * charge * Math.sqrt(glow(p, s)) + chi * (w - p); };
  const saltPush = (p, s) => { const w = 1 - p - s; return -Math.log(w) - 1 - 1.5 * strength * Math.sqrt(glow(p, s)) - chi * p; };
  const free = (p, s) => (p > 0 ? p * Math.log(p) / length : 0) + (s > 0 ? s * Math.log(s) : 0) + excess(p, s);
  const polymer = (p, s) => (Math.log(p) + 1) / length + polymerPush(p, s);
  const salt = (p, s) => Math.log(s) + 1 + saltPush(p, s);
  const pressure = (p, s) => p * polymer(p, s) + s * salt(p, s) - free(p, s);
  // Salt fraction that balances a given salt potential at polymer fraction p.
  const saltAt = (p, muSalt) => {
    let low = -60, high = Math.log((1 - p) * (1 - 1e-9));
    for (let i = 0; i < 70; i++) { const mid = (low + high) / 2; if (salt(p, Math.exp(mid)) < muSalt) low = mid; else high = mid; }
    return Math.exp((low + high) / 2);
  };
  return { length, charge, strength, chi, excess, polymerPush, saltPush, free, polymer, salt, pressure, saltAt };
}

// Coexisting phases when both exchange salt with a polymer-free bath of salt fraction bath. Undefined if one phase remains.
export function coacervatePhases(model, bath) {
  const muSalt = model.salt(0, bath);
  const at = p => { const s = model.saltAt(p, muSalt); return { p, s, mu: model.polymer(p, s) }; };
  const grid = Array.from({ length: 240 }, (_, i) => { const x = -14 + 14 * i / 239; return Math.min(.97, Math.exp(x)); }), values = grid.map(p => at(p).mu);
  let top = -1, bottom = -1;
  for (let i = 1; i < grid.length - 1; i++) {
    if (top < 0 && values[i] > values[i - 1] && values[i] >= values[i + 1]) top = i;
    if (top >= 0 && values[i] < values[i - 1] && values[i] <= values[i + 1]) { bottom = i; break; }
  }
  if (top < 0 && values[1] < values[0]) return undefined;
  if (top < 0 || bottom < 0) return undefined;
  const root = (mu, low, high) => { for (let i = 0; i < 60; i++) { const mid = (low + high) / 2; if (at(Math.exp(mid)).mu < mu) low = mid; else high = mid; } return at(Math.exp((low + high) / 2)); };
  let low = values[bottom], high = values[top], thin, dense;
  for (let i = 0; i < 50; i++) {
    const mu = (low + high) / 2;
    thin = root(mu, -4000, Math.log(grid[top])); dense = root(mu, Math.log(grid[bottom]), Math.log(.985));
    if (model.pressure(dense.p, dense.s) > model.pressure(thin.p, thin.s)) high = mu; else low = mu;
  }
  return { thin, dense, mu: (low + high) / 2, muSalt, thinLimit: at(grid[top]), at, root };
}

// Chains in a slit of a lattice: self-consistent field of Scheutjens and Fleer with the same local interactions.
// The two polymers are mirror images and the walls treat them alike, so the electric potential is zero everywhere.
// stick is the energy gain (kT) of a segment that touches a wall.
export function coacervateFilm(model, { layers, stick = 0, thin, start }) {
  const { length } = model, { p: bulk, s: saltBulk } = thin;
  const base = model.polymerPush(bulk, saltBulk), muSalt = model.salt(bulk, saltBulk), wall = z => (z === 0 ? stick : 0) + (z === layers - 1 ? stick : 0);
  const p = new Float64Array(layers), s = new Float64Array(layers);
  function chains(u) {
    const g = u.map(value => Math.exp(-value)), forward = [g];
    for (let n = 1; n < length; n++) {
      const last = forward[n - 1], next = new Float64Array(layers);
      for (let z = 0; z < layers; z++) next[z] = g[z] * (4 * last[z] + (z ? last[z - 1] : 0) + (z < layers - 1 ? last[z + 1] : 0)) / 6;
      forward.push(next);
    }
    for (let z = 0; z < layers; z++) { let sum = 0; for (let n = 0; n < length; n++) sum += forward[n][z] * forward[length - 1 - n][z]; p[z] = bulk / length * sum / g[z]; }
  }
  const map = u => {
    chains(u);
    const next = new Float64Array(layers);
    for (let z = 0; z < layers; z++) {
      if (!(p[z] < .985)) return undefined;
      s[z] = model.saltAt(p[z], muSalt);
      next[z] = model.polymerPush(p[z], s[z]) - base - wall(z);
    }
    return next;
  };
  // An earlier field may overfill the slit at a new concentration. Weaken it until the segments fit.
  let first = start ?? new Float64Array(layers);
  for (let i = 0; i < 60 && !map(first); i++) first = first.map(value => .93 * value);
  let state = fixedPoint(map, first, { mix: .1, depth: 5, tolerance: 1e-7, limit: 200, largest: .1 });
  for (let round = 0; round < 6 && !state.converged; round++) {
    const slide = fixedPoint(map, round ? state.x : first, { mix: .05, depth: 1, tolerance: 1e-7, limit: 300 * (round + 1), largest: .05 });
    state = slide.converged ? slide : fixedPoint(map, slide.x, { mix: .08, depth: 5, tolerance: 1e-7, limit: 150, largest: .1 });
  }
  map(state.x);
  const muChain = (Math.log(bulk) + 1) / length + base;
  let omega = 0, amount = 0;
  for (let z = 0; z < layers; z++) {
    amount += p[z];
    omega += p[z] * Math.log(bulk) / length - p[z] * state.x[z] + model.excess(p[z], s[z]) + s[z] * Math.log(s[z]) - muChain * p[z] - muSalt * s[z] - wall(z) * p[z];
  }
  return { ...state, p: Array.from(p), s: Array.from(s), amount, omega };
}
