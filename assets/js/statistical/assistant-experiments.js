import { range, select } from "./ui.js";
import { countedShares, exchangeProgram } from "./assistant-models.js";
import { blue, gold } from "./process-ui.js";

const crowds = { "50-100": "50 units, 100 quanta", "10-20": "10 units, 20 quanta", "3-30": "3 units, 30 quanta", "3-2": "3 units, 2 quanta", "2-2": "2 units, 2 quanta" };

export const assistantDefinitions = {
  "compare-two-programs": {
    fields: select("version", "Program", [["a", "Program A"], ["b", "Program B"]])
      + select("crowd", "Crowd", Object.entries(crowds)) + range("moves", "Moves, log₁₀", 2, 5.5, 5, .5) + range("seed", "Another run", 1, 20, 1)
      + select("count", "Count of all arrangements", [["no", "Not yet"], ["yes", "Show it"]]),
    presets: [["Other program", ({ version }) => ({ version: version === "a" ? "b" : "a" })], ["A crowd you can count", { crowd: "3-2" }], ["Run it longer", ({ moves }) => ({ moves: Math.min(5.5, Number(moves) + .5) })]],
    prompt: "Both programs move quanta between units at random. Which shape do you expect? How could you find out whether a program is right, without reading it?",
    plots: [["What the program prints", "Bars show the average share of units with each energy. Gold points, when shown, come from counting all arrangements."]],
    headings: ["Quanta on a unit", "Program (%)", "Counted (%)"],
    evaluate({ version, crowd, moves, seed, count }) {
      const [units, quanta] = crowd.split("-").map(Number), run = exchangeProgram({ version, units, quanta, moves: Math.round(10 ** moves), seed: Number(seed) });
      const exact = countedShares(units, quanta), shown = Math.min(quanta, 15), open = count === "yes", step = shown > 6 ? 3 : 1;
      const points = values => values.slice(0, shown + 1).map((value, i) => [i, 100 * value]);
      return {
        stats: [["Quanta at the end", run.total], ["Average energy per unit", run.shares.reduce((sum, value, k) => sum + k * value, 0)], ["Empty units (%)", 100 * run.shares[0]], ...(open ? [["Empty units, counted (%)", 100 * exact[0]]] : [])],
        note: open ? "Is the difference noise? Try another run and more moves. Noise changes sign from run to run and shrinks. A mistake stays."
          : units <= 3 && quanta === 2 ? "Write down all arrangements and count the empty units before you show the answer." : "Energy is kept and the average is right. Does that settle it?",
        plots: [{
          series: [{ style: "bars", color: blue, points: points(run.shares) }, ...(open ? [{ style: "points", color: gold, points: points(exact) }] : [])],
          domain: [-.6, shown + .6], xTicks: Array.from({ length: Math.floor(shown / step) + 1 }, (_, i) => i * step), yMin: 0, yMax: units <= 3 && quanta === 2 ? 60 : crowd === "3-30" ? 10 : 40, yTicks: units <= 3 && quanta === 2 ? [0, 20, 40, 60] : crowd === "3-30" ? [0, 2, 4, 6, 8, 10] : [0, 10, 20, 30, 40], xLabel: "Quanta on a unit", yLabel: "Share of units (%)"
        }],
        rows: points(run.shares).map(([k, value]) => [k, value, open ? 100 * exact[k] : "Not shown"])
      };
    }
  }
};
