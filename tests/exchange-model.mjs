import { Exchange, lazySwapMean } from "../assets/js/statistical/models.js";
import { CanonicalChain } from "../assets/js/statistical/thermal-models.js";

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
  const canonicalTransitions = checkCanonicalTransitions(close);
  return { orderedProposals: cases, preparations: 3, canonicalTransitions };
}

function checkCanonicalTransitions(close) {
  // Four equiprobable active draws per initial state (two sites and two
  // acceptance intervals) plus the explicit probability of a lazy attempt.
  let cases = 0;
  for (const b of [-Math.LN2, 0, Math.LN2]) {
    const excitationWeight = b < 0 ? 2 : b > 0 ? 0.5 : 1;
    const weights = [1, excitationWeight, excitationWeight, excitationWeight ** 2];
    const matrix = weights.map(() => [0, 0, 0, 0]);
    for (let initial = 0; initial < 4; initial++) {
      const bits = [initial & 1, initial >> 1];
      const representative = bit => bit ? 0 : 0.99;
      const start = () => {
        const draws = bits.map(representative);
        return new CanonicalChain(2, b, "equilibrium", () => draws.shift());
      };
      const lazy = start();
      lazy.random = () => 0.25;
      if (lazy.step() !== null) throw new Error("Expected a lazy canonical attempt");
      close(lazy.state[0] + 2 * lazy.state[1], initial, "Lazy state");
      close(lazy.attempts, 1, "Lazy attempt count");
      close(lazy.proposals, 0, "Lazy proposal count");
      matrix[initial][initial] += 0.5;

      for (const site of [0, 1]) {
        const next = initial ^ (1 << site);
        const acceptance = Math.min(1, weights[next] / weights[initial]);
        for (const draw of [0.25, 0.75]) {
          const chain = start();
          const draws = [0.75, (site + 0.5) / 2, draw];
          chain.random = () => draws.shift();
          const proposal = chain.step();
          const accepted = Number(draw < acceptance);
          const final = chain.state[0] + 2 * chain.state[1];
          close(proposal.site, site, "Uniform site selection");
          close(proposal.probability, acceptance, "Exact canonical acceptance");
          close(Number(proposal.accepted), accepted, "Canonical accept/reject decision");
          close(final, accepted ? next : initial, "Canonical transition");
          close(chain.count, chain.state[0] + chain.state[1], "Canonical population");
          close(chain.attempts, 1, "Active attempt count");
          close(chain.proposals, 1, "Active proposal count");
          close(chain.acceptances, accepted, "Acceptance count");
          matrix[initial][final] += 0.125;
          cases++;
        }
      }
    }
    for (let i = 0; i < 4; i++) {
      close(matrix[i].reduce((sum, p) => sum + p, 0), 1, "Transition normalization");
      for (let j = 0; j < 4; j++) {
        close(weights[i] * matrix[i][j], weights[j] * matrix[j][i], "Canonical detailed balance");
      }
    }
  }
  return cases;
}
