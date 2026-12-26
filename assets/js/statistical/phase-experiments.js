import { range, select, number } from "./ui.js";
import { gasConstant } from "./gas-models.js";
import { vanDerWaals } from "./real-fluid-models.js";
import {
  coexistingFluids, freeEnergyDensity, pengRobinsonCoexistence, spinodal, vanDerWaalsCoexistence
} from "./phase-models.js";
import { saturationReference } from "./real-fluid-data.js";
import { blue, crimson, gold, dot, line, samples } from "./process-ui.js";

const densities = samples(240).map(f => .01 + 2.49 * f);
const gray = "#9a9a9a";
const slopeOf = (t, d) => 8 * t / 3 * (Math.log(d / (3 - d)) + 3 / (3 - d)) - 6 * d;

// Fluid curves do not depend on the temperature slider, so compute each set once.
const curves = new Map();
function coexistenceCurves(key) {
  if (!curves.has(key)) {
    const fluid = coexistingFluids[key];
    const unit = 8 * fluid.pc / (3 * gasConstant * fluid.tc) * 100; // van der Waals critical density in mol/L
    const temperatures = samples(48).map(f => fluid.tc * (.5 + .495 * f));
    curves.set(key, {
      peng: temperatures.map(value => ({ t: value, ...pengRobinsonCoexistence(fluid, value) })),
      simple: temperatures.map(value => {
        const state = vanDerWaalsCoexistence(value / fluid.tc);
        return { t: value, pressure: state.pressure * fluid.pc, liquid: state.liquid * unit, gas: state.gas * unit };
      })
    });
  }
  return curves.get(key);
}

