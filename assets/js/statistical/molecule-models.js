import { entropy } from "./thermal-models.js";
import { gasConstant, standardPressure, standardTemperature, translationalGas } from "./gas-models.js";

// Second radiation constant hc/kB in cm K. It converts a wavenumber in 1/cm to a characteristic temperature.
export const wavenumberToKelvin = 1.438776877;

// Rotational constants (ground vibrational level) and vibrational fundamentals are in 1/cm.
// Diatomic values follow from the CCCBDB constants. Polyatomic fundamentals are from NSRDS-NBS 39,
// and the water rotational constants are from the NIST triatomic spectral database.
// Reference rows are JANAF [T in K, Cp in J/(mol K), S at 1 bar in J/(mol K), H(T) - H(298.15 K) in kJ/mol].
export const molecules = {
  nitrogen: { name: "Nitrogen, N₂", mass: 28.0134, symmetry: 2, electronic: 1, rotation: [1.989582], vibration: [2329.92],
    reference: [[298.15, 29.124, 191.609, 0], [500, 29.58, 206.739, 5.911], [1000, 32.697, 228.17, 21.463], [1500, 34.843, 241.88, 38.405], [2000, 35.971, 252.074, 56.137], [3000, 37.03, 266.891, 92.715]] },
  oxygen: { name: "Oxygen, O₂", mass: 31.9988, symmetry: 2, electronic: 3, rotation: [1.437655], vibration: [1556.26],
    reference: [[298.15, 29.376, 205.147, 0], [500, 31.091, 220.693, 6.084], [1000, 34.87, 243.578, 22.703], [1500, 36.544, 258.068, 40.599], [2000, 37.741, 268.748, 59.175], [3000, 39.864, 284.466, 98.013]] },
  "carbon-monoxide": { name: "Carbon monoxide, CO", mass: 28.0101, symmetry: 1, electronic: 1, rotation: [1.922849], vibration: [2143.18],
    reference: [[298.15, 29.142, 197.653, 0], [500, 29.794, 212.831, 5.931], [1000, 33.183, 234.538, 21.69], [1500, 35.217, 248.426, 38.85], [2000, 36.25, 258.714, 56.744], [3000, 37.217, 273.623, 93.546]] },
  "carbon-dioxide": { name: "Carbon dioxide, CO₂", mass: 44.0095, symmetry: 2, electronic: 1, rotation: [0.39021], vibration: [667, 667, 1333, 2349],
    reference: [[298.15, 37.129, 213.795, 0], [500, 44.627, 234.901, 8.305], [1000, 54.308, 269.299, 33.397], [1500, 58.379, 292.199, 61.705], [2000, 60.35, 309.293, 91.439], [3000, 62.229, 334.169, 152.852]] },
  water: { name: "Water vapor, H₂O", mass: 18.01528, symmetry: 2, electronic: 1, rotation: [27.8806, 14.5218, 9.2777], vibration: [1595, 3657, 3756],
    reference: [[298.15, 33.59, 188.834, 0], [500, 35.226, 206.534, 6.925], [1000, 41.268, 232.738, 26], [1500, 47.09, 250.62, 48.151], [2000, 51.18, 264.769, 72.79], [3000, 55.748, 286.504, 126.549]] }
};

// Harmonic mode with ground state at zero energy. The argument is θ/T and results are per kB or per kB T.
export function harmonicMode(x) {
  const occupation = 1 / Math.expm1(x);
  return {
    occupation, energy: x * occupation, capacity: x * x * occupation * (occupation + 1),
    entropy: x * occupation - Math.log(-Math.expm1(-x)), excited: Math.exp(-x)
  };
}

// Rigid rotor and harmonic oscillator, with rotation in its high-temperature limit.
export function molecularGas(molecule, temperature, pressure = standardPressure) {
  const rotation = molecule.rotation.map(value => value * wavenumberToKelvin);
  const modes = molecule.vibration.map(value => {
    const theta = value * wavenumberToKelvin;
    return { theta, ...harmonicMode(theta / temperature) };
  });
  const linear = rotation.length === 1;
  const rotationalCapacity = linear ? 1 : 1.5;
  const states = linear ? temperature / rotation[0]
    : Math.sqrt(Math.PI * temperature ** 3 / (rotation[0] * rotation[1] * rotation[2]));
  const sum = key => modes.reduce((total, mode) => total + mode[key], 0);
  const translation = translationalGas(molecule.mass, temperature, pressure).entropy;
  const parts = {
    translation, rotation: gasConstant * (Math.log(states / molecule.symmetry) + rotationalCapacity),
    vibration: gasConstant * sum("entropy"), electronic: gasConstant * Math.log(molecule.electronic)
  };
  return {
    modes, rotationalCapacity, vibrationalCapacity: sum("capacity"),
    cv: gasConstant * (1.5 + rotationalCapacity + sum("capacity")),
    cp: gasConstant * (2.5 + rotationalCapacity + sum("capacity")),
    // Relative to molecules at rest in their lowest internal state.
    enthalpy: gasConstant * temperature * (2.5 + rotationalCapacity + sum("energy")),
    entropyParts: parts, entropy: parts.translation + parts.rotation + parts.vibration + parts.electronic
  };
}

export const enthalpyChange = (molecule, temperature, from = standardTemperature) =>
  molecularGas(molecule, temperature).enthalpy - molecularGas(molecule, from).enthalpy;

const ladders = {
  two: () => [[0, 1], [1, 1]],
  oscillator: count => Array.from({ length: count }, (_, n) => [n, 1]),
  rotor: count => Array.from({ length: count }, (_, j) => [j * (j + 1), 2 * j + 1])
};

// Direct level sum. Energies are in units of kB θ and temperature is T/θ.
export function ladder(kind, reduced) {
  const count = kind === "rotor" ? Math.ceil(8 + 7 * Math.sqrt(reduced)) : Math.ceil(8 + 40 * reduced);
  const levels = ladders[kind](count);
  const weights = levels.map(([energy, degeneracy]) => degeneracy * Math.exp(-energy / reduced));
  const states = weights.reduce((total, weight) => total + weight, 0);
  const masses = weights.map(weight => weight / states);
  const energy = masses.reduce((total, mass, i) => total + mass * levels[i][0], 0);
  const variance = masses.reduce((total, mass, i) => total + mass * (levels[i][0] - energy) ** 2, 0);
  return { states, masses, energy, capacity: variance / reduced ** 2,
    entropy: entropy(masses) + masses.reduce((total, mass, i) => total + mass * Math.log(levels[i][1]), 0) };
}
