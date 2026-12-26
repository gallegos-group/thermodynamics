import { range, select, number } from "./ui.js";
import { binomial } from "./models.js";
import {
  boxState, gasConstant, nobleGases, partitionRemoval, standardPressure, standardTemperature, translationalGas
} from "./gas-models.js";
import { blue, crimson, gold, dot, line, samples } from "./process-ui.js";

const gases = Object.entries(nobleGases);
const minimumTemperature = 2;
const maximumTemperature = 1000;
const atmosphere = 1.01325;
const temperatures = samples(200).map(f => minimumTemperature * (maximumTemperature / minimumTemperature) ** f);

function gasNote(gas, temperature, bar, states) {
  if (states < 10) {
    return "There are fewer than ten thermally accessible states per atom. The N! correction is no longer reliable, "
      + "and a negative entropy here signals failure of the classical limit.";
  }
  if (bar >= atmosphere && temperature < gas.boiling) {
    return `Real ${gas.name.toLowerCase()} is condensed at this temperature and pressure. `
      + "The model describes a hypothetical gas because it has no attractions.";
  }
  if (bar > 10) {
    return "The states are plentiful, so the counting is sound. At this pressure interactions between real atoms also matter, and the model omits them.";
  }
  return "Accessible states greatly outnumber atoms, so two atoms rarely compete for the same state.";
}

const boxTemperatures = samples(240).map(f => -.8 + 3.8 * f);
const boxCurve = boxTemperatures.map(value => [value, boxState(10 ** value)]);

