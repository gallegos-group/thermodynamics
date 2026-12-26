import { range } from "./ui.js";
import { contactAngle, layerCoexistence, layerCritical, liquidVaporEdge, slitKelvin, slitLoop, slitState, trialEdge } from "./layer-models.js";
import { blue, crimson, dot, gold, line, samples } from "./process-ui.js";

const boltzmann = 1.380649e-23;
// Surface tension of argon (mN/m). Measured: reference correlation evaluated with CoolProp. Free: density functional of
// surface-models.js with ε/k = 105.9 K and σ = 0.3286 nm, from the critical temperature and the liquid density at 0.7 Tc.
export const argon = {
  critical: 150.687, site: .362,
  measured: [[.56, 13.26], [.6, 11.77], [.65, 9.96], [.7, 8.21], [.75, 6.54], [.8, 4.95], [.85, 3.45], [.9, 2.08], [.95, .87], [1, 0]],
  free: [[.56, 13.75], [.6, 11.88], [.65, 9.71], [.7, 7.71], [.75, 5.89], [.8, 4.24], [.85, 2.79], [.9, 1.54], [.95, .58], [1, 0]]
};
// Tension of the layer model in mN/m, with the bond energy and the size of a site taken from argon.
export const argonLayers = t => liquidVaporEdge(t).tension * boltzmann * argon.critical / layerCritical / (argon.site * 1e-9) ** 2 * 1000;
const between = (table, t) => { const i = Math.max(1, table.findIndex(([x]) => x >= t)), [a, u] = table[i - 1], [b, v] = table[i]; return u + (v - u) * (t - a) / (b - a); };

// Outline of a drop that is a slice of a sphere, scaled so that all drops have the same area in the drawing.
const outline = angle => {
  const a = Math.min(178, Math.max(4, angle)) * Math.PI / 180, radius = Math.sqrt(1 / (a - Math.sin(a) * Math.cos(a)));
  return samples(80).map(s => { const turn = -a + 2 * a * s; return [radius * Math.sin(turn), radius * (Math.cos(turn) - Math.cos(a))]; });
};
const bars = (x, color, shift = 0) => ({ style: "bars", step: .5, color, points: x.map((value, i) => [i + 1 + shift, value]) });

