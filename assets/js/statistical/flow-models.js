import { gasConstant } from "./gas-models.js";
import { refrigerants, saturatedWater, steam } from "./process-data.js";

const between = (rows, column, value) => {
  let i = rows.findIndex(row => row[column] >= value);
  if (i < 0) i = rows.length - 1;
  i = Math.max(1, i);
  const [a, b] = [rows[i - 1], rows[i]], share = (value - a[column]) / (b[column] - a[column]);
  // Pressure varies exponentially with temperature, so interpolate its logarithm in the saturation tables.
  return a.map((item, j) => a.length > 3 && j === 1 ? Math.exp(Math.log(item) + share * Math.log(b[1] / item)) : item + share * (b[j] - item));
};
const named = ([temperature, pressure, hl, hv, sl, sv, cp]) => ({ temperature, pressure, hl, hv, sl, sv, cp });
export const saturationAt = (rows, temperature) => named(between(rows, 0, temperature));
export function saturationAtPressure(rows, pressure) {
  let low = rows[0][0], high = rows.at(-1)[0];
  for (let i = 0; i < 50; i++) { const middle = (low + high) / 2; if (saturationAt(rows, middle).pressure < pressure) low = middle; else high = middle; }
  return saturationAt(rows, low);
}
// State with a given entropy at the pressure of a saturation row: wet, or superheated with the vapor heat capacity.
function atEntropy(row, s) {
  if (s <= row.sv) { const quality = (s - row.sl) / (row.sv - row.sl); return { quality, temperature: row.temperature, h: row.hl + quality * (row.hv - row.hl) }; }
  const temperature = row.temperature * Math.exp((s - row.sv) / row.cp);
  return { quality: 1, temperature, h: row.hv + row.cp * (temperature - row.temperature) };
}

// Ideal boiler and condenser, turbine with an isentropic efficiency. Temperatures in °C, pressure in bar from the steam table.
export function steamCycle({ pressure, hottest, condenser, efficiency = 1 }) {
  const cold = saturationAt(saturatedWater, condenser + 273.15), boil = saturationAtPressure(saturatedWater, pressure);
  const start = boil.temperature - 273.15;
  const rows = [[start, boil.hv, boil.sv], ...steam[pressure].filter(row => row[0] > start + .5)];
  const [, h3, s3] = between(rows, 0, Math.max(hottest, start));
  const pump = .001 * (pressure - cold.pressure) * 100, h2 = cold.hl + pump;
  const ideal = atEntropy(cold, s3), h4 = h3 - efficiency * (h3 - ideal.h);
  const quality = (h4 - cold.hl) / (cold.hv - cold.hl);
  const s4 = quality <= 1 ? cold.sl + quality * (cold.sv - cold.sl) : cold.sv + cold.cp * Math.log(1 + (h4 - cold.hv) / cold.cp / cold.temperature);
  const heat = h3 - h2, work = h3 - h4 - pump;
  return {
    cold, boil, h1: cold.hl, h2, h3, h4, s1: cold.sl, s3, s4, quality, pump, heat, work, efficiency: work / heat,
    // Mean temperature of heat addition explains the efficiency of the ideal cycle.
    meanTemperature: heat / (s3 - cold.sl), carnot: 1 - cold.temperature / (Math.max(hottest, start) + 273.15), generated: s4 - s3
  };
}

// Vapor-compression cycle between two saturation temperatures in °C.
export function heatPump({ fluid, cold, hot, efficiency = 1 }) {
  const { rows } = refrigerants[fluid], evaporator = saturationAt(rows, cold + 273.15), condenser = saturationAt(rows, hot + 273.15);
  const ideal = atEntropy(condenser, evaporator.sv), h1 = evaporator.hv, h2 = h1 + (ideal.h - h1) / efficiency, h3 = condenser.hl;
  const work = h2 - h1, cooling = h1 - h3, s4 = evaporator.sl + (h3 - evaporator.hl) / evaporator.temperature;
  return {
    evaporator, condenser, h1, h2, h3, work, cooling, cop: cooling / work, heating: (h2 - h3) / work, carnot: evaporator.temperature / (condenser.temperature - evaporator.temperature),
    flash: (h3 - evaporator.hl) / (evaporator.hv - evaporator.hl), valve: s4 - condenser.sl, outlet: condenser.temperature + (h2 - condenser.hv) / condenser.cp
  };
}

// Work per mole to compress an ideal gas from 1 to ratio in equal stages with cooling back to the inlet temperature.
export function stagedCompression({ ratio, stages, efficiency = 1, temperature = 298.15, cp = 3.5 * gasConstant }) {
  const rise = temperature * (ratio ** (gasConstant / cp / stages) - 1) / efficiency;
  return { work: stages * cp * rise, outlet: temperature + rise, limit: gasConstant * temperature * Math.log(ratio) };
}

const mixing = x => (x > 0 ? x * Math.log(x) : 0) + (x < 1 ? (1 - x) * Math.log(1 - x) : 0);
// Least work in kJ per mole of the target recovered, for a feed with mole fraction x, a fraction captured, and a product purity.
export function separationWork({ x, captured, purity, temperature = 298.15 }) {
  const product = x * captured / purity, rest = 1 - product, left = (x - product * purity) / rest;
  return { work: gasConstant * temperature / 1000 * (product * mixing(purity) + rest * mixing(left) - mixing(x)) / (x * captured), left, product };
}

export const nozzleGases = {
  air: { name: "Air", gamma: 1.4, molarMass: .02896 },
  steam: { name: "Steam", gamma: 1.3, molarMass: .018015 },
  helium: { name: "Helium", gamma: 5 / 3, molarMass: .0040026 },
  hydrogen: { name: "Hydrogen", gamma: 1.4, molarMass: .002016 }
};
// Ideal gas released from rest without heat or friction. fraction is the local pressure over the storage pressure.
export function nozzle({ gas, temperature }, fraction) {
  const { gamma, molarMass } = nozzleGases[gas], r = gasConstant / molarMass, cooled = fraction ** ((gamma - 1) / gamma);
  const cp = gamma * r / (gamma - 1), local = temperature * cooled, speed = Math.sqrt(2 * cp * (temperature - local));
  const sound = Math.sqrt(gamma * r * local), flux = fraction / cooled * speed;
  const throat = (2 / (gamma + 1)) ** (gamma / (gamma - 1)), throatFlux = throat ** (1 / gamma) * Math.sqrt(2 * cp * temperature * (gamma - 1) / (gamma + 1));
  return { speed, temperature: local, sound, mach: speed / sound, area: flux ? throatFlux / flux : Infinity, throat, limit: Math.sqrt(2 * cp * temperature) };
}
