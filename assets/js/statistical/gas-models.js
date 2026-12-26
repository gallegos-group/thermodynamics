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

// Maxwell–Boltzmann speeds in m/s for a molar mass in g/mol.
export function molecularSpeeds(molarMass, temperature) {
  const scale = Math.sqrt(2 * gasConstant * temperature / (molarMass / 1000));
  return {
    likely: scale, mean: 2 * scale / Math.sqrt(Math.PI), rms: scale * Math.sqrt(1.5),
    // The number of velocities at a given speed and the Boltzmann weight, each scaled to one at the peak speed.
    ways: speed => (speed / scale) ** 2, weight: speed => Math.exp(1 - (speed / scale) ** 2),
    density: speed => 4 / Math.sqrt(Math.PI) * (speed / scale) ** 2 * Math.exp(-((speed / scale) ** 2)) / scale,
    // Integrate the tail outward from the limit so that tiny fractions keep their relative accuracy.
    faster(speed) {
      const start = speed / scale, steps = 4000, width = 10 / steps;
      let total = 0;
      for (let i = 0; i < steps; i++) {
        const x = start + (i + .5) * width;
        total += x * x * Math.exp(start * start - x * x);
      }
      return Math.min(1, 4 / Math.sqrt(Math.PI) * total * width * Math.exp(-start * start));
    }
  };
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

// One particle on a line between hard walls. Energies n² are in units of the ground energy
// ε₁ = h²/(8mL²) and the reduced temperature is kB T/ε₁. The two-state result keeps only n = 1 and 2.
export function boxState(reduced) {
  const count = Math.ceil(4 + 7 * Math.sqrt(reduced));
  const energies = Array.from({ length: count }, (_, i) => (i + 1) ** 2);
  const weights = energies.map(energy => Math.exp(-(energy - 1) / reduced));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const masses = weights.map(weight => weight / total);
  const mean = masses.reduce((sum, mass, i) => sum + mass * energies[i], 0);
  const variance = masses.reduce((sum, mass, i) => sum + mass * (energies[i] - mean) ** 2, 0);
  const upper = 1 / (1 + Math.exp(3 / reduced));
  return {
    masses, energy: mean, capacity: variance / reduced ** 2,
    size: Math.sqrt(Math.PI * reduced / 4), states: total * Math.exp(-1 / reduced),
    // Force on a wall times length, divided by kB T. Every level scales as 1/L².
    wall: 2 * mean / reduced,
    twoStateUpper: upper, twoStateCapacity: (3 / reduced) ** 2 * upper * (1 - upper)
  };
}
