// Many equations of state behind one interface, for pure fluids and binary mixtures.
// Temperatures in K, pressures in bar, densities in mol/cm³, molar volumes in cm³/mol.
import { saftConstants } from "./saft-models.js";
import { equationFluids } from "./equation-data.js";

export const R = 83.14462618; // bar cm³/(mol K)

// Every simple equation is a repulsion plus an attraction. With y = bρ and A = a/(bRT),
// the residual Helmholtz energy over RT is room(y) − A·pull(y), and Z = 1 + y·room′ − A·y·pull′.
export const rooms = {
  vanDerWaals: { name: "Van der Waals room, 1/(1 − bρ)", max: 1, f: y => -Math.log(1 - y), d: y => 1 / (1 - y) },
  spheres: { name: "Hard spheres (Carnahan–Starling)", max: 2.9, f: y => { const e = y / 4; return e * (4 - 3 * e) / (1 - e) ** 2; },
    d: y => { const e = y / 4; return (1 - e / 2) / (1 - e) ** 3; } }
};
const q = Math.SQRT2;
export const pulls = {
  vanDerWaals: { name: "Every neighbor counts, a/v²", f: y => y, d: () => 1 },
  redlichKwong: { name: "Neighbors saturate, a/[v(v + b)]", f: y => Math.log(1 + y), d: y => 1 / (1 + y) },
  pengRobinson: { name: "Neighbors saturate, a/(v² + 2bv − b²)", f: y => Math.log((1 + (1 + q) * y) / (1 + (1 - q) * y)) / (2 * q),
    d: y => 1 / (1 + 2 * y - y * y) }
};
// Fading of the attraction with t = T/Tc.
export const fadings = {
  none: { name: "Constant attraction" },
  root: { name: "Fades as 1/√T", alpha: t => 1 / Math.sqrt(t) },
  shape: { name: "Fades at a rate set by the substance (ω)", kappa: true }
};

// y at the critical point, A there, and Zc, from the vanishing first and second derivatives of the pressure.
const criticalCache = new Map();
export function criticalConstants(room, pull) {
  const key = `${room}|${pull}`;
  if (!criticalCache.has(key)) {
    const g = part => y => y * y * part.d(y);
    const r = g(rooms[room]), w = g(pulls[pull]);
    const h = 1e-4, first = (f, y) => (f(y + h) - f(y - h)) / (2 * h), second = (f, y) => (f(y + h) - 2 * f(y) + f(y - h)) / (h * h);
    // P/RT ∝ y + r(y) − A w(y); A from the first derivative, y from the second.
    const strength = y => (1 + first(r, y)) / first(w, y);
    let low = .02, high = .02;
    const bend = y => second(r, y) - strength(y) * second(w, y);
    while (bend(high) < 0) high += .01;
    for (let i = 0; i < 50; i++) { const middle = (low + high) / 2; if (bend(middle) < 0) low = middle; else high = middle; }
    const y = (low + high) / 2, A = strength(y);
    criticalCache.set(key, { y, A, z: 1 + (r(y) - A * w(y)) / y });
  }
  return criticalCache.get(key);
}

const published = {
  soave: w => .48 + 1.574 * w - .176 * w * w,
  pengRobinson: w => .37464 + 1.54226 * w - .26992 * w * w
};
export const equations = {
  "van-der-waals": { name: "Van der Waals", year: 1873, room: "vanDerWaals", pull: "vanDerWaals", fading: "none" },
  "redlich-kwong": { name: "Redlich–Kwong", year: 1949, room: "vanDerWaals", pull: "redlichKwong", fading: "root" },
  "spheres-van-der-waals": { name: "Hard spheres + constant attraction", year: 1969, room: "spheres", pull: "vanDerWaals", fading: "none" },
  soave: { name: "Soave–Redlich–Kwong", year: 1972, room: "vanDerWaals", pull: "redlichKwong", fading: "shape", kappa: published.soave },
  "peng-robinson": { name: "Peng–Robinson", year: 1976, room: "vanDerWaals", pull: "pengRobinson", fading: "shape", kappa: published.pengRobinson },
  "peng-robinson-shifted": { name: "Peng–Robinson, volume corrected", year: 1982, room: "vanDerWaals", pull: "pengRobinson", fading: "shape", kappa: published.pengRobinson, shifted: true },
  "spheres-soave": { name: "Hard spheres + fading attraction", year: null, room: "spheres", pull: "redlichKwong", fading: "shape" },
  "pc-saft": { name: "PC-SAFT", year: 2001, saft: true }
};
// The volume correction leaves every phase equilibrium as it was, so it is left out for mixtures.
export const mixtureEquations = Object.keys(equations).filter(key => key !== "peng-robinson-shifted");

