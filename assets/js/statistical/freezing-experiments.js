import { acidBetweenLayers, cyclohexaneLine, freezingCurves, naphthaleneIn, naphthaleneLine } from "./freezing-data.js";
import {
  coolDown, crystalLead, crystalShare, deicers, entropyCrisis, eutectic, extraEntropy, freezingPoint, gasConstant, glassTemperature, glycerolLike, idealSolubility, leftBehind, liquidus, meltingEntropy, meltingPoint, meltingSubstances, relaxation, solubility
} from "./freezing-models.js";
import { blue, crimson, dot, gold, line, samples } from "./process-ui.js";
import { percent, range, select } from "./ui.js";

const { naphthalene, cyclohexane } = meltingSubstances, gray = "#5b6170";
const points = (list, color = gold) => ({ style: "points", color, points: list });
const round = (value, digits = 1) => Number(value.toFixed(digits));
const between = (table, x) => { const i = Math.max(1, table.findIndex(([v]) => v >= x)), [a, u] = table[i - 1], [b, v] = table[i]; return u + (v - u) * (x - a) / (b - a); };
const bars = (list, color, step = 1) => ({ style: "bars", step, color, points: list });

function duration(seconds) {
  for (const [size, name] of [[3.156e7, "years"], [86400, "days"], [3600, "hours"], [60, "minutes"], [1, "s"], [1e-3, "ms"], [1e-6, "µs"], [1e-9, "ns"]]) if (seconds >= size) return seconds / size >= 1e4 ? `${(seconds / size).toExponential(0).replace("e+", " × 10^")} ${name}` : `${Number((seconds / size).toPrecision(2))} ${name}`;
  return "less than 1 ns";
}

