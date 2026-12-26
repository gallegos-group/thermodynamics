// Stepping back from a lattice of sites that are filled (+1) or empty (-1). K is the coupling of two neighbors over kT.
// Removing every other site of a chain is exact. In d dimensions the bonds are first moved together (Migdal and Kadanoff), which is a guess.
export const stepBack = (K, dimension = 1) => { const x = 2 ** dimension * K; return x > 300 ? (x - Math.LN2) / 2 : Math.log(Math.cosh(x)) / 2; };
export function fixedCoupling(dimension) {
  if (dimension <= 1) return undefined;
  let low = 1e-6, high = 2;
  for (let i = 0; i < 80; i++) { const mid = (low + high) / 2; if (stepBack(mid, dimension) < mid) low = mid; else high = mid; }
  return (low + high) / 2;
}
// A small distance from the fixed point grows by this factor at each step.
export const growth = dimension => { const h = 1e-6, K = fixedCoupling(dimension); return (stepBack(K + h, dimension) - stepBack(K - h, dimension)) / (2 * h); };
export const couplingFlow = (K, dimension, steps) => { const out = [K]; for (let i = 0; i < steps; i++) out.push(stepBack(out[i], dimension)); return out; };
// Exact results for the chain: distance over which neighbors agree, in sites, and ln Z per site.
export const chainReach = K => K > 0 ? -1 / Math.log(Math.tanh(K)) : 0;
export const chainFreeEnergy = K => Math.log(2 * Math.cosh(K));
// The same ln Z per site, collected from the constants that the removed sites leave behind.
export function collectedFreeEnergy(K, steps) {
  let sum = 0, share = 1;
  for (let i = 0; i < steps; i++) { share /= 2; sum += share * (Math.LN2 + Math.log(Math.cosh(2 * K)) / 2); K = stepBack(K); }
  return sum + share * Math.log(2);
}

// Three lattice fluids in two dimensions. Critical couplings: exact for the first, precise numerical values for the others.
export const latticeFluids = {
  four: { name: "Four neighbors", coupling: Math.log(1 + Math.SQRT2) / 2 },
  eight: { name: "Eight neighbors, diagonals included", coupling: .1901926807 },
  gaps: { name: "Four neighbors, and a third kind of site that ignores everyone", coupling: .590473 }
};
// One picture. Whole clusters are flipped together, because single flips are hopelessly slow near the critical point.
export function latticePicture({ fluid, reduced, width = 243, height = 81, flips = 400, random }) {
  const K = latticeFluids[fluid].coupling / reduced, n = width * height, join = 1 - Math.exp(-2 * K);
  const steps = [[1, 0], [0, 1], [-1, 0], [0, -1], ...(fluid === "eight" ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : [])], q = steps.length;
  const near = new Int32Array(n * q), sites = new Int8Array(n).fill(1), stack = new Int32Array(n);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) steps.forEach(([a, b], k) => { near[(y * width + x) * q + k] = ((y + b + height) % height) * width + (x + a + width) % width; });
  for (let flip = 0; flip < flips; flip++) {
    if (fluid === "gaps" && flip % 4 === 0) for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let k = 0; k < q; k++) sum += sites[near[i * q + k]];
      const up = Math.exp(K * sum), down = 1 / up, r = random() * (1 + up + down);
      sites[i] = r < up ? 1 : r < up + down ? -1 : 0;
    }
    const seed = Math.floor(random() * n), kind = sites[seed];
    if (!kind) continue;
    let size = 1;
    stack[0] = seed; sites[seed] = -kind;
    while (size) { const i = stack[--size]; for (let k = 0; k < q; k++) { const j = near[i * q + k]; if (sites[j] === kind && random() < join) { sites[j] = -kind; stack[size++] = j; } } }
  }
  // The two phases are equivalent. Show the dense one if there is a majority.
  if (sites.reduce((a, b) => a + b, 0) < 0) for (let i = 0; i < n; i++) sites[i] = -sites[i];
  return { sites, width, height };
}
// Replace each block of 3 by 3 sites by its majority. A tie, possible with the third kind of site, is decided by chance.
export function majority({ sites, width, height }, random) {
  const w = width / 3, h = height / 3;
  return { width: w, height: h, sites: Int8Array.from({ length: w * h }, (_, index) => {
    const y = 3 * Math.floor(index / w), x = 3 * (index % w);
    let sum = 0;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) sum += sites[(y + a) * width + x + b];
    return sum ? Math.sign(sum) : random() < .5 ? 1 : -1;
  }) };
}
export function likeness({ sites, width, height }) {
  let sum = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) sum += sites[y * width + x] * (sites[y * width + (x + 1) % width] + sites[((y + 1) % height) * width + x]);
  return sum / (2 * width * height);
}

// Average likeness of neighbors after 0 to 4 steps, on lattices of 243 by 243 sites. Monte Carlo results made for this book.
export const measuredLikeness = {
  four: { .9: [.857, .959, .998, 1, 1], .95: [.801, .902, .979, 1, 1], .98: [.755, .829, .918, .987, 1], 1: [.7086, .7279, .738, .764, .841], 1.02: [.659, .612, .494, .308, .124], 1.05: [.612, .519, .344, .147, .04], 1.1: [.555, .42, .22, .069, .012] },
  eight: { .9: [.784, .958, .998, 1, 1], .95: [.714, .9, .981, 1, 1], .98: [.657, .823, .918, .988, 1], 1: [.6007, .719, .736, .763, .839], 1.02: [.542, .602, .491, .304, .124], 1.05: [.488, .508, .342, .151, .044], 1.1: [.425, .408, .217, .064, .002] },
  gaps: { .9: [.756, .971, .999, 1, 1], .95: [.689, .917, .988, 1, 1], .98: [.635, .84, .934, .993, 1], 1: [.5817, .723, .737, .762, .841], 1.02: [.527, .59, .464, .27, .096], 1.05: [.477, .488, .306, .121, .028], 1.1: [.417, .382, .187, .055, .018] }
};
