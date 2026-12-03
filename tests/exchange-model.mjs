import { Exchange, lazySwapMean } from "../assets/js/statistical/models.js";

export function runExchangeChecks() {
  function close(actual, expected, label) {
    if (Math.abs(actual - expected) > 1e-12 || !Number.isFinite(actual)) {
      throw new Error(`${label}: expected ${expected}, got ${actual}`);
    }
  }

  const sizeA = 2;
  const sizeB = 3;
  const size = sizeA + sizeB;
  const total = 2;
  const exactMean = sizeA * total / size;
  let cases = 0;
  for (const mode of ["max-a", "max-b", "balanced"]) {
    const initial = new Exchange(sizeA, sizeB, total, mode, () => 0.5).countA;
    // Enumerate every ordered proposal. The other half of the probability stays put.
    let sum = 0;
    for (let i = 0; i < size; i++) {
      for (let draw = 0; draw < size - 1; draw++) {
        const run = new Exchange(sizeA, sizeB, total, mode, () => 0.5);
        const draws = [0.75, (i + 0.5) / size, (draw + 0.5) / (size - 1)];
        run.random = () => draws.shift();
        run.step();
        sum += run.countA;
        cases++;
      }
    }
    close(lazySwapMean(size, initial, exactMean, 1),
      (initial + sum / (size * (size - 1))) / 2, mode);
  }
  close(lazySwapMean(2, 1, 0.5, 0), 1, "two-unit initial value");
  close(lazySwapMean(2, 1, 0.5, 1), 0.5, "two-unit one-step relaxation");
  close(lazySwapMean(60, 0, 8, 60), 5.131539312345, "article example");
  close(lazySwapMean(60, 4, 8, 10000), 8, "long-time limit");
  return { orderedProposals: cases, preparations: 3 };
}
