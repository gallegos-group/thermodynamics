import { fixedPoint } from "./anderson.js";

// Sine transform pair for radial functions sampled at r = (i+1) dr, built on a complex fast Fourier transform.
const plan = size => {
  const n = 2 * (size + 1), cos = new Float64Array(n / 2), sin = new Float64Array(n / 2), order = new Uint32Array(n), bits = Math.log2(n);
  for (let i = 0; i < n / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / n); sin[i] = -Math.sin(2 * Math.PI * i / n); }
  for (let i = 0; i < n; i++) { let j = 0; for (let b = 0; b < bits; b++) j |= (i >> b & 1) << bits - 1 - b; order[i] = j; }
  return values => {
    const re = new Float64Array(n), im = new Float64Array(n);
    for (let i = 0; i < size; i++) { re[order[i + 1]] = values[i]; re[order[n - 1 - i]] = -values[i]; }
    for (let half = 1; half < n; half *= 2) for (let start = 0; start < n; start += 2 * half) for (let k = 0; k < half; k++) {
      const c = cos[k * n / (2 * half)], s = sin[k * n / (2 * half)], a = start + k, b = a + half;
      const x = re[b] * c - im[b] * s, y = re[b] * s + im[b] * c;
      re[b] = re[a] - x; im[b] = im[a] - y; re[a] += x; im[a] += y;
    }
    return Float64Array.from({ length: size }, (_, i) => -im[i + 1] / 2);
  };
};
const size = 1023, dr = .02, dk = Math.PI / ((size + 1) * dr), sine = plan(size);
export const distances = Float64Array.from({ length: size }, (_, i) => (i + 1) * dr);
export const wavenumbers = Float64Array.from({ length: size }, (_, i) => (i + 1) * dk);
export const toWaves = f => { const t = sine(f.map((v, i) => v * distances[i])); return t.map((v, i) => 4 * Math.PI * dr * v / wavenumbers[i]); };
export const toDistance = f => { const t = sine(f.map((v, i) => v * wavenumbers[i])); return t.map((v, i) => dk * v / (2 * Math.PI * Math.PI) / distances[i]); };

export const pairPotentials = {
  "hard-sphere": () => Float64Array.from(distances, r => r < 1 - 1e-9 ? Infinity : 0),
  "lennard-jones": temperature => Float64Array.from(distances, r => { const s = r ** -6; return 4 * s * (s - 1) / temperature; })
};

// Solves h = c + ρ c*h with a closure. "py": Percus-Yevick. "hnc": hypernetted chain. Lengths in diameters.
export function pairStructure({ density, potential = "hard-sphere", temperature = 1, closure = "py", start }) {
  const u = pairPotentials[potential](temperature), factor = u.map(v => Math.exp(-v)), edge = potential === "hard-sphere" ? Math.round(1 / dr) - 1 : -1;
  const direct = gamma => gamma.map((value, i) => {
    const c = closure === "py" ? (1 + value) * (factor[i] - 1) : factor[i] * Math.exp(Math.min(value, 50)) - 1 - value;
    // At contact the function jumps; the mean of both sides keeps the integral accurate.
    return i === edge ? (c - 1 - value) / 2 : c;
  });
  const map = gamma => {
    const k = toWaves(direct(gamma));
    for (const value of k) if (density * value >= 1) return undefined;
    return toDistance(k.map(value => density * value * value / (1 - density * value)));
  };
  const state = fixedPoint(map, start ?? new Float64Array(size), { mix: .5, depth: 6, tolerance: 1e-8, limit: 600, largest: 2 });
  const gamma = state.x, c = direct(gamma), waves = toWaves(c), structure = waves.map(value => 1 / (1 - density * value));
  const g = gamma.map((value, i) => closure === "py" ? factor[i] * (1 + value) : factor[i] * Math.exp(value));
  const h = g.map(value => value - 1);
  if (edge >= 0) h[edge] = (h[edge] - 1) / 2;
  let zero = 0;
  for (let i = 0; i < size; i++) zero += 4 * Math.PI * dr * distances[i] ** 2 * c[i];
  // Pressure from the push of the pairs, over ρkT.
  let virial;
  if (edge >= 0) virial = 1 + 2 * Math.PI / 3 * density * g[edge];
  else { virial = 1; for (let i = 0; i < size; i++) { const r = distances[i], s = r ** -6, slope = -24 / temperature * s * (2 * s - 1) / r; if (g[i] > 1e-12) virial -= 2 * Math.PI / 3 * density * dr * r ** 3 * slope * g[i]; } }
  return { ...state, gamma, c, h, g, structure, virial, stiffness: 1 - density * zero, contact: edge >= 0 ? g[edge] : undefined };
}

// Pressure over ρkT from the compressibility: the stiffness is added up from zero density.
export function compressibilityRoute(options, steps = 16) {
  let start, sum = 0, last;
  for (let i = 1; i <= steps; i++) {
    const s = pairStructure({ ...options, density: options.density * i / steps, start });
    if (!s.converged) return { value: NaN, state: s };
    start = s.gamma; last = s;
    sum += s.stiffness * (i === steps ? .5 : 1);
  }
  return { value: (sum + .5) / steps, state: last };
}

// Exact Percus-Yevick result for hard spheres (Wertheim, Thiele 1963), used as a check.
export const percusYevick = {
  direct(r, eta) {
    if (r >= 1) return 0;
    const a = (1 + 2 * eta) ** 2 / (1 - eta) ** 4, b = -6 * eta * (1 + eta / 2) ** 2 / (1 - eta) ** 4;
    return -(a + b * r + eta * a / 2 * r ** 3);
  },
  contact: eta => (1 + eta / 2) / (1 - eta) ** 2,
  compressibility: eta => (1 + eta + eta * eta) / (1 - eta) ** 3
};
