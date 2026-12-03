const logFactorial = [0];

function logChoose(size, count) {
  if (count < 0 || count > size) return -Infinity;
  for (let i = logFactorial.length; i <= size; i++) logFactorial[i] = logFactorial[i - 1] + Math.log(i);
  return logFactorial[size] - logFactorial[count] - logFactorial[size - count];
}

function choose(size, count) {
  let value = 1n;
  for (let i = 1; i <= Math.min(count, size - count); i++) {
    value = value * BigInt(size - i + 1) / BigInt(i);
  }
  return value;
}

function normalize(logWeights) {
  const peak = Math.max(...logWeights);
  const weights = logWeights.map(value => Math.exp(value - peak));
  const total = weights.reduce((sum, value) => sum + value, 0);
  return weights.map(value => value / total);
}

export function binomial(size, probability = 0.5) {
  if (probability === 0 || probability === 1) {
    return Array.from({ length: size + 1 }, (_, count) => Number(count === size * probability));
  }
  const logs = Array.from({ length: size + 1 }, (_, count) => logChoose(size, count)
    + count * Math.log(probability) + (size - count) * Math.log1p(-probability));
  return normalize(logs);
}

export function coinWeights(size, probability) {
  const mass = binomial(size, probability);
  const deterministic = probability === 0 || probability === 1;
  return mass.map((value, count) => ({
    count, mass: value, multiplicity: choose(size, count),
    weight: deterministic ? value
      : Math.exp(count * Math.log(probability) + (size - count) * Math.log1p(-probability))
  }));
}

export function equilibrium(sizeA, sizeB, total) {
  const size = sizeA + sizeB;
  const min = Math.max(0, total - sizeB);
  const max = Math.min(sizeA, total);
  const fraction = total / size;
  const logs = Array.from({ length: max - min + 1 }, (_, index) => {
    const count = min + index;
    return logChoose(sizeA, count) + logChoose(sizeB, total - count);
  });
  return {
    min, max, fraction, mean: sizeA * fraction,
    variance: sizeA * fraction * (1 - fraction) * sizeB / (size - 1),
    mass: normalize(logs)
  };
}

export function multiplicities(sizeA, sizeB, total, countA) {
  const a = choose(sizeA, countA);
  const b = choose(sizeB, total - countA);
  return { a, b, product: a * b, total: choose(sizeA + sizeB, total) };
}

export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ state >>> 15, state | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

export function fixedCount(size, count, random) {
  const states = new Uint8Array(size);
  // Select positions without replacement, uniformly over all fixed-count states.
  for (let i = 0; i < size && count > 0; i++) {
    if (random() * (size - i) < count) {
      states[i] = 1;
      count--;
    }
  }
  return states;
}

export function initialState(sizeA, sizeB, total, mode, random) {
  if (mode === "random") return fixedCount(sizeA + sizeB, total, random);
  const countA = mode === "max-a" ? Math.min(sizeA, total)
    : mode === "max-b" ? Math.max(0, total - sizeB)
    : Math.round(sizeA * total / (sizeA + sizeB));
  const state = new Uint8Array(sizeA + sizeB);
  state.set(fixedCount(sizeA, countA, random));
  state.set(fixedCount(sizeB, total - countA, random), sizeA);
  return state;
}

// Expected count under unrestricted lazy swaps, conditional on the starting count.
export function lazySwapMean(size, initialCount, equilibriumMean, attempts) {
  return equilibriumMean + (initialCount - equilibriumMean) * (1 - 1 / (size - 1)) ** attempts;
}

export class Exchange {
  constructor(sizeA, sizeB, total, mode, random, restrictBoundary = false) {
    this.sizeA = sizeA;
    this.total = total;
    this.random = random;
    this.restrictBoundary = restrictBoundary;
    this.state = initialState(sizeA, sizeB, total, mode, random);
    this.countA = this.state.subarray(0, sizeA).reduce((sum, value) => sum + value, 0);
    this.attempts = 0;
  }

  step() {
    this.attempts++;
    if (this.random() < 0.5) return "Lazy update";

    const size = this.state.length;
    const i = Math.floor(this.random() * size);
    const draw = Math.floor(this.random() * (size - 1));
    const j = draw < i ? draw : draw + 1;
    const crossesBoundary = (i < this.sizeA) !== (j < this.sizeA);
    if (this.restrictBoundary && crossesBoundary) return "Cross-boundary proposal blocked";
    const difference = this.state[j] - this.state[i];

    this.state[j] = this.state[i];
    this.state[i] += difference;
    if (!difference) return "Identical states";
    if (!crossesBoundary) return "Swap within one subsystem";

    const change = i < this.sizeA ? difference : -difference;
    this.countA += change;
    return change > 0 ? "Transfer from B to A" : "Transfer from A to B";
  }
}

export { choose, logChoose };
