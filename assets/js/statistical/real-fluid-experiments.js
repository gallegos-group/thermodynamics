import { range, select, number } from "./ui.js";
import { gasConstant } from "./gas-models.js";
import {
  cubicRoots, fluids, hardSphereVirial, pairEnergy, pairExcess, pengRobinson, reducedVirial, secondVirial, throttle, throttled, vanDerWaals
} from "./real-fluid-models.js";
import { compressibilityReference, throttlingReference, virialReference } from "./real-fluid-data.js";
import { blue, crimson, gold, dot, line, samples } from "./process-ui.js";

const separations = samples(260).map(f => .8 + 2.2 * f);
const pairFluids = Object.entries(fluids).filter(([, fluid]) => fluid.depth);
const virialTemperatures = samples(80).map(f => 90 + 610 * f);
const reducedDensities = samples(200).map(f => .02 + 2.38 * f);
const states = Object.keys(compressibilityReference).map(key => {
  const split = key.lastIndexOf("-");
  const fluid = fluids[key.slice(0, split)];
  return { key, fluid, temperature: Number(key.slice(split + 1)) };
});
const options = states.map(({ key, fluid, temperature }) => [key, `${fluid.name} at ${temperature} K`]);
const pressures = samples(80).map(f => 1 + 399 * f);

function vanDerWaalsFactor(fluid, temperature, pressure) {
  const reduced = pressure / fluid.pc, t = temperature / fluid.tc;
  const A = 27 * reduced / (64 * t * t), B = reduced / (8 * t);
  return cubicRoots(-(1 + B), A, -A * B).at(-1);
}

function virialNote(reduced) {
  if (reduced < 3.2) {
    return "Lingering near a neighbor wins. Pairs stay close together more often than chance, so fewer independent movers strike the wall and the pressure falls below ideal.";
  }
  if (reduced < 3.7) return "The two effects nearly cancel. The gas looks ideal at moderate pressure even though its molecules do interact.";
  return "Crowding wins. Molecules move too fast to linger, and the space each one denies to the others raises the pressure above ideal.";
}

