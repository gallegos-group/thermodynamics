import { range, select } from "./ui.js";
import { crimson, dot, gold, line, samples } from "./process-ui.js";
import { contactDensity, graphiteWall, guests, slitField } from "./surface-models.js";
import { chainBulk, chainCritical, chainIsotherm, hardChainFilm, simulatedChains } from "./chain-film-models.js";

const remember = make => { const store = new Map(); return (...keys) => { const key = keys.join("|"); if (!store.has(key)) store.set(key, make(...keys)); return store.get(key); }; };
const lengths = [["1", "1, single beads"], ["2", "2"], ["4", "4"], ["8", "8"]];
const beadsAt = filling => 6 * filling / Math.PI;
const wallFilm = remember((m, room, filling) => hardChainFilm(m, room, beadsAt(filling)));

const fractions = [1e-5, 1e-4, .001, .01, .03, .06, .1, .15, .2, .25, .3, .35, .4, .45, .5, .55, .6, .65, .7, .75, .8, .85, .9, .95];
const bead = guests.methane;
const chainPore = remember((m, width, reduced, strength) => {
  const temperature = reduced * chainCritical(m).temperature, field = slitField(graphiteWall(bead, strength), width);
  const state = chainIsotherm({ m, length: width / bead.sigma, field: z => field(z * bead.sigma) / (temperature * bead.epsilon), temperature, pressures: fractions });
  const amount = side => side.filter(item => item.converged).map(item => [item.pressure, item.count]);
  const equal = state.up.findIndex((item, i) => item.converged && state.down[i].converged && state.down[i].omega < item.omega - 1e-4);
  return { ...state, temperature, upward: amount(state.up), downward: amount(state.down), equal };
});

