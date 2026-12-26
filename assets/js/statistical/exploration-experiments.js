import { range, select } from "./ui.js";
import { entropy } from "./thermal-models.js";
import { bestTheta, blindSample, classicalLight, crowd, crystalModels, crystals, deformation, deformed, demon, flattest, misfit, peakWavelength, planckLight, planet, pulledChain, radiatedPower, stories, storyMisfit, visibleShare } from "./exploration-models.js";
import { blue, crimson, dot, gold, line, samples } from "./process-ui.js";

const bars = (values, color, position = i => i) => ({ style: "bars", color, points: values.map((value, i) => [position(i), 100 * value]) });
const marks = (values, color, position = i => i) => ({ style: "points", color, points: values.map((value, i) => [position(i), 100 * value]) });
// Round tick values that cover the range from low to high.
export function ticks(low, high) {
  const raw = (high - low) / 5, size = 10 ** Math.floor(Math.log10(raw)), step = size * [1, 2, 5, 10].find(factor => factor * size >= raw * .999);
  return Array.from({ length: Math.floor(high / step + 1e-9) - Math.ceil(low / step - 1e-9) + 1 }, (_, i) => Number(((Math.ceil(low / step - 1e-9) + i) * step).toPrecision(6)));
}
const mean = p => p.reduce((sum, value, i) => sum + i * value, 0);

function shape({ know, mean: target, spread, kind, amount }) {
  const constraints = Number(know), best = flattest({ mean: constraints > 0 ? target : undefined, spread: constraints > 1 ? spread : undefined });
  const change = deformation(best, kind === "comb" || kind === "camps" ? kind : Number(kind), constraints);
  return { constraints, best, change, p: deformed(best, change, amount) };
}
const power = value => 10 ** value;
const logLine = (f, low, high, color, extra) => line(samples(120).map(s => { const x = low + (high - low) * s; return [x, Math.log10(Math.max(1e-300, f(power(x))))]; }), color, extra);