export const realFluidDefinitions = {
  "two-molecules-at-a-distance": {
    fields: range("t", "Thermal energy divided by well depth, kBT/ε", .5, 6, 2.5, .05),
    presets: [["Argon where it boils", { t: .73 }], ["Argon at 298 K", { t: 2.5 }], ["Argon at 700 K", { t: 5.8 }]],
    prompt: "At what separation are you most likely to find a neighbor, compared with random placement? How does the answer change when you heat the gas?",
    plots: [
      ["Energy of a pair", "The energy in units of the well depth ε. The dashed gold line marks the thermal energy above the bottom of the well."],
      ["Chance of a neighbor compared with random placement", "Values above one mean molecules linger there. Values below one mean they avoid the place."]
    ],
    headings: ["r/σ", "u/ε", "Chance relative to random"],
    evaluate({ t }) {
      const best = 2 ** (1 / 6);
      const peak = pairExcess(best, t) + 1;
      return {
        stats: [["kBT/ε", t], ["Best separation r/σ", best], ["Highest relative chance", peak], ["Relative chance at 0.95σ", 1 + pairExcess(.95, t)]],
        note: t < 1.5
          ? `A neighbor is ${number(peak)} times more likely at the best separation than in a random gas. Attraction dominates.`
          : t < 4
            ? "The well is shallow compared with the thermal energy. Molecules linger near each other only a little, while the core stays forbidden."
            : "Molecules hardly notice the attraction. They still cannot overlap, so repulsion is what remains.",
        plots: [
          { series: [line([[.8, 0], [3, 0]], "#9a9a9a", { dash: true }), line([[.8, t - 1], [3, t - 1]], gold, { dash: true }),
            line(separations.map(r => [r, pairEnergy(r)]))], domain: [.8, 3], yMin: -1.2, yMax: 4, xLabel: "Separation r/σ", yLabel: "Energy u/ε" },
          { series: [line([[.8, 1], [3, 1]], "#9a9a9a", { dash: true }), line(separations.map(r => [r, 1 + pairExcess(r, t)])), dot(best, peak)],
            domain: [.8, 3], yMax: Math.max(2, peak * 1.1), xLabel: "Separation r/σ", yLabel: "Chance / random chance" }
        ],
        rows: [.9, .95, 1, 1.1, best, 1.3, 1.5, 2, 3].map(r => [r, pairEnergy(r), 1 + pairExcess(r, t)])
      };
    }
  },
  "crowding-against-lingering": {
    fields: select("gas", "Gas", pairFluids.map(([key, fluid]) => [key, fluid.name]), "argon")
      + range("t", "Temperature (K)", 90, 700, 300, 5),
    presets: [["Cold argon", { gas: "argon", t: 110 }], ["Argon near its Boyle temperature", { gas: "argon", t: 410 }]],
    prompt: "Will the pressure of argon at 300 K be above or below the ideal value? What about 600 K? Decide which effect wins before you look.",
    plots: [
      ["Second virial coefficient", "Blue is the pair model with two molecular constants. Gold points come from reference equations fitted to measurements."],
      ["The two competing contributions", "Gold is crowding, blue is lingering, and crimson is their sum at the selected temperature."]
    ],
    headings: ["T (K)", "Model B (cm³/mol)", "Reference B (cm³/mol)"],
    evaluate({ gas, t }) {
      const fluid = fluids[gas];
      const scale = hardSphereVirial(fluid.diameter);
      const parts = reducedVirial(t / fluid.depth);
      const total = scale * parts.total;
      const reference = virialReference[gas];
      return {
        stats: [["kBT/ε", t / fluid.depth], ["Crowding (cm³/mol)", scale * parts.repulsion], ["Lingering (cm³/mol)", scale * parts.attraction],
          ["B (cm³/mol)", total], ["PV/(RT) at 10 bar, estimate", 1 + total * 1 / (gasConstant * t)]],
        note: virialNote(t / fluid.depth),
        plots: [
          { series: [line([[90, 0], [700, 0]], "#9a9a9a", { dash: true }), line(virialTemperatures.map(value => [value, secondVirial(fluid, value)])),
            ...reference.map(([x, y]) => dot(x, y, gold)), dot(t, total)], domain: [90, 700],
            yMin: Math.floor(secondVirial(fluid, 90) / 50) * 50, yMax: 50, xLabel: "Temperature (K)", yLabel: "B (cm³/mol)" },
          { series: [[1, scale * parts.repulsion, gold], [2, scale * parts.attraction, blue], [3, total, crimson]].flatMap(([x, y, color]) =>
            [line([[x, 0], [x, y]], color), dot(x, y, color)]).concat(line([[.5, 0], [3.5, 0]], "#9a9a9a", { dash: true })),
            domain: [.5, 3.5], xTicks: [1, 2, 3], xFormat: value => ["", "Crowding", "Lingering", "Sum"][value],
            yMin: Math.min(-80, 1.15 * scale * parts.attraction), yMax: 80, xLabel: "Contribution", yLabel: "cm³/mol" }
        ],
        rows: reference.map(([value, tabulated]) => [value, secondVirial(fluid, value), tabulated])
      };
    }
  },
  "room-and-attraction": {
    fields: range("t", "Temperature divided by critical temperature, T/Tc", .8, 3, 1.2, .01)
      + range("d", "Density divided by critical density, ρ/ρc", .05, 2.4, .8, .05),
    presets: [["The critical point", { t: 1, d: 1 }], ["Warm fluid", { t: 2, d: 1 }], ["Too cold to stay uniform", { t: .88, d: 1 }]],
    prompt: "Crowding raises the pressure and attraction lowers it. As you cool a dense fluid, which contribution shrinks and which stays the same?",
    plots: [
      ["Pressure along the isotherm", "Blue is the pressure. Dashed gold is the ideal gas. The shaded band marks densities where squeezing would lower the pressure."],
      ["Two contributions to the pressure", "Gold is thermal motion in the remaining room. Blue is the pull of the neighbors. Crimson is their sum."]
    ],
    headings: ["ρ/ρc", "Thermal part / Pc", "Attraction / Pc", "P/Pc", "PV/(RT)", "Slope of P with ρ"],
    evaluate({ t, d }) {
      const state = vanDerWaals(t, d);
      const curve = part => reducedDensities.map(value => [value, vanDerWaals(t, value)[part]]);
      const unstable = reducedDensities.filter(value => vanDerWaals(t, value).slope < 0);
      const peak = Math.min(12, Math.max(3, vanDerWaals(t, 2).pressure));
      const ideal = [[0, 0], [2.4, 8 * t * 2.4 / 3]];
      return {
        stats: [["Thermal part / Pc", state.room], ["Attraction / Pc", state.pull], ["Pressure / Pc", state.pressure],
          ["PV/(RT)", state.compressibility], ["Stiffness d(P/Pc)/d(ρ/ρc)", state.slope]],
        note: state.slope < -1e-9
          ? "Squeezing this fluid would lower its pressure, so any small dense patch would keep growing. A uniform fluid cannot exist in this state."
          : state.slope < .3
            ? "The fluid is very soft here. Crowding and attraction nearly balance, and density varies strongly from place to place."
            : "Squeezing raises the pressure, so the uniform fluid resists changes in density.",
        plots: [
          { series: [line(ideal, gold, { dash: true }), line(curve("pressure")), dot(d, state.pressure)], domain: [0, 2.4],
            band: unstable.length ? [unstable[0], unstable.at(-1)] : undefined, xTicks: [0, .5, 1, 1.5, 2],
            yMin: Math.min(0, ...curve("pressure").map(point => point[1])), yMax: peak, xLabel: "ρ/ρc", yLabel: "P/Pc" },
          { series: [line(curve("room"), gold), line(curve("pull")), line(curve("pressure"), crimson), dot(d, state.room, gold), dot(d, state.pull, blue), dot(d, state.pressure)],
            domain: [0, 2.4], xTicks: [0, .5, 1, 1.5, 2], yMin: -18, yMax: 24, xLabel: "ρ/ρc", yLabel: "Pressure / Pc" }
        ],
        rows: [.1, .5, 1, 1.5, 2].map(value => {
          const row = vanDerWaals(t, value);
          return [value, row.room, row.pull, row.pressure, row.compressibility, row.slope];
        })
      };
    }
  },
  "compressibility-of-real-gases": {
    fields: select("state", "Fluid and temperature", options, "methane-300")
      + range("p", "Pressure (bar)", 1, 400, 100, 1),
    presets: [["Natural gas tank", { state: "methane-300", p: 200 }], ["Close to critical", { state: "carbon-dioxide-320", p: 100 }]],
    prompt: "Compare the temperature with the critical temperature of the fluid. Will this gas be easier or harder to compress than an ideal gas at 100 bar? At 400 bar?",
    plots: [
      ["Compressibility factor", "Blue is Peng–Robinson, dashed crimson is van der Waals, dashed gray is the ideal gas, and gold points are reference values."]
    ],
    headings: ["P (bar)", "Peng–Robinson", "Van der Waals", "Reference"],
    evaluate({ state: key, p }) {
      const { fluid, temperature } = states.find(item => item.key === key);
      const point = pengRobinson(fluid, temperature, p);
      const curve = pressures.map(value => [value, pengRobinson(fluid, temperature, value).z]);
      const simple = pressures.map(value => [value, vanDerWaalsFactor(fluid, temperature, value)]);
      const reference = compressibilityReference[key];
      return {
        stats: [["T/Tc", temperature / fluid.tc], ["P/Pc", p / fluid.pc], ["PV/(RT), Peng–Robinson", point.z],
          ["PV/(RT), van der Waals", vanDerWaalsFactor(fluid, temperature, p)], ["Molar volume (cm³/mol)", point.volume],
          ["Ideal molar volume (cm³/mol)", point.volume / point.z]],
        note: Math.abs(point.z - 1) < .02
          ? "The ideal-gas law works within two percent here. That can mean the molecules are far apart, or that crowding and attraction happen to cancel."
          : point.z < 1
            ? `Attraction dominates. The fluid takes ${Math.round(100 * point.z)} percent of the ideal volume, so a tank holds more than the ideal-gas law predicts.`
            : "Crowding dominates. The fluid resists compression more than an ideal gas, so a tank holds less than the ideal-gas law predicts.",
        plots: [
          { series: [line([[0, 1], [400, 1]], "#9a9a9a", { dash: true }), line(simple, crimson, { dash: true }), line(curve),
            ...reference.map(([x, y]) => dot(x, y, gold)), dot(p, point.z)], domain: [0, 400], yMax: 1.5,
            xLabel: "Pressure (bar)", yLabel: "PV/(RT)" }
        ],
        rows: reference.map(([value, tabulated]) => [value, pengRobinson(fluid, temperature, value).z, vanDerWaalsFactor(fluid, temperature, value), tabulated])
      };
    }
  },
  "throttling-a-real-gas": {
    fields: select("gas", "Gas", throttled.map(key => [key, fluids[key].name]), "nitrogen")
      + select("t", "Inlet temperature", [["360", "360 K"], ["450", "450 K"], ["600", "600 K"]])
      + range("p", "Inlet pressure (bar)", 2, 100, 50, 1),
    presets: [["Carbon dioxide valve", { gas: "carbon-dioxide", t: "360", p: 60 }], ["Hot nitrogen", { gas: "nitrogen", t: "600", p: 100 }]],
    prompt: "A gas passes through a valve to 1 bar without heat or shaft work. An ideal gas would keep its temperature. What will happen to the molecules of a real gas as they move apart?",
    plots: [
      ["Temperature after the valve", "Blue is the model. Gold points come from reference equations. The dashed line is the inlet temperature, which an ideal gas would keep."]
    ],
    headings: ["Inlet P (bar)", "Model outlet T (K)", "Reference outlet T (K)"],
    evaluate({ gas, t, p }) {
      const temperature = Number(t);
      const inlet = pengRobinson(fluids[gas], temperature, p);
      const outlet = throttle(gas, temperature, p, 1);
      const reference = throttlingReference[`${gas}-${t}`];
      const curve = samples(40).map(f => 1 + 99 * f).map(value => [value, throttle(gas, temperature, value, 1)]);
      const low = Math.min(...curve.map(point => point[1]), ...reference.map(point => point[1]));
      const change = outlet - temperature;
      return {
        stats: [["Outlet temperature (K)", outlet], ["Temperature change (K)", change], ["Residual energy at inlet (J/mol)", inlet.energy],
          ["Residual enthalpy at inlet (J/mol)", inlet.enthalpy], ["Fugacity / pressure at inlet", Math.exp(inlet.lnPhi)]],
        note: Math.abs(change) < 1
          ? "The temperature hardly changes. The cost of pulling molecules apart nearly equals the work released by relieving their crowding."
          : change < 0
            ? "The gas cools. Molecules climb out of each other's attraction, and the energy comes from their motion."
            : "The gas warms. Relieving the crowding releases more energy than pulling molecules apart consumes.",
        plots: [
          { series: [line([[0, temperature], [100, temperature]], "#9a9a9a", { dash: true }), line(curve),
            ...reference.map(([x, y]) => dot(x, y, gold)), dot(p, outlet)], domain: [0, 100],
            yMin: Math.min(temperature - 10, low - 5), yMax: temperature + 5, xLabel: "Inlet pressure (bar)", yLabel: "Outlet temperature (K)" }
        ],
        rows: reference.map(([value, tabulated]) => [value, throttle(gas, temperature, value, 1), tabulated])
      };
    }
  }
};
