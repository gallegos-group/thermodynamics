import {
  coexistence, criticalPoint, fluidState, hardSphere, hardSphereSeries, monteCarloDisks, neighborsWithin, squareWellFluid, squareWellTerms, vanDerWaalsWell
} from "../assets/js/statistical/liquid-models.js";
import { molarVolume, pressureInBar, saftFluid, saftFluids } from "../assets/js/statistical/saft-models.js";
import { saftReference } from "../assets/js/statistical/real-fluid-data.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runLiquidChecks() {
  let cases = 0;
  // Dilute limit of the simulated pair distribution is the Boltzmann factor of one pair.
  const dilute = monteCarloDisks({ density: .05, temperature: 1.5, sweeps: 4000 });
  const near = dilute.g.filter(([r]) => r > 1.05 && r < 1.5);
  const pair = r => Math.exp(-4 * (r ** -12 - r ** -6) / 1.5);
  const mean = (list, f) => list.reduce((sum, item) => sum + f(item), 0) / list.length;
  close(mean(near, item => item[1]) / mean(near, item => pair(item[0])), 1, .1, "Dilute pair distribution");
  // Hard disks: contact value from scaled particle theory within statistical error, no overlaps.
  const disks = monteCarloDisks({ density: .5, sweeps: 3000 });
  const eta = Math.PI / 8;
  const contact = disks.g.find(([r]) => r > 1.02);
  close(contact[1] / ((1 - 7 * eta / 16) / (1 - eta) ** 2), .95, .08, "Hard disks near contact");
  if (disks.g.some(([r, value]) => r < .96 && value > 0)) throw new Error("Hard disks overlap");
  close(neighborsWithin(Array.from({ length: 100 }, (_, i) => [(i + .5) / 50, 1]), .3, 1), .3 * Math.PI, 1e-9, "Uniform neighbors");
  cases += 3;

  // Simulated hard-sphere compressibility factor at η = 0.494 is close to 12.5; the exact virial series agrees at lower density.
  close(hardSphere.compressibility(.494), 12.5, .1, "Hard spheres at freezing");
  close(hardSphere.compressibility(.2), hardSphereSeries(.2, 7), .01, "Virial series");
  for (const x of [.1, .3, .45]) {
    const h = 1e-6;
    close(1 + x * (hardSphere.freeEnergy(x + h) - hardSphere.freeEnergy(x - h)) / (2 * h), hardSphere.compressibility(x), 1e-6, "Hard-sphere free energy");
    close(1 + 4 * x * hardSphere.contact(x), hardSphere.compressibility(x), 1e-10, "Contact theorem");
    cases++;
  }

  // Square well: second virial coefficient to second order in ε/kT, and known critical points.
  for (const t of [1, 2]) {
    const expected = 4 - 4 * (1.5 ** 3 - 1) * (1 / t + .5 / t ** 2);
    close((fluidState(squareWellFluid(t), 1e-5).z - 1) / 1e-5, expected, .02, "Second virial coefficient");
    cases++;
  }
  close(criticalPoint(vanDerWaalsWell, .4, 1, { maximum: .2499 }).temperature, 8 * (1.5 ** 3 - 1) / 27, 2e-3, "Van der Waals critical temperature");
  const critical = criticalPoint(t => squareWellFluid(t), .8, 3).temperature;
  close(critical, 1.218, .12, "Square-well critical temperature against simulation");
  const state = coexistence(squareWellFluid(1));
  close(state.gasState.pressure / state.liquidState.pressure, 1, 1e-5, "Equal pressure");
  close(state.gasState.mu, state.liquidState.mu, 1e-5, "Equal chemical potential");

  // Bonding: mass action, and the chain pressure quoted in the article.
  const options = { sites: 2, bond: 8 };
  const terms = squareWellTerms(.35, 1, options);
  const density = 6 * .35 / Math.PI;
  close((1 - terms.unbonded) / terms.unbonded ** 2, density * .02 * terms.contact * (Math.exp(8) - 1), 1e-9, "Mass action of bonds");
  const chain = { density: x => x, residual: x => 4 * hardSphere.freeEnergy(x) - 3 * Math.log(hardSphere.contact(x)) };
  close(fluidState(chain, .4).z, 19.4, .1, "Hard chain");
  cases += 5;

  // PC-SAFT against the independent CoolProp implementation, and against reference saturation data.
  for (const [key, temperature, pressure, liquid] of [["methane", 140, 6.4030600390, 23626.2322], ["propane", 300, 9.986608981, 11100.25123], ["hexane", 300, .2185808428, 7518.498734], ["ethanol", 300, .08858274295, 16890.55734]]) {
    const result = coexistence(saftFluid(saftFluids[key], temperature));
    close(pressureInBar(result.pressure, temperature) / pressure, 1, 1e-6, `${key} PC-SAFT pressure`);
    close(1e6 / molarVolume(result.liquidState.density) / liquid, 1, 1e-6, `${key} PC-SAFT density`);
    cases++;
  }
  for (const [key, rows] of Object.entries(saftReference)) for (const [temperature, pressure, liquid] of rows) {
    const result = coexistence(saftFluid(saftFluids[key], temperature));
    close(pressureInBar(result.pressure, temperature) / pressure, 1, .05, `${key} vapor pressure`);
    close(molarVolume(result.liquidState.density) / liquid, 1, .025, `${key} liquid volume`);
    cases++;
  }
  return { cases };
}
