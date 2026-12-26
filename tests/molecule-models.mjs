import {
  enthalpyChange, harmonicMode, ladder, molecularGas, molecules
} from "../assets/js/statistical/molecule-models.js";

const check = (condition, message) => { if (!condition) throw new Error(message); };
const close = (a, b, tolerance, message) => check(Math.abs(a - b) <= tolerance, `${message}: ${a} versus ${b}`);
const relative = (a, b, tolerance, message) => close(a / b, 1, tolerance, message);
const R = 8.31446261815324;

export function runMoleculeChecks() {
  let references = 0;
  for (const [key, molecule] of Object.entries(molecules)) {
    for (const [temperature, cp, entropy, enthalpy] of molecule.reference) {
      if (temperature > 1000) continue;
      const gas = molecularGas(molecule, temperature);
      const label = `${key} at ${temperature} K`;
      relative(gas.cp, cp, .007, label + " heat capacity");
      close(gas.entropy, entropy, .3, label + " entropy");
      close(enthalpyChange(molecule, temperature) / 1000, enthalpy, .1, label + " enthalpy");
      references++;
    }
    // CP and S are independent formulas tied together by dH = CP dT and dS = CP dT / T.
    for (const temperature of [150, 700, 2500]) {
      const step = temperature * 1e-4;
      const low = molecularGas(molecule, temperature - step), high = molecularGas(molecule, temperature + step);
      const cp = molecularGas(molecule, temperature).cp;
      relative((high.enthalpy - low.enthalpy) / (2 * step), cp, 1e-6, key + " enthalpy slope");
      relative(temperature * (high.entropy - low.entropy) / (2 * step), cp, 1e-6, key + " entropy slope");
      relative(low.cp - low.cv, R, 1e-12, key + " CP minus CV");
    }
  }

  let ladders = 0;
  for (const t of [.08, .3, 1, 3]) {
    const x = 1 / t, mode = harmonicMode(x), sum = ladder("oscillator", t), pair = ladder("two", t);
    relative(sum.energy, mode.occupation, 1e-9, "Oscillator energy sum");
    relative(sum.capacity, mode.capacity, 1e-9, "Oscillator capacity sum");
    relative(sum.entropy, mode.entropy, 1e-9, "Oscillator entropy sum");
    relative(pair.capacity, (x / (2 * Math.cosh(x / 2))) ** 2, 1e-12, "Two-state capacity");
    ladders++;
  }
  close(harmonicMode(1e-4).capacity, 1, 1e-8, "Open mode");
  close(harmonicMode(60).capacity, 0, 1e-20, "Frozen mode");
  const hot = ladder("rotor", 200);
  close(hot.states, 200 + 1 / 3, 1e-3, "Rotor high-temperature expansion");
  close(hot.capacity, 1, 1e-4, "Rotor classical capacity");
  return { references, ladders };
}
