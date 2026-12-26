import { saturationReference } from "../assets/js/statistical/real-fluid-data.js";
import { vanDerWaals } from "../assets/js/statistical/real-fluid-models.js";
import {
  coexistingFluids, freeEnergyDensity, pengRobinsonCoexistence, pengRobinsonStates, spinodal, vanDerWaalsCoexistence
} from "../assets/js/statistical/phase-models.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runPhaseChecks() {
  let cases = 0;
  for (const t of [.6, .75, .9, .98]) {
    const { pressure, liquid, gas } = vanDerWaalsCoexistence(t);
    close(vanDerWaals(t, liquid).pressure, pressure, 1e-8, "Liquid pressure");
    close(vanDerWaals(t, gas).pressure, pressure, 1e-8, "Vapor pressure");
    // Maxwell's equal areas in the pressure-volume plane, with v = 1/ρ.
    // Even steps in ln v resolve the steep liquid side.
    const steps = 20000, span = Math.log(liquid / gas);
    let area = 0;
    for (let i = 0; i < steps; i++) {
      const v = Math.exp((i + .5) / steps * span) / liquid;
      area += (vanDerWaals(t, 1 / v).pressure - pressure) * v * span / steps;
    }
    close(area, 0, 1e-6, "Equal areas");
    // Common tangent of the free energy density.
    const h = 1e-5;
    const slope = d => (freeEnergyDensity(t, d + h) - freeEnergyDensity(t, d - h)) / (2 * h);
    close(slope(liquid), slope(gas), 1e-6, "Common slope");
    close(freeEnergyDensity(t, liquid) - freeEnergyDensity(t, gas), slope(gas) * (liquid - gas), 1e-6, "Common tangent line");
    const edge = spinodal(t);
    if (!(gas < edge.gas && edge.gas < 1 && 1 < edge.liquid && edge.liquid < liquid)) throw new Error("Order of coexistence and stability limits");
    close(vanDerWaals(t, edge.gas).slope, 0, 1e-7, "Stability limit");
    cases++;
  }
  for (const [key, rows] of Object.entries(saturationReference)) {
    const fluid = coexistingFluids[key];
    for (const [temperature, pressure, liquid, gas] of rows) {
      const state = pengRobinsonCoexistence(fluid, temperature);
      const states = pengRobinsonStates(fluid, temperature / fluid.tc, state.pressure / fluid.pc);
      close(states[0].lnPhi, states.at(-1).lnPhi, 1e-7, "Equal fugacity");
      if (temperature > .55 * fluid.tc) close(state.pressure / pressure, 1, .07, `${key} vapor pressure`);
      // Liquid volumes are the known weakness: up to 13% for simple fluids and 27% for water away from the critical point.
      if (temperature < .87 * fluid.tc) close(state.liquid / liquid, 1, key === "water" ? .27 : .13, `${key} liquid volume`);
      if (temperature > .55 * fluid.tc && temperature < .9 * fluid.tc) close(state.gas / gas, 1, .08, `${key} vapor volume`);
      cases++;
    }
  }
  return { cases };
}
