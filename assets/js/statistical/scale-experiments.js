import { range, select } from "./ui.js";
import { blue, crimson, dot, gold, line, samples } from "./process-ui.js";
import { randomSource } from "./transport-models.js";
import { chainReach, couplingFlow, fixedCoupling, growth, latticeFluids, latticePicture, likeness, majority, measuredLikeness, stepBack } from "./scale-models.js";

const picture = ({ sites, width, height }) => {
  const points = [], step = width / 144 * 1.36;
  for (let x = 0; x < width; x++) for (let y = 0; y < height; y++) {
    const start = y;
    while (y < height && sites[y * width + x] > 0) y++;
    if (y > start) points.push([x + .5, y - start, start]);
  }
  return { series: [{ style: "stack", step, color: blue, points }], domain: [0, width], yMin: 0, yMax: height, xTicks: [0, width / 3, 2 * width / 3, width], yTicks: [0, height / 3, 2 * height / 3, height], xLabel: "Site", yLabel: "Row" };
};
const kinds = { four: blue, eight: crimson, gaps: gold };
let kept = { key: "" };
function views(fluid, reduced, seed) {
  const key = [fluid, reduced, seed].join("|");
  if (kept.key !== key) {
    const random = randomSource(1000 * seed + 7), list = [latticePicture({ fluid, reduced, random })];
    for (let i = 0; i < 3; i++) list.push(majority(list[i], random));
    kept = { key, list };
  }
  return kept.list;
}

