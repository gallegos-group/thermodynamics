import { chainBulk, chainCoexistence, chainCritical, chainIsotherm, chainTerm, hardChainFilm, makeChainFilm, simulatedChains } from "../assets/js/statistical/chain-film-models.js";
import { bulkCoexistence, contactDensity, graphiteWall, guests, hardSphereFilm, slitField } from "../assets/js/statistical/surface-models.js";

let count = 0;
const close = (a, b, tolerance, message) => {
  count++;
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};
const relative = (a, b, tolerance, message) => close(a / b, 1, tolerance, message);

export function runChainFilmChecks() {
  count = 0;
  // Uniform fluid: Gibbs-Duhem, and the hand calculation for four beads at a filled share of 0.4 in the article on chains.
  for (const m of [2, 8]) {
    const h = 1e-5, at = beads => chainBulk(m, beads, .5);
    relative((at(.4 + h).pressure - at(.4 - h).pressure) / (at(.4 + h).chemical - at(.4 - h).chemical), .4 / m, 1e-6, "Gibbs-Duhem");
  }
  const dense = 6 * .4 / Math.PI;
  close(chainBulk(4, dense).pressure / (dense / 4), 19.4, .1, "Pressure of a chain fluid");
  const single = chainCoexistence(1, 1), before = bulkCoexistence(1);
  relative(single.pressure, before.pressure, 1e-6, "Single beads, vapor pressure"); relative(single.liquid, before.liquid, 1e-6, "Single beads, liquid");
  const tops = [1, 2, 4, 8].map(m => chainCritical(m).temperature);
  close(tops.every((t, i) => !i || t > tops[i - 1]) ? 1 : 0, 1, 0, "Critical temperature grows with length");

  // The chain term: its derivatives, and the uniform value.
  const term = chainTerm(4), x = [1.3, .2, .4], h = 1e-6, value = term(...x);
  for (let i = 0; i < 3; i++) { const up = [...x], down = [...x]; up[i] += h; down[i] -= h; close(value[i + 1], (term(...up)[0] - term(...down)[0]) / (2 * h), 1e-8, "Derivative of the chain term"); }
  const eta = .3, beads = 6 * eta / Math.PI;
  close(term(Math.PI * beads, eta, 0)[0], -.75 * beads * Math.log((1 - eta / 2) / (1 - eta) ** 3), 1e-12, "Uniform chain term");

  // Films: single beads repeat the earlier theory, and every wall obeys the contact theorem.
  const one = hardChainFilm(1, 8, .5), old = hardSphereFilm(8, Math.PI / 12, .05);
  close(one.omega, old.omega, 1e-5, "Single beads in a slit");
  for (const [m, filling] of [[2, .1], [4, .2], [8, .3]]) { const film = hardChainFilm(m, 8, 6 * filling / Math.PI); relative(contactDensity(film.rho), film.pressure, .01, "Contact theorem for chains"); close(film.converged ? 1 : 0, 1, 0, "Converged"); }
  // Very thin gas: counted by hand. A pair keeps (1 + z)/2, an end of a chain of three keeps 3/8, and all beads together 1/m.
  const pair = hardChainFilm(2, 6, 1e-6); close(pair.rho[9] / 1e-6, (1 + .475) / 2, .002, "Pair at a wall");
  const three = hardChainFilm(3, 6, 1e-6); close(contactDensity(three.rho) / 1e-6, 1 / 3, .002, "Three beads at a wall"); close(contactDensity(three.ends) / (2e-6 / 3), .375, .002, "End bead at a wall");

  // Gibbs adsorption equation with attraction and a carbon wall.
  const guest = guests.methane, m = 4, temperature = .8 * tops[2], field = slitField(graphiteWall(guest), 3);
  const film = makeChainFilm({ m, length: 3 / guest.sigma, field: z => field(z * guest.sigma) / (temperature * guest.epsilon), beta: 1 / temperature });
  const mu = chainCoexistence(m, temperature).mu - 2.5, a = film.solveAt(mu, 0), b = film.solveAt(mu + 1e-3, a.field);
  relative((a.omega - b.omega) / 1e-3, (a.count + b.count) / 2 / m, 1e-3, "Gibbs adsorption equation for chains");

  // Our own simulations of hard chains.
  let total = 0, points = 0, worst = 0;
  for (const [key, values] of Object.entries(simulatedChains)) {
    const [length, filling] = key.split("|").map(Number), state = hardChainFilm(length, 8, 6 * filling / Math.PI);
    values.forEach((v, i) => { const off = Math.abs((state.rho[2 * i] + state.rho[2 * i + 1]) / 2 / v - 1); total += off; points++; worst = Math.max(worst, off); });
  }
  close(total / points, .02, .006, "Average deviation from simulation"); close(worst, .09, .015, "Largest deviation from simulation");

  // Pores: long chains fill first, as in the table of the article.
  const fills = length => {
    const t = .7 * chainCritical(length).temperature, slit = slitField(graphiteWall(guest), 3), pressures = [.05, .1, .15, .2, .25, .3, .35, .4, .45];
    const state = chainIsotherm({ m: length, length: 3 / guest.sigma, field: z => slit(z * guest.sigma) / (t * guest.epsilon), temperature: t, pressures });
    return pressures[state.up.findIndex((u, i) => state.down[i].omega < u.omega - 1e-4 || u.count > .85 * state.down.at(-1).count)];
  };
  close(fills(1), .4, .051, "Single beads fill the slit"); close(fills(4), .2, .051, "Four beads fill the slit"); close(fills(8), .1, .051, "Eight beads fill the slit");
  return { checks: count };
}
