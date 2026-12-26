import { boltzmann, gasConstant, planck } from "./gas-models.js";
import { entropy } from "./thermal-models.js";
import { randomSource } from "./transport-models.js";

// ---- Shapes of a probability distribution ----
const dotProduct = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const normalized = weights => { const total = weights.reduce((a, b) => a + b, 0); return weights.map(w => w / total); };

// Flattest distribution on the states 0..count-1 with a given mean and, if requested, a given spread.
export function flattest({ count = 9, mean, spread } = {}) {
  const states = Array.from({ length: count }, (_, i) => i), center = (count - 1) / 2;
  if (mean === undefined) return states.map(() => 1 / count);
  let a = 0, b = 0;
  const shape = (a, b) => { const logs = states.map(i => a * (i - center) + b * (i - center) ** 2), top = Math.max(...logs); return normalized(logs.map(l => Math.exp(l - top))); };
  const target = [mean - center, spread === undefined ? 0 : spread ** 2 + (mean - center) ** 2];
  const f = states.map(i => i - center), g = f.map(v => v * v);
  // Newton steps on the convex dual, shortened whenever the dual does not fall.
  const dual = (a, b) => { const logs = f.map((v, i) => a * v + b * g[i]), top = Math.max(...logs); return top + Math.log(logs.reduce((s, l) => s + Math.exp(l - top), 0)) - a * target[0] - b * target[1]; };
  for (let n = 0; n < 200; n++) {
    const p = shape(a, b), mf = dotProduct(p, f), mg = dotProduct(p, g);
    const vff = dotProduct(p, f.map(v => v * v)) - mf ** 2, r = [target[0] - mf, target[1] - mg];
    let step;
    if (spread === undefined) { if (Math.abs(r[0]) < 1e-12) break; step = [r[0] / vff, 0]; }
    else {
      if (Math.abs(r[0]) + Math.abs(r[1]) < 1e-12) break;
      const vgg = dotProduct(p, g.map(v => v * v)) - mg ** 2, vfg = dotProduct(p, f.map((v, i) => v * g[i])) - mf * mg, det = vff * vgg - vfg ** 2;
      step = [(vgg * r[0] - vfg * r[1]) / det, (vff * r[1] - vfg * r[0]) / det];
    }
    let scale = 1;
    const now = dual(a, b);
    while (scale > 1e-9 && !(dual(a + scale * step[0], b + scale * step[1]) <= now + 1e-14)) scale /= 2;
    a += scale * step[0]; b += scale * step[1];
  }
  return shape(a, b);
}
// A change of shape that keeps the total and the chosen averages. Returned at the largest size that keeps p positive.
export function deformation(p, kind, constraints) {
  const count = p.length, states = p.map((_, i) => i);
  const random = randomSource(typeof kind === "number" ? kind : 1);
  // Relative changes g, weighted by p, so that rare states do not limit the bend.
  const inner = (a, b) => p.reduce((sum, weight, i) => sum + weight * a[i] * b[i], 0);
  const without = (g, basis) => basis.reduce((rest, e) => { const c = inner(rest, e); return rest.map((value, i) => value - c * e[i]); }, g);
  const basis = [];
  for (const power of [0, 1, 2].slice(0, constraints + 1)) {
    const u = without(states.map(i => i ** power), [...basis, ...basis]), size = Math.sqrt(inner(u, u));
    basis.push(u.map(value => value / size));
  }
  const bend = without(states.map(i => kind === "comb" ? (-1) ** i : kind === "camps" ? Math.abs(i - (count - 1) / 2) : random() - .5), [...basis, ...basis]);
  const v = bend.map((value, i) => value * p[i]);
  const reach = sign => Math.min(...v.map((value, i) => sign * value < 0 ? p[i] / Math.abs(value) : Infinity));
  return { up: v.map(value => value * reach(1)), down: v.map(value => value * reach(-1)) };
}
export const deformed = (p, { up, down }, amount) => p.map((value, i) => Math.max(0, value + Math.abs(amount) * (amount >= 0 ? up[i] : -down[i])));

