import { range, select } from "./ui.js";
import { gasConstant } from "./gas-models.js";
import { enthalpyChange, ladder, molecularGas, molecules } from "./molecule-models.js";
import { blue, crimson, gold, dot, line, samples } from "./process-ui.js";

const ladderStyles = {
  two: ["Two-state unit", blue], oscillator: ["Harmonic oscillator", crimson], rotor: ["Rigid linear rotor", gold]
};
const reducedTemperatures = samples(200).map(f => .04 + 2.96 * f);
const ladderCurves = Object.entries(ladderStyles).map(([kind, [, color]]) =>
  line(reducedTemperatures.map(t => [t, ladder(kind, t).capacity]), color));
const ladderNotes = {
  two: "With only two levels, the unit fills both equally at high temperature and stops absorbing energy.",
  oscillator: "There is always another level to reach, so the heat capacity rises to kB and stays there.",
  rotor: "The gaps grow, but so does the number of states in each level. The heat capacity slightly overshoots kB before settling to it."
};
const lowestTemperature = 100;
const highestTemperature = 3000;
const temperatures = samples(150).map(f => lowestTemperature + (highestTemperature - lowestTemperature) * f);

export const moleculeDefinitions = {
  "level-ladders-and-heat-capacity": {
    fields: select("kind", "Energy ladder", Object.entries(ladderStyles).map(([key, [name]]) => [key, name]), "oscillator")
      + range("t", "Reduced temperature T/θ", .05, 3, .5, .01),
    presets: [["Nitrogen vibration at 298 K", { kind: "oscillator", t: .09 }], ["High temperature", { t: 3 }]],
    prompt: "Three ladders have the same energy unit kBθ. Which heat capacities return to zero at high temperature, and which do not?",
    plots: [
      ["Heat capacity of three ladders", "Blue is the two-state unit, crimson the harmonic oscillator, and gold the rigid rotor. The point marks the selected ladder."],
      ["Occupied levels", "Bars show the probability of each level of the selected ladder, including its degeneracy."]
    ],
    headings: ["Level", "Energy / (kBθ)", "Degeneracy", "Probability of the level"],
    evaluate({ kind, t }) {
      const state = ladder(kind, t);
      const [name, color] = ladderStyles[kind];
      const shown = kind === "two" ? 2 : 12;
      const degeneracy = level => kind === "rotor" ? 2 * level + 1 : 1;
      const energy = level => kind === "rotor" ? level * (level + 1) : level;
      const masses = Array.from({ length: shown }, (_, level) => state.masses[level] ?? 0);
      return {
        stats: [["Accessible states q", state.states], ["Mean energy / (kBθ)", state.energy],
          ["Heat capacity / kB", state.capacity], ["Entropy / kB", state.entropy], ["Lowest-level probability", state.masses[0]]],
        note: `${name}: ${ladderNotes[kind]}`,
        plots: [
          { series: [...ladderCurves, dot(t, state.capacity, color)], domain: [0, 3], yMax: 1.2,
            xLabel: "Reduced temperature T/θ", yLabel: "Heat capacity / kB" },
          { series: [{ style: "bars", color, points: masses.map((mass, level) => [level, mass]) }], domain: [-.5, shown - .5],
            xTicks: masses.map((_, level) => level).filter(level => level % 2 === 0 || shown === 2), yMax: 1,
            xLabel: "Level number", yLabel: "Probability" }
        ],
        rows: masses.map((mass, level) => [level, energy(level), degeneracy(level), mass])
      };
    }
  },
  "molecular-heat-capacity": {
    fields: select("molecule", "Gas", Object.entries(molecules).map(([key, item]) => [key, item.name]), "carbon-dioxide")
      + range("t", "Temperature (K)", lowestTemperature, highestTemperature, 298.15, "any"),
    presets: [["298.15 K", { t: 298.15 }], ["1000 K", { t: 1000 }]],
    prompt: "Carbon dioxide and nitrogen are both linear. Which has the larger heat capacity at room temperature, and what single property of the molecule explains it?",
    plots: [
      ["Heat capacity at constant pressure", "Blue is the molecular model. The dashed gold line omits vibration. Gold points are JANAF table values."],
      ["Contribution of each vibrational mode", "Each crimson curve is one mode, in units of R. Modes with equal frequencies overlap."]
    ],
    headings: ["T (K)", "Model CP (J/(mol K))", "JANAF CP", "Model S° (J/(mol K))", "JANAF S°", "Model ΔH from 298.15 K (kJ/mol)", "JANAF ΔH"],
    evaluate({ molecule: key, t }) {
      const molecule = molecules[key];
      const point = molecularGas(molecule, t);
      const frozen = gasConstant * (2.5 + point.rotationalCapacity);
      const curve = temperatures.map(value => molecularGas(molecule, value));
      const maximum = Math.max(...curve.map(item => item.cp), ...molecule.reference.map(row => row[1]));
      return {
        stats: [["CP (J/(mol K))", point.cp], ["CV (J/(mol K))", point.cv], ["Rotation, share of CV/R", point.rotationalCapacity],
          ["Vibration, share of CV/R", point.vibrationalCapacity], ["Vibrational temperatures (K)", point.modes.map(mode => Math.round(mode.theta).toLocaleString("en")).join(", ")],
          ["Entropy at 1 bar (J/(mol K))", point.entropy], ["ΔH from 298.15 K (kJ/mol)", enthalpyChange(molecule, t) / 1000]],
        note: t > 2000
          ? "At this temperature real bonds depart from the harmonic model, and the table values rise above the curve."
          : point.vibrationalCapacity < .05
            ? "Vibration is nearly frozen. Translation, rotation, and expansion work account for almost all of CP."
            : "Vibration is partly open. A constant heat capacity would misjudge the heat needed over a wide temperature range.",
        plots: [
          { series: [line([[lowestTemperature, frozen], [highestTemperature, frozen]], gold, { dash: true }),
            line(curve.map((item, i) => [temperatures[i], item.cp])),
            { points: molecule.reference.map(row => [row[0], row[1]]), style: "points", color: gold }, dot(t, point.cp)],
            domain: [0, highestTemperature], yMin: 20, yMax: maximum * 1.05, xLabel: "Temperature (K)", yLabel: "CP (J/(mol K))" },
          { series: [...point.modes.map((_, index) => line(curve.map((item, i) => [temperatures[i], item.modes[index].capacity]), crimson)),
            ...point.modes.map(mode => dot(t, mode.capacity, blue))],
            domain: [0, highestTemperature], yMax: 1.05, xLabel: "Temperature (K)", yLabel: "Heat capacity of one mode / R" }
        ],
        rows: molecule.reference.map(([value, cp, s, h]) => {
          const model = molecularGas(molecule, value);
          return [value, model.cp, cp, model.entropy, s, enthalpyChange(molecule, value) / 1000, h];
        })
      };
    }
  }
};
