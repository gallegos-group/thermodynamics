import { betFit, bulkCoexistence, bulkFluid, contactDensity, graphiteWall, guests, hardSphereFilm, henryConstant, layeredCoverage, makeFluidFilm, patchySurface, poreIsotherm, rodActivity, rodPartition, rodProfile, slitField } from "../assets/js/statistical/surface-models.js";
import { flatPressures, flatWalls, simulatedMethane } from "../assets/js/statistical/surface-data.js";
import { compressibilityRoute, distances, pairStructure, percusYevick, toDistance, toWaves } from "../assets/js/statistical/influence-models.js";

let count = 0;
const close = (a, b, tolerance, message) => {
  count++;
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};
const relative = (a, b, tolerance, message) => close(a / b, 1, tolerance, message);

export function runSurfaceChecks() {
  count = 0;
  // Layers: one layer is Langmuir's curve, many layers approach the closed form, and the laboratory plot recovers its input.
  close(layeredCoverage(.3, 50, 1), 15 / 16, 1e-12, "Langmuir limit");
  close(layeredCoverage(.5, 50, 200), layeredCoverage(.5, 50), 1e-9, "Many layers");
  close(layeredCoverage(1 / (1 + Math.sqrt(80)), 80), 1, 1e-12, "One layer on average");
  const fit = betFit([.05, .1, .2, .3].map(x => [x, 3 * layeredCoverage(x, 60)]));
  relative(fit.monolayer, 3, 1e-9, "Fitted layer"); relative(fit.c, 60, 1e-9, "Fitted constant");

  // Rods: the exact partition function against direct integrals for up to two rods, the bulk limit, and the wall theorem.
  close(rodPartition(2.5, .7), 1 + .7 * 1.5 + .49 * .25 / 2, 1e-12, "Two rods");
  const z = rodActivity(.4), pressure = .4 / .6;
  relative(rodPartition(30, z) / rodPartition(29, z), Math.exp(pressure), 1e-6, "Pressure from the partition function");
  const rods = rodProfile(30, .4, 600);
  close(rods[300][1], .4, 1e-5, "Reservoir density far from walls");
  close(rods.find(p => p[0] >= .5)[1], pressure, 1e-5, "Rods at the wall");
  // For a long line the number of rods follows from d ln Ξ / d ln z.
  const h = 1e-5, amount = (Math.log(rodPartition(8, z * (1 + h))) - Math.log(rodPartition(8, z * (1 - h)))) / (2 * h);
  const profile = rodProfile(8, .4, 8000); let sum = 0;
  for (let i = 1; i < profile.length; i++) sum += (profile[i][1] + profile[i - 1][1]) / 2 * .001;
  relative(sum, amount, 1e-3, "Number of rods");

  // Hard spheres: contact theorem, and the wall tension of scaled particle theory at low density.
  for (const eta of [.1, .2, .3]) { const film = hardSphereFilm(8, eta); relative(contactDensity(film.rho), film.pressure, .005, "Contact theorem"); }
  relative(contactDensity(hardSphereFilm(8, .4).rho), hardSphereFilm(8, .4).pressure, .015, "Contact theorem, dense");
  // Gap wide enough that the middle is uniform: the grand potential is -P times the volume plus two tensions.
  const one = hardSphereFilm(8, .2), two = hardSphereFilm(10, .2);
  relative((one.omega - two.omega) / 2, one.pressure, .002, "Work of widening the slit");

  // Bulk: chemical potential and pressure satisfy the Gibbs–Duhem relation, and both phases balance.
  const step = 1e-5, slope = (f, x) => (f(x + step) - f(x - step)) / (2 * step);
  close(.6 * slope(x => bulkFluid.chemical(x, .8), .6), slope(x => bulkFluid.pressure(x, .8), .6), 1e-6, "Gibbs–Duhem");
  const both = bulkCoexistence(1);
  relative(bulkFluid.pressure(both.liquid, 1), bulkFluid.pressure(both.gas, 1), 1e-6, "Equal pressure"); close(bulkFluid.chemical(both.liquid, 1), bulkFluid.chemical(both.gas, 1), 1e-8, "Equal potential");
  // Liquid nitrogen at its boiling point has 28.8 mol/L.
  const nitrogen = guests.nitrogen, wall = graphiteWall(nitrogen), t = 77.35 / nitrogen.epsilon;
  relative(bulkCoexistence(t).liquid / nitrogen.sigma ** 3 / .602214, 28.8, .03, "Liquid nitrogen");

  // The functional is minimal: the slope of the grand potential is minus the amount.
  const field = slitField(wall, 2), film = makeFluidFilm({ length: 2 / nitrogen.sigma, field: x => field(x * nitrogen.sigma) / 77.35, beta: 1 / t });
  const mu = bulkCoexistence(t).mu - 1, a = film.solveAt(mu, film.uniform(.01)), b = film.solveAt(mu + 1e-3, a.rho);
  relative((a.omega - b.omega) / 1e-3, (a.count + b.count) / 2, 1e-4, "Gibbs adsorption equation");
  // Very dilute gas: density functional theory returns the integral of the Boltzmann factor.
  const methane = guests.methane, slit = slitField(graphiteWall(methane), 1.14), room = henryConstant(slit, 1.14, 298).inside / methane.sigma;
  const isotherm = pressures => poreIsotherm({ length: 1.14 / methane.sigma, field: x => slit(x * methane.sigma) / 298, temperature: 298 / methane.epsilon, pressures, dz: .025, emptying: false });
  const thin = isotherm([1e-6]).up[0];
  relative(thin.count / thin.bulk, room, .01, "Henry limit");

  // Capillary condensation: the filling branch lies below the emptying branch, and the loop closes on heating.
  const pore = temperature => { const f = slitField(wall, 3); return poreIsotherm({ length: 3 / nitrogen.sigma, field: x => f(x * nitrogen.sigma) / temperature, temperature: temperature / nitrogen.epsilon, pressures: [.05, .1, .2, .3, .4, .5, .7] }); };
  const loop = state => state.up.filter((u, i) => state.down[i].count > u.count + .1).length, cold = pore(77.35);
  if (!cold.up.concat(cold.down).every(s => s.converged)) throw new Error("Pore isotherm did not converge");
  if (!(loop(cold) >= 2 && loop(pore(125)) === 0)) throw new Error("Hysteresis should close on heating");
  count += 2;

  // Independent simulation of methane in slits: agreement within 18 percent at every point and 7 percent on average.
  const deviations = [];
  for (const [width, points] of Object.entries(simulatedMethane)) {
    const f = slitField(graphiteWall(methane), Number(width));
    const state = poreIsotherm({ length: width / methane.sigma, field: x => f(x * methane.sigma) / 298, temperature: 298 / methane.epsilon, pressures: points.map(p => p[0] / 393.748), emptying: false });
    state.up.forEach((item, i) => deviations.push(Math.abs(item.count / points[i][1] - 1)));
  }
  close(Math.max(...deviations), 0, .18, "Largest deviation from simulation");
  close(deviations.reduce((x, y) => x + y, 0) / deviations.length, 0, .07, "Average deviation from simulation");

  // Stored table of flat walls: one dense layer covers what nitrogen covers in the laboratory, and one row is recomputed.
  const row = flatWalls.find(r => r[0] === 1).slice(1), layer = flatPressures.indexOf(.01);
  close(row[layer] * .162, 1, .05, "First layer");
  const flat = poreIsotherm({ length: 12, field: x => wall(x * nitrogen.sigma) / 77.35, temperature: t, pressures: [.001, .01, .05], emptying: false }).up[2];
  relative((flat.count - 11.1 * flat.bulk) / nitrogen.sigma ** 2, row[flatPressures.indexOf(.05)], .002, "Stored wall");
  const area = values => betFit(flatPressures.map((p, i) => [p, values[i]]).filter(([p]) => p >= .05 && p <= .3)).monolayer * .162;
  close(area(patchySurface(flatWalls, 1, 0)), 1.5, .02, "Smooth wall, apparent area"); close(area(patchySurface(flatWalls, .8, .2)), 1.06, .02, "Patchy wall, apparent area");

  // Liquid structure: the transform pair, and the exact Percus–Yevick solution.
  const bell = distances.map(r => Math.exp(-r * r)), back = toDistance(toWaves(bell));
  close(back[40], bell[40], 1e-10, "Transform pair");
  for (const eta of [.1, .3, .45]) {
    const s = pairStructure({ density: 6 * eta / Math.PI });
    relative(s.contact, percusYevick.contact(eta), .005, "Contact value"); relative(s.c[24], percusYevick.direct(distances[24], eta), .006, "Direct influence");
    relative(compressibilityRoute({ density: 6 * eta / Math.PI }).value, percusYevick.compressibility(eta), .005, "Pressure from the stiffness");
  }
  // A thin Lennard-Jones gas has the pressure of its second virial coefficient.
  let b2 = 0;
  for (const r of distances) { const s = r ** -6; b2 -= 2 * Math.PI * .02 * r * r * (Math.exp(-4 * s * (s - 1) / 2) - 1); }
  const gas = pairStructure({ density: .01, potential: "lennard-jones", temperature: 2, closure: "hnc" });
  close((gas.virial - 1) / .01, b2, .05, "Second virial coefficient");
  return count;
}
