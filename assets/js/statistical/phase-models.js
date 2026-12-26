import { gasConstant } from "./gas-models.js";
import { cubicRoots, fluids, pengRobinson, vanDerWaals } from "./real-fluid-models.js";

// Water is kept apart from the simple fluids because its pair energy is not described by a round molecule.
export const coexistingFluids = { ...fluids, water: { name: "Water", tc: 647.096, pc: 220.64, omega: .3443 } };

// Van der Waals fluid at T/Tc and P/Pc: every mechanically possible state with its fugacity coefficient.
export function vanDerWaalsStates(t, p) {
  const A = 27 * p / (64 * t * t), B = p / (8 * t);
  return cubicRoots(-(1 + B), A, -A * B).filter(z => z > B)
    .map(z => ({ z, lnPhi: B / (z - B) - Math.log(z - B) - 2 * A / z }));
}

export const pengRobinsonStates = (fluid, t, p) => {
  const point = pengRobinson(fluid, t * fluid.tc, p * fluid.pc);
  return point.roots.map(point.state);
};

// Reduced pressure at which the liquid-like and gas-like states have equal fugacity.
// Where only one state exists, its compressibility factor tells which side of the transition it is on.
export function saturation(states, t, critical) {
  let low = -60, high = 0;
  for (let i = 0; i < 80; i++) {
    const middle = (low + high) / 2;
    const found = states(t, Math.exp(middle));
    const gasPreferred = found.length > 1 ? found[0].lnPhi > found.at(-1).lnPhi : found[0].z > critical;
    if (gasPreferred) low = middle; else high = middle;
  }
  const pressure = Math.exp(low);
  const found = states(t, pressure);
  return { pressure, liquid: found[0].z, gas: found.at(-1).z };
}

// Coexisting reduced densities of the van der Waals fluid. Density over ρc is 3p/(8 t z).
export function vanDerWaalsCoexistence(t) {
  const { pressure, liquid, gas } = saturation(vanDerWaalsStates, t, 3 / 8);
  return { pressure, liquid: 3 * pressure / (8 * t * liquid), gas: 3 * pressure / (8 * t * gas) };
}

export function pengRobinsonCoexistence(fluid, temperature) {
  const t = temperature / fluid.tc;
  const state = saturation((value, p) => pengRobinsonStates(fluid, value, p), t, .3074);
  const pressure = state.pressure * fluid.pc;
  const volume = z => z * gasConstant * temperature / pressure * 10;
  return { pressure, liquid: volume(state.liquid), gas: volume(state.gas) };
}

// Helmholtz free energy per volume in units of Pc, without the terms that are linear in density.
export const freeEnergyDensity = (t, d) => 8 * t / 3 * d * Math.log(d / (3 - d)) - 3 * d * d;

// Densities where the slope of the isotherm vanishes, for t < 1.
export function spinodal(t) {
  const find = (stable, unstable) => {
    for (let i = 0; i < 60; i++) {
      const middle = (stable + unstable) / 2;
      if (vanDerWaals(t, middle).slope > 0) stable = middle; else unstable = middle;
    }
    return stable;
  };
  return { gas: find(1e-9, 1), liquid: find(2.999999, 1) };
}
