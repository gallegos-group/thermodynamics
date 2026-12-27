// Voltages as chemical potentials: concentration cells, membranes, insertion electrodes, and a hydrogen fuel cell.
export const gasConstant = 8.314462618, faraday = 96485.33212;
export const thermalVoltage = t => gasConstant * t / faraday;

// Voltage of two solutions of one ion with charge number z (V).
export const concentrationVoltage = (rich, poor, { z = 1, t = 298.15 } = {}) => thermalVoltage(t) / z * Math.log(rich / poor);
// Electrical work (J) per liter of each solution when `moved` mol/L have passed reversibly from the rich to the poor side.
export function concentrationWork(rich, poor, moved, t = 298.15) {
  const part = c => c > 0 ? c * Math.log(c) : 0;
  return gasConstant * t * (part(rich) + part(poor) - part(rich - moved) - part(poor + moved));
}
// Steady voltage of a membrane that lets potassium and, `leak` times as easily, sodium pass (inside minus outside, V).
export const membraneVoltage = ({ potassiumOut, potassiumIn, sodiumOut, sodiumIn, leak = 0, t = 293.15 }) =>
  thermalVoltage(t) * Math.log((potassiumOut + leak * sodiumOut) / (potassiumIn + leak * sodiumIn));

// An electrode with equal sites that ions fill to the share x. Neighbors change the energy: omega > 0 means attraction (J/mol).
export const siteVoltage = (x, { middle, omega = 0, t = 298.15 }) => middle - (gasConstant * t * Math.log(x / (1 - x)) + omega * (1 - 2 * x)) / faraday;
// Filling of the two coexisting parts, or null if the electrode fills evenly.
export function coexistence(omega, t = 298.15) {
  const a = omega / (gasConstant * t);
  if (a <= 2) return null;
  let low = 1e-15, high = .5 - 1e-9;
  for (let i = 0; i < 200; i++) { const x = (low + high) / 2; if (Math.log(x / (1 - x)) + a * (1 - 2 * x) > 0) high = x; else low = x; }
  return [low, 1 - low];
}
export function restingVoltage(x, options) {
  const pair = coexistence(options.omega ?? 0, options.t);
  return pair && x > pair[0] && x < pair[1] ? options.middle : siteVoltage(x, options);
}

// Hydrogen and oxygen to liquid water at 1 bar (J/mol, J/(mol K)); heat capacities are ignored.
export const water = { heat: -285830, entropy: 69.95 - 130.68 - 205.15 / 2 };
export const waterVapor = { heat: -241826, entropy: 188.84 - 130.68 - 205.15 / 2 };
export const freeEnergy = (reaction, t) => reaction.heat - t * reaction.entropy;
export const reversibleVoltage = (t = 298.15, reaction = water) => -freeEnergy(reaction, t) / (2 * faraday);
export const heatVoltage = -water.heat / (2 * faraday);
export const vaporVoltage = -waterVapor.heat / (2 * faraday);

// Losses of a cell at current density j (A/cm²). slope: volts for each factor of ten. j0: traffic of the oxygen electrode at rest.
export const modernCell = { t: 353.15, slope: .07, j0: 1.44e-6, resistance: .06, limit: 2.28, leak: .002 };
export function cellVoltage(j, { t, slope, j0, resistance, limit, leak } = modernCell) {
  const total = j + leak, reversible = reversibleVoltage(t);
  const starting = slope * Math.log10(Math.max(1, total / j0)), wire = resistance * j, supply = j < limit ? -slope * Math.log10(1 - total / limit) : Infinity;
  return { reversible, starting, wire, supply, voltage: reversible - starting - wire - supply };
}
export function currentAt(voltage, cell = modernCell) {
  let low = 0, high = cell.limit - cell.leak - 1e-9;
  for (let i = 0; i < 100; i++) { const j = (low + high) / 2; if (cellVoltage(j, cell).voltage > voltage) low = j; else high = j; }
  return low;
}
export function peakPower(cell = modernCell) {
  let best = { j: 0, power: 0 };
  for (let i = 1; i < 2000; i++) { const j = i / 2000 * (cell.limit - cell.leak), power = j * cellVoltage(j, cell).voltage; if (power > best.power) best = { j, power, voltage: power / j }; }
  return best;
}
