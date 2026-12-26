import { range, select } from "./ui.js";
import { blocked, compositionWave, droplet, interfaceProfile, latticeCritical, latticeDensity, latticeGas, walkers, waveRate } from "./transport-models.js";
import { blue, crimson, dot, gold, line, samples } from "./process-ui.js";

// Half the density difference of liquid and vapor over the critical density, from the reference equations of state.
const distances = [.003, .005, .01, .02, .03, .05, .08, .12, .2, .28];
const gaps = {
  argon: { name: "Argon", values: [.23, .2758, .3531, .4528, .5241, .63, .7453, .8595, 1.0232, 1.1423] },
  "carbon-dioxide": { name: "Carbon dioxide", values: [.259, .3095, .3944, .5032, .5804, .6941, .817, .9378, 1.1097, 1.2347] },
  water: { name: "Water", values: [.3032, .3622, .4581, .5807, .6671, .7915, .9231, 1.05, 1.2248, 1.345] }
};
const picture = ({ sites, width, height }) => {
  const points = [];
  for (let j = 0; j < width; j++) for (let i = 0; i < height; i++) {
    const start = i;
    while (i < height && sites[i * width + j] > 0) i++;
    if (i > start) points.push([j + .5, i - start, start]);
  }
  return { series: [{ style: "stack", step: 1.36, color: blue, points }], domain: [0, width], yMin: 0, yMax: height, xTicks: [0, width / 2, width], yTicks: [0, height / 2, height], xLabel: "Site", yLabel: "Row" };
};

