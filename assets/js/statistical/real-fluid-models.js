import { avogadro, gasConstant, nobleGases } from "./gas-models.js";
import { molecularGas, molecules } from "./molecule-models.js";

// Critical temperature (K), critical pressure (bar) and acentric factor of the reference equations of state cited
// in the articles. The pair parameters are the Lennard-Jones well depth ε/kB (K) and diameter σ (nm).
export const fluids = {
  argon: { name: "Argon", tc: 150.687, pc: 48.63, omega: -.00219, depth: 120, diameter: .34 },
  nitrogen: { name: "Nitrogen", tc: 126.192, pc: 33.958, omega: .0372, depth: 95, diameter: .37 },
  methane: { name: "Methane", tc: 190.564, pc: 45.992, omega: .01142, depth: 148, diameter: .382 },
  "carbon-dioxide": { name: "Carbon dioxide", tc: 304.128, pc: 73.773, omega: .22394 }
};

// Pair energy divided by the well depth at separation r/σ.
export const pairEnergy = separation => 4 * (separation ** -12 - separation ** -6);

// Excess chance of finding a second molecule at r/σ compared with random placement.
export const pairExcess = (separation, reducedTemperature) => Math.expm1(-pairEnergy(separation) / reducedTemperature);

// Second virial coefficient divided by the hard-sphere value 2πσ³/3, split at the zero of the potential.
export function reducedVirial(reducedTemperature, steps = 2000) {
  const cutoff = 12;
  const part = (from, to) => {
    const width = (to - from) / steps;
    let total = 0;
    for (let i = 0; i < steps; i++) {
      const r = from + (i + .5) * width;
      total -= 3 * r * r * pairExcess(r, reducedTemperature) * width;
    }
    return total;
  };
  const repulsion = part(1e-6, 1);
  // Beyond the cutoff the excess is 4/(T* r⁶) to high accuracy.
  const attraction = part(1, cutoff) - 4 / (reducedTemperature * cutoff ** 3);
  return { repulsion, attraction, total: repulsion + attraction };
}

export const hardSphereVirial = diameter => 2 * Math.PI / 3 * avogadro * (diameter * 1e-7) ** 3;
export const secondVirial = (fluid, temperature) =>
  hardSphereVirial(fluid.diameter) * reducedVirial(temperature / fluid.depth).total;

// Van der Waals fluid in critical units: t = T/Tc and d = ρ/ρc. Pressures are in units of Pc.
export function vanDerWaals(t, d) {
  const room = 8 * t * d / (3 - d);
  const pull = -3 * d * d;
  return {
    room, pull, pressure: room + pull,
    compressibility: 3 / (3 - d) - 9 * d / (8 * t),
    slope: 24 * t / (3 - d) ** 2 - 6 * d
  };
}

// Pressure of the hard-sphere fluid over ρkT at packing fraction η.
export const carnahanStarling = eta => (1 + eta + eta ** 2 - eta ** 3) / (1 - eta) ** 3;

// Real roots of x³ + a x² + b x + c in increasing order.
export function cubicRoots(a, b, c) {
  const p = b - a * a / 3;
  const q = 2 * a ** 3 / 27 - a * b / 3 + c;
  const discriminant = q * q / 4 + p ** 3 / 27;
  let roots;
  if (discriminant > 0) {
    const root = Math.sqrt(discriminant);
    // Add terms of the same sign and recover the other cube root from their product.
    const u = Math.cbrt(-q / 2 - (q < 0 ? -1 : 1) * root);
    roots = [u - (u ? p / (3 * u) : 0)];
  } else {
    const radius = 2 * Math.sqrt(-p / 3);
    const angle = radius ? Math.acos(Math.max(-1, Math.min(1, 3 * q / (p * radius)))) / 3 : 0;
    roots = [0, 1, 2].map(k => radius * Math.cos(angle - 2 * Math.PI * k / 3));
  }
  return roots.map(root => root - a / 3).sort((left, right) => left - right);
}

const barCubicCentimeter = .1; // J per bar cm³

// Peng–Robinson equation of state. Pressure in bar, molar volume in cm³/mol, energies in J/mol.
export function pengRobinson(fluid, temperature, pressure) {
  const rt = gasConstant * temperature;
  const kappa = .37464 + 1.54226 * fluid.omega - .26992 * fluid.omega ** 2;
  const root = 1 + kappa * (1 - Math.sqrt(temperature / fluid.tc));
  const scale = gasConstant * fluid.tc / (fluid.pc * barCubicCentimeter);
  const b = .0778 * scale;
  const a = .45724 * scale * gasConstant * fluid.tc * root ** 2;
  // T da/dT, used by the energy.
  const slope = -a * kappa * Math.sqrt(temperature / fluid.tc) / root;
  const A = a * pressure * barCubicCentimeter / rt ** 2;
  const B = b * pressure * barCubicCentimeter / rt;
  const roots = cubicRoots(B - 1, A - 3 * B * B - 2 * B, -(A * B - B * B - B ** 3)).filter(z => z > B);
  const state = z => {
    const log = Math.log((z + (1 + Math.SQRT2) * B) / (z + (1 - Math.SQRT2) * B)) / (2 * Math.SQRT2);
    const energy = (slope - a) / b * log;
    const lnPhi = z - 1 - Math.log(z - B) - a / (b * rt) * log;
    const enthalpy = energy + rt * (z - 1);
    return { z, volume: z * rt / (pressure * barCubicCentimeter), energy, enthalpy, lnPhi,
      entropy: enthalpy / temperature - gasConstant * lnPhi };
  };
  // The largest root is the gas-like one.
  return { a, b, roots, ...state(roots.at(-1)), state };
}

const idealGas = {
  argon: temperature => 2.5 * gasConstant * temperature,
  nitrogen: temperature => molecularGas(molecules.nitrogen, temperature).enthalpy,
  "carbon-dioxide": temperature => molecularGas(molecules["carbon-dioxide"], temperature).enthalpy
};
export const throttled = Object.keys(idealGas);

// Outlet temperature at the same total enthalpy, found by bisection.
export function throttle(key, temperature, inlet, outlet) {
  const fluid = fluids[key];
  const enthalpy = (t, p) => idealGas[key](t) + pengRobinson(fluid, t, p).enthalpy;
  const target = enthalpy(temperature, inlet);
  let low = temperature / 3, high = temperature * 1.5;
  for (let i = 0; i < 60; i++) {
    const middle = (low + high) / 2;
    if (enthalpy(middle, outlet) < target) low = middle; else high = middle;
  }
  return (low + high) / 2;
}
