import { range, number } from "./ui.js";
import { openWindow, poisson, twoBoxes } from "./exchange-models.js";
import { blue, crimson, gold, dot, line, samples } from "./process-ui.js";

const fractions = samples(196).map(f => .01 + .98 * f);
const spreadCurve = samples(120).map(f => -2 + 10 * f).map(value => [value, -value / 2]);

export const exchangeDefinitions = {
  "atoms-choosing-between-two-boxes": {
    fields: range("n", "Number of atoms, N", 1, 400, 40)
      + range("share", "Fraction of the volume in box A", .1, .9, .5, .01)
      + range("step", "Energy cost of box B, u/(kBT)", -4, 4, 0, .1),
    presets: [["Equal boxes", { n: 40, share: .5, step: 0 }], ["A costly box B", { n: 40, share: .5, step: 1.5 }],
      ["Large but costly B", { n: 200, share: .2, step: 1.4 }]],
    prompt: "Box B is as large as box A, but an atom pays 1.5 kBT to be there. Will B be empty, half as full, or something else? Decide before moving the slider.",
    plots: [
      ["Atoms found in box A", "Bars show the exact probabilities. The crimson line marks the mean."],
      ["Chemical potentials of the two boxes", "Blue is box A and gold is box B for each possible division of the atoms. They cross at equilibrium."]
    ],
    headings: ["u/(kBT)", "Mean fraction in A", "Density B / density A", "σ of the fraction in A"],
    evaluate({ n, share, step }) {
      const state = twoBoxes(n, share, step);
      const reach = Math.max(2, Math.ceil(4.5 * state.deviation));
      const low = Math.max(0, Math.floor(state.mean) - reach);
      const high = Math.min(n, Math.ceil(state.mean) + reach);
      const equal = state.potentialA(state.probability);
      const tilt = Math.abs(step) < .05;
      return {
        stats: [["Mean number in A", state.mean], ["Mean number in B", n - state.mean], ["Typical fluctuation σ", state.deviation],
          ["Density in B / density in A", state.densityRatio], ["Common μ/(kBT), relative", equal]],
        note: tilt
          ? `Neither box costs energy, so the average densities are equal. The count in A still fluctuates by about ${number(state.deviation)} atoms.`
          : `Box ${step > 0 ? "B" : "A"} costs more energy and is less crowded at equilibrium. The densities differ by a factor of ${number(Math.exp(Math.abs(step)))}, while the chemical potentials are equal.`,
        plots: [
          { series: [{ style: "bars", color: blue, points: state.masses.slice(low, high + 1).map((mass, i) => [low + i, mass]) }],
            marks: [{ value: state.mean, color: crimson }], domain: [low - .5, high + .5],
            xLabel: "Atoms in box A", yLabel: "Probability" },
          { series: [line(fractions.map(f => [f, state.potentialA(f)])), line(fractions.map(f => [f, state.potentialB(f)]), gold),
            dot(state.probability, equal)], domain: [0, 1], xTicks: [0, .25, .5, .75, 1], yMin: -9, yMax: 7,
            xLabel: "Fraction of the atoms in box A", yLabel: "μ/(kBT), relative" }
        ],
        rows: [-3, -2, -1, 0, 1, 2, 3].map(value => {
          const row = twoBoxes(n, share, value);
          return [value, row.probability, row.densityRatio, row.deviation / n];
        })
      };
    }
  },
  "a-window-in-a-gas": {
    fields: range("side", "Side of the cube (nm)", 1, 30, 10, .5)
      + range("logP", "log₁₀ of the pressure in bar", -2, 1, 0, .1),
    presets: [["One cubic nanometer", { side: 1, logP: 0 }], ["Ten nanometers", { side: 10, logP: 0 }], ["Low pressure", { side: 10, logP: -1.5 }]],
    prompt: "Imagine a cube with 10 nm sides somewhere in a gas at room temperature and 1 bar. About how many molecules are inside, and how often is it empty?",
    plots: [
      ["Molecules found in the cube", "Bars show the Poisson probabilities. The crimson line marks the mean."],
      ["Relative fluctuation and average number", "Both axes are logarithmic. The point is the selected cube."]
    ],
    headings: ["Side (nm)", "Mean number", "Probability of an empty cube", "Relative fluctuation σ/⟨N⟩"],
    evaluate({ side, logP }) {
      const pressure = 1e5 * 10 ** logP;
      const state = openWindow(side * 1e-9, pressure);
      const reach = Math.max(4, Math.ceil(4.5 * Math.sqrt(state.mean)));
      const low = Math.max(0, Math.floor(state.mean) - reach);
      const high = Math.ceil(state.mean) + reach;
      const position = Math.log10(state.mean);
      return {
        stats: [["Pressure (bar)", 10 ** logP], ["Mean number ⟨N⟩", state.mean], ["Typical fluctuation σ", Math.sqrt(state.mean)],
          ["Relative fluctuation σ/⟨N⟩", state.spread], ["Probability of an empty cube", state.empty]],
        note: state.mean < 1
          ? "The cube is usually empty. The density describes how often a molecule visits, not what is there at any moment."
          : state.mean < 100
            ? "The number inside changes noticeably from one look to the next."
            : "The number inside is becoming steady. Larger cubes behave like the uniform gas of ordinary experience.",
        plots: [
          { series: [{ style: "bars", color: blue, points: poisson(state.mean, low, high).map((mass, i) => [low + i, mass]) }],
            marks: [{ value: state.mean, color: crimson }], domain: [low - .5, high + .5],
            xLabel: "Number of molecules, N", yLabel: "Probability" },
          { series: [line(spreadCurve), dot(position, -position / 2)], domain: [-5, 8], xTicks: [-4, 0, 4, 8], yMin: -4, yMax: 3,
            xLabel: "log₁₀ of the mean number", yLabel: "log₁₀ of σ/⟨N⟩" }
        ],
        rows: [1, 3, 10, 30, 100, 1000].map(value => {
          const row = openWindow(value * 1e-9, pressure);
          return [value, row.mean, row.empty, row.spread];
        })
      };
    }
  }
};