const slopeCache = new Map();
// Rate of fading that gives the vapor pressure stated by the acentric factor, P/Pc = 10^(−1−ω) at T = 0.7 Tc.
function fittedKappa(equation, fluid) {
  const key = `${equation.room}|${equation.pull}|${fluid.omega}`;
  if (!slopeCache.has(key)) {
    let low = -.5, high = 4;
    for (let i = 0; i < 40; i++) {
      const middle = (low + high) / 2;
      const found = saturation(makeModel({ ...equation, kappa: () => middle }, [fluid]), .7 * fluid.tc);
      if (!found || found.pressure < fluid.pc * 10 ** (-1 - fluid.omega)) high = middle; else low = middle;
    }
    slopeCache.set(key, (low + high) / 2);
  }
  return slopeCache.get(key);
}
export const kappaOf = (equation, fluid) => equation.kappa ? equation.kappa(fluid.omega) : fittedKappa(equation, fluid);

function simpleModel(equation, fluids, kij) {
  const room = rooms[equation.room], pull = pulls[equation.pull], critical = criticalConstants(equation.room, equation.pull);
  const b = fluids.map(fluid => critical.y * critical.z * R * fluid.tc / fluid.pc);
  const kappas = fluids.map(fluid => equation.fading === "shape" ? kappaOf(equation, fluid) : 0);
  const a = temperature => fluids.map((fluid, i) => {
    const t = temperature / fluid.tc;
    const alpha = equation.fading === "shape" ? Math.max(0, 1 + kappas[i] * (1 - Math.sqrt(t))) ** 2 : (fadings[equation.fading].alpha?.(t) ?? 1);
    return critical.A * b[i] * R * fluid.tc * alpha;
  });
  return {
    b,
    at(temperature) {
      const pure = a(temperature), rt = R * temperature;
      const cross = pure.map((left, i) => pure.map((right, j) => Math.sqrt(left * right) * (i === j ? 1 : 1 - kij)));
      const mix = x => {
        const sums = cross.map(row => row.reduce((sum, value, j) => sum + x[j] * value, 0));
        return { sums, a: sums.reduce((sum, value, i) => sum + x[i] * value, 0), b: b.reduce((sum, value, i) => sum + x[i] * value, 0) };
      };
      return x => {
        const m = mix(x), A = m.a / (m.b * rt);
        return {
          max: room.max / m.b,
          pressure: density => { const y = m.b * density; return rt * density * (1 + y * room.d(y) - A * y * pull.d(y)); },
          // Logarithm of the fugacity coefficients.
          // A pressure that is already known gives Z more precisely than the density does.
          lnPhi: (density, known) => {
            const y = m.b * density, z = known ? known / (rt * density) : 1 + y * room.d(y) - A * y * pull.d(y);
            return b.map((bi, i) => {
              const share = bi / m.b;
              return room.f(y) + share * y * room.d(y) - A * (2 * m.sums[i] / m.a - share) * pull.f(y) - A * share * y * pull.d(y) - Math.log(z);
            });
          }
        };
      };
    }
  };
}

