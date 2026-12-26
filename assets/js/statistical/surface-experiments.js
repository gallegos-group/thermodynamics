import { range, select } from "./ui.js";
import { blue, crimson, dot, gold, line, samples } from "./process-ui.js";
import { betFit, bulkFluid, contactDensity, graphiteWall, guests, hardSphereFilm, henryConstant, layeredCoverage, patchySurface, poreIsotherm, rodPartition, rodActivity, rodProfile, slitField } from "./surface-models.js";
import { flatPressures, flatWalls, simulatedMethane } from "./surface-data.js";
import { compressibilityRoute, distances, wavenumbers } from "./influence-models.js";

const avogadro = .602214076, gas = 8.314462618e-3, nitrogenArea = .162; // nm² per molecule
const remember = make => { const store = new Map(); return (...keys) => { const key = keys.join("|"); if (!store.has(key)) store.set(key, make(...keys)); return store.get(key); }; };
const window = (points, low, high) => points.filter(([x]) => x >= low && x <= high);

// Nitrogen in a slit between graphite planes.
const nitrogenPressures = [1e-6, 1e-5, 1e-4, .001, .01, .03, .06, .1, .14, .18, .22, .27, .32, .37, .42, .47, .52, .57, .62, .67, .72, .77, .82, .87, .92, .97];
const nitrogenPore = remember((width, temperature) => {
  const { sigma, epsilon } = guests.nitrogen, field = slitField(graphiteWall(guests.nitrogen), width);
  const state = poreIsotherm({ length: width / sigma, field: z => field(z * sigma) / temperature, temperature: temperature / epsilon, pressures: nitrogenPressures });
  // Common factor from molecules per σ² to millimoles per cubic centimeter of slit.
  const scale = 1 / (sigma * sigma * width * avogadro);
  const amount = side => side.map(item => [item.pressure, item.converged ? item.count * scale : NaN]);
  const equal = state.up.findIndex((item, i) => state.down[i].omega < item.omega - 1e-4);
  return { ...state, upward: amount(state.up).filter(p => p[1] >= 0), downward: amount(state.down).filter(p => p[1] >= 0), scale, equal: equal < 0 ? undefined : nitrogenPressures[equal] };
});

