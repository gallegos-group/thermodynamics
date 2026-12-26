import {
  carnahanStarling, cubicRoots, fluids, hardSphereVirial, pengRobinson, reducedVirial, secondVirial, throttle, vanDerWaals
} from "../assets/js/statistical/real-fluid-models.js";
import { compressibilityReference, throttlingReference, virialReference } from "../assets/js/statistical/real-fluid-data.js";

const check = (condition, message) => { if (!condition) throw new Error(message); };
const close = (a, b, tolerance, message) => check(Math.abs(a - b) <= tolerance, `${message}: ${a} versus ${b}`);
const R = 8.31446261815324;

// Series of gamma functions for the Lennard-Jones second virial coefficient, independent of the integral.
function gamma(x) {
  if (x < 6) return gamma(x + 1) / x;
  return Math.sqrt(2 * Math.PI / x) * (x / Math.E) ** x
    * Math.exp(1 / (12 * x) - 1 / (360 * x ** 3) + 1 / (1260 * x ** 5) - 1 / (1680 * x ** 7));
}
function virialSeries(t) {
  let total = 0, factorial = 1;
  for (let n = 0; n < 60; n++) {
    if (n) factorial *= n;
    total -= 2 ** (n + .5) / (4 * factorial) * gamma((2 * n - 1) / 4) * t ** (-(2 * n + 1) / 4);
  }
  return total;
}

export function runRealFluidChecks() {
  let cases = 0;
  for (const t of [.8, 1.5, 3, 8]) {
    close(reducedVirial(t).total, virialSeries(t), 2e-4, "Virial integral against its series");
    cases++;
  }
  for (const [key, tolerance] of [["argon", 11], ["nitrogen", 13], ["methane", 41]]) {
    for (const [temperature, value] of virialReference[key]) {
      close(secondVirial(fluids[key], temperature), value, temperature < 200 ? tolerance : 3, `${key} second virial coefficient`);
      cases++;
    }
  }

  // Critical point: pressure 1, zero slope, zero curvature.
  close(vanDerWaals(1, 1).pressure, 1, 1e-12, "Critical pressure");
  close(vanDerWaals(1, 1).slope, 0, 1e-12, "Critical slope");
  close(vanDerWaals(1, 1).compressibility, 3 / 8, 1e-12, "Critical compressibility");
  for (const [t, d] of [[1.2, .4], [.9, 1.8]]) {
    close((vanDerWaals(t, d + 1e-5).pressure - vanDerWaals(t, d - 1e-5).pressure) / 2e-5, vanDerWaals(t, d).slope, 1e-7, "Slope");
  }
  // Hard spheres: 1 + 4η at low density matches the pair result B = 4 v0.
  close((carnahanStarling(1e-6) - 1) / 1e-6, 4, 1e-4, "Hard-sphere second virial coefficient");
  close(hardSphereVirial(.34) / (6.02214076e23 * Math.PI / 6 * .34e-7 ** 3), 4, 1e-12, "Four molecular volumes");

  for (const roots of [[-1, 2, 5], [.1, .3, .9], [2, 2, 2]]) {
    const [x, y, z] = roots;
    cubicRoots(-(x + y + z), x * y + y * z + z * x, -x * y * z).forEach((root, i, all) =>
      close(root, all.length === 1 ? x : roots[i], 1e-5, "Cubic roots"));
  }
  close(cubicRoots(0, 1, -2).at(-1), 1, 1e-12, "Single real root");

  for (const [key, temperature, pressure] of [["argon", 298.15, 100], ["carbon-dioxide", 400, 150], ["methane", 220, 40]]) {
    const fluid = fluids[key];
    const at = (t, p) => pengRobinson(fluid, t, p);
    const state = at(temperature, pressure);
    // The equation of state itself.
    const v = state.volume, { a, b } = state;
    close(R * temperature / (v - b) * 10 - a / (v * v + 2 * b * v - b * b) * 10, pressure, 1e-8 * pressure, "Peng–Robinson pressure");
    // ln φ is the integral of (Z − 1)/P.
    let integral = 0;
    const steps = 2000;
    for (let i = 0; i < steps; i++) integral += (at(temperature, pressure * (i + .5) / steps).z - 1) / (i + .5);
    close(state.lnPhi, integral, 1e-6, "Fugacity coefficient");
    // Gibbs–Helmholtz relation.
    const h = 1e-3 * temperature;
    const slope = (at(temperature + h, pressure).lnPhi - at(temperature - h, pressure).lnPhi) / (2 * h);
    close(-R * temperature ** 2 * slope, state.enthalpy, 1e-4 * Math.abs(state.enthalpy), "Residual enthalpy");
    cases++;
  }

  for (const [key, rows] of Object.entries(compressibilityReference)) {
    const split = key.lastIndexOf("-");
    for (const [pressure, value] of rows) {
      close(pengRobinson(fluids[key.slice(0, split)], Number(key.slice(split + 1)), pressure).z, value, .16, `${key} compressibility`);
      cases++;
    }
  }
  for (const [key, rows] of Object.entries(throttlingReference)) {
    const split = key.lastIndexOf("-");
    for (const [pressure, value] of rows) {
      close(throttle(key.slice(0, split), Number(key.slice(split + 1)), pressure, 1), value, 7, `${key} throttling`);
      cases++;
    }
  }
  return { cases };
}