const { A: first, B: second } = saftConstants;
// Residual Helmholtz energy over RT of n molecules in volume V (Å³), with one donor and one acceptor on each bonding species.
function saftEnergy(fluids, temperature, kij, diameters, pairs, n, V) {
  let total = 0, m = 0;
  const z = [0, 0, 0, 0];
  for (let i = 0; i < n.length; i++) {
    total += n[i]; m += n[i] * fluids[i].m;
    for (let k = 0; k < 4; k++) z[k] += Math.PI / 6 * n[i] / V * fluids[i].m * diameters[i] ** k;
  }
  const mean = m / total, eta = z[3], open = 1 - eta;
  const contact = d => 1 / open + 3 * d * z[2] / open ** 2 + 2 * (d * z[2]) ** 2 / open ** 3;
  let energy = m / z[0] * (3 * z[1] * z[2] / open + z[2] ** 3 / (eta * open ** 2) + (z[2] ** 3 / eta ** 2 - z[0]) * Math.log(open));
  let one = 0, two = 0;
  for (let i = 0; i < n.length; i++) {
    energy -= n[i] * (fluids[i].m - 1) * Math.log(contact(diameters[i] / 2));
    for (let j = 0; j < n.length; j++) { one += n[i] * n[j] * pairs[i][j].one; two += n[i] * n[j] * pairs[i][j].two; }
  }
  const c1 = (mean - 1) / mean, c2 = c1 * (mean - 2) / mean;
  let i1 = 0, i2 = 0;
  for (let i = 6; i >= 0; i--) {
    i1 = i1 * eta + first[0][i] + c1 * first[1][i] + c2 * first[2][i];
    i2 = i2 * eta + second[0][i] + c1 * second[1][i] + c2 * second[2][i];
  }
  const c = 1 / (1 + mean * (8 * eta - 2 * eta ** 2) / open ** 4
    + (1 - mean) * (20 * eta - 27 * eta ** 2 + 12 * eta ** 3 - 2 * eta ** 4) / (open * (2 - eta)) ** 2);
  energy -= Math.PI / V * (2 * i1 * one + mean * c * i2 * two);
  if (fluids.some(fluid => fluid.bond)) {
    const strength = pairs.map((row, i) => row.map((pair, j) =>
      pair.bond ? n[j] * contact(diameters[i] * diameters[j] / (diameters[i] + diameters[j])) * pair.bond / V : 0));
    // Free share of a site, exact for one bonding species and iterated for two.
    const alone = i => 2 / (1 + Math.sqrt(1 + 4 * strength[i][i]));
    const free = fluids.map((fluid, i) => fluid.bond ? alone(i) : 1);
    if (fluids.filter(fluid => fluid.bond).length > 1) {
      for (let step = 0; step < 200; step++) {
        let change = 0;
        for (let i = 0; i < n.length; i++) {
          // Solve the quadratic of species i while the others are held.
          const others = 1 + strength[i].reduce((sum, value, j) => j === i ? sum : sum + free[j] * value, 0);
          const next = 2 / (others + Math.sqrt(others * others + 4 * strength[i][i]));
          change = Math.max(change, Math.abs(next / free[i] - 1));
          free[i] = next;
        }
        if (change < 1e-14) break;
      }
    }
    n.forEach((count, i) => { if (fluids[i].bond) energy += 2 * count * (Math.log(free[i]) - free[i] / 2 + .5); });
  }
  return energy;
}

const perMole = .602214076; // molecules per Å³ for one mol per cm³

function saftModel(fluids, kij) {
  const chains = fluids.map(fluid => fluid.saft);
  return {
    at(temperature) {
      const diameters = chains.map(({ sigma, epsilon }) => sigma * (1 - .12 * Math.exp(-3 * epsilon / temperature)));
      const pairs = chains.map((left, i) => chains.map((right, j) => {
        const sigma = (left.sigma + right.sigma) / 2;
        const depth = Math.sqrt(left.epsilon * right.epsilon) * (i === j ? 1 : 1 - kij) / temperature;
        const one = left.m * right.m * depth * sigma ** 3;
        const bond = left.bond && right.bond
          ? Math.sqrt(left.kappa * right.kappa) * (Math.sqrt(left.sigma * right.sigma) / sigma) ** 3 * sigma ** 3 * Math.expm1((left.bond + right.bond) / 2 / temperature) : 0;
        return { one, two: one * depth, bond };
      }));
      const energy = (n, V) => saftEnergy(chains, temperature, kij, diameters, pairs, n, V);
      return x => {
        const cubes = Math.PI / 6 * x.reduce((sum, value, i) => sum + value * chains[i].m * diameters[i] ** 3, 0);
        const h = 1e-5;
        const compress = V => 1 - V * (energy(x, V * (1 + h)) - energy(x, V * (1 - h))) / (2 * h * V);
        return {
          max: .7 / cubes / perMole,
          pressure: density => R * temperature * density * compress(1 / (density * perMole)),
          lnPhi: (density, known) => {
            const V = 1 / (density * perMole), z = known ? known / (R * temperature * density) : compress(V);
            return x.map((_, i) => {
              // One-sided near an absent species, so that amounts stay positive.
              const step = 1e-5, shifted = change => energy(x.map((value, j) => j === i ? value + change : value), V);
              const slope = x[i] > step ? (shifted(step) - shifted(-step)) / (2 * step)
                : (4 * shifted(step) - 3 * shifted(0) - shifted(2 * step)) / (2 * step);
              return slope - Math.log(z);
            });
          }
        };
      };
    }
  };
}

export function makeModel(equation, fluids, kij = 0) {
  const chosen = typeof equation === "string" ? equations[equation] : equation;
  const model = chosen.saft ? saftModel(fluids, kij) : simpleModel(chosen, fluids, kij);
  // Volume to subtract, fixed by one known liquid volume near 0.7 Tc.
  const shift = chosen.shifted ? 1 / saturation(model, fluids[0].point[0]).liquid - fluids[0].point[1] : 0;
  return { ...model, fluids, shift };
}