export const layerDefinitions = {
  "guess-the-edge": {
    fields: range("t", "Temperature / critical temperature", .5, .95, .7, .01) + range("width", "Your width of the edge (layers)", 0, 10, 6, .1),
    presets: [["A sharp cut", { width: 0 }], ["Very wide", { width: 10 }], ["Almost critical", { t: .95 }]],
    prompt: "A liquid ends and its vapor begins. Choose the width of the edge that costs least. Is a sharp cut the cheapest?",
    plots: [["Your edge, layer by layer", "Filled share of each layer. Blue bars are your choice. Gold points are the edge that nature would choose in this model."], ["What your edge costs", "Free energy per site of the surface, in units of one bond. The dashed line is the lowest possible cost."]],
    headings: ["Width (layers)", "Cost (bonds per site)"],
    evaluate({ t, width }) {
      const mine = trialEdge(t, width), best = liquidVaporEdge(t), extra = mine.cost - best.tension;
      const curve = samples(50).map(s => [10 * s, trialEdge(t, 10 * s).cost]), top = Math.max(...curve.map(p => p[1]));
      return {
        stats: [["Your cost (bonds per site)", mine.cost], ["Lowest cost = surface tension", best.tension], ["You pay too much by", `${Math.round(100 * extra / best.tension)}%`]],
        note: extra < .02 * best.tension ? "This is nearly the edge that nature chooses. Its cost is the surface tension." : extra > 0 && mine.cost > trialEdge(t, width + .2).cost ? "Too sharp. Let some molecules mix across the edge." : "Too wide. Too many molecules sit in half-empty layers.",
        plots: [
          { series: [bars(mine.x.slice(12, 28), blue), { style: "points", color: gold, points: best.x.slice(12, 28).map((value, i) => [i + 1, value]) }], domain: [0, 17], xTicks: [1, 4, 8, 12, 16], yMax: 1, xLabel: "Layer", yLabel: "Filled share" },
          { series: [line(curve), dot(width, mine.cost)], domain: [0, 10], xTicks: [0, 2, 4, 6, 8, 10], yMax: 1.1 * top, marks: [{ axis: "y", value: best.tension, color: gold }], xLabel: "Width (layers)", yLabel: "Cost" }
        ],
        rows: [0, 1, 2, 3, 4, 6, 8, 10].map(value => [value, trialEdge(t, value).cost])
      };
    }
  },
  "argon-at-its-edge": {
    fields: range("temperature", "Temperature (K)", 85, 149, 105, 1),
    presets: [["Near freezing", { temperature: 85 }], ["Almost critical", { temperature: 145 }]],
    prompt: "Both calculations know the critical temperature of argon and the density of its liquid, but no surface tension. What must happen to the tension at 151 K?",
    plots: [["Surface tension of liquid argon", "Gold points are measured. Blue: molecules in layers. Crimson: molecules that may sit anywhere."]],
    headings: ["T (K)", "Measured (mN/m)", "Layers (mN/m)", "Free molecules (mN/m)"],
    evaluate({ temperature }) {
      const t = temperature / argon.critical, scale = table => table.map(([x, y]) => [x * argon.critical, y]), real = between(argon.measured, t), rough = argonLayers(t);
      const curve = samples(30).map(s => .56 + .42 * s).map(x => [x * argon.critical, argonLayers(x)]);
      return {
        stats: [["Measured (mN/m)", real], ["Molecules in layers (mN/m)", rough], ["Free molecules (mN/m)", between(argon.free, t)], ["T / Tc", t]],
        note: t > .93 ? "Liquid and vapor become alike, and their boundary costs almost nothing. All curves agree on that." : `The layers find the trend but only ${Math.round(100 * rough / real)}% of the tension. The same idea without fixed layers comes close.`,
        plots: [{ series: [line([...curve, [argon.critical, 0]]), line(scale(argon.free), crimson), { style: "points", color: gold, points: scale(argon.measured) }, dot(temperature, rough)], domain: [80, 155], xTicks: [80, 100, 120, 140], yMax: 15, yTicks: [0, 5, 10, 15], xLabel: "Temperature (K)", yLabel: "Tension (mN/m)" }],
        rows: argon.measured.slice(0, -1).map(([x, value], i) => [x * argon.critical, value, argonLayers(x), argon.free[i][1]])
      };
    }
  },
  "will-it-spread": {
    fields: range("pull", "Pull of the wall (bonds)", 0, 1.2, .7, .01) + range("t", "Temperature / critical temperature", .5, .95, .6, .01),
    presets: [["Waxy", { pull: .25 }], ["Exactly half a bond", { pull: .5 }], ["As strong as the liquid", { pull: 1 }], ["Heat it", { pull: .75, t: .9 }]],
    prompt: "Inside the liquid each molecule holds its neighbor with one bond. How strongly must a wall pull before a drop spreads out flat?",
    plots: [["The drop from the side", "Drawn from the contact angle. All drops have the same area in this picture."], ["When does a drop spread?", "Balance of the three tensions. At +1 the liquid covers the wall, at -1 the vapor does."], ["The first layers at the wall", "Filled share. Blue: the wall under the liquid. Crimson: the wall under the vapor."]],
    headings: ["Pull (bonds)", "Wall and vapor", "Wall and liquid", "Contact angle (°)"],
    evaluate({ pull, t }) {
      const here = contactAngle(t, pull), clip = x => Math.min(1, Math.max(-1, x)), shape = outline(here.angle), half = globalThis.innerWidth < 600 ? 1.5 : 3.8;
      return {
        stats: [["Contact angle (°)", here.angle], ["Wall and vapor (bonds per site)", here.vapor.tension], ["Wall and liquid (bonds per site)", here.liquid.tension], ["Liquid and vapor (bonds per site)", here.free]],
        note: here.balance >= 1 ? "The liquid covers the wall. No drop is left, only a film." : here.balance <= -1 ? "The liquid does not touch the wall. A thin layer of vapor lies between them." : here.angle < 89.5 ? "The wall prefers the liquid, but not enough to be covered." : here.angle < 90.5 ? "The wall has no preference. The drop is half a sphere." : "The wall prefers the vapor. The liquid pulls itself together.",
        plots: [
          { series: [{ style: "area", color: blue, points: shape }, line([[-half, 0], [half, 0]], gold)], domain: [-half, half], xTicks: [], yTicks: [], yMin: -.12, yMax: 1.33, xLabel: "Wall", yLabel: "" },
          { series: [line(samples(60).map(s => [1.2 * s, clip(contactAngle(t, 1.2 * s).balance)])), dot(pull, clip(here.balance))], domain: [0, 1.2], xTicks: [0, .25, .5, .75, 1], yMin: -1.1, yMax: 1.1, yTicks: [-1, -.5, 0, .5, 1], xLabel: "Pull of the wall (bonds)", yLabel: "Cosine of the contact angle" },
          { series: [bars(here.liquid.x.slice(0, 8), blue, -.2), bars(here.vapor.x.slice(0, 8), crimson, .2)], domain: [0, 9], xTicks: [1, 2, 4, 6, 8], yMax: 1, xLabel: "Layer, counted from the wall", yLabel: "Filled share" }
        ],
        rows: [0, .2, .4, .5, .6, .8, 1].map(value => { const s = contactAngle(t, value); return [value, s.vapor.tension, s.liquid.tension, s.angle]; })
      };
    }
  },
  "a-crack-that-fills-and-empties": {
    fields: range("activity", "Vapor pressure over saturation, P/P₀", .02, 2, .85, .01) + range("layers", "Width of the crack (layers)", 3, 16, 6) + range("pull", "Pull of each wall (bonds)", .2, 1, 1, .05) + range("t", "Temperature / critical temperature", .6, .98, .75, .01),
    presets: [["Wider crack", { layers: 12 }], ["Waxy walls", { pull: .2, activity: 1.1 }], ["Walls without preference", { pull: .5, activity: 1 }], ["Narrow and warm", { layers: 3, t: .93 }]],
    prompt: "Outside, the vapor is too thin to condense: it has 85% of the saturation pressure. What is inside the crack? Then find out why there are two answers.",
    plots: [["Filling and emptying", "Filled share of the crack. Blue: start empty and raise the pressure. Crimson: start full and lower it. Gold dashes mark equal cost."], ["Inside the crack now", "Filled share of each layer. Blue: reached from the empty side. Crimson: reached from the full side."]],
    headings: ["P / P₀", "Filled share, filling", "Filled share, emptying"],
    evaluate({ activity, layers, pull, t }) {
      const loop = slitLoop({ t, pull, layers }), near = list => list.reduce((a, b) => Math.abs(b.activity - activity) < Math.abs(a.activity - activity) ? b : a);
      const empty = slitState({ t, pull, layers, activity, from: near(loop.fill).x }), full = slitState({ t, pull, layers, activity, from: near(loop.drain).x });
      const two = full.filling - empty.filling > 1e-3, even = loop.even, edge = value => value ?? "above 2";
      const outside = layerCoexistence(t), path = (list, color) => line(list.map(s => [s.activity, s.filling]), color);
      return {
        stats: [["Fills suddenly at P/P₀", even ? edge(loop.fills) : "never"], ["Equal cost at P/P₀", even ?? "no jump"], ["Kelvin equation", slitKelvin({ t, pull, layers })], ["Empties suddenly at P/P₀", even ? loop.empties : "never"]],
        note: !even ? "No jump is left. The crack fills smoothly." : two ? `Two answers for one pressure. The ${empty.cost < full.cost ? "emptier" : "fuller"} state costs less, and the other one is waiting for an accident.`
          : activity < 1 && full.filling > .5 ? "Liquid fills the crack although only vapor is stable outside." : activity > 1 && full.filling < .5 ? "Vapor fills the crack although liquid is stable outside." : "One answer. The past does not matter here.",
        plots: [
          { series: [path(loop.fill, blue), path(loop.drain, crimson), dot(activity, empty.filling, blue), dot(activity, full.filling, crimson)], domain: [0, 2], xTicks: [0, .5, 1, 1.5, 2], yMax: 1, marks: even ? [{ value: even, color: gold }] : [], xLabel: "P / P₀", yLabel: "Filled share" },
          { series: [bars(empty.x, blue, -.2), bars(full.x, crimson, .2)], domain: [0, layers + 1], xTicks: [1, Math.ceil(layers / 2), layers], yMax: 1, marks: [{ axis: "y", value: outside.liquid, color: gold }], xLabel: "Layer", yLabel: "Filled share" }
        ],
        rows: loop.fill.filter((_, i) => i % 8 === 7).map(s => [s.activity, s.filling, loop.drain.find(d => d.activity === s.activity).filling])
      };
    }
  }
};