export const phaseDefinitions = {
  "splitting-a-fluid": {
    fields: range("t", "Temperature divided by critical temperature, T/Tc", .6, 1.1, .85, .01)
      + range("d", "Overall density divided by critical density, ρ/ρc", .05, 2.4, 1, .05),
    presets: [["Just below critical", { t: .97, d: 1 }], ["Mostly vapor", { t: .85, d: .5 }], ["Compressed liquid", { t: .85, d: 2.1 }]],
    prompt: "A cold fluid of medium density can stay uniform or split. If it splits, which will change as you add more molecules: the densities of the two parts, or the amount of each?",
    plots: [
      ["Free energy above the common tangent", "Blue is a uniform fluid. The dashed crimson line is the split fluid. Wherever blue lies above it, splitting wins."],
      ["Pressure along the isotherm", "Blue is the uniform fluid and dashed crimson the coexistence pressure. The shaded band marks where a uniform fluid falls apart."]
    ],
    headings: ["T/Tc", "P/Pc at coexistence", "Vapor ρ/ρc", "Liquid ρ/ρc", "Unstable from", "Unstable to"],
    evaluate({ t, d }) {
      const cold = t < 1;
      const pair = cold ? vanDerWaalsCoexistence(t) : undefined;
      const limit = cold ? spinodal(t) : undefined;
      const split = cold && d > pair.gas && d < pair.liquid;
      const touch = cold ? pair.gas : d;
      const slope = slopeOf(t, touch);
      const base = freeEnergyDensity(t, touch) - slope * touch;
      const above = value => freeEnergyDensity(t, value) - base - slope * value;
      const curve = densities.map(value => [value, above(value)]);
      const height = Math.max(.02, above(1)) * 2.2;
      const volume = split ? (d - pair.gas) / (pair.liquid - pair.gas) : d > 1 ? 1 : 0;
      const molecules = split ? volume * pair.liquid / d : volume;
      const uniform = vanDerWaals(t, d).pressure;
      const isotherm = densities.map(value => [value, vanDerWaals(t, value).pressure]);
      const unstable = split && d > limit.gas && d < limit.liquid;
      return {
        stats: [["Pressure / Pc", split ? pair.pressure : uniform],
          ...(split ? [["Vapor density / ρc", pair.gas], ["Liquid density / ρc", pair.liquid], ["Volume filled by liquid (%)", 100 * volume],
            ["Molecules in the liquid (%)", 100 * molecules], ["Free energy saved by splitting", above(d)]] : [["Density / ρc", d]])],
        note: !cold
          ? "The curve bends upward everywhere. No straight line lies below it, so the fluid stays uniform at every density."
          : !split
            ? `The fluid stays uniform because its density lies outside the range between ${number(pair.gas)} and ${number(pair.liquid)}.`
            : unstable
              ? "A uniform fluid falls apart at once here. It becomes liquid and vapor whose densities do not depend on the overall density."
              : "Splitting lowers the free energy, but a uniform fluid resists small disturbances here. It can wait in a metastable state until a droplet or bubble forms.",
        plots: [
          { series: [line(curve), ...(cold ? [line([[pair.gas, 0], [pair.liquid, 0]], crimson, { dash: true }), dot(pair.gas, 0), dot(pair.liquid, 0)] : []),
            dot(d, above(d), blue), ...(split ? [dot(d, 0, gold)] : [])], domain: [0, 2.5], xTicks: [0, .5, 1, 1.5, 2, 2.5],
            yMin: -.1 * height, yMax: height, xLabel: "ρ/ρc", yLabel: "Free energy per volume / Pc" },
          { series: [line(isotherm), ...(cold ? [line([[pair.gas, pair.pressure], [pair.liquid, pair.pressure]], crimson, { dash: true }),
            dot(pair.gas, pair.pressure), dot(pair.liquid, pair.pressure)] : []), dot(d, split ? pair.pressure : uniform, gold)],
            band: cold ? [limit.gas, limit.liquid] : undefined, domain: [0, 2.5], xTicks: [0, .5, 1, 1.5, 2, 2.5],
            yMin: Math.min(0, ...isotherm.map(point => point[1])), yMax: 2, xLabel: "ρ/ρc", yLabel: "P/Pc" }
        ],
        rows: [.6, .7, .8, .9, .95, .99].map(value => {
          const row = vanDerWaalsCoexistence(value), edge = spinodal(value);
          return [value, row.pressure, row.gas, row.liquid, edge.gas, edge.liquid];
        })
      };
    }
  },
  "vapor-pressure-from-an-equation-of-state": {
    fields: select("fluid", "Fluid", Object.entries(coexistingFluids).map(([key, fluid]) => [key, fluid.name]), "argon")
      + range("t", "Temperature divided by critical temperature, T/Tc", .5, .98, .7, .01),
    presets: [["Argon at 0.7 Tc", { fluid: "argon", t: .7 }], ["Water at 0.58 Tc", { fluid: "water", t: .58 }]],
    prompt: "The equations know only the critical point and, for Peng–Robinson, the acentric factor. Which will they predict better: the vapor pressure or the density of the liquid?",
    plots: [
      ["Vapor pressure", "The logarithm of the pressure against Tc/T. Blue is Peng–Robinson, dashed crimson is van der Waals, and gold points are reference values."],
      ["Densities of the coexisting phases", "The left branch is vapor and the right branch is liquid. Colors are the same as above."]
    ],
    headings: ["T (K)", "Peng–Robinson P (bar)", "Reference P (bar)", "Peng–Robinson liquid (cm³/mol)", "Reference liquid (cm³/mol)"],
    evaluate({ fluid: key, t }) {
      const fluid = coexistingFluids[key];
      const temperature = t * fluid.tc;
      const state = pengRobinsonCoexistence(fluid, temperature);
      const { peng, simple } = coexistenceCurves(key);
      const reference = saturationReference[key];
      const escape = (temperature * 1.001 - temperature * .999);
      const slope = Math.log(pengRobinsonCoexistence(fluid, temperature * 1.001).pressure / pengRobinsonCoexistence(fluid, temperature * .999).pressure) / escape;
      const densest = Math.max(...simple.map(item => item.liquid), ...peng.map(item => 1000 / item.liquid), ...reference.map(row => 1000 / row[2]));
      return {
        stats: [["Temperature (K)", temperature], ["Vapor pressure, Peng–Robinson (bar)", state.pressure],
          ["Van der Waals (bar)", vanDerWaalsCoexistence(t).pressure * fluid.pc], ["Liquid volume (cm³/mol)", state.liquid],
          ["Vapor volume (cm³/mol)", state.gas], ["Heat of vaporization, Clapeyron (kJ/mol)",
            temperature * slope * state.pressure * (state.gas - state.liquid) / 1e4]],
        note: key === "water"
          ? "The vapor pressure is good and the liquid is far too light. Hydrogen bonds hold real water in an open but strongly bound arrangement that the equation does not know about."
          : "The vapor pressure follows the reference closely. The liquid density is less accurate, because the equation treats packing only roughly.",
        plots: [
          { series: [line(simple.map(item => [fluid.tc / item.t, Math.log(item.pressure / fluid.pc)]), crimson, { dash: true }),
            line(peng.map(item => [fluid.tc / item.t, Math.log(item.pressure / fluid.pc)])),
            ...reference.map(([x, y]) => dot(fluid.tc / x, Math.log(y / fluid.pc), gold)), dot(1 / t, Math.log(state.pressure / fluid.pc))],
            domain: [1, 2], xTicks: [1, 1.25, 1.5, 1.75, 2], yMin: -8, yMax: 0, xLabel: "Tc/T", yLabel: "ln(P/Pc)" },
          { series: [line([...simple.map(item => [item.gas, item.t]), ...simple.map(item => [item.liquid, item.t]).reverse()], crimson, { dash: true }),
            line([...peng.map(item => [1000 / item.gas, item.t]), ...peng.map(item => [1000 / item.liquid, item.t]).reverse()]),
            ...reference.flatMap(([x, , liquid, gas]) => [dot(1000 / liquid, x, gold), dot(1000 / gas, x, gold)]),
            dot(1000 / state.liquid, temperature), dot(1000 / state.gas, temperature)],
            domain: [0, 1.05 * densest], yMin: .48 * fluid.tc, yMax: 1.03 * fluid.tc, xLabel: "Density (mol/L)", yLabel: "Temperature (K)" }
        ],
        rows: reference.map(([value, pressure, liquid]) => {
          const row = pengRobinsonCoexistence(fluid, value);
          return [value, row.pressure, pressure, row.liquid, liquid];
        })
      };
    }
  }
};
