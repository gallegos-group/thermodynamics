import { logChoose } from "./models.js";

const logTen = Math.LN10;
export function scientificFromLog(log, digits = 4) {
  const scaled = log / logTen;
  let exponent = Math.floor(scaled);
  let coefficient = Number((10 ** (scaled - exponent)).toPrecision(digits));
  if (coefficient === 10) {
    coefficient = 1;
    exponent++;
  }
  return coefficient + " × 10^" + exponent;
}

const contribution = p => p > 0 ? -p * Math.log(p) : 0;
export const entropy = probabilities => probabilities.reduce((sum, p) => sum + contribution(p), 0);
export const binaryEntropy = x => contribution(x) + contribution(1 - x);
export const slope = x => Math.log1p(-x) - Math.log(x);
export const population = b => b >= 0 ? Math.exp(-b) / (1 + Math.exp(-b)) : 1 / (1 + Math.exp(b));
export const reversalLog = n => -2 * logChoose(n, n / 2);
export const bathChange = (size, x, transfer) => size * (binaryEntropy(x - transfer / size) - binaryEntropy(x));
export const allocationEntropy = (a, b, n, k) => logChoose(a, k) + logChoose(b, n - k);

// Smooth two-state entropy curvature, in squared units of the common energy gap.
export function finiteBathGaussianVariance(sizeA, sizeB, fraction) {
  return sizeA * fraction * (1 - fraction) * sizeB / (sizeA + sizeB);
}

export function spectrum(levels, degeneracies, b) {
  const logFactors = levels.map(energy => -b * energy);
  const logs = logFactors.map((factor, index) => factor + Math.log(degeneracies[index]));
  const peak = Math.max(...logs);
  const logZ = peak + Math.log(logs.reduce((sum, log) => sum + Math.exp(log - peak), 0));
  const masses = logs.map(log => Math.exp(log - logZ));
  const mean = masses.reduce((sum, mass, index) => sum + mass * levels[index], 0);
  return { logFactors, logZ, masses, mean };
}

export function twoState(b) {
  const x = population(b);
  const tail = Math.exp(-Math.abs(b));
  const variance = tail / (1 + tail) ** 2;
  const logZ = Math.max(0, -b) + Math.log1p(tail);
  return { x, logZ, variance, capacity: b * b * variance };
}

export function schottkyPeak() {
  let low = 2, high = 3;
  for (let i = 0; i < 50; i++) {
    const middle = (low + high) / 2;
    if (middle * Math.tanh(middle / 2) < 2) low = middle;
    else high = middle;
  }
  const b = (low + high) / 2;
  return { tau: 1 / b, capacity: twoState(b).capacity };
}

export class CanonicalChain {
  constructor(size, b, initial, random) {
    this.b = b;
    this.random = random;
    const p = population(b);
    this.state = Uint8Array.from({ length: size }, () =>
      initial === "full" || (initial === "equilibrium" && random() < p));
    this.count = this.state.reduce((sum, value) => sum + value, 0);
    this.attempts = 0;
    this.proposals = 0;
    this.acceptances = 0;
  }

  step() {
    this.attempts++;
    if (this.random() < 0.5) return null;
    this.proposals++;
    const site = Math.floor(this.random() * this.state.length);
    const change = 1 - 2 * this.state[site];
    const probability = Math.min(1, Math.exp(-this.b * change));
    const accepted = this.random() < probability;
    if (accepted) {
      this.state[site] += change;
      this.count += change;
      this.acceptances++;
    }
    return { site, change, probability, accepted };
  }
}