export const gasDefinitions = {
  "from-two-levels-to-a-moving-atom": {
    fields: range("logT", "log₁₀ of the reduced temperature kBT/ε₁", -.8, 3, 0, .05),
    presets: [["Two-state regime", { logT: -.2 }], ["Third level opens", { logT: .4 }], ["Many levels open", { logT: 2.5 }]],
    prompt: "A cold atom in a box occupies only its lowest two levels. As it warms, will its heat capacity rise and fall like that of a two-state unit?",
    plots: [
      ["Heat capacity of one atom on a line", "Blue is the atom with all its levels. Dashed gold keeps only the lowest two. The dashed crimson line is the classical value 1/2."],
      ["Occupied levels", "Bars show the probability of the first twenty levels."]
    ],
    headings: ["kBT/ε₁", "Length / Λ", "Exact sum q₁", "Heat capacity / kB", "Two-state heat capacity / kB", "Wall force × L / (kBT)"],
    evaluate({ logT }) {
      const reduced = 10 ** logT;
      const state = boxState(reduced);
      const masses = Array.from({ length: 20 }, (_, i) => state.masses[i] ?? 0);
      const pair = state.masses[0] + state.masses[1];
      return {
        stats: [["Reduced temperature kBT/ε₁", reduced], ["Box length / thermal wavelength", state.size], ["Exact partition sum q₁", state.states],
          ["Probability in the lowest two levels", pair], ["Heat capacity / kB", state.capacity],
          ["Two-state heat capacity / kB", state.twoStateCapacity], ["Wall force × L / (kBT)", state.wall]],
        note: pair > .999
          ? "The atom is above the second level less than 0.1% of the time. It behaves as a two-state unit with gap 3ε₁, set by the length of the box."
          : reduced < 30
            ? "More levels are opening. The two-state heat capacity falls, while the atom keeps finding new levels to occupy."
            : "Many levels are open. The heat capacity approaches 1/2 and the wall force approaches kBT/L, the ideal-gas law on a line.",
        plots: [
          { series: [line([[-.8, .5], [3, .5]], crimson, { dash: true }),
            line(boxCurve.map(([value, item]) => [value, item.twoStateCapacity]), gold, { dash: true }),
            line(boxCurve.map(([value, item]) => [value, item.capacity])), dot(logT, state.capacity)],
            domain: [-.8, 3], xTicks: [0, 1, 2, 3], yMax: .65, xLabel: "log₁₀ of kBT/ε₁", yLabel: "Heat capacity / kB" },
          { series: [{ style: "bars", color: blue, points: masses.map((mass, i) => [i + 1, mass]) }], domain: [.5, 20.5],
            xTicks: [1, 5, 10, 15, 20], yMax: 1, xLabel: "Level n", yLabel: "Probability" }
        ],
        rows: [.5, 1, 2, 5, 10, 100, 1000].map(value => {
          const row = boxState(value);
          return [value, row.size, row.states, row.capacity, row.twoStateCapacity, row.wall];
        })
      };
    }
  },
  "translational-states-and-entropy": {
    fields: select("gas", "Gas", gases.map(([key, gas]) => [key, gas.name]), "argon")
      + range("t", "Temperature (K)", minimumTemperature, maximumTemperature, standardTemperature, "any")
      + range("logP", "log₁₀ of the pressure in bar", -3, 2, 0, .1),
    presets: [["Standard state", { t: standardTemperature, logP: 0 }], ["Cold helium", { gas: "helium", t: 4.22, logP: 0 }]],
    prompt: "At the same temperature and pressure, does a heavier atom have more or fewer accessible translational states? What does that do to the entropy?",
    plots: [
      ["Entropy of the selected gas", "Blue shows the model at the selected pressure. The crimson point is the selected temperature."],
      ["Entropy and atomic mass", "At 298.15 K and 1 bar, the blue curve is the model and the gold points are tabulated values."]
    ],
    headings: ["Gas", "Molar mass (g/mol)", "Λ (pm)", "States per atom", "Model S at selected state", "Model S° at 298.15 K", "Tabulated S° at 298.15 K"],
    evaluate({ gas: key, t, logP }) {
      const gas = nobleGases[key];
      const bar = 10 ** logP;
      const pressure = bar * 1e5;
      const point = translationalGas(gas.mass, t, pressure);
      const standard = mass => translationalGas(mass, standardTemperature, standardPressure).entropy;
      const curve = temperatures.map(value => [value, translationalGas(gas.mass, value, pressure).entropy]);
      const masses = samples(100).map(f => 3 + 137 * f);
      return {
        stats: [
          ["Pressure (bar)", bar], ["Thermal wavelength Λ (pm)", point.wavelength * 1e12],
          ["Mean spacing (V/N)^(1/3) (pm)", point.spacing * 1e12], ["Accessible states per atom V/(NΛ³)", point.states],
          ["Molar entropy (J/(mol K))", point.entropy], ["Entropy divided by R", point.entropy / gasConstant],
          ["Chemical potential (kJ/mol)", point.chemicalPotential / 1000]
        ],
        note: gasNote(gas, t, bar, point.states),
        plots: [
          { series: [line(curve), dot(t, point.entropy)], domain: [0, maximumTemperature],
            yMin: Math.min(0, curve[0][1]), yMax: curve.at(-1)[1] * 1.06,
            xLabel: "Temperature (K)", yLabel: "Molar entropy (J/(mol K))" },
          { series: [line(masses.map(mass => [mass, standard(mass)])),
            ...gases.map(([, item]) => dot(item.mass, item.tabulated, gold))], domain: [0, 140],
            yMin: 120, yMax: 175, xLabel: "Molar mass (g/mol)", yLabel: "Standard molar entropy (J/(mol K))" }
        ],
        rows: gases.map(([, item]) => {
          const selected = translationalGas(item.mass, t, pressure);
          return [item.name, item.mass, selected.wavelength * 1e12, selected.states, selected.entropy, standard(item.mass), item.tabulated];
        })
      };
    }
  },
  "partition-and-indistinguishability": {
    fields: range("n", "Atoms on each side, N", 1, 200, 10)
      + select("kind", "Gases on the two sides", [["same", "The same gas"], ["different", "Two different gases"]]),
    presets: [["One atom on each side", { n: 1 }]],
    prompt: "Two equal volumes hold the same gas at the same temperature and pressure. How much does the entropy change when you remove the wall?",
    plots: [
      ["Entropy change per atom", "Dashed gold is the change for two different gases, which is also the result of omitting N! for one gas. Blue is the correct count for the same gas."],
      ["Atoms found on the left after removal", "Bars show the exact probabilities for the same gas. The crimson line marks the original equal split."]
    ],
    headings: ["N per side", "Different gases ΔS/kB", "Same gas ΔS/kB", "½ ln(πN)", "Same gas ΔS/(2N kB)"],
    evaluate({ n, kind }) {
      const result = partitionRemoval(n);
      const change = kind === "same" ? result.identical : result.labeled;
      const counts = Array.from({ length: 200 }, (_, i) => i + 1);
      const total = 2 * n;
      const spread = Math.max(1, Math.ceil(4 * Math.sqrt(total / 4)));
      const low = Math.max(0, n - spread);
      const high = Math.min(total, n + spread);
      const masses = binomial(total);
      return {
        stats: [
          ["Entropy change ΔS/kB", change], ["Per atom ΔS/(2N kB)", change / total],
          ["Same gas without N!", result.labeled], ["Large-N estimate ½ ln(πN)", result.asymptotic],
          ["Probability of the equal split", result.equalSplit]
        ],
        note: kind === "same"
          ? `Removing the wall admits unequal splits. The entropy gain is −ln(${number(result.equalSplit)}), and its share per atom vanishes as N grows.`
          : "Each gas expands into twice the volume, so every atom contributes ln 2. The gain stays extensive however large the system is.",
        plots: [
          { series: [line([[1, Math.LN2], [200, Math.LN2]], gold, { dash: true }),
            line(counts.map(count => [count, partitionRemoval(count).identical / (2 * count)])),
            dot(n, change / total)], domain: [0, 200], yMax: .8,
            xLabel: "Atoms on each side, N", yLabel: "Entropy change per atom ΔS/(2N kB)" },
          { series: [{ style: "bars", color: blue, points: masses.slice(low, high + 1).map((mass, i) => [low + i, mass]) }],
            marks: [{ value: n, color: crimson }], domain: [low - .5, high + .5],
            xTicks: [low, n, high], xLabel: "Atoms on the left", yLabel: "Probability" }
        ],
        rows: [1, 2, 5, 10, 20, 50, 100, 200].map(count => {
          const row = partitionRemoval(count);
          return [count, row.labeled, row.identical, row.asymptotic, row.identical / (2 * count)];
        })
      };
    }
  }
};
