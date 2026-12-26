import { contactAngle, layerCoexistence, layerCritical, liquidVaporEdge, relaxLayers, slitKelvin, slitLoop, trialEdge, wallEdge } from "../assets/js/statistical/layer-models.js";
import { argon, argonLayers, layerDefinitions } from "../assets/js/statistical/layer-experiments.js";
import { bulkCoexistence, bulkCritical, makeFluidFilm } from "../assets/js/statistical/surface-models.js";

let count = 0;
const close = (a, b, tolerance, message) => {
  count++;
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runLayerChecks() {
  count = 0;
  // Exact limits: broken bonds in the cold, no tension at the critical point, and Young's equation from counting bonds.
  close(liquidVaporEdge(.02).tension, .5, 1e-6, "Cold edge breaks half a bond per site");
  close(liquidVaporEdge(.99).tension, 0, .002, "Tension vanishes at the critical point");
  for (const pull of [0, .25, .5, .8, 1]) close(contactAngle(.02, pull).balance, 2 * pull - 1, 1e-6, "Cold contact angle");
  // Swapping filled and empty sites turns the pull w into 1 - w.
  for (const t of [.6, .8]) for (const pull of [.2, .4, .5]) close(contactAngle(t, pull).balance, -contactAngle(t, 1 - pull).balance, 1e-6, "Symmetry of wetting");
  for (const t of [.5, .7, .9]) {
    const { gas, liquid } = layerCoexistence(t), kT = layerCritical * t;
    close(Math.log(liquid / gas) * kT, 6 * (liquid - .5), 1e-9, "Coexistence");
    const edge = liquidVaporEdge(t);
    close(edge.history.every((value, i, all) => !i || value <= all[i - 1] + 1e-12) ? 1 : 0, 1, 0, "Every sweep lowers the cost");
    close(edge.history[0], (liquid - gas) ** 2 / 2, 1e-10, "Cost of a sharp cut");
    for (const width of [0, 1, 2, 4, 8]) close(trialEdge(t, width).cost >= edge.tension - 1e-10 ? 1 : 0, 1, 0, "No guess beats the solution");
    // The tension is the integral of the pressure difference: gamma = -kT sum of ln(1-x) and bonds, checked by another start.
    const start = Array.from({ length: 40 }, (_, i) => liquid + (gas - liquid) * i / 39), other = relaxLayers({ kT, mu: -3, start, ends: [liquid, gas] });
    close(other.cost, relaxLayers({ kT, mu: -3, start: edge.x, ends: [liquid, gas] }).cost, 1e-6, "Independent of the first guess");
  }
  // Gibbs adsorption in a crack: the amount is minus the slope of the cost against the chemical potential.
  const kT = layerCritical * .8, slit = mu => relaxLayers({ kT, mu, start: Array(6).fill(0), walls: [.8, .8] }), h = 1e-4;
  close(-(slit(-3.2 + h).cost - slit(-3.2 - h).cost) / (2 * h), slit(-3.2).x.reduce((a, b) => a + b, 0), 1e-6, "Gibbs adsorption equation");
  // Cracks: the Kelvin equation becomes right for wide ones, and equal pull gives no shift.
  for (const [layers, tolerance] of [[6, .01], [16, .002]]) close(slitLoop({ t: .6, pull: .8, layers }).even, slitKelvin({ t: .6, pull: .8, layers }), tolerance, "Kelvin equation");
  close(slitLoop({ t: .75, pull: .5, layers: 6 }).even, 1, .002, "No preference, no shift");
  const left = slitLoop({ t: .75, pull: .2, layers: 6 }), right = slitLoop({ t: .75, pull: .8, layers: 6 });
  close(left.even * right.even, 1, .002, "Evaporation mirrors condensation"); close(left.empties * right.fills, 1, .002, "Mirrored loop");
  close(slitLoop({ t: .93, pull: 1, layers: 3 }).even === undefined ? 1 : 0, 1, 0, "A warm crack has no jump");
  // A crack without preference loses its jump at (2 + cos(pi/(n+1)))/3 of the critical temperature.
  for (const layers of [3, 6]) { const top = (2 + Math.cos(Math.PI / (layers + 1))) / 3; for (const [t, jump] of [[top - .01, 1], [top + .005, 0]]) close(slitLoop({ t, pull: .5, layers }).even ? 1 : 0, jump, 0, `Critical point of ${layers} layers`); }
  // Values quoted in the articles and workbooks.
  const loop = slitLoop({ t: .75, pull: 1, layers: 6 });
  close(loop.fills, .973, .003, "Fills"); close(loop.even, .889, .003, "Even"); close(loop.empties, .769, .003, "Empties"); close(slitKelvin({ t: .75, pull: 1, layers: 6 }), .930, .002, "Kelvin");
  close(liquidVaporEdge(.7).tension, .2369, 1e-4, "Tension at 0.7"); close(layerCoexistence(.7).liquid, .9143, 1e-4, "Liquid at 0.7");
  close(relaxLayers({ kT: 1.05, mu: -3, start: [.9143, .9143, .0857, .0857], ends: [.9143, .0857], sweeps: 1 }).x[1], .829, .001, "First step by hand");
  close(argonLayers(.7), 2.5, .02, "Argon in layers");
  close(wallEdge(.6, 1, "liquid").tension < 0 ? 1 : 0, 1, 0, "A strongly attractive wall gains by touching liquid");
  // The stored curve for free molecules: a liquid film dries off two hard walls and shows two edges with its vapor.
  for (const [ratio, stored] of argon.free.filter(([x]) => x === .7 || x === .85)) {
    const t = ratio * bulkCritical.temperature, two = bulkCoexistence(t), film = makeFluidFilm({ length: 24, beta: 1 / t, dz: .1 }), step = .005;
    const gas = film.solveAt(two.mu + step, film.uniform(two.gas)), first = film.solveAt(two.mu + .05, film.uniform(two.liquid)), liquid = film.solveAt(two.mu + step, first.rho);
    const tension = (liquid.omega - gas.omega + step * (liquid.count - gas.count)) / 2;
    const real = tension * 1.380649e-23 * ratio * argon.critical / .32864e-9 ** 2 * 1000;
    close(real, stored, .03, "Free molecules");
  }
  // Every experiment gives finite numbers over its range.
  for (const [name, values] of [["guess-the-edge", [{ t: .5, width: 0 }, { t: .95, width: 10 }]], ["argon-at-its-edge", [{ temperature: 85 }, { temperature: 149 }]], ["will-it-spread", [{ pull: 0, t: .5 }, { pull: 1.2, t: .95 }]],
    ["a-crack-that-fills-and-empties", [{ activity: .02, layers: 3, pull: .2, t: .6 }, { activity: 2, layers: 16, pull: 1, t: .95 }]]])
    for (const value of values) for (const plot of layerDefinitions[name].evaluate(value).plots) for (const series of plot.series) close(series.points.every(p => p.every(Number.isFinite)) ? 1 : 0, 1, 0, name);
  return `${count} checks passed`;
}
