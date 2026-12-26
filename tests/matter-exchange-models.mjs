import { openWindow, poisson, twoBoxes } from "../assets/js/statistical/exchange-models.js";
import { binomial } from "../assets/js/statistical/models.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runMatterExchangeChecks() {
  let cases = 0;
  for (const [count, share, step] of [[8, .5, 0], [10, .3, 1.2], [9, .7, -2]]) {
    const state = twoBoxes(count, share, step);
    // Enumerate every labeled placement of the atoms.
    const masses = Array(count + 1).fill(0);
    let total = 0;
    for (let placement = 0; placement < 2 ** count; placement++) {
      let inside = 0;
      for (let i = 0; i < count; i++) inside += placement >> i & 1;
      const weight = share ** inside * ((1 - share) * Math.exp(-step)) ** (count - inside);
      masses[inside] += weight;
      total += weight;
    }
    masses.forEach((mass, i) => close(state.masses[i], mass / total, 1e-12, "Two-box distribution"));
    close(state.potentialA(state.probability), state.potentialB(state.probability), 1e-12, "Equal chemical potential at the mean");
    close((1 - state.probability) / (1 - share) / (state.probability / share), state.densityRatio, 1e-12, "Density ratio");
    cases++;
  }
  for (const mean of [.02, 3, 40]) {
    const masses = poisson(mean, 0, 200);
    close(masses.reduce((sum, mass) => sum + mass, 0), 1, 1e-10, "Poisson normalization");
    const average = masses.reduce((sum, mass, n) => sum + n * mass, 0);
    close(average, mean, 1e-9, "Poisson mean");
    close(masses.reduce((sum, mass, n) => sum + (n - average) ** 2 * mass, 0), mean, 1e-8, "Poisson variance");
    // Many states, each rarely occupied.
    const states = 50000;
    const sparse = binomial(states, mean / states);
    for (let n = 0; n < 60; n++) close(sparse[n], masses[n], 5e-4, "Rarely occupied states");
    cases++;
  }
  const cube = openWindow(1e-6, 1e5);
  close(cube.mean, 1e5 * 1e-18 / (1.380649e-23 * 298.15), 1e-3, "Ideal-gas count");
  return { cases };
}