export const explorationDefinitions = {
  "shape-a-distribution": {
    fields: select("know", "What do you know?", [["0", "Nothing except the nine states"], ["1", "The average"], ["2", "The average and the spread"]], "1")
      + range("mean", "Average", 1, 7, 2, .1) + range("spread", "Spread (standard deviation)", 1, 2.4, 1.5, .1)
      + select("kind", "Way of bending the shape", [["camps", "Push toward the ends"], ["comb", "Every second state"], ["1", "Random bend 1"], ["2", "Random bend 2"], ["3", "Random bend 3"]])
      + range("amount", "How far you bend it", -1, 1, .6, .01),
    presets: [["Let go", { amount: 0 }], ["Know nothing", { know: "0", amount: 0 }], ["Know the average", { know: "1", mean: 2, amount: 0 }], ["Know average and spread", { know: "2", mean: 4, spread: 1.3, amount: 0 }]],
    prompt: "Bend the bars as you like. The facts you know stay true. In which direction does the entropy rise? Where is the top of the hill, and what does the shape look like there?",
    plots: [["Your probabilities", "Bars are yours. Gold points show the shape with the most entropy that agrees with what you know."], ["The entropy hill", "Entropy along the bend you chose. The dot is your shape."]],
    headings: ["State", "Your probability (%)", "Most entropy (%)"],
    evaluate(values) {
      const { constraints, best, change, p } = shape(values), top = entropy(best), here = entropy(p);
      const hill = samples(80).map(s => { const a = 2 * s - 1; return [a, entropy(deformed(best, change, a))]; }), center = mean(p);
      return {
        activeControls: ["know", "kind", "amount", ...(constraints > 0 ? ["mean"] : []), ...(constraints > 1 ? ["spread"] : [])],
        stats: [["Entropy (nats)", here], ["Largest possible (nats)", top], ["States in play, eᴴ", Math.exp(here)], ["Average", center], ["Spread", Math.sqrt(p.reduce((sum, value, i) => sum + value * (i - center) ** 2, 0))]],
        note: Math.abs(values.amount) < .02 ? ["You are at the top. Without any facts, all states are equally likely.", "You are at the top. A known average gives a falling or rising exponential. This is Boltzmann’s shape.", "You are at the top. Average and spread together give a bell curve, cut off by the ends."][constraints]
          : "You have put in a preference that nothing you know supports. The missing entropy measures it.",
        plots: [
          { series: [bars(p, blue), line(best.map((value, i) => [i, 100 * value]), gold), marks(best, gold)], domain: [-.6, 8.6], xTicks: [0, 1, 2, 3, 4, 5, 6, 7, 8], yMin: 0, yMax: Math.max(...p, ...best) * 108, yTicks: ticks(0, Math.max(...p, ...best) * 108), xLabel: "State", yLabel: "Probability (%)" },
          { series: [line(hill), dot(values.amount, here)], marks: [{ value: 0, color: gold }], domain: [-1, 1], xTicks: [-1, -.5, 0, .5, 1], yMin: Math.max(0, Math.min(...hill.map(h => h[1])) - .05), yMax: top + .05, yTicks: ticks(Math.max(0, Math.min(...hill.map(h => h[1])) - .05), top + .05), xLabel: "Bend", yLabel: "Entropy (nats)" }
        ],
        rows: p.map((value, i) => [i, 100 * value, 100 * best[i]])
      };
    }
  },
  "let-chance-decide": {
    fields: select("rule", "What happens at each event", [["free", "One unit jumps to a random state"], ["share", "Two units pool and share energy"], ["collide", "Two velocities collide"]])
      + select("start", "Start", [["same", "Almost everybody alike"], ["camps", "Two camps"]]) + range("events", "Events per unit", 0, 10, 0, .1) + range("seed", "Another run", 1, 20, 5),
    presets: [["Wait a little", ({ events }) => ({ events: Math.min(10, Number(events) + .3) })], ["Wait long", { events: 10 }], ["Start again", { events: 0 }]],
    prompt: "Nobody aims at anything here. Each rule is blind chance. Predict the final shape for each rule before you wait.",
    plots: [["Two thousand units", "Bars are the crowd now. Gold points are the shape with the most entropy that the rule allows."], ["Entropy of the crowd", "The dashed line is the largest value that the rule allows."]],
    headings: ["Value", "Crowd (%)", "Most entropy (%)"],
    evaluate({ rule, start, events, seed }) {
      const state = crowd({ rule, start, events, seed: Number(seed) }), { position } = state, count = state.shares.length, low = position(0), step = position(1) - low;
      return {
        stats: [["Entropy now (nats)", state.history.at(-1)[1]], ["Largest allowed (nats)", state.limit], ["Average value", state.mean], ["Average of the square", state.square]],
        note: { free: "Nothing is conserved. The crowd ends flat.", share: "The total energy is conserved. The crowd ends in an exponential, although each sharing is fair.", collide: "The total of v² is conserved. The crowd ends in a bell curve, Maxwell’s law for one direction." }[rule] + (events > 0 && events < 10 ? " Watch the entropy: it can dip, but only a little and not for long." : ""),
        plots: [
          { series: [{ ...bars(state.shares, blue, position), step }, line(state.expected.map((value, i) => [position(i), 100 * value]), gold), marks(state.expected, gold, position)], domain: [low - step, position(count - 1) + step], xTicks: rule === "collide" ? [-4, -2, 0, 2, 4] : undefined, yMin: 0, yMax: Math.max(...state.shares, ...state.expected) * 108, yTicks: ticks(0, Math.max(...state.shares, ...state.expected) * 108), xLabel: rule === "collide" ? "Velocity" : rule === "share" ? "Energy units (last bar: 15 or more)" : "State", yLabel: "Crowd (%)", ...(rule === "collide" ? {} : { xTicks: rule === "free" ? [0, 2, 4, 6, 8] : [0, 3, 6, 9, 12, 15] }) },
          { series: [line(state.history), line([[0, state.limit], [10, state.limit]], gold, { dash: true })], domain: [0, 10], xTicks: [0, 2, 4, 6, 8, 10], yMin: 0, yMax: 2.5, yTicks: [0, .5, 1, 1.5, 2, 2.5], xLabel: "Events per unit", yLabel: "Entropy (nats)" }
        ],
        rows: state.shares.map((value, i) => [position(i), 100 * value, 100 * state.expected[i]])
      };
    }
  },
  "two-stories-one-curve": {
    fields: range("sample", "Unknown sample", 1, 12, 1) + range("hottest", "Hottest measurement you pay for (K)", 80, 600, 90, 10)
      + select("story", "Your explanation", Object.entries(stories).map(([key, item]) => [key, item.name])) + select("reveal", "The truth", [["no", "Keep it closed"], ["yes", "Open the envelope"]]),
    presets: [["Next explanation", ({ story }) => { const keys = Object.keys(stories); return { story: keys[(keys.indexOf(story) + 1) % 3] }; }], ["Measure hotter", ({ hottest }) => ({ hottest: Math.min(600, Number(hottest) + 60) })]],
    prompt: "A sealed sample stores heat. Three explanations are on the table. With the cheap cold data, which can you rule out? Decide where to measure next, and why, before you pay for more.",
    plots: [["Heat stored per kelvin", "Gold points are measurements with noise. The blue curve is your explanation with its best gap."], ["What is left over", "Measurement minus curve, in units of the noise. Good explanations leave no pattern."]],
    headings: ["T (K)", "Measured C / k", "Your explanation", "Left over / noise"],
    evaluate({ sample, hottest, story, reveal }) {
      const blind = blindSample(Number(sample), hottest), { data } = blind, fits = Object.fromEntries(Object.keys(stories).map(key => { const gap = bestTheta(g => storyMisfit(key, g, data), 50, 1500); return [key, { gap, score: storyMisfit(key, gap, data) }]; }));
      const { gap, score } = fits[story], f = stories[story].heat, left = data.map(([t, c]) => [t, (c - f(t, gap)) / .012]), alive = Object.keys(stories).filter(key => fits[key].score < 1.6);
      const reach = Math.max(3, ...left.map(([, value]) => Math.abs(value))) * 1.1, letters = { switch: "A", ladder: "B", crowd: "C" };
      return {
        stats: [["Best gap for this explanation (K)", gap], ["Typical deviation / noise", score], ["Explanations still alive", alive.length ? alive.map(key => letters[key]).join(", ") : "none"], ["Measurements", data.length], ...(reveal === "yes" ? [["In the envelope", `${stories[blind.truth].name}, gap ${blind.gap.toFixed(0)} K`]] : [])],
        note: score > 1.6 ? "This explanation leaves a pattern that noise cannot make. Look at where it fails: that place tells you what is missing."
          : alive.length > 1 ? "This explanation fits as well as the noise allows. So does another one. Agreement alone does not make a story true."
            : "Only this explanation is left. It has survived a test that could have killed it.",
        plots: [
          { series: [line(samples(120).map(s => { const t = 30 + (hottest * 1.6 - 30) * s; return [t, f(t, gap)]; })), { style: "points", color: gold, points: data }], marks: [{ value: hottest, color: crimson }], domain: [30, hottest * 1.6], xTicks: ticks(30, hottest * 1.6), yMin: 0, yMax: 1.1, yTicks: [0, .2, .4, .6, .8, 1], xLabel: "Temperature (K)", yLabel: "C / k" },
          { series: [{ style: "points", color: crimson, points: left }], marks: [{ value: 0, color: gold, axis: "y" }], domain: [30, hottest * 1.6], xTicks: ticks(30, hottest * 1.6), yMin: -reach, yMax: reach, yTicks: ticks(-reach, reach), xLabel: "Temperature (K)", yLabel: "Left over / noise" }
        ],
        rows: data.map(([t, c], i) => [t, c, f(t, gap), left[i][1]])
      };
    }
  },
  "which-model-of-a-crystal": {
    fields: select("crystal", "Measurements", Object.entries(crystals).map(([key, item]) => [key, item.name])) + select("model", "Your model", Object.entries(crystalModels).map(([key, item]) => [key, item.name]))
      + range("coldest", "Use data above (K)", 1, 100, 60) + range("theta", "Vibration temperature θ (K)", 100, 2200, 300, 1) + select("view", "Look at", [["plain", "Plain axes"], ["log", "Logarithmic axes"]]),
    presets: [["Best θ for me", ({ crystal, model, coldest }) => { const data = crystals[crystal].data.filter(([t]) => t >= coldest); return model === "classical" ? {} : { theta: Math.round(bestTheta(t => misfit(model, t, data), 100, 2200)) }; }],
      ["All of the cold data", { coldest: 1, view: "log", crystal: "copper" }], ["Einstein in 1907", { crystal: "diamond", model: "einstein", theta: 1296, view: "plain" }]],
    prompt: "Start warm and try each model. Then allow colder data and switch to logarithmic axes. Each time a model breaks, say what it lacks before you choose the next one.",
    plots: [["Heat capacity per mole", "Gold points are real measurements. The blue line is your model, and the crimson line marks the coldest temperature that you use."]],
    headings: ["T (K)", "Measured (J/(mol K))", "Model", "Model / measured"],
    evaluate({ crystal, model, coldest, theta, view }) {
      const { data } = crystals[crystal], used = data.filter(([t]) => t >= coldest), f = t => crystalModels[model].heat(t, theta), off = 100 * (Math.exp(misfit(model, theta, used)) - 1);
      const [first, last] = [data[0][0], data.at(-1)[0]], log = view === "log", low = Math.log10(first) - .05, high = Math.log10(last) + .05;
      return {
        activeControls: ["crystal", "model", "coldest", "view", ...(model === "classical" ? [] : ["theta"])],
        stats: [["Typical deviation of the data used (%)", off > 1000 ? "more than 1000" : off], ["Measurements used", used.length], ["3R (J/(mol K))", 24.943]],
        note: off < 4 ? "A good fit. Before you celebrate, ask which other model would do as well with the same data."
          : off < 15 ? "Close. Is the rest noise, or a pattern? Try the best θ, then look at the coldest points." : "Try the best θ first. If the model still misses, look at where: warm, cold, or everywhere?",
        plots: [log
          ? { series: [logLine(f, low, high), { style: "points", color: gold, points: data.map(([t, c]) => [Math.log10(t), Math.log10(c)]) }], marks: [{ value: Math.log10(coldest), color: crimson }], yTicks: [-6, -4, -2, 0, 2], domain: [low, high], xTicks: crystal === "copper" ? [0, .5, 1, 1.5, 2] : [2.4, 2.6, 2.8, 3], yMin: Math.floor(Math.log10(data[0][1])) - 1, yMax: 2, xLabel: "log₁₀ T", yLabel: "log₁₀ C" }
          : { series: [line(samples(120).map(s => { const t = first + (last - first) * s; return [t, f(t)]; })), { style: "points", color: gold, points: data }], marks: [{ value: coldest, color: crimson }], domain: [Math.min(coldest, first * .9), last * 1.03], xTicks: ticks(Math.min(coldest, first * .9), last * 1.03), yMin: 0, yMax: 28, yTicks: [0, 5, 10, 15, 20, 25], xLabel: "Temperature (K)", yLabel: "C (J/(mol K))" }],
        rows: data.map(([t, c]) => [t, c, f(t), f(t) / c])
      };
    }
  },
  "pull-a-chain": {
    fields: range("links", "Links in the chain", 4, 100, 30) + range("force", "Pull × link length / kT at 300 K", 0, 3, .5, .05) + range("temperature", "Temperature (K)", 200, 500, 300, 5),
    presets: [["Let go", { force: 0 }], ["Pull", { force: 1 }], ["Heat it under the same pull", { force: 1, temperature: 450 }], ["Longer chain", { links: 100 }]],
    prompt: "A weight hangs on the chain. You heat it. Does the weight sink or rise?",
    plots: [["How long is the chain?", "Probability of each length, from counting the ways to fold."], ["Force to hold the chain at this length", "Blue is the folding chain. Dashed gold is a metal spring, whose bonds are stretched."]],
    headings: ["T (K)", "Length / full length (%) at this pull", "Entropy per link (k)"],
    evaluate({ links, force, temperature }) {
      const at = t => pulledChain(links, force * 300 / t), now = at(temperature), points = now.weights.map((value, k) => [100 * (2 * k - links) / links, 100 * value]), pull = Math.atanh(Math.min(.999999, now.extension));
      return {
        stats: [["Average length / full length (%)", 100 * now.extension], ["Entropy per link (k)", now.entropy], ["Ways to fold per link", Math.exp(now.entropy)]],
        note: force === 0 ? "Folded lengths win because there are so many ways to fold. No link prefers any direction." : "The energy of the chain never changes here. It pulls back only because a short chain has more shapes.",
        plots: [
          { series: [{ style: "bars", step: 200 / links, color: blue, points }], marks: [{ value: 100 * now.extension, color: crimson }], domain: [-100, 100], xTicks: [-100, -50, 0, 50, 100], yMin: 0, xLabel: "Length / full length (%)", yLabel: "Probability (%)" },
          { series: [line([[0, 0], [500, pull * 500 / 300]]), line([[0, pull * temperature / 300], [500, pull * temperature / 300]], gold, { dash: true }), dot(temperature, pull * temperature / 300)], domain: [0, 500], xTicks: [0, 100, 200, 300, 400, 500], yMin: 0, yMax: Math.max(.5, pull * 500 / 300 * 1.1), yTicks: ticks(0, Math.max(.5, pull * 500 / 300 * 1.1)), xLabel: "Temperature (K)", yLabel: "Force (same units)" }
        ],
        rows: [200, 250, 300, 350, 400, 450, 500].map(t => { const s = at(t); return [t, 100 * s.extension, s.entropy]; })
      };
    }
  },
  "a-demon-at-the-door": {
    fields: range("units", "Molecules to sort", 10, 200, 100, 10) + range("error", "Share of wrong decisions (%)", 0, 50, 0, 1) + range("memory", "Blank memory of the demon (bits)", 0, 200, 100, 10),
    presets: [["Sleepy demon", { error: 25 }], ["No blank paper", { memory: 0 }], ["A fresh notebook", { memory: 200 }]],
    prompt: "The demon needs one bit of memory for each molecule. Can it win against the second law? Take away its blank paper.",
    plots: [["The account", "In units of kT. Work gained from sorting, work paid for erasing, and the balance."], ["Gain against error", "Blue is the work gained and dashed gold the price of erasing the notes that do not fit in the blank memory."]],
    headings: ["Wrong decisions (%)", "Gain (kT)", "Erasing (kT)", "Balance (kT)"],
    evaluate({ units, error, memory }) {
      const at = e => demon({ units, error: e / 100, memory }), now = at(error);
      return {
        stats: [["Molecules on the chosen side (%)", 100 * now.right], ["Work gained (kT)", now.gain], ["Bits to erase", now.erased], ["Price of erasing (kT)", now.cost], ["Balance (kT)", now.net], ["Notes left in the memory (bits)", now.stored]],
        note: now.stored > 0 ? "The demon seems to win. But its memory began blank and is now full of random notes. The disorder has moved from the gas to the notebook. To start again, it must erase."
          : "Every note had to be erased. The demon pays at least as much as it gains.",
        plots: [
          { series: [{ style: "bars", color: blue, points: [[0, now.gain]] }, { style: "bars", color: gold, points: [[1, -now.cost]] }, { style: "bars", color: crimson, points: [[2, now.net]] }], domain: [-.6, 2.6], xTicks: [0, 1, 2], xFormat: v => ["Gained", "Erasing", "Balance"][v], yMin: -Math.max(1, units * .75), yMax: Math.max(1, units * .75), yTicks: ticks(-units * .75, units * .75), xLabel: "Account", yLabel: "Work (kT)" },
          { series: [line(samples(100).map(s => [50 * s, at(50 * s).gain])), line([[0, now.cost], [50, now.cost]], gold, { dash: true }), dot(error, now.gain)], domain: [0, 50], xTicks: [0, 10, 20, 30, 40, 50], yMin: 0, yMax: units * .75, yTicks: ticks(0, units * .75), xLabel: "Wrong decisions (%)", yLabel: "Work (kT)" }
        ],
        rows: [0, 5, 10, 20, 30, 40, 50].map(e => { const s = at(e); return [e, s.gain, s.cost, s.net]; })
      };
    }
  },
  "the-color-of-heat": {
    fields: range("logT", "Temperature, log₁₀ (K)", 2, 4.2, 3.76, .01),
    presets: [["You", { logT: 2.49 }], ["Light bulb", { logT: 3.45 }], ["Sun", { logT: 3.76 }], ["Hot star", { logT: 4.1 }]],
    prompt: "Heat a black object. Does it become brighter, change color, or both? What would happen if every vibration of light took its equal share of energy?",
    plots: [["Light from a hot object", "Blue is Planck’s law, dashed crimson the equal shares of classical physics. Gold lines enclose visible light."]],
    headings: ["T (K)", "Peak (µm)", "Power (W/m²)", "Visible (%)"],
    evaluate({ logT }) {
      const t = 10 ** logT, peak = peakWavelength(t), reach = Math.max(1.2, 5 * peak), top = planckLight(peak, t), grid = samples(200).map(s => reach * (.004 + .996 * s));
      return {
        stats: [["Temperature (K)", t], ["Brightest wavelength (µm)", peak], ["Power (W/m²)", radiatedPower(t)], ["Share of visible light (%)", 100 * visibleShare(t)]],
        note: peak > .9 ? "Most of this light is infrared. You feel it and do not see it." : peak < .35 ? "The peak lies beyond violet. The object looks blue-white." : "The peak lies in visible light. Our eyes use this part of the light of the Sun.",
        plots: [{ series: [line(grid.map(l => [l, planckLight(l, t) / top])), line(grid.map(l => [l, classicalLight(l, t) / top]).filter(point => point[1] < 1.5), crimson, { dash: true })], marks: [{ value: .38, color: gold }, { value: .75, color: gold }], domain: [0, reach], xTicks: ticks(0, reach), yMin: 0, yMax: 1.2, yTicks: [0, .2, .4, .6, .8, 1, 1.2], xLabel: "Wavelength (µm)", yLabel: "Brightness / peak" }],
        rows: [100, 288, 1000, 2800, 5772, 10000].map(x => [x, peakWavelength(x), radiatedPower(x), 100 * visibleShare(x)])
      };
    }
  },
  "a-planet-in-balance": {
    fields: range("distance", "Distance from the Sun (Earth = 1)", .3, 6, 1, .01) + range("albedo", "Share of sunlight reflected", 0, .9, .29, .01) + range("absorption", "Share of heat radiation caught by the air", 0, 1, 0, .01),
    presets: [["Earth without air", { distance: 1, albedo: .29, absorption: 0 }], ["Earth", { distance: 1, albedo: .29, absorption: .78 }], ["Mars", { distance: 1.52, albedo: .25, absorption: 0 }], ["Venus", { distance: .72, albedo: .77, absorption: 1 }]],
    prompt: "Predict the temperature of the Earth from sunlight alone. Then try Venus, whose surface is at 737 K. What is the model missing?",
    plots: [["Finding the balance", "Heat that leaves for space against the surface temperature. Gold is the absorbed sunlight."]],
    headings: ["Heat caught (%)", "Surface temperature (K)"],
    evaluate(values) {
      const now = planet(values), out = t => radiatedPower(t) * (1 - values.absorption / 2), high = Math.max(400, 1.4 * now.surface);
      return {
        stats: [["Absorbed sunlight (W/m²)", now.absorbed], ["Surface without air (K)", now.bare], ["Surface (K)", now.surface], ["Surface (°C)", now.surface - 273.15]],
        note: "One layer of air can raise the temperature by at most 19 percent. A planet that is hotter than that needs a better model.",
        plots: [{ series: [line(samples(100).map(s => [100 + (high - 100) * s, out(100 + (high - 100) * s)])), line([[100, now.absorbed], [high, now.absorbed]], gold), dot(now.surface, now.absorbed)], domain: [100, high], xTicks: ticks(100, high), yMin: 0, yMax: 2.5 * now.absorbed, yTicks: ticks(0, 2.5 * now.absorbed), xLabel: "Surface temperature (K)", yLabel: "Power (W/m²)" }],
        rows: [0, 20, 40, 60, 80, 100].map(a => [a, planet({ ...values, absorption: a / 100 }).surface])
      };
    }
  }
};
