import { heatPump, nozzle, saturationAt, saturationAtPressure, separationWork, stagedCompression, steamCycle } from "../assets/js/statistical/flow-models.js";
import { refrigerants, saturatedWater } from "../assets/js/statistical/process-data.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runFlowChecks() {
  let cases = 0;
  // IAPWS-95 values between the grid points of the embedded table.
  close(saturationAt(saturatedWater, 373.15).pressure, 1.0142, .003, "Vapor pressure at 100 °C");
  close(saturationAtPressure(saturatedWater, 10).temperature, 453.03, .3, "Boiling at 10 bar");
  for (const { rows } of [{ rows: saturatedWater }, ...Object.values(refrigerants)]) for (const row of rows) { close((row[3] - row[2]) / row[0], row[5] - row[4], 2e-4, "Equal Gibbs energy of the phases"); cases++; }
  const ideal = steamCycle({ pressure: 100, hottest: 500, condenser: 45.806 });
  close(ideal.efficiency, .4019, .001, "Ideal steam cycle against CoolProp"); close(ideal.quality, .7934, .001, "Exit quality");
  // For the ideal cycle the mean temperature of heating fixes the efficiency.
  close(ideal.efficiency, 1 - ideal.cold.temperature / ideal.meanTemperature, 5e-4, "Mean temperature rule");
  for (const pressure of [5, 40, 150]) for (const efficiency of [.6, .9]) {
    const c = steamCycle({ pressure, hottest: 550, condenser: 40, efficiency });
    if (!(c.efficiency < c.carnot && c.generated > 0)) throw new Error("Second law in the steam cycle"); cases++;
  }
  for (const [fluid, cop] of [["ammonia", 4.768], ["propane", 4.554], ["r134a", 4.605]]) {
    const c = heatPump({ fluid, cold: -15, hot: 30 });
    close(c.cop, cop, .05, `${fluid} against CoolProp`); close(c.heating, c.cop + 1, 1e-9, "First law of the heat pump");
    if (!(c.cop < c.carnot && c.valve > 0)) throw new Error("Second law in the heat pump"); cases++;
  }
  const many = stagedCompression({ ratio: 50, stages: 2000 });
  close(many.work / many.limit, 1, .001, "Many stages reach the isothermal limit");
  // Extrema of the area and the Bernoulli balance of the nozzle.
  const tank = { gas: "air", temperature: 400 }, throat = nozzle(tank, .5282818);
  close(throat.mach, 1, 1e-6, "Sound at the throat"); close(throat.area, 1, 1e-9, "Throat area");
  if (!(nozzle(tank, .6).area > 1 && nozzle(tank, .4).area > 1)) throw new Error("The throat is the narrowest point");
  close(nozzle(tank, .1).speed, 622.5, .1, "Exit speed");
  // Complete separation costs the full entropy of mixing. Taking very little costs RT ln(1/x).
  close(separationWork({ x: .21, captured: 1, purity: 1 }).work * .21, 8.314462618 * .29815 * -(.21 * Math.log(.21) + .79 * Math.log(.79)), 1e-9, "Complete separation");
  close(separationWork({ x: 1e-3, captured: 1e-4, purity: 1 }).work, 8.314462618 * .29815 * Math.log(1000), .001, "Taking little from a large feed");
  return cases + 11;
}
