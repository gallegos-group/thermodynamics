import { countedShares, exchangeProgram } from "../assets/js/statistical/assistant-models.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};
function arrangements(units, quanta) {
  if (units === 1) return [[quanta]];
  return Array.from({ length: quanta + 1 }, (_, k) => arrangements(units - 1, quanta - k).map(rest => [k, ...rest])).flat();
}

export function runAssistantChecks() {
  let cases = 0;
  for (const [units, quanta] of [[2, 2], [3, 2], [3, 30], [5, 5]]) {
    const all = arrangements(units, quanta), weights = all.map(state => state.filter(Boolean).length), sum = weights.reduce((a, b) => a + b, 0);
    const equal = countedShares(units, quanta), skipped = equal.map((_, k) => all.reduce((s, state, i) => s + (state[0] === k ? weights[i] / sum : 0), 0));
    equal.forEach((value, k) => close(value, all.filter(state => state[0] === k).length / all.length, 1e-12, "Count of arrangements"));
    for (const [version, exact] of [["a", equal], ["b", skipped]]) {
      const run = exchangeProgram({ version, units, quanta, moves: 1e6, seed: 3 });
      close(run.total, quanta, 0, "Energy is kept");
      exact.forEach((value, k) => close(run.shares[k], value, .006, `Program ${version}, ${units} units, ${k} quanta`));
      cases++;
    }
  }
  close(countedShares(3, 2)[0], 1 / 2, 1e-12, "Count by hand");
  close(countedShares(50, 100).reduce((a, b) => a + b, 0), 1, 1e-12, "Normalization");
  close(countedShares(50, 100)[0], 49 / 149, 1e-12, "Large crowd");
  return { cases };
}