export const scaleDefinitions = {
  "remove-every-other-site": {
    fields: select("dimension", "Lattice", [["1", "A chain (exact)"], ["2", "A square lattice (bonds moved)"], ["3", "A cubic lattice (bonds moved)"]]) + range("coupling", "Coupling K = J/kT", .01, 1.5, 1, .005) + range("steps", "Steps back", 0, 12, 6),
    presets: [["One more step", ({ steps }) => ({ steps: Math.min(12, steps + 1) })], ["Cold chain", { dimension: "1", coupling: 1.5 }], ["Square, slightly too warm", { dimension: "2", coupling: .3 }], ["Square, slightly too cold", { dimension: "2", coupling: .31 }]],
    prompt: "Remove every other site and ask how strongly the remaining ones hold together. Repeat. Can a chain stay ordered, however cold it is? Can a square lattice?",
    plots: [["The staircase", "Blue is the new coupling after one step and dashed gold means no change. Follow the crimson path: up to the blue curve, across to the dashed line, and again."], ["The coupling from farther and farther away", "Coupling after each step."]],
    headings: ["Step", "Coupling", "Likeness of neighbors in a chain"],
    evaluate({ dimension, coupling, steps }) {
      const d = Number(dimension), flow = couplingFlow(coupling, d, 12), fixed = fixedCoupling(d), top = 1.5, stairs = [[coupling, 0]];
      for (let i = 0; i < steps && flow[i] <= top; i++) stairs.push([flow[i], Math.min(top, flow[i + 1])], [Math.min(top, flow[i + 1]), Math.min(top, flow[i + 1])]);
      return {
        stats: [["Coupling now", flow[steps]], ...(fixed ? [["Coupling that does not change", fixed], ["A small distance from it grows per step by", growth(d)], ["Exponent ν of this approximation", Math.LN2 / Math.log(growth(d))]] : [["Reach of the order at the start (sites)", chainReach(coupling)], ["Reach now (remaining sites)", chainReach(flow[steps])]])],
        note: !fixed ? "Every step halves the reach and weakens the coupling. A chain always ends in disorder unless its temperature is exactly zero."
          : Math.abs(coupling / fixed - 1) < .02 ? "Close to the special coupling. The first steps change almost nothing, and then the system decides."
            : coupling < fixed ? "Too warm. From far away the sites forget each other." : "Cold enough. From far away the order becomes perfect.",
        plots: [
          { series: [line([[0, 0], [top, top]], gold, { dash: true }), line(samples(150).map(s => [top * s, stepBack(top * s, d)]).filter(p => p[1] <= top)), line(stairs, crimson), ...(fixed ? [dot(fixed, fixed, gold)] : [])], domain: [0, top], xTicks: [0, .5, 1, 1.5], yMin: 0, yMax: top, xLabel: "Coupling", yLabel: "Coupling after a step" },
          { series: [line(flow.slice(0, steps + 1).map((K, i) => [i, Math.min(K, 3)]), crimson), ...flow.slice(0, steps + 1).map((K, i) => dot(i, Math.min(K, 3)))], ...(fixed ? { marks: [{ value: fixed, color: gold, axis: "y" }] } : {}), domain: [0, 12], xTicks: [0, 3, 6, 9, 12], yMin: 0, yMax: Math.max(1.5, Math.min(3, Math.max(...flow.slice(0, steps + 1)))), xLabel: "Steps back", yLabel: "Coupling" }
        ],
        rows: flow.map((K, i) => [i, K, Math.tanh(K)])
      };
    }
  },
  "three-fluids-from-far-away": {
    fields: select("fluid", "Lattice fluid", Object.entries(latticeFluids).map(([key, item]) => [key, item.name])) + select("reduced", "Temperature / critical temperature", [["0.95", "0.95"], ["0.98", "0.98"], ["1", "1.00"], ["1.02", "1.02"], ["1.05", "1.05"], ["1.1", "1.10"]], "1") + range("steps", "Steps back", 0, 3, 0) + range("seed", "New sample", 1, 20, 8),
    presets: [["Step back", ({ steps }) => ({ steps: Math.min(3, steps + 1) })], ["Step close again", { steps: 0 }], ["Another fluid", ({ fluid }) => ({ fluid: { four: "eight", eight: "gaps", gaps: "four" }[fluid] })], ["Slightly warmer", { reduced: "1.02" }]],
    prompt: "Three fluids follow different rules. Look at each from close by and then step back three times. When can you no longer tell them apart?",
    plots: [["The fluid from here", "Filled sites are blue. Each step replaces a block of 3 × 3 sites by its majority."], ["How alike are neighbors?", "Average over many samples of 243 × 243 sites, at the chosen temperature. Blue has four neighbors, crimson eight, and gold has the third kind of site."]],
    headings: ["Steps back", "Four neighbors", "Eight neighbors", "Third kind of site"],
    evaluate({ fluid, reduced, steps, seed }) {
      const state = views(fluid, Number(reduced), seed)[steps], at = key => measuredLikeness[key][Number(reduced)], now = Object.keys(kinds).map(key => at(key)[steps]);
      return {
        stats: [["Likeness of neighbors in this picture", likeness(state)], ["Average of this fluid", at(fluid)[steps]], ["Largest difference between the three fluids", Math.max(...now) - Math.min(...now)]],
        note: Number(reduced) === 1 ? (steps < 1 ? "Close by, the three fluids differ clearly." : steps < 3 ? "The details are fading, and the curves approach each other." : "The three fluids agree. Only the size of the picture still matters.")
          : Number(reduced) > 1 ? "Above the critical temperature each step brings more disorder." : "Below the critical temperature each step brings more order.",
        plots: [
          picture(state),
          { series: Object.entries(kinds).flatMap(([key, color]) => [line(at(key).slice(0, 4).map((v, i) => [i, v]), color), ...at(key).slice(0, 4).map((v, i) => dot(i, v, color))]), marks: [{ value: steps, color: blue }], domain: [-.1, 3.1], xTicks: [0, 1, 2, 3], ...(Number(reduced) === 1 ? { yMin: .55, yMax: .8 } : { yMin: 0, yMax: 1.05 }), xLabel: "Steps back", yLabel: "Likeness" }
        ],
        rows: [0, 1, 2, 3].map(i => [i, ...Object.keys(kinds).map(key => at(key)[i])])
      };
    }
  }
};