const points = 160;
const grid = Array.from({ length: points }, (_, i) => ((i + 1) / (points + 1)) ** 1.6);

function solve(phase, target, low, high) {
  // Pressure rises from low to high. Regula falsi with bisection safeguards.
  let below = phase.pressure(low) - target, above = phase.pressure(high) - target;
  for (let i = 0; i < 80 && high - low > 1e-13 * high; i++) {
    let middle = i % 3 === 2 || !(above > below) ? (low + high) / 2 : low - below * (high - low) / (above - below);
    if (!(middle > low && middle < high)) middle = (low + high) / 2;
    const value = phase.pressure(middle) - target;
    if (Math.abs(value) < 1e-11 * Math.max(target, 1e-3)) return middle;
    if (value < 0) { low = middle; below = value; } else { high = middle; above = value; }
  }
  return (low + high) / 2;
}

// Density of the thinnest uniform fluid at this pressure, or the highest pressure that a gas-like state can bear.
function gasRoot(phase, target) {
  let previous = 0, reached = 0;
  for (const share of grid) {
    const density = share * phase.max, pressure = phase.pressure(density);
    if (pressure >= target) return { density: solve(phase, target, previous || 1e-12 * phase.max, density) };
    if (pressure < reached) return { limit: reached };
    previous = density; reached = pressure;
  }
  return { limit: reached };
}
// Density of the densest uniform fluid at this pressure, or the lowest pressure that a liquid-like state can bear.
function liquidRoot(phase, target) {
  let previous = phase.max * .99999, reached = Infinity;
  for (let i = points - 1; i >= 0; i--) {
    const density = grid[i] * phase.max, pressure = phase.pressure(density);
    if (pressure <= target) return { density: solve(phase, target, density, previous) };
    if (pressure > reached) return { limit: reached };
    previous = density; reached = pressure;
  }
  return { limit: reached };
}

// Vapor pressure and coexisting densities of a pure fluid. Undefined where the equation has one phase only.
export function saturation(model, temperature) {
  const phase = model.at(temperature)([1]);
  const values = grid.map(share => phase.pressure(share * phase.max));
  const top = values.findIndex((value, i) => values[i + 1] < value);
  if (top < 0 || top >= points - 2) return undefined;
  let bottom = top + 1;
  while (bottom < points - 1 && values[bottom + 1] < values[bottom]) bottom++;
  if (bottom >= points - 1) return undefined;
  const highest = values[top], lowest = Math.max(0, values[bottom]);
  let low = lowest, high = highest, pressure = lowest > 0 ? (low + high) / 2 : .5 * high, gas, liquid;
  for (let i = 0; i < 200; i++) {
    gas = solve(phase, pressure, 1e-14 * phase.max, grid[top] * phase.max);
    liquid = solve(phase, pressure, grid[bottom] * phase.max, phase.max * .99999);
    const difference = phase.lnPhi(liquid, pressure)[0] - phase.lnPhi(gas, pressure)[0];
    if (difference > 0) low = pressure; else high = pressure;
    if (Math.abs(difference) < 1e-10) break;
    let next = pressure * Math.exp(difference);
    if (!(next > low && next < high)) next = low > 0 ? (low + high) / 2 : high / 10;
    pressure = next;
  }
  const shift = model.shift ?? 0;
  return { pressure, gas: 1 / (1 / gas - shift), liquid: 1 / (1 / liquid - shift) };
}

export const compressibility = (model, temperature, pressure) => {
  const phase = model.at(temperature)([1]), found = gasRoot(phase, pressure);
  return found.density ? pressure / (R * temperature * found.density) : undefined;
};

// Pressure of a pure fluid filled to a known overall density (mol/cm³), with a boundary between phases if there is one.
export function filled(model, temperature, density) {
  const pair = saturation(model, temperature);
  if (pair && density > pair.gas && density < pair.liquid) {
    // Volume share of the liquid.
    return { pressure: pair.pressure, liquid: (density - pair.gas) / (pair.liquid - pair.gas), twoPhase: true };
  }
  const phase = model.at(temperature)([1]), inner = 1 / (1 / density + model.shift);
  return { pressure: inner < phase.max ? phase.pressure(inner) : Infinity, liquid: pair && density >= pair.liquid ? 1 : 0, twoPhase: false };
}

export const wilson = (fluid, temperature, pressure) =>
  fluid.pc / pressure * Math.exp(5.373 * (1 + fluid.omega) * (1 - fluid.tc / temperature));

