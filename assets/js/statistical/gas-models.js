import { logChoose } from "./models.js";

// Exact SI values of h, kB and NA. The atomic mass constant is the CODATA 2018 value.
export const planck = 6.62607015e-34;
export const boltzmann = 1.380649e-23;
export const avogadro = 6.02214076e23;
export const atomicMass = 1.66053906660e-27;
export const gasConstant = avogadro * boltzmann;
export const standardPressure = 1e5;
export const standardTemperature = 298.15;

// Molar masses in g/mol. Tabulated entropies are CODATA key values in J/(mol K) at 298.15 K and 1 bar.
// Normal boiling temperatures in K flag states where the real substance is a liquid or solid at 1 atm.
export const nobleGases = {
  helium: { name: "Helium", mass: 4.002602, tabulated: 126.153, boiling: 4.22 },
  neon: { name: "Neon", mass: 20.1797, tabulated: 146.328, boiling: 27.1 },
  argon: { name: "Argon", mass: 39.948, tabulated: 154.846, boiling: 87.3 },
  krypton: { name: "Krypton", mass: 83.798, tabulated: 164.085, boiling: 119.8 },
  xenon: { name: "Xenon", mass: 131.293, tabulated: 169.685, boiling: 165.1 }
};

export const thermalWavelength = (molarMass, temperature) =>
  planck / Math.sqrt(2 * Math.PI * molarMass * atomicMass * boltzmann * temperature);

// Direct sum over particle-in-a-box levels. The size is the box length over the thermal wavelength.
export function boxPartitionSum(size) {
  const exponent = Math.PI / (4 * size * size);
  let total = 0;
  for (let n = 1; ; n++) {
    const term = Math.exp(-exponent * n * n);
    total += term;
    if (term < 1e-18 * total || term === 0) return total;
  }
}

export function translationalGas(molarMass, temperature, pressure) {
  const wavelength = thermalWavelength(molarMass, temperature);
  const volume = boltzmann * temperature / pressure;
  const states = volume / wavelength ** 3;
  return {
    wavelength, volume, states, spacing: Math.cbrt(volume),
    entropy: gasConstant * (Math.log(states) + 2.5),
    chemicalPotential: -gasConstant * temperature * Math.log(states)
  };
}

// Entropy changes in units of kB when a partition between N and N particles is removed.
export function partitionRemoval(count) {
  const labeled = 2 * count * Math.LN2;
  const identical = labeled - logChoose(2 * count, count);
  return {
    labeled, identical, asymptotic: 0.5 * Math.log(Math.PI * count),
    equalSplit: Math.exp(-identical)
  };
}