export const transportDefinitions = {
  "a-crowd-of-walkers": {
    fields: range("steps", "Number of steps", 0, 3000, 100, 10) + range("push", "Downward push, share of the steps", 0, .3, 0, .01) + range("start", "Starting height", 0, 80, 40),
    presets: [["Four times as long", ({ steps }) => ({ steps: Math.min(3000, 4 * steps) })], ["Falling dust", { push: .1, steps: 3000 }], ["Start at the floor", { start: 0, steps: 400 }]],
    prompt: "No walker knows where the others are. Wait four times as long. How much wider is the crowd? Then add a push toward the floor.",
    plots: [["Where are the walkers?", "The share of walkers at each height. The dashed curve is the balance that a push finally reaches."]],
    headings: ["Steps", "Mean height", "Spread"],
    evaluate({ steps, push, start }) {
      const at = n => walkers({ steps: n, push, start }), here = at(steps), ratio = (1 - push) / (1 + push);
      const norm = push ? (1 - ratio) / (1 - ratio ** 81) : 1 / 81, final = here.p.map((_, i) => [i, 100 * norm * ratio ** i]);
      const peak = Math.max(...here.p.map(value => 100 * value), push ? final[0][1] : 0);
      return {
        stats: [["Mean height", here.mean], ["Spread (standard deviation)", here.spread], ["Spread of a free crowd, √(steps/2)", Math.sqrt(steps / 2)]],
        note: push ? "Drift carries the crowd down, and wandering carries it back up. They balance in the exponential law of Boltzmann."
          : "The crowd spreads although each walker is as likely to step up as down. There are simply more walkers where the crowd is dense.",
        plots: [{ series: [line(here.p.map((value, i) => [i, 100 * value])), ...(push ? [line(final, gold, { dash: true })] : [])], domain: [0, 80], xTicks: [0, 20, 40, 60, 80], yMax: Math.min(100, peak * 1.05), xLabel: "Height", yLabel: "Walkers (%)" }],
        rows: [0, 25, 100, 400, 1600].map(n => { const s = at(n); return [n, s.mean, s.spread]; })
      };
    }
  },
  "fade-or-grow": {
    fields: range("chi", "Dislike between the two kinds, χ", 0, 3.5, 1, .05) + range("x", "Average composition", .1, .9, .5, .05) + range("wavelength", "Length of the wave (sites)", 6, 60, 20, 2) + range("time", "Time", 0, 200, 0, 2),
    presets: [["Wait", ({ time }) => ({ time: Math.min(200, Number(time) + 20) })], ["Indifferent molecules", { chi: 0, time: 40 }], ["Strong dislike", { chi: 3, time: 40 }], ["Short wave", { chi: 3, wavelength: 6, time: 40 }]],
    prompt: "Start with a small wave in composition. Will diffusion always flatten it? Raise the dislike between the molecules and wait.",
    plots: [
      ["Composition along the sample", "Dashed is the start and blue the present."],
      ["Chemical potential difference", "In kT. Molecules move toward lower values."]
    ],
    headings: ["Wavelength", "Growth rate (negative: fades)"],
    evaluate({ chi, x, wavelength, time }) {
      const start = compositionWave({ x, chi, wavelength, time: 0 }), now = compositionWave({ x, chi, wavelength, time }), rate = waveRate({ x, chi, wavelength });
      const curve = values => values.map((value, i) => [i, value]), low = Math.min(...start.mu, ...now.mu), high = Math.max(...start.mu, ...now.mu), pad = Math.max(.05, .1 * (high - low));
      return {
        stats: [["Speed of diffusion, relative to an ideal mixture", 1 - 2 * chi * x * (1 - x)], ["Growth rate of this wave", rate], ["Height of the wave now", (Math.max(...now.u) - Math.min(...now.u)) / 2]],
        note: rate < 0 ? (2 * chi * x * (1 - x) > 1 ? "A long wave would grow here. This one is too short: its many boundaries cost more than the separation gains." : "Molecules flow from rich to poor regions and the wave fades.")
          : "Molecules flow from poor to rich regions. They still move toward a lower chemical potential.",
        plots: [
          { series: [line(curve(start.u), crimson, { dash: true }), line(curve(now.u))], domain: [0, now.u.length - 1], yMin: 0, yMax: 1, xLabel: "Position", yLabel: "Mole fraction" },
          { series: [line(curve(start.mu), crimson, { dash: true }), line(curve(now.mu))], domain: [0, now.u.length - 1], yMin: low - pad, yMax: high + pad, yTicks: [low, (low + high) / 2, high].map(value => Number(value.toFixed(3))), xLabel: "Position", yLabel: "Δμ / kT" }
        ],
        rows: [6, 8, 10, 15, 20, 30, 60].map(value => [value, waveRate({ x, chi, wavelength: value })])
      };
    }
  },
  "the-edge-of-a-liquid": {
    fields: range("t", "Temperature / critical temperature", .55, .98, .7, .01),
    presets: [["Cold liquid", { t: .55 }], ["Almost critical", { t: .97 }]],
    prompt: "Warm the liquid toward its critical point. What happens to the thickness of its surface and to the surface tension?",
    plots: [["Across the surface", "Density relative to the critical density. Liquid is on the left and vapor on the right."], ["Surface tension", "In units of the critical pressure times the molecular diameter."]],
    headings: ["T / Tc", "Surface tension (reduced)", "Thickness (diameters)", "Liquid density", "Vapor density"],
    evaluate({ t }) {
      const here = interfaceProfile(t), grid = samples(43).map(s => .55 + .43 * s);
      return {
        stats: [["Surface tension / (Pc σ)", here.tension], ["Thickness (molecular diameters)", here.width], ["Liquid density / critical", here.liquid], ["Vapor density / critical", here.gas]],
        note: here.width < 4 ? "Only a few molecular layers separate liquid and vapor." : "The two phases become alike. The boundary spreads out and costs almost nothing.",
        plots: [
          { series: [line([[-12, here.liquid], ...here.profile, [12, here.gas]].filter(([z]) => Math.abs(z) <= 12))], domain: [-12, 12], xTicks: [-12, -6, 0, 6, 12], yMin: 0, yMax: 2.6, xLabel: "Position (molecular diameters)", yLabel: "Density / critical" },
          { series: [line([...grid.map(value => [value, interfaceProfile(value).tension]), [1, 0]]), dot(t, here.tension)], domain: [.55, 1], xTicks: [.6, .7, .8, .9, 1], yMin: 0, xLabel: "T / Tc", yLabel: "Tension" }
        ],
        rows: [.6, .7, .8, .9, .95].map(value => { const s = interfaceProfile(value); return [value, s.tension, s.width, s.liquid, s.gas]; })
      };
    }
  },
  "birth-of-a-droplet": {
    fields: range("saturation", "Vapor pressure over equilibrium value, S", 1.1, 10, 3, .1) + range("temperature", "Temperature (K)", 250, 300, 275),
    presets: [["Rain cloud", { saturation: 1.1 }], ["Four times too much", { saturation: 4, temperature: 268 }], ["Eight times too much", { saturation: 8, temperature: 258 }]],
    prompt: "At S = 3 the vapor holds three times more water than it should. How long would you wait for the first droplet in clean air?",
    plots: [["The hill that a droplet must climb", "Free energy of a droplet in kT. The top is the critical size."], ["How fast do droplets appear?", "Logarithm of the number per cubic centimeter and second. The line marks one."]],
    headings: ["S", "Critical radius (nm)", "Molecules in it", "Barrier (kT)", "log₁₀ rate"],
    evaluate({ saturation, temperature }) {
      const here = droplet(temperature, saturation), grid = samples(100).map(s => 1.5 + 8.5 * s), reach = Math.min(3 * here.radius, 12e-9);
      return {
        stats: [["Critical radius (nm)", 1e9 * here.radius], ["Molecules in the critical droplet", here.count], ["Barrier (kT)", here.barrier], ["log₁₀ of droplets per cm³ and second", here.logRate], ["Surface tension (mN/m)", 1000 * here.gamma]],
        note: here.logRate < -10 ? "You would wait longer than the age of the universe for one droplet. Real clouds need dust." : here.logRate < 0 ? "Droplets are rare events. A small increase in S changes everything."
          : "Fog appears at once.",
        plots: [
          { series: [line(samples(100).map(s => [1e9 * reach * s, here.cost(reach * s)])), ...(here.radius < reach ? [dot(1e9 * here.radius, here.barrier)] : [])], domain: [0, 1e9 * reach], yMin: here.radius < reach ? -.6 * here.barrier : 0, yMax: here.radius < reach ? 1.15 * here.barrier : 1.05 * here.cost(reach), xLabel: "Radius (nm)", yLabel: "Free energy (kT)" },
          { series: [line(grid.map(s => [s, droplet(temperature, s).logRate])), dot(saturation, Math.max(-50, here.logRate))], marks: [{ value: 0, color: gold, axis: "y" }], domain: [1, 10], xTicks: [2, 4, 6, 8, 10], yMin: -50, yMax: 20, xLabel: "Supersaturation S", yLabel: "log₁₀ rate" }
        ],
        rows: [1.1, 1.5, 2, 3, 4, 5, 6, 8, 10].map(s => { const d = droplet(temperature, s); return [s, 1e9 * d.radius, d.count, d.barrier, d.logRate]; })
      };
    }
  },
  "at-every-scale": {
    fields: range("reduced", "Temperature / critical temperature", .7, 2, 1.5, .01) + select("view", "Look from", [["1", "Close by: every site"], ["3", "Farther away: blocks of 3 × 3"]]) + range("seed", "New sample", 1, 20, 3),
    presets: [["Cold", { reduced: .85 }], ["At the critical point", { reduced: 1 }], ["Hot", { reduced: 2 }], ["Step back", ({ view }) => ({ view: view === "1" ? "3" : "1" })]],
    prompt: "Compare three temperatures. Then step back from each picture. Which one looks the same from far away?",
    plots: [["Filled and empty sites", "A flat lattice fluid, open to a reservoir. Filled sites are blue."], ["How far does order reach?", "Likeness of two sites against their distance. Zero means that they know nothing of each other."]],
    headings: ["T / Tc", "Density of the filled phase", "Density of the empty phase", "Average-neighbor theory, filled"],
    evaluate({ reduced, view, seed }) {
      const state = latticeGas({ reduced, seed: Number(seed) }), exact = latticeDensity(reduced);
      // Mean field overestimates Tc: k Tc = 4 J against 2.269 J.
      const mean = t => { let m = 1; for (let i = 0; i < 400; i++) m = Math.tanh(4 * m / (latticeCritical * t)); return .5 + m / 2; };
      return {
        stats: [["Likeness of neighbors", state.correlation[0][1]], ["Likeness 8 sites apart", state.correlation[3][1]], ["Density of the filled phase, exact", exact], ["Fluctuation of the number per site", state.fluctuation]],
        note: reduced < .97 ? "One phase fills the picture. Small islands of the other appear and vanish." : reduced > 1.15 ? "Clusters are small. From far away the picture becomes a uniform grey noise."
          : "There are islands within lakes within islands. No single size describes the picture.",
        plots: [
          picture(view === "3" ? blocked(state) : state),
          { series: [line(state.correlation), ...state.correlation.map(point => dot(...point))], domain: [0, 17], xTicks: [1, 2, 4, 8, 16], yMin: -.1, yMax: 1, xLabel: "Distance (sites)", yLabel: "Likeness" }
        ],
        rows: [.7, .8, .9, .95, .99, 1, 1.2].map(t => [t, latticeDensity(t), 1 - latticeDensity(t), mean(t)])
      };
    }
  },
  "one-curve-for-many-fluids": {
    fields: select("fluid", "Fluid", Object.entries(gaps).map(([key, item]) => [key, item.name])) + range("beta", "Your exponent β", .2, .6, .5, .005),
    presets: [["Van der Waals", { beta: .5 }], ["Measured near the critical point", { beta: .325 }]],
    prompt: "Near the critical point the density gap follows a power of the distance. Van der Waals gives a square root. Which exponent do the data prefer?",
    plots: [["Closing the gap", "Both axes are logarithmic. Gold points are reference values, and the line has your exponent and passes through the point at 1 percent below Tc."]],
    headings: ["1 − T/Tc", "Gap, reference", "Gap with your exponent"],
    evaluate({ fluid, beta }) {
      const { values } = gaps[fluid], anchor = Math.log10(values[2]), at = t => anchor + beta * (Math.log10(t) + 2);
      const error = Math.sqrt(values.slice(0, 6).reduce((sum, v, i) => sum + (at(distances[i]) - Math.log10(v)) ** 2, 0) / 6);
      return {
        stats: [["Typical deviation up to 5 percent below Tc (%)", 100 * (10 ** error - 1)], ["Exponent of an average-neighbor theory", .5], ["Exponent of a three-dimensional lattice fluid", .326]],
        note: "Change the fluid. The points shift up or down, but the slope stays.",
        plots: [{ series: [line([[-2.6, at(10 ** -2.6)], [-.5, at(10 ** -.5)]]), ...values.map((v, i) => dot(Math.log10(distances[i]), Math.log10(v), gold))], domain: [-2.6, -.5], xTicks: [-2.5, -2, -1.5, -1, -.5], yMin: -1, yMax: .4, xLabel: "log₁₀(1 − T/Tc)", yLabel: "log₁₀ of the gap" }],
        rows: distances.map((t, i) => [t, values[i], 10 ** at(t)])
      };
    }
  }
};