export const freezingDefinitions = {
  "crystal-or-liquid": {
    fields: select("kind", "Substance", Object.entries(meltingSubstances).map(([key, { name }]) => [key, name])) + range("offset", "Temperature, above or below the usual melting point (K)", -20, 20, -5, .5) + range("pressure", "Extra pressure (MPa), for water and argon", 0, 150, 0, 1),
    presets: [["At the melting point", { offset: 0, pressure: 0 }], ["Under a skate", { kind: "water", offset: -5, pressure: 20 }], ["Squeeze argon", { kind: "argon", offset: 2, pressure: 20 }]],
    configure(fields) { fields.pressure.disabled = !meltingSubstances[fields.kind.value].volume; },
    prompt: "Two lines fall when you heat. One belongs to the crystal and one to the liquid. Which one falls faster, and what does the crossing mean? Then press on ice.",
    plots: [["The price of a molecule", "Chemical potential compared with the crystal. Blue: crystal. Crimson: liquid. The lower one is stable."], ["What does melting set free?", "Entropy of melting in units of R. From left: water, argon, naphthalene, cyclohexane, glycerol. Your substance is crimson."]],
    headings: ["Substance", "Melting point (K)", "Heat of melting (kJ/mol)", "Entropy of melting / R"],
    evaluate({ kind, offset, pressure }) {
      const s = meltingSubstances[kind], p = s.volume ? pressure * 1e6 : 0, t = s.melting + offset, lead = crystalLead(s, t, p), point = meltingPoint(s, p);
      const curve = samples(40).map(q => s.melting - 20 + 40 * q), size = 20 * meltingEntropy(s) + Math.abs(s.volume ?? 0) * p, all = Object.values(meltingSubstances);
      return {
        stats: [["Melting point now (K)", round(point, 2)], ["Liquid minus crystal (J/mol)", round(lead, 0)], ["Entropy of melting / R", round(meltingEntropy(s) / gasConstant, 2)], ["Heat of melting (kJ/mol)", s.heat / 1000]],
        note: Math.abs(lead) < .02 * size ? "The two prices are equal. Crystal and liquid live side by side." : lead > 0 ? "The crystal is cheaper. A liquid here would like to freeze, if it finds a way to begin." : p > 0 && offset < 0 ? "Pressure has melted the crystal, although it is colder than its usual melting point." : "The liquid is cheaper. The crystal melts.",
        plots: [
          { series: [line([[curve[0], 0], [curve.at(-1), 0]]), line(curve.map(x => [x, crystalLead(s, x, p)]), crimson), dot(t, lead)], domain: [s.melting - 20, s.melting + 20], yMin: -1.1 * size, yMax: 1.1 * size, yFormat: v => v.toFixed(0), xFormat: v => v.toFixed(0), xLabel: "Temperature (K)", yLabel: "μ minus μ of the crystal (J/mol)" },
          { series: [bars(all.map((x, i) => [i, meltingEntropy(x) / gasConstant]).filter((_, i) => all[i] !== s), blue), bars([[all.indexOf(s), meltingEntropy(s) / gasConstant]], crimson)], domain: [-.6, 4.6], xTicks: globalThis.innerWidth < 700 ? [] : [0, 1, 2, 3, 4], xFormat: i => all[i].name, yMax: 8, yTicks: [0, 2, 4, 6, 8], xLabel: "Substance", yLabel: "ΔS / R" }
        ],
        rows: all.map(x => [x.name, x.melting, x.heat / 1000, meltingEntropy(x) / gasConstant])
      };
    }
  },
  "how-much-dissolves": {
    fields: range("celsius", "Temperature (°C)", 0, 85, 25) + range("w", "Dislike between solvent and solid, w (J/mol)", -500, 6000, 0, 50),
    presets: [["No preference", { w: 0 }], ["Cyclohexane", { w: 1800 }], ["Hot", { celsius: 60 }]],
    prompt: "You know only when naphthalene melts and how much heat that takes. How much of it will dissolve at 25 °C: one molecule in a thousand, one in thirty, or one in three?",
    plots: [["How much naphthalene dissolves", "Share of molecules in the saturated liquid. Blue: a solvent without preferences. Crimson: with your value of w. Gold: measured in cyclohexane."], ["Thirteen real solvents at 25 °C", "Measured share, from trichloromethane on the left to ethanol on the right. The line is the prediction that knows nothing about the solvent."]],
    headings: ["Solvent", "Measured share", "Prediction without the solvent", "w that would fit (J/mol)"],
    evaluate({ celsius, w }) {
      const t = 273.15 + celsius, ideal = idealSolubility(naphthalene, t), mine = solubility(naphthalene, t, w), curve = f => samples(60).map(s => 85 * s).map(c => [c, f(273.15 + c)]), room = idealSolubility(naphthalene, 298.15);
      const fit = x => Math.log(room / x) * gasConstant * 298.15 / (1 - x) ** 2;
      return {
        stats: [["No preference", percent(round(ideal, 3))], ["With your w", percent(round(mine, 3))], ["Activity coefficient", round(ideal / mine, 2)], ["w / RT", round(w / gasConstant / t, 2)]],
        note: t >= naphthalene.melting ? "Naphthalene is itself a liquid now." : w === 0 ? "No property of the solvent was used. The crystal alone sets this number." : w > 4000 ? "The solvent and the solid dislike each other so much that a second liquid may appear before the crystal." : w > 0 ? "The molecules of the solvent prefer each other, so fewer strangers are let in." : "Solvent and solid like each other, and more dissolves than the crystal alone would allow.",
        plots: [
          { series: [line(curve(x => idealSolubility(naphthalene, x))), line(curve(x => solubility(naphthalene, x, w)), crimson), points(naphthaleneLine.map(([x, T]) => [T - 273.15, 1 - x])), dot(celsius, mine)], domain: [0, 85], xTicks: [0, 20, 40, 60, 80], yMax: 1, xLabel: "Temperature (°C)", yLabel: "Share of naphthalene" },
          { series: [bars(naphthaleneIn.map(([, x], i) => [i, x]), blue), line([[-1, room], [13, room]], crimson)], domain: [-.8, 12.8], xTicks: [], yMax: .4, xLabel: "Solvents, in the order of the table", yLabel: "Share of naphthalene" }
        ],
        rows: naphthaleneIn.map(([name, x]) => [name, x, room, Math.round(fit(x))])
      };
    }
  },
  "the-coldest-mixture": {
    fields: range("x", "Share of cyclohexane in the whole mixture", 0, 1, .6, .01) + range("celsius", "Temperature (°C)", -20, 82, 30) + range("w", "Dislike w (J/mol)", 0, 2500, 1800, 50),
    presets: [["No preference", { w: 0 }], ["The coldest liquid", ({ w }) => { const e = eutectic(naphthalene, cyclohexane, w); return { x: round(e.x, 2), celsius: round(e.t - 273.15, 0) + 1 }; }]],
    prompt: "Pure naphthalene melts at 80 °C and pure cyclohexane at 6 °C. At what temperature will a mixture of the two be completely frozen: between them, at 6 °C, or lower?",
    plots: [["A map of crystals and liquid", "Above both curves everything is liquid. Between a curve and the dashed line, crystals swim in the liquid. Below the line all is solid. Gold: measured."], ["What is in the beaker?", "Molecules out of a hundred: liquid, naphthalene crystals, cyclohexane crystals."]],
    headings: ["Share of cyclohexane", "Measured (°C)", "Without preference (°C)", "With your w (°C)"],
    evaluate({ x, celsius, w }) {
      const e = eutectic(naphthalene, cyclohexane, w), t = celsius + 273.15, floor = e.t - 273.15, left = v => liquidus(naphthalene, 1 - v, w) - 273.15, right = v => liquidus(cyclohexane, v, w) - 273.15;
      let first = 0, second = 0;
      if (t < e.t) { first = 1 - x; second = x; }
      else { first = t < naphthalene.melting ? crystalShare(1 - x, solubility(naphthalene, t, w)) : 0; second = t < cyclohexane.melting ? crystalShare(x, solubility(cyclohexane, t, w)) : 0; if (x < e.x) second = 0; else first = 0; }
      const liquid = 1 - first - second, curve = (f, a, b) => samples(60).map(s => a + (b - a) * s).map(v => [v, f(v)]), liquidX = liquid > 1e-9 ? (x - second) / liquid : null;
      return {
        stats: [["Liquid", percent(round(liquid, 3))], ["Naphthalene crystals", percent(round(first, 3))], ["Cyclohexane crystals", percent(round(second, 3))], ["Coldest liquid", `${round(floor)} °C at ${percent(round(e.x, 2))} cyclohexane`], ...(liquidX === null ? [] : [["Cyclohexane in the liquid", percent(round(liquidX, 3))]])],
        note: liquid > .999 ? "All liquid. Cool it, and the first crystal appears when you reach the curve." : liquid > 0 ? `Pure ${first > 0 ? "naphthalene" : "cyclohexane"} has frozen out. What is left is richer in the other one, so it freezes later.` : "Nothing liquid is left. Two kinds of crystals lie side by side.",
        plots: [
          { series: [line(curve(left, 0, e.x)), line(curve(right, e.x, 1), crimson), line([[0, floor], [1, floor]], gray, { dash: true }), points([...naphthaleneLine, ...cyclohexaneLine].map(([v, T]) => [v, T - 273.15])), dot(x, celsius)], domain: [0, 1], xTicks: [0, .2, .4, .6, .8, 1], yMin: -20, yMax: 85, yTicks: [-20, 0, 20, 40, 60, 80], xLabel: "Share of cyclohexane", yLabel: "Temperature (°C)" },
          { series: [bars([[0, 100 * liquid]], gold), bars([[1, 100 * first]], blue), bars([[2, 100 * second]], crimson)], domain: [-.6, 2.6], xTicks: [0, 1, 2], xFormat: i => ["Liquid", "Naphthalene", "Cyclohexane"][i], yMax: 100, yTicks: [0, 25, 50, 75, 100], xLabel: "", yLabel: "Molecules (%)" }
        ],
        rows: [...naphthaleneLine.map(([v, T]) => [v, T - 273.15, liquidus(naphthalene, 1 - v) - 273.15, left(v)]), ...cyclohexaneLine.map(([v, T]) => [v, T - 273.15, liquidus(cyclohexane, v) - 273.15, right(v)])]
      };
    }
  },
  "keep-the-road-wet": {
    fields: select("kind", "Dissolve", Object.entries(deicers).map(([key, { name }]) => [key, name])) + range("percentage", "Percent by mass", 0, 30, 10) + range("kept", "Water molecules that each unit keeps for itself", 0, 12, 0, .5),
    presets: [["Only count heads", { kept: 0 }], ["Calcium grips water", { kind: "calcium", kept: 10 }], ["Sodium grips a little", { kind: "salt", kept: 3 }]],
    prompt: "Counting heads worked for a little salt. Will it still work for a strong solution? If not, will the real freezing point be higher or lower than the count says?",
    plots: [["Freezing point of the solution", "Blue: counting ions, less the water they keep. Dashed: only counting. Gold: measured."]],
    headings: ["Percent by mass", "Measured (°C)", "Only counting (°C)", "With kept water (°C)"],
    evaluate({ kind, percentage, kept }) {
      const s = deicers[kind], w = percentage / 100, data = freezingCurves[kind], curve = k => samples(60).map(q => .3 * q).map(x => [100 * x, freezingPoint(s, x, k)]).filter(p => p[1] > -62), mine = freezingPoint(s, w, kept), real = data && w >= data[0][0] && w <= data.at(-1)[0] ? between(data, w) : null, bare = freezingPoint(s, w);
      return {
        stats: [["Your model (°C)", Number.isFinite(mine) ? round(mine) : "no free water left"], ["Only counting (°C)", round(bare)], ...(real === null ? [] : [["Measured (°C)", round(real)]]), ["Pieces per unit", s.pieces]],
        note: !data ? "There are no measured points here. Which of your models would you trust?" : real === null ? "No measured value at this concentration." : Math.abs(mine - real) < .04 * Math.abs(real) + .3 ? "Your model agrees here. Does it agree at the other concentrations with the same number of kept molecules?" : mine > real ? "The real solution freezes later than your model says. Something holds the water back even more." : "The real solution freezes earlier than your model says.",
        plots: [{ series: [line(curve(0), gray, { dash: true }), line(curve(kept)), ...(data ? [points(data.map(([x, T]) => [100 * x, T]))] : []), ...(Number.isFinite(mine) ? [dot(percentage, mine)] : [])], domain: [0, 30], xTicks: [0, 5, 10, 15, 20, 25, 30], yMin: -60, yMax: 0, yTicks: [-60, -45, -30, -15, 0], xLabel: "Percent by mass", yLabel: "Freezing point (°C)" }],
        rows: (data ?? [.05, .1, .15, .2, .25, .3].map(x => [x])).map(([x, T]) => [round(100 * x, 0), T ?? "—", freezingPoint(s, x), Number.isFinite(freezingPoint(s, x, kept)) ? freezingPoint(s, x, kept) : "—"])
      };
    }
  },
  "share-the-solvent": {
    fields: range("ratio", "Preference K (concentration in solvent / in water)", .2, 10, 1.5, .1) + range("solvent", "Solvent for each kilogram of feed (kg)", .2, 5, 2, .1) + range("stages", "Number of contacts", 1, 10, 3),
    presets: [["One big wash", { stages: 1 }], ["Many small washes", { stages: 10 }], ["Weak preference", { ratio: .4 }]],
    prompt: "You have a fixed amount of solvent. Is it better to use all of it at once, or to divide it into several portions? Does it matter in which direction the liquids travel?",
    plots: [["What stays in the water", "Crimson: the solvent is divided into fresh portions. Blue: solvent and water travel in opposite directions. Dashed: the best that endless division can do."], ["A real guest", "Acetic acid between water and a ketone at 25 °C, measured. Each line joins two liquids that live together."]],
    headings: ["Contacts", "Fresh portions (%)", "Opposite directions (%)"],
    evaluate({ ratio, solvent, stages }) {
      const e = ratio * solvent, fresh = n => 100 * leftBehind.fresh(ratio, solvent, n), counter = n => 100 * leftBehind.counter(ratio, solvent, n), limit = 100 * Math.exp(-e), counts = Array.from({ length: 10 }, (_, i) => i + 1);
      return {
        stats: [["Left with fresh portions", `${round(fresh(stages), 2)}%`], ["Left in opposite directions", `${round(counter(stages), 2)}%`], ["One big wash", `${round(fresh(1), 1)}%`], ["K × solvent / feed", round(e, 2)]],
        note: stages === 1 ? "With one contact there is no difference. Now divide the same solvent." : e > 1.05 ? "Dividing helps, and opposite directions help much more. The fresh solvent meets the poorest water, and the rich solvent leaves where the water is richest."
          : e < .95 ? "The solvent cannot carry all of the guest, however many contacts you build. You need more solvent or a better one." : "The solvent can just carry the guest. Each further contact helps a little less.",
        plots: [
          { series: [line(counts.map(n => [n, fresh(n)]), crimson), line(counts.map(n => [n, counter(n)])), line([[1, limit], [10, limit]], gray, { dash: true }), dot(stages, fresh(stages)), dot(stages, counter(stages), blue)], domain: [1, 10], xTicks: [1, 2, 4, 6, 8, 10], yMax: Math.ceil(fresh(1) / 10) * 10, xLabel: "Number of contacts", yLabel: "Left in the water (%)" },
          { series: [...acidBetweenLayers.slice(1).map(([a, b, c, d]) => line([[100 * b, 100 * a], [100 * d, 100 * c]], "#b9b4a8")), points(acidBetweenLayers.map(([a, b]) => [100 * b, 100 * a]), crimson), points(acidBetweenLayers.map(([, , c, d]) => [100 * d, 100 * c]), blue)], domain: [0, 100], xTicks: [0, 20, 40, 60, 80, 100], yMax: 45, yTicks: [0, 10, 20, 30, 40], xLabel: "Ketone (% by mass)", yLabel: "Acetic acid (% by mass)" }
        ],
        rows: counts.map(n => [n, fresh(n), counter(n)])
      };
    }
  },
  "cool-it-faster": {
    fields: range("log", "Cooling rate, 10 to the power (K/s)", -9, 5, -2, .5) + range("t", "Look at the temperature (K)", 145, 255, 200),
    presets: [["In a refrigerator", { log: -2 }], ["Thrown into liquid nitrogen", { log: 3 }], ["Ten years for one degree", { log: -8.5 }]],
    prompt: "A syrup becomes stiff when you cool it. Does it turn into a glass at a certain temperature, as water turns into ice? Cool it a thousand times faster and see.",
    plots: [["Entropy above the crystal", "Blue: a liquid that has time. Crimson: your cooling. The dashed line marks the crystal. Constants close to glycerol."], ["How long does a molecule need?", "Time to rearrange, 10 to the power of the number shown, in seconds. The dot is your temperature."]],
    headings: ["Cooling rate (K/s)", "Becomes a glass near (K)", "Entropy left over (J/(mol K))"],
    evaluate({ log, t }) {
      const rate = 10 ** log, path = coolDown(rate), freeze = path.at(-1)[1], tau = relaxation(t), real = path.reduce((a, b) => Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a)[1];
      return {
        stats: [["Stuck at the structure of (K)", round(freeze)], ["Entropy left over (J/(mol K))", round(extraEntropy(freeze))], [`Time to rearrange at ${t} K`, duration(tau)], ["Time to cool by 1 K", duration(1 / rate)]],
        note: real - t > 2 ? "The molecules cannot follow any more. The structure belongs to a higher temperature, the last one at which there was time." : "The liquid keeps up. Its structure belongs to the temperature that you see.",
        plots: [
          { series: [line(samples(60).map(s => entropyCrisis + (260 - entropyCrisis) * s).map(x => [x, extraEntropy(x)])), line(path.map(([x, s]) => [x, extraEntropy(s)]), crimson), line([[140, 0], [260, 0]], gray, { dash: true }), dot(t, extraEntropy(real))], domain: [140, 260], xTicks: [140, 160, 180, 200, 220, 240, 260], yMin: -5, yMax: 60, yTicks: [0, 20, 40, 60], xLabel: "Temperature (K)", yLabel: "Extra entropy (J/(mol K))" },
          { series: [line(samples(80).map(s => 160 + 100 * s).map(x => [x, Math.log10(relaxation(x))])), dot(t, Math.log10(tau))], domain: [140, 260], xTicks: [140, 160, 180, 200, 220, 240, 260], yMin: -10, yMax: 20, yTicks: [-10, 0, 10, 20], marks: [{ axis: "y", value: Math.log10(3.156e7 * 1.38e10), color: gold }], xLabel: "Temperature (K). Gold: age of the universe", yLabel: "Power of ten" }
        ],
        rows: [-6, -4, -2, 0, 2, 4].map(p => [10 ** p, glassTemperature(10 ** p), extraEntropy(glassTemperature(10 ** p))])
      };
    }
  }
};