const methaneUnit = 393.748; // bar per ε/σ³
const methanePressures = [1, 2, 3.5, 5, 10, 20, 35, 50, 65, 80, 100];
const methanePore = remember(width => {
  const { sigma, epsilon } = guests.methane, field = slitField(graphiteWall(guests.methane), width);
  const state = poreIsotherm({ length: width / sigma, field: z => field(z * sigma) / 298, temperature: 298 / epsilon, pressures: methanePressures.map(p => p / methaneUnit), emptying: false });
  const scale = 1 / (sigma * sigma * width * avogadro);
  return { ...state, scale, points: state.up.map((item, i) => [methanePressures[i], item.count * scale]), empty: state.up.map((item, i) => [methanePressures[i], item.bulk / (sigma ** 3 * avogadro)]) };
});
const between = (points, x) => { const i = Math.max(1, points.findIndex(p => p[0] >= x)); const [a, b] = [points[i - 1], points[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };

const sphereForces = remember(eta => Array.from({ length: 19 }, (_, i) => { const gap = .4 + .2 * i, film = hardSphereFilm(gap, eta, .05); return [gap + 1, contactDensity(film.rho)]; }));
const sphereFilm = remember((gap, eta) => hardSphereFilm(gap, eta));

export const surfaceDefinitions = {
  "one-layer-or-many": {
    fields: range("strength", "First layer binds more strongly than a liquid, by (kT)", 0, 7, 4.5, .1) + range("layers", "Largest number of layers", 1, 20, 20) + range("x", "Pressure over saturation pressure", 0, .95, .3, .01),
    presets: [["Langmuir: one layer", { layers: 1 }], ["No limit", { layers: 20 }], ["A wall that does not care", { strength: 0 }], ["Strong wall", { strength: 6 }]],
    prompt: "Let only one layer form. Then allow a second one. At which pressure will you first notice the difference?",
    plots: [["Molecules on the surface", "In units of one full layer. The dashed curve allows one layer only."], ["The laboratory plot", "x / [N(1 − x)] against x. The theory without a limit gives a straight line, and the shaded range is the usual one for a fit."]],
    headings: ["P / P₀", "Layers", "One layer only"],
    evaluate({ strength, layers, x }) {
      const c = Math.exp(strength), many = p => layeredCoverage(p, c, layers), one = p => layeredCoverage(p, c, 1), grid = samples(95).map(s => .95 * s);
      const straight = p => p / (many(p) * (1 - p)), fit = betFit(grid.filter(p => p >= .05 && p <= .3).map(p => [p, many(p)]));
      return {
        stats: [["Constant c", c], ["Average number of layers now", many(x)], ["Pressure at which the infinite pile has one layer on average", 1 / (1 + Math.sqrt(c))], ["Full layer found by the fit (true value 1)", fit.monolayer]],
        note: layers === 1 ? "The surface fills once and stops. A straight line in the second plot is not guaranteed any more."
          : strength < 1 ? "The wall is no better than the liquid. Molecules pile up on each other before the first layer is full." : "The first layer fills early. The pile grows without limit as the gas approaches condensation.",
        plots: [
          { series: [line(grid.map(p => [p, one(p)]), gold, { dash: true }), line(grid.map(p => [p, many(p)])), dot(x, many(x))], domain: [0, 1], xTicks: [0, .2, .4, .6, .8, 1], yMax: 4, xLabel: "P / P₀", yLabel: "Layers" },
          { series: [line(grid.slice(1, 60).map(p => [p, straight(p)]))], band: [.05, .3], domain: [0, .6], xTicks: [0, .1, .2, .3, .4, .5, .6], xLabel: "P / P₀", yLabel: "x / [N(1 − x)]" }
        ],
        rows: [.01, .05, .1, .2, .3, .5, .7, .9].map(p => [p, many(p), one(p)])
      };
    }
  },
  "is-the-area-true": {
    fields: range("mean", "Average strength of the wall (graphite = 1)", .5, 1.4, 1, .1) + range("spread", "Patchiness (spread of strengths)", 0, .3, 0, .05)
      + select("fit", "Pressures used for the fit", [["0.05-0.3", "0.05 to 0.30, the usual range"], ["0.01-0.1", "0.01 to 0.10"], ["0.1-0.4", "0.10 to 0.40"]]),
    presets: [["Smooth graphite", { mean: 1, spread: 0 }], ["Rough and patchy", { mean: .8, spread: .2 }], ["Fit at lower pressure", { fit: "0.01-0.1" }]],
    prompt: "We build a flat wall, so we know its area. We simulate the measurement with nitrogen and analyze it like a laboratory. Will the answer be right?",
    plots: [["Nitrogen on the wall at 77 K", "Molecules per nm². Blue is the computed experiment, dashed crimson the fitted equation of Brunauer, Emmett, and Teller. The band shows the pressures of the fit."], ["Is the fit a straight line?", "x / [N(1 − x)] for the same data. Points are the computed experiment."]],
    headings: ["P / P₀", "Molecules per nm²", "Fitted equation"],
    evaluate({ mean, spread, fit }) {
      const values = patchySurface(flatWalls, mean, spread), points = flatPressures.map((p, i) => [p, values[i]]), [low, high] = fit.split("-").map(Number);
      const used = window(points, low - 1e-9, high + 1e-9), result = betFit(used), model = p => result.monolayer * layeredCoverage(p, result.c), sound = result.c > 0 && result.monolayer > 0;
      const straight = points.filter(([p, n]) => p >= .003 && p <= .45 && n > 0).map(([p, n]) => [p, p / (n * (1 - p))]), top = Math.max(...straight.map(p => p[1]));
      const ratio = result.monolayer * nitrogenArea;
      return {
        stats: [["Area from the fit over true area", ratio], ["Full layer from the fit (per nm²)", result.monolayer], ["Constant c", result.c], ["Molecules per nm² in one dense layer", 1 / nitrogenArea]],
        note: !sound ? "The fit gives a negative constant c. The equation cannot describe these data in this range."
          : Math.abs(ratio - 1) < .1 ? (spread > 0 ? "The area is right. Look at the curve again: does the model behind the fit describe this surface, or do errors cancel?" : "The area is right. The range holds one finished layer and little else.")
            : ratio > 1 ? "The area is too large. Molecules of the second layer were counted as if they lay on the wall." : "The area is too small. The first layer was not complete in this range.",
        plots: [
          { series: [line(points), ...(sound ? [line(samples(60).map(s => [.005 + .5 * s, model(.005 + .5 * s)]), crimson, { dash: true })] : [])], band: [low, high], domain: [0, .8], xTicks: [0, .2, .4, .6, .8], yMax: 20, xLabel: "P / P₀", yLabel: "Molecules per nm²" },
          { series: [{ points: straight, style: "points", color: blue }, line([[0, result.intercept], [.45, result.intercept + .45 * result.slope]], crimson, { dash: true })], band: [low, high], domain: [0, .45], xTicks: [0, .1, .2, .3, .4], yMin: Math.min(0, result.intercept), yMax: 1.1 * top, xLabel: "P / P₀", yLabel: "x / [N(1 − x)]" }
        ],
        rows: points.map(([p, n]) => [p, n, sound ? model(p) : NaN])
      };
    }
  },
  "a-gas-in-a-field": {
    fields: select("guest", "Gas", Object.entries(guests).map(([key, item]) => [key, item.name])) + range("width", "Distance of the graphite planes (nm)", .65, 2.5, 1.5, .01) + range("strength", "Strength of the walls (graphite = 1)", 0, 1.5, 1, .05) + range("temperature", "Temperature (K)", 150, 600, 298),
    presets: [["The tightest useful slit", { width: .72 }], ["Two walls apart", { width: 2 }], ["No attraction", { strength: 0 }], ["Heat it", { temperature: 500 }]],
    prompt: "Bring two walls closer together. At which distance is a molecule most comfortable? How many more of them will be there?",
    plots: [["The landscape", "Energy of one molecule between the walls, in kT. The dashed line is a single wall."], ["Where the molecules are", "Density over the density of the gas outside, for a very dilute gas."]],
    headings: ["Width (nm)", "Extra gas (nm)", "Heat released (kJ/mol)"],
    evaluate({ guest, width, strength, temperature }) {
      const wall = graphiteWall(guests[guest], strength), field = slitField(wall, width), here = henryConstant(field, width, temperature);
      const grid = samples(300).map(s => width * (.002 + .996 * s)), curve = grid.map(z => [z, field(z) / temperature]), low = Math.min(...curve.map(p => p[1]));
      const density = curve.map(([z, v]) => [z, v < 100 ? Math.exp(-v) : 0]);
      return {
        stats: [["Deepest point (kJ/mol)", low * temperature * gas], ["Average crowding between the walls", here.inside / width], ["Extra gas: as much as in a layer of thickness (nm)", here.excess], ["Heat given off on entering (kJ/mol)", temperature * gas - here.energy * gas]],
        note: here.inside < width ? "The walls only take away room. There is less gas inside than outside." : low < -8 ? "Boltzmann factors of thousands. The model without neighbors can only hold for an extremely thin gas." : "A few kT of attraction are enough for a crowd.",
        plots: [
          { series: [line(curve.filter(p => p[1] < 5)), line(grid.map(z => [z, wall(z) / temperature]).filter(p => p[1] < 5), gold, { dash: true })], domain: [0, width], yMin: Math.min(-1, 1.1 * low), yMax: 2, xLabel: "Position (nm)", yLabel: "Energy / kT" },
          { series: [line(density, crimson)], domain: [0, width], xLabel: "Position (nm)", yLabel: "Density / outside density" }
        ],
        rows: [.68, .72, .76, .8, .9, 1, 1.2, 1.5, 2, 2.5].map(w => { const r = henryConstant(slitField(wall, w), w, temperature, 1500); return [w, r.excess, temperature * gas - r.energy * gas]; })
      };
    }
  },
  "how-influence-spreads-lab": {
    fields: select("fluid", "Molecules", [["hard-sphere", "Hard spheres"], ["lennard-jones", "With attraction (Lennard-Jones)"]]) + select("closure", "Guess for the direct influence", [["py", "Percus–Yevick"], ["hnc", "Hypernetted chain"]])
      + range("density", "Density (molecules per σ³)", .02, .85, .7, .01) + range("temperature", "Temperature kT/ε (with attraction)", 1.4, 4, 2, .05),
    presets: [["Thin gas", { density: .05 }], ["Dense", { density: .85 }], ["Near the critical point", { fluid: "lennard-jones", density: .3, temperature: 1.4 }], ["Switch the guess", ({ closure }) => ({ closure: closure === "py" ? "hnc" : "py" })]],
    prompt: "The direct influence c(r) of a molecule ends where its force ends. How far does the total influence reach? Increase the density.",
    plots: [["Total influence", "The pair distribution g(r): how much more often a neighbor is found at distance r."], ["Direct influence", "The function c(r). It stays short although g(r) reaches far."], ["What X-rays see", "The structure factor S(k). Its value at k = 0 measures how easily the fluid is compressed."]],
    headings: ["r / σ", "g(r)", "c(r)"],
    evaluate({ fluid, closure, density, temperature }) {
      const { value, state } = compressibilityRoute({ density, potential: fluid, temperature, closure }), eta = Math.PI / 6 * density, hard = fluid === "hard-sphere";
      const until = (values, end) => Array.from(values).map((v, i) => [distances[i], v]).filter(p => p[0] <= end), c = until(state.c, 3), floor = Math.min(...c.map(p => p[1]));
      return {
        activeControls: ["fluid", "closure", "density", ...(hard ? [] : ["temperature"])],
        stats: [["P/ρkT from the pushes of the pairs", state.virial], ["P/ρkT from the stiffness", value], ...(hard ? [["P/ρkT, Carnahan–Starling", (1 + eta + eta ** 2 - eta ** 3) / (1 - eta) ** 3]] : []), ["S(0), compressibility over that of an ideal gas", 1 / state.stiffness]],
        note: !state.converged ? "No solution was found here. Close to condensation this guess breaks down." : Math.abs(state.virial - value) > .1 * Math.abs(value) ? "Two exact roads to the pressure disagree. An exact theory would give one value, so the gap measures the error of the guess."
          : "The two roads to the pressure nearly agree. The guess is good here.",
        plots: [
          { series: [line(until(state.g, 6))], marks: [{ value: 1, color: gold, axis: "y" }], domain: [0, 6], xTicks: [0, 1, 2, 3, 4, 5, 6], xLabel: "r / σ", yLabel: "g(r)" },
          { series: [line(c, crimson)], domain: [0, 3], xTicks: [0, 1, 2, 3], yMin: Math.min(-1, 1.05 * floor), yMax: Math.max(1, 1.1 * Math.max(...c.map(p => p[1]))), xLabel: "r / σ", yLabel: "c(r)" },
          { series: [line(Array.from(state.structure, (v, i) => [wavenumbers[i], v]).filter(p => p[0] <= 20))], domain: [0, 20], xTicks: [0, 5, 10, 15, 20], xLabel: "k σ", yLabel: "S(k)" }
        ],
        rows: Array.from({ length: 13 }, (_, i) => { const k = 24 + 12 * i; return [Number(distances[k].toFixed(2)), state.g[k], state.c[k]]; })
      };
    }
  },
  "a-crowd-in-a-corridor": {
    fields: select("shape", "Particles", [["rods", "Rods on a line (exact)"], ["spheres", "Hard spheres between plates (fundamental measure theory)"]]) + range("filling", "Share of the space filled in the reservoir (spheres: up to 0.45)", .05, .75, .6, .01) + range("width", "Distance of the walls (particle lengths)", 1.4, 9, 6, .1),
    presets: [["Loose crowd", { filling: .1 }], ["Dense spheres", { shape: "spheres", filling: .44 }], ["Room for two and a half", { shape: "spheres", filling: .44, width: 2.5 }], ["Room for three", { shape: "spheres", filling: .44, width: 3 }]],
    prompt: "The particles only push, and the walls only forbid. Where will the particles be? Do they avoid the wall or press against it?",
    plots: [["Where the centers are", "Density over the reservoir density. No attraction acts anywhere."], ["The push of the crowd on the walls", "Pressure on a wall over the pressure in the reservoir, for different distances of the walls."]],
    headings: ["Position", "Density / reservoir density"],
    evaluate({ shape, filling: chosen, width }) {
      const rods = shape === "rods", filling = rods ? chosen : Math.min(chosen, .45), bulk = rods ? filling : 6 * filling / Math.PI, pressure = rods ? filling / (1 - filling) : bulkFluid.pressure(bulk);
      let points, force;
      if (rods) {
        const z = rodActivity(filling), push = h => z * rodPartition(h - 1, z) / rodPartition(h, z);
        points = rodProfile(width, filling).map(([x, v]) => [x, v / bulk]);
        force = Array.from({ length: 161 }, (_, i) => 1 + .05 * i).map(h => [h, push(h) / pressure]);
      } else {
        const film = sphereFilm(Number((width - 1).toFixed(3)), filling);
        points = [[0, 0], [.5, 0], [.5, contactDensity(film.rho) / bulk], ...film.profile.map(([z, v]) => [z + .5, v / bulk]), [width - .5, contactDensity(film.rho) / bulk], [width - .5, 0], [width, 0]];
        force = sphereForces(filling).map(([h, v]) => [h, v / pressure]);
      }
      const edge = Math.max(...points.filter(p => p[0] < .53).map(p => p[1])), now = force.reduce((a, b) => Math.abs(b[0] - width) < Math.abs(a[0] - width) ? b : a);
      return {
        stats: [["Density at the wall / reservoir density", edge], ["Reservoir pressure / (ρkT)", pressure / bulk], ["Push on the wall / reservoir pressure", edge * bulk / pressure]],
        note: filling < .15 ? "A thin crowd hardly notices the wall." : now[1] > 1.02 ? "The layers are squeezed here. The crowd pushes the walls apart harder than the reservoir pushes them together."
          : now[1] < .98 ? "The reservoir now pushes harder from outside than the crowd from inside. The walls are drawn together, although nothing attracts." : "The density at a wide wall equals the pressure over kT. The two numbers above agree.",
        plots: [
          { series: [line(points)], marks: [{ value: 1, color: gold, axis: "y" }], domain: [0, width], xLabel: "Position (particle lengths)", yLabel: "ρ / reservoir" },
          { series: [line(force, crimson)], marks: [{ value: 1, color: gold, axis: "y" }, { value: width, color: blue }], domain: [1, 9], xTicks: [1, 3, 5, 7, 9], yMax: Math.max(1.5, 1.05 * Math.max(...force.map(p => p[1]))), xLabel: "Distance of the walls", yLabel: "Push / reservoir" }
        ],
        rows: Array.from({ length: 21 }, (_, i) => points[Math.round(i * (points.length - 1) / 20)]).map(([x, v]) => [x, v])
      };
    }
  },
  "fill-a-pore": {
    fields: select("width", "Distance of the graphite planes (nm)", [["1", "1.0"], ["1.5", "1.5"], ["2", "2.0"], ["3", "3.0"], ["4", "4.0"]], "3") + select("temperature", "Temperature (K)", [["77.35", "77, boiling point of nitrogen"], ["90", "90"], ["100", "100"], ["110", "110"], ["120", "120"]])
      + range("step", "Pressure step", 0, 25, 9) + select("direction", "Direction", [["up", "Filling, pressure rising"], ["down", "Emptying, pressure falling"]]),
    presets: [["Next step", ({ step, direction }) => ({ step: direction === "up" ? Math.min(25, step + 1) : Math.max(0, step - 1) })], ["Fill completely and turn around", { step: 25, direction: "down" }], ["Narrow pore", { width: "1", step: 3 }], ["Warmer", { temperature: "110" }]],
    prompt: "Raise the pressure of nitrogen step by step. The gas outside condenses at P/P₀ = 1. When will the pore be full of liquid? Will it empty at the same pressure?",
    plots: [["Inside the pore", "Density of molecule centers between the walls, over the density of the bulk liquid."], ["Filling and emptying", "Amount in the pore against pressure. Blue is filling and dashed crimson is emptying."]],
    headings: ["P / P₀", "Filling (mmol/cm³)", "Emptying (mmol/cm³)"],
    evaluate({ width, temperature, step, direction }) {
      const pore = nitrogenPore(Number(width), Number(temperature)), item = pore[direction][step], sigma = guests.nitrogen.sigma, liquid = pore.coexistence.liquid;
      const gap = pore.up.filter((u, i) => pore.down[i].count > 1.02 * u.count + .02).map(u => u.pressure), here = [item.pressure, item.count * pore.scale];
      const full = item.count > .8 * pore.down.at(-1).count;
      return {
        stats: [["P / P₀", item.pressure], ["Amount in the pore (mmol/cm³)", here[1]], ["Loop between P/P₀ of", gap.length ? gap[0] + " and " + gap.at(-1) : "no loop"], ["Equal grand potential near P/P₀", pore.equal ?? "none in these steps"]],
        note: full ? "The pore is filled with a dense fluid, although the gas outside has not condensed." : here[1] < 1 ? "The pore is nearly empty." : "Layers line the walls, and gas fills the middle.",
        plots: [
          { series: [line(item.rho.map((v, i) => [pore.film.z[i] * sigma, v / liquid]))], domain: [0, Number(width)], xLabel: "Position (nm)", yLabel: "Density / liquid" },
          { series: [line(pore.upward), line(pore.downward, crimson, { dash: true }), dot(...here, gold)], domain: [0, 1], xTicks: [0, .2, .4, .6, .8, 1], yMax: 30, xLabel: "P / P₀", yLabel: "Amount (mmol/cm³)" }
        ],
        rows: nitrogenPressures.map((p, i) => [p, pore.up[i].count * pore.scale, pore.down[i].count * pore.scale])
      };
    }
  },
  "a-tank-full-of-holes": {
    fields: select("width", "Distance of the carbon planes (nm)", [["0.76", "0.76"], ["1", "1.00"], ["1.14", "1.14"], ["1.5", "1.50"], ["2.0", "2.00"], ["3", "3.00"]]) + range("full", "Pressure of the full tank (bar)", 20, 100, 65, 5) + range("low", "Pressure at which the engine starves (bar)", 1, 15, 5, .5),
    presets: [["The hungriest pore", { width: "0.76" }], ["Room for three layers", { width: "1.5" }], ["Wide pore", { width: "3" }]],
    prompt: "Which pore stores the most methane at 65 bar? Which one gives the most back before the engine stops?",
    plots: [["Methane in the pore at 298 K", "In mmol per cubic centimeter of slit. Dashed is an empty tank. Gold points are molecular simulations made for this book, for three of the widths."], ["Where the molecules sit in the full tank", "Density in units of 1/σ³."]],
    headings: ["Pressure (bar)", "In the pore (mmol/cm³)", "In an empty tank (mmol/cm³)"],
    evaluate({ width, full, low }) {
      const pore = methanePore(Number(width)), stored = between(pore.points, full), left = between(pore.points, low), tank = between(pore.empty, full) - between(pore.empty, low);
      const simulated = (simulatedMethane[width] ?? []).filter(p => p[0] <= 100).map(([p, n]) => [p, n * pore.scale]);
      const nearest = pore.up[methanePressures.reduce((best, p, i) => Math.abs(p - full) < Math.abs(methanePressures[best] - full) ? i : best, 0)];
      return {
        stats: [["Stored (mmol/cm³)", stored], ["Still stuck when the engine stops", left], ["Delivered", stored - left], ["Delivered by an empty tank", tank]],
        note: left > .6 * stored ? "The pore holds its methane too tightly. Most of it never reaches the engine." : "Moderate attraction fills the pore at high pressure and lets go at low pressure.",
        plots: [
          { series: [line(pore.empty, crimson, { dash: true }), line(pore.points), { points: simulated, style: "points", color: gold }], marks: [{ value: low, color: gold }, { value: full, color: gold }], domain: [0, 100], xTicks: [0, 20, 40, 60, 80, 100], yMax: 16, xLabel: "Pressure (bar)", yLabel: "Amount (mmol/cm³)" },
          { series: [line(nearest.rho.map((v, i) => [pore.film.z[i] * guests.methane.sigma, v]))], domain: [0, Number(width)], xLabel: "Position (nm)", yLabel: "Density (1/σ³)" }
        ],
        rows: methanePressures.map((p, i) => [p, pore.points[i][1], pore.empty[i][1]])
      };
    }
  }
};