// Blind chance acting on a crowd. rule: "free" redraws one unit, "share" splits the quanta of a pair, "collide" turns a pair of velocities.
export function crowd({ rule, start, events, units = 2000, seed = 5 }) {
  const random = randomSource(seed), camps = start === "camps", states = 9;
  const v = Array.from({ length: units }, (_, i) => rule === "collide" ? (camps ? (i % 2 ? 1.4 : -1.4) : (i % 10 ? 0 : (i % 20 ? 1 : -1) * 4.47)) : rule === "share" ? (camps ? (i % 2 ? 6 : 0) : 3) : (camps ? (i % 2 ? 8 : 0) : 3));
  const bins = rule === "free" ? states : 16, bin = value => rule === "collide" ? Math.min(bins - 1, Math.max(0, Math.floor((value + 4.8) / .6))) : Math.min(bins - 1, value);
  const counts = Array(bins).fill(0);
  for (const value of v) counts[bin(value)]++;
  const measure = () => entropy(counts.map(c => c / units)), history = [[0, measure()]], every = Math.max(1, Math.round(events * units / 60));
  const total = Math.round(events * units);
  for (let n = 1; n <= total; n++) {
    const i = Math.floor(random() * units);
    if (rule === "free") { counts[bin(v[i])]--; v[i] = Math.floor(random() * states); counts[bin(v[i])]++; }
    else {
      let j = Math.floor(random() * (units - 1)); if (j >= i) j++;
      counts[bin(v[i])]--; counts[bin(v[j])]--;
      if (rule === "share") { const sum = v[i] + v[j]; v[i] = Math.floor(random() * (sum + 1)); v[j] = sum - v[i]; }
      else { const angle = 2 * Math.PI * random(), c = Math.cos(angle), s = Math.sin(angle), a = v[i], b = v[j]; v[i] = c * a + s * b; v[j] = c * b - s * a; }
      counts[bin(v[i])]++; counts[bin(v[j])]++;
    }
    if (n % every === 0 || n === total) history.push([n / units, measure()]);
  }
  // Average kept by the rule fixes the flattest distribution.
  const square = v.reduce((sum, value) => sum + value ** 2, 0) / units;
  const erf = x => { let sum = 0; const m = 200; for (let k = 0; k < m; k++) sum += Math.exp(-(((k + .5) / m * x) ** 2)); return 2 / Math.sqrt(Math.PI) * sum * x / m; };
  const expected = rule === "free" ? Array(states).fill(1 / states)
    : rule === "share" ? Array.from({ length: bins }, (_, i) => i < bins - 1 ? .25 * .75 ** i : .75 ** i)
      : normalized(Array.from({ length: bins }, (_, i) => { const z = x => x / Math.sqrt(2 * square); return erf(z(-4.8 + .6 * (i + 1))) - erf(z(-4.8 + .6 * i)); }));
  return { shares: counts.map(c => c / units), expected, history, limit: entropy(expected), square, mean: v.reduce((a, b) => a + b, 0) / units, position: i => rule === "collide" ? -4.5 + .6 * i : i };
}

// ---- Heat capacity of crystals, J/(mol K) ----
// Copper: Furukawa, Saba and Reilly, NSRDS-NBS 18 (1968). Diamond: Weber's values as used by Einstein in 1907, in cal/(mol K).
export const crystals = {
  copper: { name: "Copper, 1 to 300 K", data: [[1, .000743], [2, .00177], [3, .00337], [4, .00582], [5, .00943], [6, .0145], [8, .0301], [10, .0555], [12, .0936], [15, .184], [20, .462], [25, .963], [30, 1.693], [35, 2.638], [40, 3.74], [50, 6.154], [60, 8.595], [70, 10.86], [80, 12.85], [90, 14.56], [100, 16.01], [120, 18.25], [150, 20.51], [200, 22.63], [250, 23.78], [300, 24.46]] },
  diamond: { name: "Diamond, as Einstein had it", data: [[222.4, .762], [262.4, 1.146], [283.7, 1.354], [306.4, 1.582], [331.3, 1.838], [358.5, 2.118], [413, 2.661], [479.2, 3.28], [520, 3.631], [879.7, 5.29], [1079.7, 5.387], [1258, 5.507]].map(([t, c]) => [t, 4.184 * c]) }
};
export const einsteinHeat = (t, theta) => { const x = theta / t; return x > 700 ? 0 : 3 * gasConstant * (x / 2 / Math.sinh(x / 2)) ** 2; };
export function debyeHeat(t, theta) {
  const top = theta / t, end = Math.min(top, 60), n = 400;
  let sum = 0;
  for (let i = 0; i < n; i++) { const x = (i + .5) / n * end; sum += x ** 4 / (4 * Math.sinh(x / 2) ** 2); }
  return 9 * gasConstant * sum * end / n / top ** 3;
}
export const electronShare = .000695;
export const crystalModels = {
  classical: { name: "Every atom takes 3R", heat: () => 3 * gasConstant },
  einstein: { name: "Atoms vibrate alone, one frequency", heat: einsteinHeat },
  debye: { name: "Atoms vibrate together, as waves", heat: debyeHeat },
  metal: { name: "Waves plus free electrons", heat: (t, theta) => debyeHeat(t, theta) + electronShare * t }
};
export const misfit = (model, theta, data) => Math.sqrt(data.reduce((sum, [t, c]) => sum + Math.log(Math.max(1e-30, crystalModels[model].heat(t, theta)) / c) ** 2, 0) / data.length);
export function bestTheta(score, low, high) {
  const grid = Array.from({ length: 80 }, (_, i) => low * (high / low) ** (i / 79)), scores = grid.map(score), k = scores.indexOf(Math.min(...scores));
  let a = grid[Math.max(0, k - 1)], b = grid[Math.min(79, k + 1)];
  for (let i = 0; i < 40; i++) { const c = a + (b - a) * .382, d = a + (b - a) * .618; if (score(c) < score(d)) b = d; else a = c; }
  return (a + b) / 2;
}

