import { electrodeCurves, fuelCellPoints } from "../assets/js/statistical/cell-data.js";
import { cellDefinitions } from "../assets/js/statistical/cell-experiments.js";
import { cellVoltage, coexistence, concentrationVoltage, concentrationWork, currentAt, faraday, freeEnergy, gasConstant, membraneVoltage, modernCell, peakPower, restingVoltage, reversibleVoltage, siteVoltage, thermalVoltage, vaporVoltage, water, waterVapor } from "../assets/js/statistical/cell-models.js";

let count = 0;
const close = (a, b, tolerance, message) => {
  count++;
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runCellChecks() {
  count = 0;
  // Concentration cells: article a-reaction-through-a-wire. The work is the integral of the voltage over the charge.
  close(1000 * concentrationVoltage(10, 1), 59.16, .01, "Voltage of a tenfold ratio");
  close(concentrationVoltage(10, 1, { z: 2 }), concentrationVoltage(10, 1) / 2, 1e-12, "Two charges");
  let work = 0; const steps = 20000, end = .495;
  for (let i = 0; i < steps; i++) { const m = (i + .5) / steps * end; work += faraday * concentrationVoltage(1 - m, .01 + m) * end / steps; }
  close(concentrationWork(1, .01, end), work, .1, "Work of a concentration cell");
  close(work, 1596, 1, "Work in the article");
  close(2 * 1.0988 / thermalVoltage(298.15), 85.5, .2, "Zinc and copper");
  close(Math.exp(-(.7996 - .2223) / thermalVoltage(298.15)) * 1e10, 1.74, .01, "Solubility product of silver chloride");
  const frog = { potassiumOut: 2.5, potassiumIn: 140, sodiumOut: 120, sodiumIn: 0 };
  close(1000 * membraneVoltage(frog), -102, .5, "Only potassium");
  close(1000 * membraneVoltage({ ...frog, leak: .01 }), -92, .5, "With a leak");
  // Workbook what-powers-the-lemon.
  close(.001 * 86400 / faraday / 2 * 65.4e3, 29.3, .05, "Zinc");
  close(.762 + .0296 * 6 - .0592 * 2.3, .80, .005, "Lemon with hydrogen");
  // Insertion electrodes: article a-battery-is-a-crowded-lattice. Coexisting parts share the voltage and the areas are equal.
  close(1000 * (siteVoltage(.1, { middle: 0 }) - siteVoltage(.9, { middle: 0 })), 113, .3, "Counting only");
  if (coexistence(4900)) throw new Error("No split below 2RT");
  for (const omega of [5500, 8000, 12000]) {
    const [a, b] = coexistence(omega), option = { middle: 3.4, omega };
    close(siteVoltage(a, option), 3.4, 1e-9, "Poor part");
    close(siteVoltage(b, option), 3.4, 1e-9, "Rich part");
    let area = 0; for (let i = 0; i < 4000; i++) area += siteVoltage(a + (b - a) * (i + .5) / 4000, option) - 3.4;
    close(area / 4000, 0, 1e-9, "Equal areas");
  }
  const miss = (kind, options) => Math.sqrt(electrodeCurves[kind].reduce((s, [x, v]) => s + (restingVoltage(x, options) - v) ** 2, 0) / electrodeCurves[kind].length);
  close(miss("nmc", { middle: 3.98, omega: -50000 }), .025, .002, "Oxide");
  close(miss("iron", { middle: 3.4, omega: 12000 }), .015, .015, "Iron phosphate");
  close(6000 / 2 / gasConstant, 361, .5, "Critical temperature");
  close(faraday / 3.6 / 157.76, 170, .5, "Charge of iron phosphate");
  // Fuel cell: article a-fuel-cell-in-a-hurry.
  close(freeEnergy(water, 298.15) / 1000, -237.1, .1, "Free energy of water");
  close(reversibleVoltage(), 1.229, .0005, "Reversible voltage");
  close(reversibleVoltage(353.15), 1.182, .001, "At 80 °C");
  close(vaporVoltage, 1.253, .001, "Heat of burning in volts");
  const balance = waterVapor.heat / waterVapor.entropy;
  close(1 - 298.15 / balance, freeEnergy(waterVapor, 298.15) / waterVapor.heat, 1e-12, "Carnot and the cell share a limit");
  for (const [x, , , , both] of cellDefinitions["burn-or-wire"].evaluate({ celsius: 80, cold: 25 }).rows) close(both, .945, .0005, `Cell and engine at ${x} °C`);
  for (const [j, v] of fuelCellPoints) close(cellVoltage(j).voltage, v, .003, "Published performance");
  close(currentAt(.67, { ...modernCell, limit: 1e6 }), 1.5, .02, "Prediction without a supply limit");
  close(1000 * thermalVoltage(353.15) * Math.log(10), 70, .1, "Tafel slope");
  const top = peakPower();
  close(top.j, 2.11, .02, "Current of highest power");
  close(top.voltage / vaporVoltage, .43, .01, "Efficiency at highest power");
  // Workbook a-van-that-runs-on-hydrogen.
  for (const [v, area, hydrogen, heat] of [[.8, 47, 5.8, 50], [.75, 21, 6, 59], [.7, 13, 6.2, 70], [.65, 9.7, 6.3, 82], [.6, 8.1, 6.4, 96]]) {
    const power = v * currentAt(v); let low = 0, high = currentAt(v);
    for (let i = 0; i < 60; i++) { const j = (low + high) / 2; if (j * cellVoltage(j).voltage < power / 4) low = j; else high = j; }
    close(8.8 / power / area, 1, .02, `Area at ${v} V`);
    close(132 / (cellVoltage(low).voltage / vaporVoltage) / 33.3, hydrogen, .06, `Hydrogen at ${v} V`);
    close(88 * (vaporVoltage / v - 1), heat, .6, `Heat at ${v} V`);
  }
  const sample = { poor: -2, z: 1, celsius: 40, done: 30, log: .5, leak: .02, kind: "iron", x: .3, middle: 3.4, omega: 12, j: .8, catalyst: 0, resistance: .06, limit: 2, cold: 20 };
  for (const definition of Object.values(cellDefinitions)) for (const plot of definition.evaluate(sample).plots) for (const s of plot.series) for (const [x, y] of s.points) close(Number.isFinite(x) && Number.isFinite(y) ? 0 : 1, 0, 0, "Finite plot");
  return count;
}