// First bubble over a liquid of composition x (first species) at a temperature. Undefined if the search ends in one phase.
export function bubble(model, temperature, x, start) {
  const at = model.at(temperature), liquidMix = [x, 1 - x], liquid = at(liquidMix);
  let pressure = start?.pressure ?? liquidMix.reduce((sum, value, i) => sum + value * wilson(model.fluids[i], temperature, 1), 0);
  let y = start?.y ?? x * wilson(model.fluids[0], temperature, pressure);
  y = Math.min(1, Math.max(0, y));
  for (let i = 0; i < 300; i++) {
    const dense = liquidRoot(liquid, pressure);
    if (!dense.density) { if (i > 60) return undefined; pressure = Math.max(pressure, dense.limit) * 1.02 + 1e-9; continue; }
    const vapor = at([y, 1 - y]), thin = gasRoot(vapor, pressure);
    if (!thin.density) { if (i > 60) return undefined; pressure = thin.limit * .98; continue; }
    const top = liquid.lnPhi(dense.density, pressure), bottom = vapor.lnPhi(thin.density, pressure);
    const shares = liquidMix.map((value, j) => value * Math.exp(top[j] - bottom[j]));
    const sum = shares[0] + shares[1];
    if (Math.abs(thin.density / dense.density - 1) < .02) return undefined;
    const next = shares[0] / sum;
    if (Math.abs(sum - 1) < 1e-7 && Math.abs(next - y) < 1e-7) return { x, y: next, pressure, temperature, liquid: dense.density, vapor: thin.density };
    y = next;
    pressure *= Math.min(1.5, Math.max(.6, sum));
  }
  return undefined;
}

// Pressures and compositions along one temperature, from the second species toward the first.
export function isotherm(model, temperature, steps = 24) {
  const curve = [];
  let last;
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    // Carry the volatilities forward from the previous composition.
    const start = last && { pressure: last.pressure, y: last.x > 0 && last.x < 1
      ? x * last.y / last.x / (x * last.y / last.x + (1 - x) * (1 - last.y) / (1 - last.x)) : undefined };
    const next = bubble(model, temperature, x, start?.y === undefined ? undefined : start) ?? bubble(model, temperature, x);
    if (!next) { if (last) break; continue; }
    curve.push(next);
    last = next;
  }
  return curve;
}

// Split of a feed z at temperature and pressure. The vapor share may leave 0…1 during the search, which finds the edge of the region.
export function drum(model, temperature, pressure, z) {
  const feed = [z, 1 - z], at = model.at(temperature);
  let k = model.fluids.map(fluid => wilson(fluid, temperature, pressure)), result;
  for (let i = 0; i < 1000; i++) {
    const [one, two] = k.map(value => value - 1);
    if (one * two >= 0) {
      // No split is possible with these ratios. Move them apart once, then give up.
      if (i > 40) break;
      k = one > 0 ? [k[0], .9 / 1.1 * Math.min(1, 1 / k[1]) ] : [1.2 * Math.max(1, 1 / k[0]), k[1]];
      continue;
    }
    const vapor = -(feed[0] * one + feed[1] * two) / (one * two);
    const x = [(1 - k[1]) / (k[0] - k[1])]; x.push(1 - x[0]);
    const y = x.map((value, j) => value * k[j]);
    const liquidPhase = at(x), vaporPhase = at(y);
    const dense = liquidRoot(liquidPhase, pressure), thin = gasRoot(vaporPhase, pressure);
    if (!dense.density || !thin.density) return { state: dense.density ? "liquid" : "vapor", vapor: dense.density ? 0 : 1 };
    const top = liquidPhase.lnPhi(dense.density, pressure), bottom = vaporPhase.lnPhi(thin.density, pressure);
    const next = top.map((value, j) => Math.exp(value - bottom[j]));
    const change = Math.max(...next.map((value, j) => Math.abs(Math.log(value / k[j]))));
    k = next;
    result = { x: x[0], y: y[0], vapor, k, liquidDensity: dense.density, vaporDensity: thin.density };
    if (Math.abs(thin.density / dense.density - 1) < .02) return { state: "one phase", vapor: undefined };
    if (change < 1e-9) break;
  }
  if (!result) return { state: "one phase", vapor: undefined };
  if (result.vapor <= 0) return { state: "liquid", vapor: 0 };
  if (result.vapor >= 1) return { state: "vapor", vapor: 1 };
  return { state: "both", ...result };
}

export const fluidOf = key => equationFluids[key];
