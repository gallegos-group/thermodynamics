import { coinWeights, equilibrium } from "../assets/js/statistical/models.js";
import { finiteBathGaussianVariance } from "../assets/js/statistical/thermal-models.js";

export function runFiniteBathChecks() {
  // Reference values from the independent Python R002-B fixtures.
  const fixtures = [
    [20, 40, 24, 3.254237288135593, 3.2],
    [6, 6, 6, 0.8181818181818181, 0.75],
    [30, 90, 84, 4.764705882352941, 4.725],
  ];
  function close(actual, expected, label) {
    if (!Number.isFinite(actual) || Math.abs(actual - expected) > 1e-12) {
      throw new Error(`${label}: expected ${expected}, got ${actual}`);
    }
  }
  for (const [a, b, n, exact, gaussian] of fixtures) {
    const distribution = equilibrium(a, b, n);
    close(distribution.variance, exact, "Exact finite-bath variance");
    close(finiteBathGaussianVariance(a, b, distribution.fraction), gaussian, "Gaussian finite-bath variance");
  }
  for (const fraction of [0, 1]) {
    const shell = equilibrium(5, 5, 10 * fraction);
    close(shell.mean, 5 * fraction, "Endpoint allocation");
    close(shell.variance, 0, "Endpoint exact variance");
    close(shell.mass.length, 1, "Endpoint support size");
    close(shell.mass[0], 1, "Endpoint shell mass");
    close(finiteBathGaussianVariance(5, 5, fraction), 0, "Endpoint Gaussian variance limit");
    for (const { count, mass, weight } of coinWeights(5, fraction)) {
      const expected = Number(count === 5 * fraction);
      close(mass, expected, "Endpoint binomial mass");
      close(weight, expected, "Endpoint microstate weight");
    }
  }
  return { referenceCases: fixtures.length, shellEndpoints: 2, coinEndpoints: 2 };
}
