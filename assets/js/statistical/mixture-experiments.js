import { range, select } from "./ui.js";
import { vanDerWaals } from "./real-fluid-models.js";
import { vanDerWaalsCoexistence } from "./phase-models.js";
import {
  activity, bubblePoint, boilingTemperature, commonTangent, criticalChi, debyeLength, flash, floryHuggins, ionActivity,
  liquids, mixingFreeEnergy, osmoticPressure, vaporPressure
} from "./mixture-models.js";
import { ethanolWater, singleIons } from "./mixture-data.js";
import { blue, crimson, gold, dot, line, samples } from "./process-ui.js";

const fractions = samples(160).map(s => .001 + .998 * s);
const tenths = [0, .2, .4, .6, .8, 1];

// Van der Waals molar Helmholtz energy over PcVc.
const helmholtz = (t, v) => -8 * t / 3 * Math.log(3 * v - 1) - 3 / v;
const pressureAt = (t, v) => vanDerWaals(t, 1 / v).pressure;

// Three formulas adjusted to the same two dilute limits, ln γ = 1.68 for ethanol in water and 0.923 for water in ethanol.
export const ethanolModels = {
  "van Laar": activity.vanLaar(1.68, .923),
  Wilson: activity.wilson(.211338526, .874294043),
  NRTL: activity.nrtl(-.1299778, 1.81514618)
};
const colors = { "van Laar": blue, Wilson: crimson, NRTL: gold };

const pairs = {
  aromatic: { name: "Benzene and toluene (ideal)", fluids: [liquids.benzene, liquids.toluene], gamma: activity.ideal() },
  alcohol: { name: "Ethanol and water", fluids: [liquids.ethanol, liquids.water], gamma: ethanolModels["van Laar"] }
};