// ---- Two stories for one curve ----
export const stories = {
  switch: { name: "A: a switch with two positions", heat: (t, gap) => { const x = gap / t; return x > 700 ? 0 : (x / 2 / Math.cosh(x / 2)) ** 2; } },
  ladder: { name: "B: a ladder with equal steps", heat: (t, gap) => { const x = gap / t; return x > 700 ? 0 : (x / 2 / Math.sinh(x / 2)) ** 2; } },
  crowd: { name: "C: a switch with three upper positions", heat: (t, gap) => { const x = gap / t, w = 3 * Math.exp(-x); return x * x * w / (1 + w) ** 2; } }
};
export function blindSample(sample, hottest) {
  const random = randomSource(1009 * sample + 17), keys = Object.keys(stories), truth = keys[Math.floor(random() * 3)], gap = 280 + 80 * random();
  const all = Array.from({ length: 28 }, (_, i) => {
    const t = 40 * (600 / 40) ** (i / 27), noise = Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
    return [t, stories[truth].heat(t, gap) + .012 * noise];
  });
  return { truth, gap, data: all.filter(([t]) => t <= hottest) };
}
export const storyMisfit = (story, gap, data) => Math.sqrt(data.reduce((sum, [t, c]) => sum + ((stories[story].heat(t, gap) - c) / .012) ** 2, 0) / data.length);

// ---- A chain that is pulled ----
// Links point along or against the pull. force is force times link length over kT.
export function pulledChain(links, force) {
  const forward = 1 / (1 + Math.exp(-2 * force)), logs = [0];
  for (let k = 0; k < links; k++) logs.push(logs[k] + Math.log((links - k) / (k + 1)));
  const weights = normalized(logs.map((l, k) => Math.exp(l - links * Math.LN2 + force * (2 * k - links) - links * Math.log(Math.cosh(force)))));
  return { weights, extension: Math.tanh(force), entropy: -(forward * Math.log(forward) + (1 - forward) * Math.log(1 - forward)) };
}

// ---- A sorting demon ----
export function demon({ units, error, memory, temperature = 300 }) {
  const h = p => p <= 0 || p >= 1 ? 0 : -p * Math.log(p) - (1 - p) * Math.log(1 - p), kt = boltzmann * temperature;
  const gain = units * (Math.LN2 - h(error)), erased = Math.max(0, units - memory);
  return { gain, erased, cost: erased * Math.LN2, stored: Math.min(units, memory), kt, net: gain - erased * Math.LN2, right: 1 - error };
}

// ---- Light ----
const c = 299792458, stefan = 2 * Math.PI ** 5 * boltzmann ** 4 / (15 * planck ** 3 * c ** 2);
export const radiatedPower = temperature => stefan * temperature ** 4;
// Power per area and per micrometer of wavelength; micrometers in, W/(m² µm) out.
export const planckLight = (micrometers, temperature) => {
  const l = micrometers * 1e-6, x = planck * c / (l * boltzmann * temperature);
  return x > 700 ? 0 : 2 * Math.PI * planck * c ** 2 / l ** 5 / Math.expm1(x) * 1e-6;
};
export const classicalLight = (micrometers, temperature) => 2 * Math.PI * c * boltzmann * temperature / (micrometers * 1e-6) ** 4 * 1e-6;
export const peakWavelength = temperature => 2897.771955 / temperature;
export function visibleShare(temperature) {
  let sum = 0;
  for (let i = 0; i < 200; i++) sum += planckLight(.38 + .37 * (i + .5) / 200, temperature) * .37 / 200;
  return sum / radiatedPower(temperature);
}
// A planet with one layer of air that passes sunlight and absorbs a share of the heat radiation.
export function planet({ distance, albedo, absorption }) {
  const absorbed = 1361 / distance ** 2 * (1 - albedo) / 4, bare = (absorbed / stefan) ** .25;
  return { absorbed, bare, surface: bare * (2 / (2 - absorption)) ** .25 };
}
