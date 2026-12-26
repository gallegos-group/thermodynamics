import { randomSource } from "../assets/js/statistical/transport-models.js";
import { chainFreeEnergy, chainReach, collectedFreeEnergy, couplingFlow, fixedCoupling, growth, latticePicture, likeness, majority, measuredLikeness, stepBack } from "../assets/js/statistical/scale-models.js";

let count = 0;
const close = (a, b, tolerance, message) => {
  count++;
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

// ln Z per site of a closed chain by adding up every arrangement.
function ringByCounting(K, n) {
  let sum = 0;
  for (let code = 0; code < 2 ** n; code++) {
    let energy = 0;
    for (let i = 0; i < n; i++) energy += ((code >> i) & 1) === ((code >> ((i + 1) % n)) & 1) ? 1 : -1;
    sum += Math.exp(K * energy);
  }
  return sum;
}

export function runScaleChecks() {
  count = 0;
  // The chain: a step squares the likeness, halves the reach, and keeps the partition function of a ring of 12 sites.
  for (const K of [.2, .8, 1.5]) {
    const next = stepBack(K);
    close(Math.tanh(next), Math.tanh(K) ** 2, 1e-12, "Likeness of the remaining neighbors");
    close(chainReach(next), chainReach(K) / 2, 1e-9, "Reach in remaining sites");
    const constant = 2 * Math.sqrt(Math.cosh(2 * K));
    close(ringByCounting(K, 12) / (constant ** 6 * ringByCounting(next, 6)), 1, 1e-10, "Partition function after a step");
    close(collectedFreeEnergy(K, 40), chainFreeEnergy(K), 1e-9, "Free energy from the constants");
  }
  close(couplingFlow(3, 1, 8)[8] < .6 && fixedCoupling(1) === undefined ? 0 : 1, 0, 0, "A cold chain ends in disorder");

  // Moved bonds on the square lattice: published fixed point and growth, and flow to either side.
  close(fixedCoupling(2), .3047, 1e-4, "Fixed point"); close(growth(2), 1.6786, 1e-3, "Growth");
  close(couplingFlow(.29, 2, 20)[20], 0, 1e-6, "Too warm"); close(couplingFlow(.32, 2, 20)[20] > 100 ? 1 : 0, 1, 0, "Too cold");
  close(stepBack(1000, 2), 2000 - Math.LN2 / 2, 1e-9, "Large couplings do not overflow");

  // Majority of a known picture, and simulated averages for a hot, a cold, and a critical lattice.
  const random = randomSource(5), stripes = { width: 9, height: 3, sites: Int8Array.from({ length: 27 }, (_, i) => i % 9 < 3 ? 1 : i % 9 < 5 ? -1 : i % 9 < 6 ? 1 : 1) };
  close(majority(stripes, random).sites.join() === "1,-1,1" ? 0 : 1, 0, 0, "Majority");
  // Exact energy of the infinite square lattice at its critical point: likeness 1/√2, slightly higher on a finite one.
  close(measuredLikeness.four[1][0], Math.SQRT1_2, .003, "Critical likeness");
  for (const fluid of ["four", "eight", "gaps"]) for (const reduced of [.95, 1.1]) {
    let sum = 0, stepped = 0;
    for (let i = 0; i < 4; i++) { const state = latticePicture({ fluid, reduced, flips: reduced < 1 ? 60 : 1500, random }); sum += likeness(state) / 4; stepped += likeness(majority(state, random)) / 4; }
    close(sum, measuredLikeness[fluid][reduced][0], .02, fluid + " " + reduced); close(stepped, measuredLikeness[fluid][reduced][1], .035, fluid + " after a step " + reduced);
  }
  // At the critical temperature the three fluids approach one another.
  const spread = i => { const values = Object.values(measuredLikeness).map(item => item[1][i]); return Math.max(...values) - Math.min(...values); };
  close(spread(0) > .1 && spread(1) < .01 && spread(3) < .003 ? 1 : 0, 1, 0, "Universality");
  return { checks: count };
}