export const mixtureDefinitions = {
  "trading-volume-for-pressure": {
    fields: range("t", "Temperature divided by critical temperature", .8, 1.2, .9, .01) + range("v", "Volume divided by critical volume", .6, 5, 1.5, .05),
    presets: [["Above critical", { t: 1.1 }], ["Liquid", { t: .9, v: .65 }], ["Vapor", { t: .9, v: 3.5 }]],
    prompt: "The slope of the left curve is minus the pressure and the intercept of its tangent is G. What must G(P) look like when two volumes share one tangent?",
    plots: [
      ["Helmholtz energy against volume", "Blue is A/(PcVc) and crimson is the tangent at your volume. Its intercept at V = 0 is G."],
      ["Gibbs energy against pressure", "The same fluid in the new variable. The lowest branch is the stable one."]
    ],
    headings: ["V/Vc", "P/Pc", "A/(PcVc)", "G/(PcVc)"],
    evaluate({ t, v }) {
      const p = pressureAt(t, v), a = helmholtz(t, v), g = a + p * v;
      const volumes = samples(200).map(s => .55 * (12 / .55) ** s);
      const shown = volumes.filter(x => x <= 5.2);
      const curve = volumes.map(x => { const q = pressureAt(t, x); return [q, helmholtz(t, x) + q * x]; }).filter(([q]) => q > 0 && q < 2);
      const boil = t < 1 ? vanDerWaalsCoexistence(t) : undefined;
      const values = shown.map(x => helmholtz(t, x)), gs = curve.map(point => point[1]);
      const stable = !boil || v <= 1 / boil.liquid || v >= 1 / boil.gas;
      return {
        stats: [["Pressure / Pc", p], ["A/(PcVc)", a], ["G = A + PV", g], ...(boil ? [["Pressure where two phases coexist / Pc", boil.pressure]] : [])],
        note: !boil ? "One pressure belongs to one volume. G(P) is a single smooth curve."
          : stable ? "This state lies on the lowest branch. Follow it to the corner, where the volume jumps."
            : "At this pressure another state has a lower Gibbs energy. The uniform fluid is not the stable one here.",
        plots: [
          { series: [line(shown.map((x, i) => [x, values[i]])), line([[0, g], [5.2, g - 5.2 * p]], crimson, { dash: true }), dot(v, a), dot(0, g, gold)],
            domain: [0, 5.2], xTicks: [0, 1, 2, 3, 4, 5], yMin: Math.min(...values, g) - .5, yMax: Math.max(...values, g) + .5, xLabel: "V/Vc", yLabel: "A/(PcVc)" },
          { series: [line(curve), ...(p > 0 && p < 2 ? [dot(p, g)] : [])], domain: [0, 2], xTicks: [0, .5, 1, 1.5, 2], yMin: Math.min(...gs) - .1, yMax: Math.max(...gs) + .1,
            marks: boil ? [{ value: boil.pressure, color: gold }] : [], xLabel: "P/Pc", yLabel: "G/(PcVc)" }
        ],
        rows: [.6, .8, 1, 1.5, 2, 3, 5].map(x => { const q = pressureAt(t, x); return [x, q, helmholtz(t, x), helmholtz(t, x) + q * x]; })
      };
    }
  },
  "reading-tangent-intercepts": {
    fields: range("chi", "Cost of unlike neighbors, χ", -2, 3.5, 1, .1) + range("x", "Mole fraction of species 1", .02, .98, .3, .02),
    presets: [["Ideal mixture", { chi: 0 }], ["Two liquids", { chi: 2.8, x: .08 }], ["Unlike partners attract", { chi: -1.5 }]],
    prompt: "Move the composition to the right. One intercept rises. What must the other one do?",
    plots: [["Gibbs energy of mixing", "Blue is the mixture and crimson the tangent. Gold points on the two axes are the chemical potentials relative to the pure liquids."]],
    headings: ["x₁", "ΔG/RT", "ln(γ₁x₁)", "ln(γ₂x₂)", "γ₁", "γ₂"],
    evaluate({ chi, x }) {
      const gamma = activity.regular(chi), f = value => mixingFreeEnergy(gamma, value);
      const mu = value => { const [a, b] = gamma(value); return [Math.log(value) + a, Math.log(1 - value) + b]; };
      const [one, two] = mu(x), split = commonTangent(f, 800);
      const top = Math.max(.1, ...fractions.map(f));
      return {
        stats: [["Species 1: (μ−μ*)/RT", one], ["Species 2: (μ−μ*)/RT", two], ["γ₁", Math.exp(gamma(x)[0])], ["γ₂", Math.exp(gamma(x)[1])],
          ...(split ? [["Two liquids between x₁ =", split[0]], ["and x₁ =", split[1]]] : [])],
        note: split
          ? x > split[0] && x < split[1] ? "One straight line touches the curve at two points below this composition. The mixture separates into two liquids." : "The mixture is stable here, but in the middle of the diagram it would separate into two liquids."
          : "The curve bends upward everywhere, so every composition is one stable liquid.",
        plots: [{ series: [line(fractions.map(value => [value, f(value)])), line([[0, two], [1, one]], crimson, { dash: true }), dot(x, f(x)), dot(0, two, gold), dot(1, one, gold),
          ...(split ? [line(split.map(value => [value, f(value)]), gold)] : [])], domain: [0, 1], xTicks: tenths, yMin: Math.max(-4, Math.min(one, two, ...fractions.map(f)) - .1), yMax: top + .1, xLabel: "x₁", yLabel: "ΔG/RT" }],
        rows: [.1, .3, .5, .7, .9].map(value => [value, f(value), ...mu(value), ...gamma(value).map(Math.exp)])
      };
    }
  },
  "mixing-on-a-lattice": {
    fields: select("n", "Units in the chain", [["1", "1 (small molecule)"], ["10", "10"], ["100", "100"], ["1000", "1000"]]) + range("chi", "Cost of unlike neighbors, χ", 0, 3, 1, .05)
      + range("phi", "Volume fraction of the chain species", .01, .99, .3, .01),
    presets: [["Small molecules", { n: "1", chi: 2.4, phi: .5 }], ["Polymer solution", { n: "1000", chi: .7, phi: .1 }]],
    prompt: "Keep χ = 1 and make one species longer. Will the mixture remain a single liquid?",
    plots: [
      ["Free energy per lattice site", "Blue is the mixture. The crimson line joins the two liquids if it separates."],
      ["Phase diagram", "Compositions of the two liquids for each value of χ. Below the curve there is one liquid."]
    ],
    headings: ["χ", "Dilute phase φ", "Concentrated phase φ"],
    evaluate({ n, chi, phi }) {
      const size = Number(n), f = value => floryHuggins(value, size, chi), limit = criticalChi(size);
      const split = commonTangent(f, 1500), grid = samples(14).slice(1).map(s => limit + (3 - limit) * s * s);
      const border = grid.flatMap(value => { const pair = commonTangent(p => floryHuggins(p, size, value), 1500); return pair ? [[value, ...pair]] : []; });
      const middle = 1 / (1 + Math.sqrt(size)), shown = fractions.map(value => [value, f(value)]);
      const inside = split && phi > split[0] && phi < split[1];
      return {
        stats: [["Critical χ", limit], ["Critical volume fraction", middle], ...(split ? [["Dilute phase φ", split[0]], ["Concentrated phase φ", split[1]]] : []),
          ...(inside ? [["Volume of concentrated phase (%)", 100 * (phi - split[0]) / (split[1] - split[0])]] : [])],
        note: inside ? "Unlike contacts cost more than the mixing entropy returns. The mixture separates into two liquids."
          : split ? "This composition is stable, although others at the same χ would separate."
            : "The mixing entropy wins at every composition.",
        plots: [
          { series: [line(shown), ...(split ? [line(split.map(value => [value, f(value)]), crimson, { dash: true })] : []), dot(phi, f(phi))], domain: [0, 1], xTicks: tenths,
            yMin: Math.min(...shown.map(p => p[1])) - .02, yMax: Math.max(.02, ...shown.map(p => p[1])) + .02, xLabel: "Volume fraction φ", yLabel: "ΔG/kT per site" },
          { series: [line([...border.map(row => [row[1], row[0]]).reverse(), [middle, limit], ...border.map(row => [row[2], row[0]])]), dot(phi, chi)], domain: [0, 1], xTicks: tenths, yMin: 0, yMax: 3, xLabel: "Volume fraction φ", yLabel: "χ" }
        ],
        rows: border.filter((_, i) => i % 2).map(row => row)
      };
    }
  },
  "three-models-one-solution": {
    fields: range("x", "Mole fraction of ethanol in the liquid", .01, .99, .2, .01),
    presets: [["Trace of ethanol", { x: .01 }], ["Near the azeotrope", { x: .9 }]],
    prompt: "Three formulas are forced to agree when either substance is very dilute. Will they also agree in between, and will they agree with the measurements?",
    plots: [
      ["Discomfort in the mixture", "ln γ of ethanol (falling) and water (rising). Blue is van Laar, crimson Wilson, gold NRTL."],
      ["Vapor above boiling ethanol and water at 1.013 bar", "Points are tabulated measurements. The dashed diagonal marks equal composition."]
    ],
    headings: ["x ethanol", "y, van Laar", "y, Wilson", "y, NRTL"],
    evaluate({ x }) {
      const names = Object.keys(ethanolModels), pair = pairs.alcohol.fluids;
      const vapor = (name, value) => bubblePoint(pair, ethanolModels[name], value, 1.01325);
      const grid = samples(50).map(s => .001 + .998 * s);
      return {
        stats: names.flatMap(name => [[`γ ethanol, ${name}`, Math.exp(ethanolModels[name](x)[0])], [`y ethanol, ${name}`, vapor(name, x).y]]),
        note: "The three formulas nearly coincide although their pictures differ. Agreement among them does not prove any of them. All three give less ethanol in the vapor than the tabulated values for dilute mixtures.",
        plots: [
          { series: names.flatMap(name => [0, 1].map(i => line(grid.map(value => [value, ethanolModels[name](value)[i]]), colors[name]))), domain: [0, 1], xTicks: tenths, yMin: 0, yMax: 1.8, marks: [{ value: x, color: "#858895" }], xLabel: "x ethanol", yLabel: "ln γ" },
          { series: [line([[0, 0], [1, 1]], "#858895", { dash: true }), ...names.map(name => line(grid.map(value => [value, vapor(name, value).y]), colors[name])), ...ethanolWater.map(row => dot(row[1], row[2], "#424958")), dot(x, vapor("van Laar", x).y)],
            domain: [0, 1], xTicks: tenths, yMax: 1, xLabel: "x ethanol", yLabel: "y ethanol" }
        ],
        rows: [.02, .1, .3, .5, .7, .9].map(value => [value, ...names.map(name => vapor(name, value).y)])
      };
    }
  },
  "boiling-diagram": {
    fields: select("pair", "Mixture at 1.013 bar", Object.entries(pairs).map(([key, item]) => [key, item.name])) + range("z", "Overall mole fraction of the first substance", .02, .98, .5, .02)
      + range("t", "Temperature (K)", 350, 384, 368, .25),
    presets: [["Worked flash", { pair: "aromatic", z: .5, t: 368 }], ["Azeotrope", { pair: "alcohol", z: .9, t: 351.5 }]],
    prompt: "Raise the temperature through the two-phase region. How do the amounts change, and how do the two compositions change?",
    plots: [["Boiling diagram", "Blue is the liquid and crimson the vapor. Between them both are present, and the gold line joins the two compositions."]],
    headings: ["x₁", "Boiling temperature (K)", "y₁"],
    evaluate({ pair, z, t }) {
      const { fluids, gamma } = pairs[pair];
      const grid = samples(80).map(value => ({ x: value, ...bubblePoint(fluids, gamma, value, 1.01325) }));
      // For a given overall composition iterate the liquid composition, whose activity coefficients set the K values.
      let result = flash([z, 1 - z], [1, 1]), x = z;
      for (let i = 0; i < 300; i++) {
        const g = gamma(Math.min(1 - 1e-9, Math.max(1e-9, x))).map(Math.exp);
        result = flash([z, 1 - z], fluids.map((fluid, j) => g[j] * vaporPressure(fluid, t) / 1.01325));
        x += .5 * (result.x[0] / (result.x[0] + result.x[1]) - x);
      }
      const both = result.vapor > 1e-6 && result.vapor < 1 - 1e-6;
      const temperatures = [...grid.map(row => row.temperature), ...fluids.map(fluid => boilingTemperature(fluid, 1.01325))];
      return {
        stats: [["Vapor fraction (%)", 100 * result.vapor], ...(both ? [["Liquid x₁", result.x[0]], ["Vapor y₁", result.y[0]]] : [["State", result.vapor > .5 ? "all vapor" : "all liquid"]]),
          ["First bubble at (K)", bubblePoint(fluids, gamma, z, 1.01325).temperature]],
        note: both ? "The overall composition fixes only the amounts. The compositions follow from the temperature and pressure."
          : result.vapor > .5 ? "Everything has evaporated. The vapor has the overall composition." : "No bubble has formed yet.",
        plots: [{ series: [line(grid.map(row => [row.x, row.temperature])), line(grid.map(row => [row.y, row.temperature]), crimson), ...(both ? [line([[result.x[0], t], [result.y[0], t]], gold), dot(result.x[0], t, blue), dot(result.y[0], t)] : []), dot(z, t, gold)],
          domain: [0, 1], xTicks: tenths, yMin: Math.min(...temperatures) - 2, yMax: Math.max(...temperatures) + 2, xLabel: "Mole fraction of the first substance", yLabel: "Temperature (K)" }],
        rows: grid.filter((_, i) => i % 10 === 0).map(row => [row.x, row.temperature, row.y])
      };
    }
  },
  "strangers-in-a-crowd": {
    fields: range("c", "Dissolved substance (mol per liter)", .01, 1.2, .3, .01) + select("parts", "Each unit separates into", [["1", "1 particle (sugar)"], ["2", "2 particles (table salt)"], ["3", "3 particles (calcium chloride)"]])
      + range("recovery", "Fraction of water recovered by reverse osmosis", 0, .9, .5, .05),
    presets: [["Blood", { c: .15, parts: "2" }], ["Seawater", { c: .55, parts: "2", recovery: .5 }]],
    prompt: "Replace sugar by the same number of moles of table salt. What changes, and by how much?",
    plots: [["Least work to recover fresh water", "Work per cubic meter of product at 25 °C, from an ideal dilute solution. It rises as the remaining solution becomes concentrated."]],
    headings: ["Recovery", "Least work (kWh/m³)"],
    evaluate({ c, parts, recovery }) {
      const particles = c * Number(parts), pressure = osmoticPressure(particles, 298.15);
      const work = r => pressure / 36 * (r === 0 ? 1 : -Math.log(1 - r) / r);
      return {
        stats: [["Dissolved particles (mol/L)", particles], ["Osmotic pressure (bar)", pressure], ["Height of water it can hold (m)", pressure * 1e5 / 9806.65],
          ["Freezing point (°C)", -1.86 * particles], ["Least work (kWh/m³)", work(recovery)]],
        note: "The formulas count particles and treat them as independent. For salts above a few tenths of a mole per liter, attraction between the ions makes the true values somewhat smaller.",
        plots: [{ series: [line(samples(90).map(s => .9 * s).map(r => [r, work(r)])), dot(recovery, work(recovery))], domain: [0, .9], xTicks: [0, .3, .6, .9], yMax: 1.1 * work(.9), xLabel: "Fraction of water recovered", yLabel: "kWh/m³" }],
        rows: [0, .25, .5, .75, .9].map(r => [r, work(r)])
      };
    }
  },
  "ions-and-their-clouds": {
    fields: range("logI", "Ionic strength, log₁₀ (mol/L)", -4, 0, -2, .1) + select("charge", "Charge of the ions", [["1", "1"], ["2", "2"], ["3", "3"]]) + range("size", "Closest approach (nm)", 0, .9, .4, .1),
    presets: [["Very dilute", { logI: -4 }], ["Blood", { logI: -.8, charge: "1" }], ["Doubly charged", { charge: "2", logI: -2, size: .6 }]],
    prompt: "Add salt. Will the cloud around an ion become thicker or thinner, and will the ion become more or less comfortable?",
    plots: [
      ["Where the cloud sits", "Share of the opposite charge found at each distance from the ion, for point ions."],
      ["Activity coefficient", "Dashed crimson is the limiting law and blue includes the size of the ions. Gold points are tabulated single-ion values."]
    ],
    headings: ["Ionic strength (mol/L)", "Debye length (nm)", "Limiting law γ", "With size γ"],
    evaluate({ logI, charge, size }) {
      const strength = 10 ** logI, z2 = Number(charge) ** 2, length = debyeLength(strength);
      const radii = samples(120).map(s => 6 * length * s);
      const logs = samples(80).map(s => -4 + 4 * s);
      const gamma = (value, a) => Math.exp(ionActivity(value, z2, a));
      return {
        stats: [["Ionic strength (mol/L)", strength], ["Debye length (nm)", length], ["γ, limiting law", gamma(strength, 0)], ["γ with ion size", gamma(strength, size)]],
        note: strength > .1 ? "The cloud is now as thin as the ions are wide. Averages over a smooth cloud are no longer reliable."
          : "The most likely place for the balancing charge is one Debye length away.",
        plots: [
          { series: [line(radii.map(r => [r, r / length ** 2 * Math.exp(-r / length)]))], domain: [0, 6 * length], marks: [{ value: length, color: crimson }], yMax: .42 / length, xLabel: "Distance (nm)", yLabel: "Cloud charge per nm" },
          { series: [line(logs.map(value => [value, gamma(10 ** value, 0)]), crimson, { dash: true }), line(logs.map(value => [value, gamma(10 ** value, size)])), ...singleIons[charge].values.map((value, i) => dot(Math.log10(singleIons.strengths[i]), value, gold)), dot(logI, gamma(strength, size))],
            domain: [-4, 0], xTicks: [-4, -3, -2, -1, 0], yMax: 1, xLabel: "log₁₀ ionic strength (mol/L)", yLabel: "γ" }
        ],
        rows: [-4, -3, -2, -1].map(value => [10 ** value, debyeLength(10 ** value), gamma(10 ** value, 0), gamma(10 ** value, size)])
      };
    }
  }
};
