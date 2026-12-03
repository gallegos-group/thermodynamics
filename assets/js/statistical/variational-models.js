import { binaryEntropy, entropy, spectrum, twoState } from "./thermal-models.js";

export const equallySpaced = [0, 1, 2, 3];
export const unevenSpectrum = [0, 0.5, 1, 3];

export function meanEnergyDistribution(levels, target) {
  if (!(target > Math.min(...levels) && target < Math.max(...levels))) {
    throw new RangeError("Mean energy must lie strictly inside the finite spectrum.");
  }
  const counts = levels.map(() => 1);
  const weights = b => spectrum(levels, counts, b);
  const uniform = weights(0);
  let b = 0;
  let state = uniform;
  if (target !== uniform.mean) {
    let low = -1;
    let high = 1;
    while (weights(low).mean < target) low *= 2;
    while (weights(high).mean > target) high *= 2;
    for (let i = 0; i < 80; i++) {
      b = (low + high) / 2;
      state = weights(b);
      if (Math.abs(state.mean - target) <= 1e-13) break;
      if (state.mean > target) low = b;
      else high = b;
    }
  }
  const variance = state.masses.reduce((sum,p,i)=>sum+p*(levels[i]-state.mean)**2,0);
  return { ...state, b, variance, entropy: entropy(state.masses) };
}

export function constrainedProbabilities(a, b) {
  const p3 = a / 3;
  const p2 = (1-a) * b / 2;
  return [p2 + 2*p3, (1-a)*(1-b), p2, p3];
}

export function binaryCorrelation(c) {
  const joint = [(1+c)/4, (1-c)/4, (1-c)/4, (1+c)/4];
  const energy = [joint[0], joint[1]+joint[2], joint[3]];
  const marginal = Math.LN2;
  const jointEntropy = entropy(joint);
  return { joint, energy, marginal, jointEntropy, information: 2*marginal-jointEntropy,
    mean: 1, variance: (1+c)/2, covariance: c/4 };
}

export const collectiveSD = (n,c) => Math.sqrt(1/n+(1-1/n)*c);

export function relativeEntropy(p, q) {
  let divergence = 0;
  for (let i = 0; i < p.length; i++) {
    if (p[i] === 0) continue;
    if (q[i] === 0) return Infinity;
    divergence += p[i]*(Math.log(p[i])-Math.log(q[i]));
  }
  return nonnegativeRoundoff(divergence);
}

function nonnegativeRoundoff(value) {
  // Only correct tiny negative values attributable to floating-point cancellation.
  return value < 0 && value > -1e-14 ? 0 : value;
}

export function freeEnergyTrial(x,b) {
  const eq = twoState(b);
  const h = binaryEntropy(x);
  const hEq = binaryEntropy(eq.x);
  // Independently compute both the variational functional and the logarithmic probability ratio.
  const gap = nonnegativeRoundoff(b*(x-eq.x)-h+hEq);
  const divergence = relativeEntropy([x,1-x],[eq.x,1-eq.x]);
  const tau = b === 0 ? null : 1/b;
  return { x, equilibrium: eq.x, h, hEq, gap, divergence, tau,
    freeEnergy: tau === null ? null : x-tau*h,
    equilibriumFreeEnergy: tau === null ? null : eq.x-tau*hEq,
    excess: tau === null ? null : (x-eq.x)-tau*(h-hEq) };
}
