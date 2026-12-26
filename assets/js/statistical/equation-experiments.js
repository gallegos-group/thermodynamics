import { colors, number, range, select } from "./ui.js";
import { blue, crimson, gold, dot, line, samples } from "./process-ui.js";
import {
  bubble, criticalConstants, drum, equations, fadings, filled, fluidOf, isotherm, kappaOf, makeModel, mixtureEquations, pulls, rooms, saturation
} from "./equation-models.js";
import { equationFluids, fittedInteraction, mixtureData, saturationData } from "./equation-data.js";

const cache = new Map();
const once = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };
const mean = values => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : undefined;
const size = values => mean(values.map(Math.abs));
const names = Object.keys(equations);
const label = key => equations[key].name + (equations[key].year ? ` (${equations[key].year})` : "");
const dataColors = { measured: gold, reference: blue, simulated: "#424958" };
const faint = "#c3bfb4";
const percent = value => value === undefined ? "–" : `${number(Number(value.toFixed(value < 10 ? 1 : 0)))} %`;
const tenths = [0, .2, .4, .6, .8, 1];
const clip = (points, limit) => points.map(([x, y]) => [x, Math.max(-2 * limit, Math.min(2 * limit, y))]);

const properties = {
  pressure: { name: "Vapor pressure", unit: "bar", of: state => state.pressure },
  volume: { name: "Volume of the boiling liquid", unit: "cm³/mol", of: state => 1 / state.liquid }
};

// Signed errors in percent at every point of a data set: [temperature, error].
const errors = (id, equation, fluid, property) => once(`errors|${id}|${fluid}|${property}`, () => {
  const model = makeModel(equation, [equationFluids[fluid]]);
  return saturationData[fluid][property].rows.flatMap(([temperature, value]) => {
    const state = saturation(model, temperature);
    return state ? [[temperature, 100 * (properties[property].of(state) / value - 1)]] : [];
  });
});

const custom = (room, pull, fading) => ({ room, pull, fading });
// The third attraction grows without limit at a crowding that hard spheres still allow, so these two cannot be combined.
const impossible = (room, pull) => room === "spheres" && pull === "pengRobinson";
const builds = Object.keys(rooms).flatMap(room => Object.keys(pulls).flatMap(pull => Object.keys(fadings).map(fading => [room, pull, fading]))).filter(([room, pull]) => !impossible(room, pull));

// Errors of a mixture model at some rows: pressure in percent, vapor mole fraction, and rows without a boiling state.
function mixtureErrors(system, equation, kij, temperature) {
  return once(`mixture|${system}|${equation}|${kij}|${temperature}`, () => {
    const { species, rows } = mixtureData[system];
    const model = makeModel(equation, species.map(fluidOf), kij), found = [];
    let missing = 0;
    for (const [t, x, pressure, y] of rows) {
      if (temperature !== undefined && t !== temperature) continue;
      const state = bubble(model, t, x);
      if (state) found.push({ x, t, state, pressure: 100 * (state.pressure / pressure - 1), y: y === null ? undefined : state.y - y });
      else missing++;
    }
    return { found, missing, pressure: size(found.map(row => row.pressure)), y: size(found.flatMap(row => row.y === undefined ? [] : [row.y])) };
  });
}
const curveOf = (system, equation, kij, temperature, steps = 24) => once(`curve|${system}|${equation}|${kij}|${temperature}|${steps}`,
  () => isotherm(makeModel(equation, mixtureData[system].species.map(fluidOf), kij), temperature, steps));

const sets = Object.entries(mixtureData).flatMap(([system, data]) => data.isobaric
  ? [{ key: `${system}|all`, system, name: `${data.name}, boiling at 1.013 bar` }]
  : [...new Set(data.rows.map(row => row[0]))].map(temperature => ({ key: `${system}|${temperature}`, system, temperature, name: `${data.name} at ${temperature} K` })));

const drumTemperatures = [...new Set(mixtureData["co2-propane"].rows.map(row => row[0]))];
const cylinders = { propane: "Propane", "carbon-dioxide": "Carbon dioxide", r134a: "R-134a" };

