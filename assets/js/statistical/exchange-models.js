import { binomial } from "./models.js";
import { boltzmann, standardTemperature } from "./gas-models.js";

// Independent atoms sharing two connected boxes. The share is V_A/(V_A + V_B) and the step is the
// extra potential energy of box B divided by kB T. Chemical potentials are in units of kB T,
// relative to the same gas spread uniformly over both boxes without a step.
export function twoBoxes(count, share, step) {
  const probability = share / (share + (1 - share) * Math.exp(-step));
  return {
    probability, masses: binomial(count, probability),
    mean: count * probability, deviation: Math.sqrt(count * probability * (1 - probability)),
    densityRatio: Math.exp(-step),
    potentialA: fraction => Math.log(fraction / share),
    potentialB: fraction => Math.log((1 - fraction) / (1 - share)) + step
  };
}

// Ideal gas in a cube of side L (m) that is open to a reservoir at temperature T and pressure P.
export function openWindow(side, pressure, temperature = standardTemperature) {
  const mean = pressure * side ** 3 / (boltzmann * temperature);
  return { mean, empty: Math.exp(-mean), spread: 1 / Math.sqrt(mean) };
}

// Poisson probabilities for counts from low to high, evaluated through logarithms.
export function poisson(mean, low, high) {
  let logFactorial = 0;
  const masses = [];
  for (let n = 0; n <= high; n++) {
    if (n) logFactorial += Math.log(n);
    if (n >= low) masses.push(Math.exp(n * Math.log(mean) - mean - logFactorial));
  }
  return masses;
}
