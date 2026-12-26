import { range, select } from "./ui.js";
import { acidGroups, bindingSites, equilibriumMixture, flameTemperature, halfFilling, reactions, reactionState } from "./reaction-models.js";
import { crimson, gold, dot, line, samples } from "./process-ui.js";

const shortNames = { nitrogen: "N₂", hydrogen: "H₂", ammonia: "NH₃", "carbon-monoxide": "CO", "carbon-dioxide": "CO₂", water: "H₂O", methane: "CH₄" };

export const reactionDefinitions = {
  "balance-of-a-reaction": {
    fields: select("reaction", "Reaction", Object.entries(reactions).map(([key, item]) => [key, item.name]))
      + range("t", "Temperature (K)", 300, 1400, 723, 1) + range("logP", "Pressure, log₁₀ (bar)", -1, 3, 0, .1),
    presets: [["Ammonia plant", { reaction: "ammonia", t: 723, logP: 2.3 }], ["Reformer", { reaction: "reforming", t: 1100, logP: 1.4 }], ["Shift reactor", { reaction: "shift", t: 500, logP: 1.4 }]],
    prompt: "For each reaction decide first which side has more movers and which side has less energy. Then predict what pressure and temperature do.",
    plots: [
      ["Yield at this pressure", "The fraction of the limiting reactant that reacts at equilibrium, from molecular data alone. The dashed line is ten times higher pressure."],
      ["Gibbs energy along the reaction", "The mixture slides to the lowest point of the curve."]
    ],
    headings: ["T (K)", "log₁₀ K", "Heat of reaction (kJ/mol)", "Yield (%)"],
    evaluate({ reaction, t, logP }) {
      const { nu, feed, product } = reactions[reaction], pressure = 10 ** logP;
      const state = reactionState(nu, t), mixture = equilibriumMixture(nu, feed, t, pressure);
      const grid = samples(55).map(s => 300 + 1100 * s);
      const yields = value => grid.map(x => [x, 100 * equilibriumMixture(nu, feed, x, value).conversion]);
      // Integrate the driving force RT(ln Q - ln K) from the feed to obtain the Gibbs energy.
      const full = mixture.extent / mixture.conversion, steps = 200;
      let sum = 0;
      const landscape = [[0, 0]];
      for (let i = 0; i < steps; i++) {
        sum += .008314463 * t * (mixture.quotient(full * (i + .5) / steps) - state.lnK) * full / steps;
        landscape.push([100 * (i + 1) / steps, sum]);
      }
      const here = landscape.reduce((best, point) => Math.abs(point[0] - 100 * mixture.conversion) < Math.abs(best[0] - 100 * mixture.conversion) ? point : best);
      const heights = landscape.map(point => point[1]);
      return {
        stats: [["Pressure (bar)", pressure], ["log₁₀ K", state.lnK / Math.LN10], ["Heat of reaction (kJ/mol)", state.enthalpy], ["Entropy of reaction (J/(mol K))", state.entropy],
          ["Yield (%)", 100 * mixture.conversion], [`${shortNames[product]} in the mixture (%)`, 100 * mixture.fractions[product]]],
        note: state.change === 0
          ? "Both sides have the same number of movers. Pressure changes nothing, and the two curves coincide."
          : state.change < 0
            ? "The product side has fewer movers. Pressure helps and heat hurts."
            : "The product side has more movers. Heat helps and pressure hurts.",
        plots: [
          { series: [line(yields(pressure)), line(yields(10 * pressure), crimson, { dash: true }), dot(t, 100 * mixture.conversion)], domain: [300, 1400], xTicks: [300, 600, 900, 1200], yMax: 105, xLabel: "Temperature (K)", yLabel: "Yield (%)" },
          { series: [line(landscape), dot(...here)], domain: [0, 100], xTicks: [0, 25, 50, 75, 100], yMin: Math.min(...heights) - 2, yMax: Math.max(...heights) + 2, xLabel: "Reaction completed (%)", yLabel: "G − G(feed) (kJ)" }
        ],
        rows: [300, 500, 700, 900, 1100, 1300].map(x => { const row = reactionState(nu, x); return [x, row.lnK / Math.LN10, row.enthalpy, 100 * equilibriumMixture(nu, feed, x, pressure).conversion]; })
      };
    }
  },
  "how-hot-is-a-flame": {
    fields: range("excess", "Extra air (%)", 0, 200, 0, 5) + range("preheat", "Temperature of the incoming air (K)", 298, 1000, 298, 1),
    presets: [["Lean burner", { excess: 100 }], ["Preheated air", { preheat: 800 }]],
    prompt: "Doubling the air supplies more oxygen. Will the flame become hotter?",
    plots: [["Highest flame temperature", "Methane in air without heat loss, if every molecule burns completely. The dashed curve starts with air at 298 K."]],
    headings: ["Extra air (%)", "Air at 298 K: flame (K)", "Your air: flame (K)"],
    evaluate({ excess, preheat }) {
      const result = flameTemperature(excess / 100, preheat), grid = samples(25).map(s => 200 * s);
      return {
        stats: [["Flame temperature (K)", result], ["Moles of gas heated per mole of methane", 1 + 2 * (1 + excess / 100) * 100 / 21]],
        note: result > 2100 ? "At this temperature some carbon dioxide and water would break apart, and a real flame is cooler by a hundred kelvins or more."
          : "Air that does not take part in burning must still be heated. It carries the energy away.",
        plots: [{ series: [line(grid.map(x => [x, flameTemperature(x / 100)]), crimson, { dash: true }), line(grid.map(x => [x, flameTemperature(x / 100, preheat)])), dot(excess, result)], domain: [0, 200], xTicks: [0, 50, 100, 150, 200], yMin: 1000, yMax: 3000, xLabel: "Extra air (%)", yLabel: "Temperature (K)" }],
        rows: [0, 20, 50, 100, 200].map(x => [x, flameTemperature(x / 100), flameTemperature(x / 100, preheat)])
      };
    }
  },
  "filling-sites-together": {
    fields: range("count", "Sites that work as a team", 1, 8, 4) + range("coupling", "Help between filled sites, c", 1, 10, 4, .5) + range("pressure", "Pressure (mmHg)", 1, 120, 26),
    presets: [["Single sites", { count: 1 }], ["Hemoglobin-like", { count: 4, coupling: 4, pressure: 26 }], ["Muscle at work", { count: 4, coupling: 4, pressure: 20 }]],
    prompt: "Let the sites help each other while the pressure at half filling stays the same. Does the molecule hold more, less, or neither?",
    plots: [
      ["Filled fraction", "Blue is your team and dashed crimson a set of independent sites. Both are half full at 26 mmHg."],
      ["How many guests at this pressure?", "The share of molecules holding each number of guests."]
    ],
    headings: ["Pressure (mmHg)", "Team filled (%)", "Independent filled (%)"],
    evaluate({ count, coupling, pressure }) {
      const scale = halfFilling(count, coupling) / 26, at = p => bindingSites(count, scale * p, coupling), alone = p => p / (p + 26);
      const here = at(pressure), grid = samples(120).map(s => 120 * s);
      return {
        stats: [["Filled (%)", 100 * here.filled], ["Independent sites (%)", 100 * alone(pressure)], ["Hill coefficient at half filling", at(26).hill],
          ["Delivered from 100 to 20 mmHg (%)", 100 * (at(100).filled - at(20).filled)], ["Independent sites deliver (%)", 100 * (alone(100) - alone(20))]],
        note: count === 1 || coupling === 1 ? "The sites do not notice each other. The curve is the one of Langmuir."
          : "Partly filled molecules become rare. The curve is steeper and the number of guests fluctuates more.",
        plots: [
          { series: [line(grid.map(p => [p, 100 * at(p).filled])), line(grid.map(p => [p, 100 * alone(p)]), crimson, { dash: true }), dot(pressure, 100 * here.filled)], domain: [0, 120], xTicks: [0, 20, 40, 60, 80, 100, 120], yMax: 100, xLabel: "Pressure (mmHg)", yLabel: "Filled (%)" },
          { series: [{ style: "bars", points: here.probabilities.map((value, i) => [i, 100 * value]), color: gold }], domain: [-.5, count + .5], xTicks: here.probabilities.map((_, i) => i), yMax: 100, xLabel: "Guests on one molecule", yLabel: "Molecules (%)" }
        ],
        rows: [10, 20, 26, 40, 60, 100].map(p => [p, 100 * at(p).filled, 100 * alone(p)])
      };
    }
  },
  "a-chain-of-acids": {
    fields: range("pH", "pH", 1, 10, 5, .1) + range("shift", "Cost of a charged neighbor (pH units)", 0, 2.5, .5, .05),
    presets: [["Neighbors do not matter", { shift: 0 }], ["Neighbors as in glutaric acid", { shift: .48 }], ["Very close neighbors", { shift: 2 }]],
    prompt: "All groups are the same acid with pK 4.6. Where is each one half charged: alone, in a pair, and in a long chain? Guess the order before you look.",
    plots: [
      ["Charged groups", "Blue is a group in an endless chain, gold a group in a pair, and dashed crimson a group alone. In this model only next neighbors notice each other."],
      ["The pair at this pH", "The share of pairs with no charge, one charge, and two charges."]
    ],
    headings: ["pH", "Alone (%)", "In a pair (%)", "In a chain (%)"],
    evaluate({ pH, shift }) {
      const at = value => acidGroups(value - 4.6, shift), here = at(pH), grid = samples(120).map(s => 1 + 9 * s);
      const curve = key => grid.map(value => [value, 100 * at(value)[key]]);
      return {
        stats: [["Alone, charged (%)", 100 * here.single], ["In a pair, charged (%)", 100 * here.pair], ["In a chain, charged (%)", 100 * here.chain],
          ["Next to a charge in the chain, charged (%)", 100 * here.neighborCharged]],
        note: shift === 0 ? "The groups do not notice each other. All three curves are one."
          : "Charges avoid each other. Compare the share of charged groups in the chain with the share next to a charge.",
        plots: [
          { series: [line(curve("chain")), line(curve("pair"), gold), line(curve("single"), crimson, { dash: true }), dot(pH, 100 * here.chain)], domain: [1, 10], xTicks: [2, 4, 6, 8, 10], yMax: 100, xLabel: "pH", yLabel: "Charged (%)" },
          { series: [{ style: "bars", points: here.pairStates.map((value, i) => [i, 100 * value]), color: gold }], domain: [-.5, 2.5], xTicks: [0, 1, 2], yMax: 100, xLabel: "Charges on the pair", yLabel: "Pairs (%)" }
        ],
        rows: [3, 4, 4.6, 5, 6, 7].map(value => [value, 100 * at(value).single, 100 * at(value).pair, 100 * at(value).chain])
      };
    }
  }
};