export const equationDefinitions = {
  "equation-league": {
    fields: select("fluid", "Substance", Object.keys(saturationData).map(key => [key, equationFluids[key].name]))
      + select("property", "Property", Object.entries(properties).map(([key, item]) => [key, item.name]))
      + select("equation", "Equation in crimson", names.map(key => [key, label(key)]), "peng-robinson"),
    presets: [["Propane pressure", { fluid: "propane", property: "pressure" }], ["Propane liquid", { fluid: "propane", property: "volume" }], ["Water pressure", { fluid: "water", property: "pressure" }],
      ["Simulated particles", { fluid: "particles", property: "volume" }]],
    prompt: "Every equation is given the same few facts about the substance. Which will be better, the vapor pressure or the volume of the liquid? Which equation will win?",
    plots: [
      ["Equation and data", "Crimson is the chosen equation. Gold points are measured, blue points come from a reference equation, and dark points are simulated."],
      ["Error of every equation", "In percent of the data. Crimson is the chosen equation and the others are gray. Lines that leave the frame are worse than the scale."]
    ],
    headings: ["Equation", "Mean error, pressure (%)", "Mean error, liquid volume (%)", "Asks for"],
    evaluate({ fluid, property: wanted, equation }) {
      const property = saturationData[fluid][wanted] ? wanted : "volume";
      const { rows, kind, source } = saturationData[fluid][property], item = properties[property];
      const all = names.map(key => ({ key, list: errors(key, key, fluid, property) }));
      const ranking = all.map(({ key, list }) => ({ key, error: size(list.map(row => row[1])) })).sort((a, b) => a.error - b.error);
      const mine = all.find(row => row.key === equation).list;
      const limit = Math.min(100, Math.max(5, 1.2 * Math.max(...mine.map(row => Math.abs(row[1])))));
      const curve = once(`league|${equation}|${fluid}`, () => {
        const model = makeModel(equation, [equationFluids[fluid]]), from = rows[0][0], to = rows.at(-1)[0];
        return samples(equation === "pc-saft" ? 12 : 30).flatMap(s => {
          const temperature = from + (to - from) * s, state = saturation(model, temperature);
          return state ? [{ temperature, state }] : [];
        });
      });
      const logs = property === "pressure";
      const place = (temperature, value) => logs ? [1000 / temperature, Math.log10(value)] : [temperature, value];
      const points = rows.map(row => place(...row)), drawn = curve.map(({ temperature, state }) => place(temperature, item.of(state)));
      const ys = [...points, ...drawn].map(point => point[1]), xs = points.map(point => point[0]);
      const low = Math.min(...ys), high = Math.max(...ys), room = .08 * (high - low);
      return {
        stats: [["Data", kind], ...ranking.map(({ key, error }, i) => [`${i + 1}. ${equations[key].name}`, percent(error)])],
        note: `${fluid === "particles" && wanted === "pressure" ? "Only liquid volumes are available for the simulated particles. " : ""}Source of the points: ${source}. `
          + (kind === "measured" ? "Someone read these values from an instrument." : kind === "reference" ? "These values are not single measurements. They come from an equation with many constants, fitted to many measurements."
            : "A computer followed particles whose attraction is known exactly. No substance and no instrument is involved."),
        plots: [
          { series: [line(drawn, crimson), ...points.map(([x, y]) => dot(x, y, dataColors[kind]))], domain: [Math.min(...xs), Math.max(...xs)],
            yMin: low - room, yMax: high + room, xLabel: logs ? "1000 K / T (cold is right)" : "Temperature (K)", yLabel: logs ? "log₁₀(P / bar)" : "cm³/mol" },
          { series: [line([[rows[0][0], 0], [rows.at(-1)[0], 0]], colors.muted, { dash: true }), ...all.filter(row => row.key !== equation).map(row => line(clip(row.list, limit), faint)), line(mine, crimson),
            ...mine.map(row => dot(...row))], domain: [rows[0][0], rows.at(-1)[0]], yMin: -limit, yMax: limit, xLabel: "Temperature (K)", yLabel: "Error (%)" }
        ],
        get rows() {
          return names.map(key => [equations[key].name, ...["pressure", "volume"].map(name => saturationData[fluid][name] ? size(errors(key, key, fluid, name).map(row => row[1])) : "–"),
            key === "pc-saft" ? "size, attraction, chain length" : { none: "Tc, Pc", root: "Tc, Pc", shape: "Tc, Pc, ω" }[equations[key].fading] + (equations[key].shifted ? ", one liquid volume" : "")]);
        }
      };
    }
  },
  "build-an-equation": {
    fields: select("fluid", "Substance", Object.keys(saturationData).map(key => [key, equationFluids[key].name]))
      + select("room", "Room left by the molecules", Object.entries(rooms).map(([key, item]) => [key, item.name]))
      + select("pull", "Attraction in a crowd", Object.entries(pulls).map(([key, item]) => [key, item.name]))
      + select("fading", "Attraction in the heat", Object.entries(fadings).map(([key, item]) => [key, item.name])),
    presets: [["Van der Waals, 1873", { room: "vanDerWaals", pull: "vanDerWaals", fading: "none" }], ["Repair the attraction", { room: "vanDerWaals", pull: "redlichKwong", fading: "shape" }],
      ["Repair the room", { room: "spheres", pull: "vanDerWaals", fading: "none" }], ["Repair everything", { room: "spheres", pull: "redlichKwong", fading: "shape" }]],
    prompt: "You may repair one part of the van der Waals equation. Which repair will help the vapor pressure most, and which will help the volume of the liquid?",
    plots: [
      ["Error of the vapor pressure", "Your equation, in percent of the data."],
      ["Error of the liquid volume", "The same equation. Above zero, the liquid of the equation is too loose."]
    ],
    headings: ["Room", "Attraction in a crowd", "In the heat", "Error, pressure (%)", "Error, volume (%)"],
    evaluate({ fluid, room, pull, fading }) {
      const table = () => builds.map(parts => [rooms[parts[0]].name.split(/,| \(/)[0], pulls[parts[1]].name.split(", ")[1], ["constant", "1/√T", "set by ω"][Object.keys(fadings).indexOf(parts[2])],
        ...["pressure", "volume"].map(property => size((saturationData[fluid][property] ? errors(`build-${parts.join("-")}`, custom(...parts), fluid, property) : []).map(row => row[1])) ?? "–")]);
      if (impossible(room, pull)) {
        const empty = { series: [], domain: [0, 1], yMin: -5, yMax: 5, xLabel: "Temperature (K)", yLabel: "Error (%)" };
        return { stats: [["Result", "this fluid collapses"]], plots: [empty, empty], get rows() { return table(); },
          note: "These two parts do not fit together. In v² + 2bv − b² the attraction grows without limit when v falls to 0.41 b. Van der Waals molecules can never get there, but hard spheres can, and then nothing stops them from falling together. Choose another attraction." };
      }
      const equation = custom(room, pull, fading), constants = criticalConstants(room, pull);
      const lists = ["pressure", "volume"].map(property => saturationData[fluid][property] ? errors(`build-${room}-${pull}-${fading}`, equation, fluid, property) : []);
      const plot = list => {
        const temperatures = list.length ? list.map(row => row[0]) : [0, 1];
        const limit = Math.max(5, 1.15 * Math.max(0, ...list.map(row => Math.abs(row[1]))));
        const domain = [Math.min(...temperatures), Math.max(...temperatures)];
        return { series: [line(domain.map(x => [x, 0]), colors.muted, { dash: true }), line(list, crimson), ...list.map(row => dot(...row))], domain, yMin: -limit, yMax: limit, xLabel: "Temperature (K)", yLabel: "Error (%)" };
      };
      const [pressure, volume] = lists.map(list => size(list.map(row => row[1])));
      return {
        stats: [["Mean error of the vapor pressure", percent(pressure)], ["Mean error of the liquid volume", percent(volume)], ["Critical compressibility factor", constants.z],
          ...(fading === "shape" ? [["Rate of fading κ", kappaOf(equation, equationFluids[fluid])]] : [])],
        note: fading === "shape"
          ? "Only the rate of fading was adjusted, so that one vapor pressure, at 0.7 Tc, comes out right. Every other temperature is a test."
          : "This equation knows only the critical temperature and pressure. It must give the same reduced vapor pressure for every substance.",
        plots: lists.map(plot),
        get rows() { return table(); }
      };
    }
  },
  "fit-a-mixture": {
    fields: select("set", "Measured mixture", sets.map(({ key, name }) => [key, name]), "co2-propane|273.15")
      + select("equation", "Equation", mixtureEquations.map(key => [key, label(key)]), "peng-robinson")
      + range("kij", "Correction k₁₂ for unlike pairs", -.25, .3, 0, .01),
    presets: [["No correction", { kij: 0 }], ["CO₂ and propane", { set: "co2-propane|273.15" }], ["R-32 and propane", { set: "r32-propane|278.1" }], ["Ethanol and water", { set: "ethanol-water|all" }]],
    prompt: "The equation knows both pure substances. Can it guess how their mixture boils? If not, is the pressure of the guess too high or too low, and what does that say about the unlike pairs?",
    plots: [
      ["Pressure where the liquid boils", "Gold points are measured liquids and crimson is the equation. Where vapor was analyzed, blue points are measured and the blue line is the equation."],
      ["Vapor against liquid", "Mole fraction of the first substance in the vapor over a boiling liquid. On the dashed diagonal both are equal."]
    ],
    headings: ["Equation", "Error of P here (%)", "Error of y here", "Error of P, all data (%)", "Error of y, all data"],
    evaluate({ set, equation, kij }) {
      const { system, temperature } = sets.find(item => item.key === set), data = mixtureData[system];
      const rows = data.rows.filter(row => temperature === undefined || row[0] === temperature);
      const here = mixtureErrors(system, equation, kij, temperature);
      const curve = data.isobaric ? here.found.map(({ state }) => state) : curveOf(system, equation, kij, temperature);
      const pressures = [...rows.map(row => row[2]), ...curve.map(state => state.pressure)], top = 1.1 * Math.max(...pressures);
      const bias = mean(here.found.map(row => row.pressure));
      const one = equationFluids[data.species[0]].name.replace(/ \(.*/, "");
      return {
        stats: [["Mean error of the pressure", percent(here.pressure)], ["Mean error of the vapor mole fraction", here.y === undefined ? "not measured here" : here.y],
          ...(here.missing ? [["Points where the equation finds no boiling", here.missing]] : [])],
        note: here.pressure < 3 ? "The equation describes these pressures to within a few percent. Now change the temperature and leave the correction as it is."
          : bias < 0 ? "The calculated pressure is too low. The equation holds the molecules in the liquid too tightly."
            : "The calculated pressure is too high. The equation lets the molecules escape too easily.",
        plots: [
          { series: [line(curve.map(state => [state.x, state.pressure]), crimson), ...(data.isobaric ? [] : [line(curve.map(state => [state.y, state.pressure]), blue)]),
            ...rows.flatMap(([, x, pressure, y]) => [dot(x, pressure, gold), ...(y === null || data.isobaric ? [] : [dot(y, pressure, blue)])])],
            domain: [0, 1], xTicks: tenths, yMin: 0, yMax: top, xLabel: `Mole fraction of ${one}`, yLabel: "Pressure (bar)" },
          { series: [line([[0, 0], [1, 1]], colors.muted, { dash: true }), line(curve.map(state => [state.x, state.y]), crimson), ...rows.flatMap(([, x, , y]) => y === null ? [] : [dot(x, y, gold)])],
            domain: [0, 1], xTicks: tenths, yMax: 1, xLabel: `${one} in the liquid`, yLabel: "In the vapor" }
        ],
        get rows() {
          return mixtureEquations.map(key => {
            const local = mixtureErrors(system, key, kij, temperature), all = mixtureErrors(system, key, kij);
            return [equations[key].name, local.pressure ?? "–", local.y ?? "–", all.pressure ?? "–", all.y ?? "–"];
          });
        }
      };
    }
  },
  "size-a-flash-drum": {
    fields: select("equation", "Equation", mixtureEquations.map(key => [key, label(key)]), "peng-robinson")
      + range("kij", "Correction k₁₂", -.1, .25, .13, .01) + range("z", "Mole fraction of CO₂ in the feed", .05, .95, .5, .01)
      + select("t", "Drum temperature", drumTemperatures.map(t => [String(t), `${t} K`]), "273.15") + range("p", "Drum pressure (bar)", 3, 60, 18, .1),
    presets: [["No correction", { kij: 0 }], ["Fitted correction", { kij: .13 }], ["Check against a measurement", { t: "273.15", p: 17.4, z: .5 }]],
    prompt: "A mixture of carbon dioxide and propane enters a drum and separates into vapor and liquid. You want carbon dioxide on top and propane below. Should the drum be warm or cold, and at high or low pressure?",
    plots: [
      ["The drum on the phase diagram", "Crimson is the boiling liquid and blue is its vapor. Gold marks the feed, and the gold line joins the two streams that leave. Dark points are measured."],
      ["What each pressure would give", "Crimson is the mole fraction of CO₂ in the vapor. Blue is the share of the CO₂ in the feed that leaves with the vapor. Dashed gold is your pressure."]
    ],
    headings: ["Equation", "Vapor share, k₁₂ = 0", "CO₂ in vapor, k₁₂ = 0", "Fitted k₁₂", "Vapor share, fitted", "CO₂ in vapor, fitted"],
    evaluate({ equation, kij, z, t: chosen, p }) {
      const t = Number(chosen), measured = mixtureData["co2-propane"].rows.filter(row => row[0] === t);
      const model = (key, k) => makeModel(key, mixtureData["co2-propane"].species.map(fluidOf), k);
      const curve = curveOf("co2-propane", equation, kij, t, 30);
      const result = drum(model(equation, kij), t, p, z), both = result.state === "both";
      const split = curve.flatMap(state => {
        const share = (z - state.x) / (state.y - state.x);
        return share > 0 && share < 1 ? [{ pressure: state.pressure, y: state.y, kept: share * state.y / z }] : [];
      });
      const top = 1.1 * Math.max(p, ...curve.map(state => state.pressure));
      const flow = both ? result.vapor * 100 / result.vaporDensity / 1e6 : undefined;
      return {
        stats: both ? [["Share of the feed that leaves as vapor (%)", 100 * result.vapor], ["CO₂ in the vapor", result.y], ["CO₂ in the liquid", result.x],
          ["CO₂ recovered in the vapor (%)", 100 * result.vapor * result.y / z], ["Propane lost with the vapor (%)", 100 * result.vapor * (1 - result.y) / (1 - z)],
          ["Vapor flow for 100 mol/s of feed (m³/s)", flow]] : [["The drum holds", result.state === "one phase" ? "one dense phase" : `only ${result.state}`]],
        note: both ? "The feed composition does not change the two streams. It only decides how much of each you get."
          : result.state === "vapor" ? "Everything stays vapor. Raise the pressure or cool the drum." : "No bubble forms. Lower the pressure or warm the drum.",
        plots: [
          { series: [line(curve.map(state => [state.x, state.pressure]), crimson), line(curve.map(state => [state.y, state.pressure]), blue),
            ...measured.flatMap(([, x, pressure, y]) => [dot(x, pressure, dataColors.simulated), ...(y === null ? [] : [dot(y, pressure, dataColors.simulated)])]),
            ...(both ? [line([[result.x, p], [result.y, p]], gold), dot(result.x, p), dot(result.y, p, blue)] : []), dot(z, p, gold)],
            domain: [0, 1], xTicks: tenths, yMax: top, xLabel: "Mole fraction of CO₂", yLabel: "Pressure (bar)" },
          { series: [line(split.map(row => [row.pressure, row.y]), crimson), line(split.map(row => [row.pressure, row.kept]), blue)], domain: [0, top], yMax: 1, marks: [{ value: p, color: gold }],
            xLabel: "Drum pressure (bar)", yLabel: "Fraction" }
        ],
        get rows() {
          return mixtureEquations.map(key => {
            const fitted = fittedInteraction["co2-propane"][key];
            const cells = k => { const found = once(`drum|${key}|${k}|${t}|${p}|${z}`, () => drum(model(key, k), t, p, z)); return found.state === "both" ? [found.vapor, found.y] : [`only ${found.state}`, "–"]; };
            return [equations[key].name, ...cells(0), fitted, ...cells(fitted)];
          });
        }
      };
    }
  },
  "fill-a-cylinder": {
    fields: select("fluid", "Substance", Object.entries(cylinders)) + select("equation", "Equation in crimson", names.map(key => [key, label(key)]), "peng-robinson")
      + range("filling", "Filling (kg per liter of cylinder)", .1, 1.2, .42, .01) + range("t", "Temperature (K)", 255, 345, 328, 1),
    presets: [["Propane, usual filling", { fluid: "propane", filling: .42 }], ["Propane, too full", { fluid: "propane", filling: .5 }], ["CO₂, usual filling", { fluid: "carbon-dioxide", filling: .68 }]],
    prompt: "A closed cylinder holds liquid with some vapor above it. It lies in the sun. Does the liquid level rise or fall? What happens to the pressure once no vapor is left?",
    plots: [
      ["Pressure in the cylinder", "Crimson is the chosen equation and gray are the others. Gold points are measured vapor pressures. They hold only while vapor is left."],
      ["Liquid level", "Share of the cylinder filled with liquid. At 100 percent there is no cushion left."]
    ],
    headings: ["Equation", "Full of liquid at (K)", "Pressure at your temperature (bar)"],
    evaluate({ fluid, equation, filling, t }) {
      const data = equationFluids[fluid], density = filling / data.mass; // kg per liter equals g per cm³
      const temperatures = samples(30).map(s => 255 + 90 * s);
      const track = (key, list) => once(`cylinder|${key}|${fluid}|${filling}|${list.length}`, () => {
        const model = makeModel(key, [data]);
        return list.map(temperature => ({ temperature, ...filled(model, temperature, density) }));
      });
      const path = track(equation, temperatures), state = once(`now|${equation}|${fluid}|${filling}|${t}`, () => filled(makeModel(equation, [data]), t, density));
      const quick = names.filter(key => key !== equation && key !== "pc-saft").map(key => track(key, temperatures));
      const top = fluid === "carbon-dioxide" ? 250 : 80;
      const visible = list => list.filter(row => row.pressure < 3 * top).map(row => [row.temperature, row.pressure]);
      const full = key => {
        const steps = track(key, temperatures), index = steps.findIndex(row => row.liquid >= 1);
        if (index < 0) return undefined;
        if (index === 0) return 255;
        return once(`full|${key}|${fluid}|${filling}`, () => {
          const model = makeModel(key, [data]);
          let low = temperatures[index - 1], high = temperatures[index];
          for (let i = 0; i < 14; i++) { const middle = (low + high) / 2; if (filled(model, middle, density).liquid >= 1) high = middle; else low = middle; }
          return (low + high) / 2;
        });
      };
      const limit = full(equation);
      return {
        stats: [["Pressure (bar)", Number.isFinite(state.pressure) ? state.pressure : "no room for this much"], ["In the cylinder", state.twoPhase ? `${Math.round(100 * state.liquid)} % liquid by volume` : t > data.tc ? "one dense fluid" : state.liquid ? "only liquid" : "only vapor"],
          ["Full of liquid at", limit === undefined ? "never in this range" : limit === 255 ? "already below 255 K" : `${limit.toFixed(1)} K`]],
        note: state.twoPhase ? "Vapor is left, so the pressure is the vapor pressure. How much you filled in does not matter for the pressure."
          : t > data.tc ? "Above the critical temperature there is no liquid level. The pressure depends on the filling."
            : state.liquid ? "The liquid has expanded until no vapor is left. Now every degree squeezes it, and the pressure climbs by several bar per kelvin."
              : "The liquid has evaporated completely.",
        plots: [
          { series: [...quick.map(list => line(visible(list), faint)), line(visible(path), crimson), ...(saturationData[fluid].pressure.rows.map(([x, y]) => dot(x, y, gold))),
            ...(Number.isFinite(state.pressure) ? [dot(t, state.pressure)] : [])], domain: [255, 345], yMax: top, xLabel: "Temperature (K)", yLabel: "Pressure (bar)" },
          { series: [...quick.map(list => line(list.map(row => [row.temperature, 100 * row.liquid]), faint)), line(path.map(row => [row.temperature, 100 * row.liquid]), crimson)],
            domain: [255, 345], yMax: 105, yTicks: [0, 25, 50, 75, 100], xLabel: "Temperature (K)", yLabel: "Liquid (% of the volume)" }
        ],
        get rows() {
          return names.map(key => {
            const pressure = filled(makeModel(key, [data]), t, density).pressure;
            return [equations[key].name, full(key) ?? "never here", Number.isFinite(pressure) ? pressure : "no room"];
          });
        }
      };
    }
  }
};