export const chainFilmDefinitions = {
  "chains-at-a-wall": {
    fields: select("m", "Beads per chain", lengths, "4") + range("filling", "Share of the space filled in the reservoir", .01, .4, .053, .001) + range("room", "Room between the walls (bead diameters)", 3, 12, 8, .5),
    presets: [["Thin", { filling: .053 }], ["Medium", { filling: .198 }], ["Crowded", { filling: .33 }], ["Cut all bonds", { m: "1" }]],
    prompt: "Neither the wall nor the beads attract. Do chains prefer the wall or avoid it? Guess for a thin and for a crowded fluid.",
    plots: [["Beads near the wall", "Density over the reservoir density. Blue counts all beads. Dashed crimson counts only the two ends, as a share of what is usual for ends. Gold points are molecular simulations made for this book: 4 beads at 0.053, 0.198, and 0.33, and 8 beads at 0.2, with room 8."], ["Beads touching the wall", "Density at the wall over the reservoir density. The dashed curve is for single beads."]],
    headings: ["Filled share", "At the wall, this chain", "At the wall, single beads"],
    evaluate({ m: chosen, filling, room }) {
      const m = Number(chosen), film = wallFilm(m, room, filling), bulk = film.bulk, touching = contactDensity(film.rho) / bulk, middle = room / 2;
      const crowd = (length, share) => { const b = beadsAt(share); return chainBulk(length, b).pressure / b; };
      const points = room === 8 && simulatedChains[m + "|" + filling]?.map((v, i) => [.05 + .1 * i, v / bulk]);
      return {
        stats: [["Beads at the wall / reservoir", touching], ["Pressure / (kT × beads per volume)", film.pressure / bulk], ["In a very thin fluid this would be 1/m", 1 / m], ["Share of the pressure that an ideal gas of chains would give", bulk / m / film.pressure]],
        note: m === 1 ? "Single beads always press against the wall." : touching < 1 ? "The chains avoid the wall. Close to it they would lose too many of their shapes." : "The crowd now pushes the chains against the wall, although they lose shapes there.",
        plots: [
          { series: [line(film.rho.map((v, i) => [film.profile[i][0], v / bulk]).filter(p => p[0] <= middle)), ...(m > 2 ? [line(film.ends.map((v, i) => [film.profile[i][0], v / (2 / m * bulk)]).filter(p => p[0] <= middle), crimson, { dash: true })] : []), ...(points ? [{ points, style: "points", color: gold }] : [])], marks: [{ value: 1, color: gold, axis: "y" }], domain: [0, middle], yMin: 0, xLabel: "Distance of the bead center from its closest approach (diameters)", yLabel: "Beads / reservoir" },
          { series: [line(samples(80).map(s => .005 + .395 * s).map(x => [x, crowd(1, x)]), gold, { dash: true }), line(samples(80).map(s => .005 + .395 * s).map(x => [x, crowd(m, x)])), dot(filling, touching)], marks: [{ value: 1, color: gold, axis: "y" }], domain: [0, .4], xTicks: [0, .1, .2, .3, .4], yMin: 0, xLabel: "Filled share of the reservoir", yLabel: "At the wall / reservoir" }
        ],
        rows: [.01, .05, .1, .15, .2, .25, .3, .35, .4].map(x => [x, crowd(m, x), crowd(1, x)])
      };
    }
  },
  "chains-fill-a-pore": {
    fields: select("m", "Beads per chain", lengths, "4") + select("reduced", "Temperature / critical temperature of this chain", [["0.7", "0.7"], ["0.8", "0.8"], ["0.9", "0.9"]]) + select("width", "Distance of the carbon planes (nm)", [["2", "2"], ["3", "3"], ["4", "4"]], "3") + select("strength", "Pull of the walls (graphite = 1)", [["1", "1"], ["0.6", "0.6"]])
      + range("step", "Pressure step", 0, 23, 6) + select("direction", "Direction", [["up", "Filling, pressure rising"], ["down", "Emptying, pressure falling"]]),
    presets: [["Next step", ({ step, direction }) => ({ step: direction === "up" ? Math.min(23, step + 1) : Math.max(0, step - 1) })], ["Single beads", { m: "1" }], ["Long chain", { m: "8" }], ["Weaker walls", { strength: "0.6" }]],
    prompt: "Compare chains of 1, 4, and 8 beads at the same distance from their critical temperatures. Which fluid fills the pore at the smallest share of its own saturation pressure?",
    plots: [["Inside the pore", "Density of beads over that of the bulk liquid."], ["Filling and emptying", "Beads per σ² of wall. Blue is filling and dashed crimson is emptying."]],
    headings: ["P / P₀", "Filling (beads/σ²)", "Emptying (beads/σ²)"],
    evaluate({ m: chosen, reduced, width, strength, step, direction }) {
      const m = Number(chosen), pore = chainPore(m, Number(width), Number(reduced), Number(strength)), item = pore[direction][step], last = pore.down.at(-1).count;
      const loop = pore.up.filter((u, i) => u.converged && pore.down[i].converged && pore.down[i].count > 1.02 * u.count + .02).map(u => u.pressure);
      return {
        stats: [["P / P₀", item.pressure], ["Beads in the pore per σ²", item.converged ? item.count : "no solution found"], ["Loop between P/P₀ of", loop.length ? loop[0] + " and " + loop.at(-1) : "no loop in these steps"], ["Full pore preferred from P/P₀ near", pore.equal < 0 ? "no jump in these steps" : fractions[pore.equal]], ["Temperature kT/ε", pore.temperature]],
        note: item.count > .8 * last ? "The pore is full of liquid, although the vapor outside has not condensed." : item.count < .05 * last ? "The pore is nearly empty." : "Chains lie on the walls, and vapor fills the middle.",
        plots: [
          { series: [line(item.rho.map((v, i) => [pore.film.z[i] * bead.sigma, v / pore.coexistence.liquid]))], domain: [0, Number(width)], yMin: 0, xLabel: "Position (nm)", yLabel: "Beads / liquid" },
          { series: [line(pore.upward), line(pore.downward, crimson, { dash: true }), dot(item.pressure, item.count, gold)], domain: [0, 1], xTicks: [0, .2, .4, .6, .8, 1], yMin: 0, xLabel: "P / P₀", yLabel: "Beads / σ²" }
        ],
        rows: fractions.map((p, i) => [p, pore.up[i].converged ? pore.up[i].count : NaN, pore.down[i].converged ? pore.down[i].count : NaN])
      };
    }
  }
};
