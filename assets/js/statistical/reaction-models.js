import { gasConstant } from "./gas-models.js";
import { molecularGas, molecules } from "./molecule-models.js";

// Molecules added for reactions, in the format of molecules. Enthalpies of formation at 0 K in kJ/mol are from the JANAF tables.
export const species = {
  nitrogen: { ...molecules.nitrogen, formation: 0 }, oxygen: { ...molecules.oxygen, formation: 0 },
  "carbon-monoxide": { ...molecules["carbon-monoxide"], formation: -113.805 }, "carbon-dioxide": { ...molecules["carbon-dioxide"], formation: -393.151 },
  water: { ...molecules.water, formation: -238.921 },
  hydrogen: { name: "Hydrogen, H₂", mass: 2.01588, symmetry: 2, electronic: 1, rotation: [59.33], vibration: [4161.17], formation: 0 },
  ammonia: { name: "Ammonia, NH₃", mass: 17.0305, symmetry: 3, electronic: 1, rotation: [9.944, 9.944, 6.196], vibration: [3337, 950, 3444, 3444, 1627, 1627], formation: -38.907 },
  methane: { name: "Methane, CH₄", mass: 16.0425, symmetry: 12, electronic: 1, rotation: [5.241, 5.241, 5.241], vibration: [2917, 1534, 1534, 3019, 3019, 3019, 1306, 1306, 1306], formation: -66.911 }
};

// Stoichiometric coefficients are negative for what is consumed. feed is a sensible starting mixture in moles.
export const reactions = {
  ammonia: { name: "Ammonia synthesis, ½ N₂ + 3/2 H₂ ⇌ NH₃", nu: { nitrogen: -.5, hydrogen: -1.5, ammonia: 1 }, feed: { nitrogen: 1, hydrogen: 3 }, product: "ammonia" },
  shift: { name: "Water-gas shift, CO + H₂O ⇌ CO₂ + H₂", nu: { "carbon-monoxide": -1, water: -1, "carbon-dioxide": 1, hydrogen: 1 }, feed: { "carbon-monoxide": 1, water: 1 }, product: "hydrogen" },
  reforming: { name: "Methane reforming, CH₄ + H₂O ⇌ CO + 3 H₂", nu: { methane: -1, water: -1, "carbon-monoxide": 1, hydrogen: 3 }, feed: { methane: 1, water: 1 }, product: "hydrogen" }
};

// Molar enthalpy relative to the elements at 0 K (kJ/mol) and entropy at 1 bar (J/(mol K)).
export function gasState(key, temperature) {
  const state = molecularGas(species[key], temperature);
  return { enthalpy: species[key].formation + state.enthalpy / 1000, entropy: state.entropy, cp: state.cp };
}

export function reactionState(nu, temperature) {
  let enthalpy = 0, entropy = 0, change = 0;
  for (const [key, count] of Object.entries(nu)) {
    const state = gasState(key, temperature);
    enthalpy += count * state.enthalpy; entropy += count * state.entropy; change += count;
  }
  const gibbs = enthalpy - temperature * entropy / 1000;
  return { enthalpy, entropy, gibbs, change, lnK: -1000 * gibbs / (gasConstant * temperature) };
}

// Extent at equilibrium for an ideal-gas mixture at a pressure in bar.
export function equilibriumMixture(nu, feed, temperature, pressure, lnK = reactionState(nu, temperature).lnK) {
  const keys = [...new Set([...Object.keys(nu), ...Object.keys(feed)])];
  const start = Object.fromEntries(keys.map(key => [key, feed[key] ?? 0]));
  let low = -Infinity, high = Infinity;
  for (const [key, count] of Object.entries(nu)) {
    if (count > 0) low = Math.max(low, -start[key] / count); else high = Math.min(high, -start[key] / count);
  }
  const at = extent => {
    const moles = Object.fromEntries(keys.map(key => [key, start[key] + (nu[key] ?? 0) * extent]));
    const total = Object.values(moles).reduce((sum, value) => sum + value, 0);
    return { moles, total };
  };
  const quotient = extent => {
    const { moles, total } = at(extent);
    return Object.entries(nu).reduce((sum, [key, count]) => sum + count * Math.log(moles[key] / total * pressure), 0);
  };
  const limit = high;
  for (let i = 0; i < 100; i++) {
    const middle = (low + high) / 2;
    if (quotient(middle) < lnK) low = middle; else high = middle;
  }
  const extent = (low + high) / 2, { moles, total } = at(extent);
  return { extent, conversion: extent / limit, moles, fractions: Object.fromEntries(keys.map(key => [key, moles[key] / total])), quotient };
}

// Temperature of complete methane combustion in air without heat loss. excess is the extra air fraction.
export function flameTemperature(excess = 0, airTemperature = 298.15, fuelTemperature = 298.15) {
  const oxygen = 2 * (1 + excess), nitrogen = oxygen * 79 / 21;
  const supply = gasState("methane", fuelTemperature).enthalpy + oxygen * gasState("oxygen", airTemperature).enthalpy + nitrogen * gasState("nitrogen", airTemperature).enthalpy;
  const products = t => gasState("carbon-dioxide", t).enthalpy + 2 * gasState("water", t).enthalpy
    + (oxygen - 2) * gasState("oxygen", t).enthalpy + nitrogen * gasState("nitrogen", t).enthalpy;
  let low = 300, high = 6000;
  for (let i = 0; i < 60; i++) { const middle = (low + high) / 2; if (products(middle) < supply) low = middle; else high = middle; }
  return (low + high) / 2;
}

// Identical sites that hold one guest each. x is pressure over the half-filling pressure of a lone site.
// Every pair of filled sites multiplies the weight by coupling.
export function bindingSites(count, x, coupling = 1) {
  let sum = 0, mean = 0, square = 0, choose = 1;
  const weights = [];
  for (let k = 0; k <= count; k++) {
    const weight = choose * x ** k * coupling ** (k * (k - 1) / 2);
    weights.push(weight); sum += weight; mean += k * weight; square += k * k * weight;
    choose *= (count - k) / (k + 1);
  }
  mean /= sum; square /= sum;
  const filled = mean / count;
  return { filled, probabilities: weights.map(value => value / sum), hill: (square - mean * mean) / (count * filled * (1 - filled)) };
}
export const halfFilling = (count, coupling) => coupling ** (-(count - 1) / 2);

// Charged fractions of acid groups in water. gap is pH - pK of a single group, shift the cost in pK units of a charged neighbor.
export function acidGroups(gap, shift) {
  const y = 10 ** gap, w = 10 ** -shift, both = y * w, sum = 1 + 2 * y + y * both;
  // Endless chain with interaction between neighbors only, from the larger eigenvalue of its transfer matrix.
  const root = Math.sqrt(((1 - both) / 2) ** 2 + y), top = (1 + both) / 2 + root;
  const chain = y * (w / 2 + (1 - (1 - both) * w / 2) / (2 * root)) / top;
  const neighbors = both * (.5 - (1 - both) / (4 * root)) / top;
  return {
    single: y / (1 + y), pair: (y + y * both) / sum, pairStates: [1 / sum, 2 * y / sum, y * both / sum],
    chain, neighborCharged: neighbors / chain
  };
}
