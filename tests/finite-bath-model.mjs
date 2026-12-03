import { equilibrium } from "../assets/js/statistical/models.js";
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
  close(finiteBathGaussianVariance(5, 5, 0), 0, "Empty shell");
  close(finiteBathGaussianVariance(5, 5, 1), 0, "Full shell");
  return { referenceCases: fixtures.length, endpoints: 2 };
}
