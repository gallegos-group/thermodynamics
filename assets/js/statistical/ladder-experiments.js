import { range, select } from "./ui.js";
import { levels, mismatch, targetPoints, targets } from "./ladder-models.js";
import { blue, crimson, dot, gold, line } from "./process-ui.js";

const temperatures = Array.from({ length: 180 }, (_, i) => 5 + 5 * i);
const rungs = [1, 2, 3];
const measured = Object.fromEntries(Object.entries(targets).map(([key, target]) => [key, targetPoints(target)]));
const tolerance = .008;

export const ladderDefinitions = {
  "build-a-ladder": {
    fields: select("target", "Points to match", [["none", "None, just play"], ...Object.entries(targets).map(([key, { name }]) => [key, name])], "oxide")
      + range("g0", "States in the lowest level", 1, 6, 1)
      + rungs.map(i => range("e" + i, `Energy of level ${i} (K)`, 0, 1000, [0, 400, 600, 800][i], 5)
        + range("g" + i, `States in level ${i} (0 removes it)`, 0, 6, i === 1 ? 1 : 0)).join("")
      + range("t", "Temperature (K)", 5, 900, 100, 5),
    presets: [["A single step", { g0: 1, e1: 300, g1: 1, g2: 0, g3: 0 }], ["Equal steps", { g0: 1, e1: 250, g1: 1, e2: 500, g2: 1, e3: 750, g3: 1 }],
      ["Three states on one step", { g0: 1, e1: 300, g1: 3, g2: 0, g3: 0 }]],
    prompt: "You build the list of states, and the sum does the rest. Will the hump move or grow when you raise a level? And when you give the level more states?",
    plots: [
      ["Heat capacity", "Crimson is your ladder. Gold points are the data to match. The blue point marks the chosen temperature."],
      ["Your ladder", "Each bar stands at the energy of a level. Its height is the chance to find the system there."],
      ["Energy and free energy", "Crimson is U and blue is F, both divided by kB. The distance between them is TS."]
    ],
    headings: ["T (K)", "Z", "U/kB (K)", "F/kB (K)", "S/kB", "C/kB"],
    evaluate(values) {
      const list = [[0, values.g0], ...rungs.map(i => [values["e" + i], values["g" + i]])].filter(([, states]) => states > 0);
      const here = levels(list, values.t);
      const curve = temperatures.map(t => ({ t, ...levels(list, t) }));
      const target = targets[values.target];
      const points = measured[values.target] ?? [];
      const distance = target ? mismatch(list, points) : 0;
      return {
        stats: [["Sum Z", here.sum], ["U/kB (K)", here.energy], ["F/kB (K)", here.free], ["S/kB", here.entropy], ["C/kB", here.capacity],
          ...(target ? [["Average miss (kB)", distance]] : [])],
        note: !target ? "Try to predict the curve before you move a control."
          : distance < tolerance ? target.solved
            : distance < .04 ? "Close. Look at the place of the hump first, then at its height."
              : "The place of the hump tells the energy of a step. Its height tells how many states wait above the step, compared with those below.",
        plots: [
          { series: [line(curve.map(item => [item.t, item.capacity]), crimson), { points, style: "points", color: gold }, dot(values.t, here.capacity, blue)],
            domain: [0, 900], yMax: 1.1 * Math.max(.2, ...curve.map(item => item.capacity), ...points.map(point => point[1])),
            xLabel: "Temperature (K)", yLabel: "Heat capacity / kB" },
          { series: [{ style: "bars", step: 25, color: crimson, points: list.map(([energy], i) => [energy, here.chances[i]]) }],
            domain: [-50, 1050], xTicks: [0, 250, 500, 750, 1000], yMax: 1, xLabel: "Energy of the level / kB (K)", yLabel: "Chance" },
          { series: [line(curve.map(item => [item.t, item.energy]), crimson), line(curve.map(item => [item.t, item.free]), blue)],
            domain: [0, 900], yMin: Math.min(...curve.map(item => item.free)), yMax: 1.1 * Math.max(50, ...curve.map(item => item.energy)),
            xLabel: "Temperature (K)", yLabel: "U and F, divided by kB (K)" }
        ],
        rows: curve.filter((_, i) => i % 10 === 9).map(item => [item.t, item.sum, item.energy, item.free, item.entropy, item.capacity])
      };
    }
  }
};
