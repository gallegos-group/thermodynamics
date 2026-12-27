import { carefulPrice, carefulPressure, crossing, saturation, thick } from "../assets/js/statistical/simulation-data.js";
import { simulationDefinitions } from "../assets/js/statistical/simulation-experiments.js";
import { climb, crudePressure, dance, ladderShares, pairVirial, simulate } from "../assets/js/statistical/simulation-models.js";

let count = 0;
const close = (a, b, tolerance, message) => {
  count++;
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runSimulationChecks() {
  count = 0;
  // Both balanced rules reproduce the bath. The rule "half" is right only at kT = 1/ln 2.
  for (const [rule, t] of [["boltzmann", 1], ["boltzmann", 3], ["shy", 2], ["half", 1 / Math.LN2]]) climb({ rule, t, moves: 1e6 }).forEach((x, i) => close(x, ladderShares(t)[i], .012, `${rule} at ${t}`));
  close(ladderShares(2)[0], .394, .001, "Lowest rung");
  // Counting only the moves that happened, as in downloads/working-with-ai/yes_or_no.py.
  const up = Math.exp(-.5), leave = ladderShares(2).map((x, i) => x * ((i ? .5 : 0) + (i < 11 ? .5 * up : 0))), total = leave.reduce((a, b) => a + b);
  close(leave[0] / total, .198, .001, "Counting visits");
  close(.5 * up, .303, .001, "Leaving the lowest rung");
  // Second virial coefficient: exact series in gamma functions at the Boyle temperature and at T = 2.
  close(pairVirial(3.41793), 0, 1e-4, "Boyle temperature");
  const gamma = z => z < .5 ? Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z)) : [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]
    .reduce((s, c, i) => s + c / (z + i), .99999999999980993) * Math.sqrt(2 * Math.PI) * (z + 6.5) ** (z - .5) * Math.exp(-(z + 6.5));
  for (const t of [.9, 1, 2]) {
    let sum = 0, factorial = 1;
    for (let n = 0; n < 60; n++) { if (n) factorial *= n; sum += 2 ** n / factorial * gamma((2 * n - 1) / 4) * t ** (-(2 * n + 1) / 4); }
    close(pairVirial(t), -Math.PI * Math.SQRT2 / 6 * sum, 2e-4 * Math.abs(pairVirial(t)), `Second virial at ${t}`);
  }
  // Short runs against the stored long runs, and the thin gas against pairs alone.
  for (const [t, density] of [["2.0", .3], ["2.0", .6], ["1.5", .2]]) {
    const run = simulate({ density, t: Number(t), count: 108, sweeps: 1200, insertions: 150, seed: 9 });
    close(run.pressure.mean, carefulPressure(t, density), Math.max(.015, 4 * run.pressure.error), `Pressure at ${t}, ${density}`);
    close(run.price, carefulPrice(t, density), Math.max(.02, 4 * run.priceError), `Price at ${t}, ${density}`);
  }
  const thin = simulate({ density: .02, t: 2, count: 64, sweeps: 1500, insertions: 100 });
  close(thin.pressure.mean, .04 * (1 + .02 * pairVirial(2)), 4e-4, "Thin gas");
  // Stored curves: pressure and price belong together, and coexistence agrees with the published simulations.
  for (const [t, density] of [["2.0", .5], ["1.0", .02], ["1.0", .72], ["1.2", .6]]) close((carefulPrice(t, density + 1e-5) - carefulPrice(t, density - 1e-5)) * density, carefulPressure(t, density + 1e-5) - carefulPressure(t, density - 1e-5), 1e-9, "Gibbs–Duhem");
  for (const t of Object.keys(thick)) {
    const found = crossing(t), [, gas, liquid, pressure] = saturation.find(([T]) => T === Number(t));
    close(found.gas / gas, 1, .07, `Vapor at ${t}`); close(found.liquid / liquid, 1, .035, `Liquid at ${t}`); close(found.pressure / pressure, 1, .06, `Pressure at ${t}`);
    close(carefulPressure(t, found.liquid), found.pressure, 1e-8, "Equal pressure"); close(carefulPrice(t, found.liquid), found.price, 1e-6, "Equal price");
  }
  // Numbers quoted in the articles and workbooks.
  close(crudePressure(.3, 2), 1.11, .005, "Van der Waals"); close(carefulPressure("2.0", .3), .49, .005, "Simulation");
  const eta = .3 * Math.PI / 6; close(.6 * (1 + eta + eta ** 2 - eta ** 3) / (1 - eta) ** 3 - 16 * Math.PI / 9 * .09, .68, .005, "Better spheres");
  const unit = 1.380649e-23 * 119.8 / 3.405e-10 ** 3 / 1e5, one = crossing("1.0"), low = crossing("0.9"), high = crossing("1.1");
  close(unit, 419, .5, "Unit of pressure"); close(one.pressure * unit, 10.4, .05, "Vapor pressure in bar");
  const heat = Math.log(high.pressure / low.pressure) / (1 / .9 - 1 / 1.1) * one.pressure / one.gas * (1 - one.gas / one.liquid);
  close(heat, 5.62, .02, "Heat of boiling in ε"); close(heat * 119.8 * 8.314462 / 1000, 5.6, .03, "Heat of boiling in kJ/mol");
  close((26.9 - 5.4) / Math.log10(1.9e-3 / 1.8e-12), 2.39, .03, "Tenfold time");
  // Newton: the sum of the energies stays, the momentum stays zero, and a reversed film returns.
  const box = Math.sqrt(120 / .2 / 2), film = dance({ count: 120, density: .2, t: 1, sides: [2 * box, box], fill: 1 / 3 }), start = film.kinetic() + film.potential;
  const home = () => Array.from({ length: 120 }, (_, i) => film.place[2 * i] < film.box[0] / 3).filter(Boolean).length;
  close(home(), 120, 0, "Start in the left third");
  for (let i = 0; i < 1500; i++) film.step();
  close((film.kinetic() + film.potential) / 120, start / 120, .002, "Energy is conserved"); close(film.speed.reduce((a, b) => a + b), 0, 1e-9, "Momentum");
  close(home() < 90 ? 1 : 0, 1, 0, "They spread");
  film.reverse(); for (let i = 0; i < 1500; i++) film.step();
  close(home(), 120, 0, "They come home");
  // Every experiment gives finite numbers over its range.
  for (const [name, values] of [["a-rule-for-yes-and-no", [{ rule: "always", t: .5, power: 2 }, { rule: "shy", t: 6, power: 5 }]], ["where-two-phases-agree", Object.keys(thick).flatMap(t => [{ t, gas: .02, liquid: thick[t][0] - .03 }, { t, gas: .015, liquid: thick[t][0] + .1 }])]])
    for (const value of values) for (const plot of simulationDefinitions[name].evaluate(value).plots) for (const series of plot.series) close(series.points.every(p => p.every(Number.isFinite)) ? 1 : 0, 1, 0, name);
  return `${count} checks passed`;
}
