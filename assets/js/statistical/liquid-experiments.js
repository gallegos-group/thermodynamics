import { range, select } from "./ui.js";
import {
  coexistence, criticalPoint, hardSphere, hardSphereSeries, monteCarloDisks, neighborsWithin, squareWellFluid, squareWellTerms, vanDerWaalsWell
} from "./liquid-models.js";
import { molarVolume, pressureInBar, saftFluid, saftFluids, saftTerms } from "./saft-models.js";
import { saftReference } from "./real-fluid-data.js";
import { blue, crimson, gold, dot, line, samples } from "./process-ui.js";

const remembered = new Map();
function once(key, make) {
  if (!remembered.has(key)) remembered.set(key, make());
  return remembered.get(key);
}
const perSigma = 6 / Math.PI;

// Coexistence densities (segments per σ³) of a square-well fluid from low to near-critical temperature.
const envelope = (key, make, temperatures) => once(key, () => temperatures.flatMap(t => {
  const pair = coexistence(make(t));
  return pair ? [{ t, gas: perSigma * pair.gas, liquid: perSigma * pair.liquid, pressure: pair.pressure }] : [];
}));
const outline = rows => [...rows.map(row => [row.gas, row.t]), ...rows.map(row => [row.liquid, row.t]).reverse()];

export const liquidDefinitions = {
  "looking-around-a-molecule": {
    fields: select("kind", "Interaction", [["attract", "Repulsion and attraction"], ["hard", "Hard disks, no attraction"]])
      + range("d", "Density (disks per diameter squared)", .05, .85, .75, .05)
      + range("t", "Temperature kT/ε (used with attraction)", .45, 2, .7, .05),
    presets: [["Dilute gas", { kind: "attract", d: .05, t: 1 }], ["Liquid", { kind: "attract", d: .75, t: .7 }], ["Crowd without attraction", { kind: "hard", d: .75 }]],
    prompt: "Choose a dense fluid and then remove the attraction. Will the first ring of neighbors disappear?",
    plots: [
      ["One arrangement of the molecules", "Centers of 96 flat molecules after many random moves. Molecules leaving one side return on the other."],
      ["Pair distribution", "How crowded it is at distance r from a molecule, compared with the average. The dashed line is a fluid without structure."]
    ],
    headings: ["Distance r/σ", "g(r)"],
    evaluate({ kind, d, t }) {
      const result = once(`${kind}|${d}|${t}`, () => monteCarloDisks({ density: d, temperature: kind === "hard" ? Infinity : t }));
      const peak = result.g.reduce((best, point) => point[1] > best[1] ? point : best);
      return {
        stats: [["Peak of g(r)", peak[1]], ["Distance of the peak (r/σ)", peak[0]], ["Neighbors closer than 1.5σ", neighborsWithin(result.g, d, 1.5)],
          ["Neighbors without structure", d * Math.PI * 1.5 ** 2 - 1], ...(kind === "hard" ? [] : [["Energy per molecule / ε", result.energy]])],
        note: d < .2
          ? "Each molecule mostly sees empty space. Any peak comes from the attraction of the pair itself."
          : kind === "hard"
            ? "No disk attracts another, yet neighbors gather at contact. The rest of the crowd pushes them there."
            : "Neighbors form a shell, and the shell keeps the next molecules out. The order fades after a few diameters.",
        plots: [
          { series: [{ points: result.positions, style: "points", color: blue }], domain: [0, result.width], yMax: result.height, xLabel: "x/σ", yLabel: "y/σ" },
          { series: [line(result.g), line([[0, 1], [result.g.at(-1)[0], 1]], crimson, { dash: true })], domain: [0, Math.ceil(result.g.at(-1)[0])],
            yMax: Math.max(2, 1.1 * peak[1]), xLabel: "r/σ", yLabel: "g(r)" }
        ],
        rows: result.g.filter((_, i) => i % 3 === 0)
      };
    }
  },
  "hard-spheres-under-pressure": {
    fields: range("eta", "Fraction of space filled by spheres, η", .01, .6, .3, .01),
    presets: [["Freezing begins", { eta: .49 }], ["Dilute", { eta: .05 }]],
    prompt: "The van der Waals equation says that a hard-sphere fluid jams when a quarter of the space is filled. Is it too pessimistic or too optimistic?",
    plots: [["Pressure compared with an ideal gas", "Blue is Carnahan–Starling, dashed crimson is van der Waals, and gold is the virial series with two corrections. Shading marks where the crystal takes over."]],
    headings: ["η", "Carnahan–Starling", "Van der Waals", "Two corrections", "Seven corrections"],
    evaluate({ eta }) {
      const curve = f => samples(120).map(s => .005 + .595 * s).map(x => [x, f(x)]);
      const z = hardSphere.compressibility(eta);
      return {
        stats: [["Pressure / ideal", z], ["Van der Waals", eta < .25 ? hardSphere.vanDerWaals(eta) : "jammed"],
          ["Crowding at contact, g(σ)", hardSphere.contact(eta)], ["Entropy lost to crowding (per molecule, in k)", hardSphere.freeEnergy(eta)]],
        note: eta > hardSphere.freezing
          ? "A crystal now gives each sphere more room to rattle than the disordered fluid does. The fluid wants to freeze."
          : eta > .25
            ? "Van der Waals forbids this density. Real spheres share their excluded regions, so there is still room to move."
            : "The equations agree at low density, where only pairs of spheres meet.",
        plots: [{ series: [line(curve(hardSphere.compressibility)), line(curve(hardSphere.vanDerWaals).filter(([x, y]) => x < .249 && y < 30), crimson, { dash: true }),
          line(curve(x => hardSphereSeries(x, 2)), gold), dot(eta, z)], domain: [0, .6], xTicks: [0, .1, .2, .3, .4, .5, .6], yMin: 0, yMax: 20,
          band: [hardSphere.freezing, .6], xLabel: "Filled fraction η", yLabel: "P / ideal-gas P" }],
        rows: [.05, .1, .2, .3, .4, .45, .494].map(x => [x, hardSphere.compressibility(x), x < .25 ? hardSphere.vanDerWaals(x) : "—", hardSphereSeries(x, 2), hardSphereSeries(x, 7)])
      };
    }
  },
  "attraction-on-a-skeleton": {
    fields: range("eta", "Filled fraction η", .02, .5, .35, .01) + range("t", "Temperature kT/ε", .7, 2, 1, .05),
    presets: [["Liquid", { eta: .35, t: 1 }], ["Thin gas", { eta: .03, t: 1 }], ["Hot", { eta: .35, t: 2 }]],
    prompt: "The first correction averages the attraction over hard spheres. The second lets the molecules respond to it. Where will the second matter more: in a thin gas or in a dense liquid?",
    plots: [
      ["Coexisting densities", "Dashed crimson is van der Waals. Gold uses the first correction and blue uses both. The point is the simulated critical temperature."],
      ["Free energy per molecule", "The rise from repulsion and the fall from attraction. The gold curve is their sum."]
    ],
    headings: ["kT/ε", "Vapor, first order", "Liquid, first order", "Vapor, second order", "Liquid, second order"],
    evaluate({ eta, t }) {
      const temperatures = samples(22).map(s => .7 + .71 * s);
      const first = envelope("first", value => squareWellFluid(value, { order: 1 }), temperatures);
      const second = envelope("second", value => squareWellFluid(value), temperatures.map(value => Math.min(1.325, .7 + (value - .7) * .625 / .71)));
      const simple = once("simple", () => samples(16).map(s => .4 + .3 * s).map(value => {
        const pair = coexistence(vanDerWaalsWell(value), { maximum: .2499 });
        return { t: value, gas: perSigma * pair.gas, liquid: perSigma * pair.liquid };
      }));
      const terms = squareWellTerms(eta, t);
      const sweep = samples(80).map(s => .005 + .5 * s);
      const at = x => squareWellTerms(x, t);
      const low = Math.min(...sweep.map(x => at(x).attraction)), high = hardSphere.freeEnergy(.505);
      return {
        stats: [["Repulsion (kT)", terms.repulsion], ["First correction (kT)", terms.firstOrder], ["Second correction (kT)", terms.attraction - terms.firstOrder],
          ["Second / first (%)", 100 * (terms.attraction / terms.firstOrder - 1)]],
        note: eta < .15
          ? "There is room to gather, so the molecules use it. The response to attraction is a large part of the effect."
          : "The crowd leaves little freedom to rearrange. The average over hard spheres is nearly the whole answer.",
        plots: [
          { series: [line(outline(simple), crimson, { dash: true }), line(outline(first), gold), line(outline(second)), dot(.31, 1.218)],
            domain: [0, 1], xTicks: [0, .2, .4, .6, .8, 1], yMin: .4, yMax: 1.5, xLabel: "Density ρσ³", yLabel: "kT/ε" },
          { series: [line(sweep.map(x => [x, at(x).repulsion]), blue), line(sweep.map(x => [x, at(x).attraction]), crimson),
            line(sweep.map(x => [x, at(x).repulsion + at(x).attraction]), gold), dot(eta, terms.repulsion + terms.attraction)],
            domain: [0, .505], xTicks: [0, .1, .2, .3, .4, .5], yMin: 1.05 * low, yMax: 1.05 * high, xLabel: "Filled fraction η", yLabel: "Free energy / kT" }
        ],
        rows: [.8, 1, 1.1, 1.2, 1.3].map(value => {
          const a = coexistence(squareWellFluid(value, { order: 1 })), b = coexistence(squareWellFluid(value));
          return [value, a.gas * perSigma, a.liquid * perSigma, b.gas * perSigma, b.liquid * perSigma];
        })
      };
    }
  },
  "build-a-molecule": {
    fields: range("chain", "Beads in the chain", 1, 8, 1) + select("sites", "Sticky spots", [["0", "None"], ["2", "Two (forms chains)"], ["4", "Four (forms networks)"]])
      + range("bond", "Energy of one bond / ε", 2, 12, 8, 1) + range("t", "Temperature kT/ε", .8, 2.4, 1, .05),
    presets: [["Argon-like", { chain: 1, sites: "0" }], ["Alkane-like", { chain: 4, sites: "0" }], ["Alcohol-like", { chain: 2, sites: "2", bond: 8 }], ["Water-like", { chain: 1, sites: "4", bond: 8 }]],
    prompt: "Which will raise the boiling temperature of a small molecule more: joining it to a second one permanently, or giving it two sticky spots?",
    plots: [
      ["Coexisting densities", "Dashed crimson is the single sphere. Blue is your molecule."],
      ["What each feature contributes in the liquid", "Free energy per molecule in kT."]
    ],
    headings: ["kT/ε", "Vapor segments ρσ³", "Liquid segments ρσ³", "Pressure (ε/σ³)"],
    evaluate({ chain, sites, bond, t }) {
      const options = { chain, sites: Number(sites), bond };
      const grid = samples(18);
      const base = envelope("sphere", value => squareWellFluid(value), grid.map(s => .7 + .625 * s));
      const key = `${chain}|${sites}|${sites === "0" ? 0 : bond}`;
      const limit = once(`critical|${key}`, () => criticalPoint(value => squareWellFluid(value, options), .8, 5).temperature);
      const mine = envelope(key, value => squareWellFluid(value, options), grid.map(s => .8 + (.998 * limit - .8) * (1 - (1 - s) ** 2)));
      const pair = coexistence(squareWellFluid(t, options));
      const eta = pair?.liquid ?? .3;
      const terms = squareWellTerms(eta, t, options);
      const bars = [terms.repulsion, terms.attraction, terms.connection, terms.association];
      const gasTerms = pair && squareWellTerms(pair.gas, t, options);
      return {
        stats: [["Critical temperature kT/ε", limit], ...(pair ? [["Vapor pressure (ε/σ³)", pair.pressure * t], ["Liquid filled fraction", pair.liquid]] : [["At this temperature", "one phase"]]),
          ...(sites === "0" ? [] : [["Sticky spots bonded in the liquid (%)", 100 * (1 - terms.unbonded)], ...(pair ? [["Bonded in the vapor (%)", 100 * (1 - gasTerms.unbonded)]] : [])])],
        note: !pair
          ? "This molecule does not form a liquid at this temperature. The bars show a fluid with 30 percent of the space filled."
          : sites !== "0"
            ? "Bonds favor the liquid because partners are close by. Heating or dilution breaks them."
            : chain > 1
              ? "Each bead brings its own attraction, but the chain has the freedom of only one molecule. It pays to stay in the liquid."
              : "A single sphere condenses when attraction outweighs the loss of room.",
        plots: [
          { series: [line(outline(base), crimson, { dash: true }), line(outline(mine)), ...(pair ? [dot(perSigma * pair.gas, t), dot(perSigma * pair.liquid, t)] : [])],
            domain: [0, 1], xTicks: [0, .2, .4, .6, .8, 1], yMin: .6, yMax: Math.max(1.5, 1.08 * limit), xLabel: "Segments per σ³", yLabel: "kT/ε" },
          { series: [{ style: "bars", points: bars.map((value, i) => [i, Math.max(0, value)]), color: blue }, { style: "bars", points: bars.map((value, i) => [i, Math.min(0, value)]), color: crimson }],
            domain: [-.5, 3.5], xTicks: [0, 1, 2, 3], xFormat: i => ["Repulsion", "Attraction", "Connection", "Bonding"][i], yMin: 1.1 * Math.min(0, ...bars), yMax: 1.1 * Math.max(...bars), xLabel: "Feature", yLabel: "Free energy / kT" }
        ],
        rows: mine.filter((_, i) => i % 3 === 0).map(row => [row.t, row.gas, row.liquid, row.pressure * row.t])
      };
    }
  },
  "test-a-molecular-equation-of-state": {
    fields: select("fluid", "Fluid", Object.entries(saftFluids).map(([key, fluid]) => [key, fluid.name]), "propane")
      + range("t", "Temperature divided by critical temperature", .5, .95, .7, .05),
    presets: [["Propane", { fluid: "propane", t: .7 }], ["Ethanol", { fluid: "ethanol", t: .7 }]],
    prompt: "Peng–Robinson missed the volume of simple liquids by about ten percent. Will an equation built from packed, attracting chains do better?",
    plots: [
      ["Vapor pressure", "Blue is PC-SAFT and gold points are reference values. The scale is logarithmic."],
      ["Free energy of the liquid by feature", "In kT per molecule."]
    ],
    headings: ["T (K)", "PC-SAFT P (bar)", "Reference P (bar)", "PC-SAFT liquid (cm³/mol)", "Reference liquid (cm³/mol)"],
    evaluate({ fluid: key, t }) {
      const fluid = saftFluids[key], data = saftReference[key];
      const row = data[Math.max(0, Math.min(data.length - 1, Math.round((t - .5) / .05)))];
      const at = temperature => once(`saft|${key}|${temperature}`, () => {
        const pair = coexistence(saftFluid(fluid, temperature));
        return { pair, pressure: pressureInBar(pair.pressure, temperature), liquid: molarVolume(pair.liquidState.density) };
      });
      const curve = data.map(([temperature]) => ({ temperature, ...at(temperature) }));
      const state = at(row[0]);
      const terms = saftTerms(fluid, row[0], state.pair.liquid);
      const bars = [terms.spheres, terms.chain, terms.attraction, terms.association];
      const logs = data.map(item => Math.log(item[1]));
      return {
        stats: [["Temperature (K)", row[0]], ["Vapor pressure (bar)", state.pressure], ["Reference (bar)", row[1]], ["Liquid volume (cm³/mol)", state.liquid], ["Reference (cm³/mol)", row[2]],
          ...(fluid.bond ? [["Sites bonded in the liquid (%)", 100 * (1 - terms.unbonded)]] : [])],
        note: fluid.bond
          ? "Without the bonding term this molecule would boil far too easily. Heating breaks bonds, and their share of the free energy shrinks."
          : "Three numbers with a molecular meaning fix the size, the attraction, and the length of this molecule.",
        plots: [
          { series: [line(curve.map(item => [1000 / item.temperature, Math.log(item.pressure)])), ...data.map(item => dot(1000 / item[0], Math.log(item[1]), gold)), dot(1000 / row[0], Math.log(state.pressure))],
            domain: [.98 * 1000 / data.at(-1)[0], 1.02 * 1000 / data[0][0]], yMin: Math.min(...logs) - .5, yMax: Math.max(...logs) + .5, xLabel: "1000 K / T", yLabel: "ln(P / bar)" },
          { series: [{ style: "bars", points: bars.map((value, i) => [i, Math.max(0, value)]), color: blue }, { style: "bars", points: bars.map((value, i) => [i, Math.min(0, value)]), color: crimson }],
            domain: [-.5, 3.5], xTicks: [0, 1, 2, 3], xFormat: i => ["Spheres", "Connection", "Attraction", "Bonding"][i], yMin: 1.1 * Math.min(...bars), yMax: 1.1 * Math.max(...bars), xLabel: "Feature", yLabel: "Free energy / kT" }
        ],
        rows: curve.map((item, i) => [data[i][0], item.pressure, data[i][1], item.liquid, data[i][2]])
      };
    }
  }
};
