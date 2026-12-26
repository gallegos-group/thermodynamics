import { bestTheta, blindSample, crowd, crystals, debyeHeat, deformation, deformed, demon, einsteinHeat, flattest, misfit, planckLight, planet, pulledChain, radiatedPower, stories, storyMisfit } from "../assets/js/statistical/exploration-models.js";
import { entropy } from "../assets/js/statistical/thermal-models.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};
const moment = (p, n) => p.reduce((sum, value, i) => sum + value * i ** n, 0);

export function runExplorationChecks() {
  let cases = 0;
  // Every permitted bend keeps the known facts and lowers the entropy.
  for (const [constraints, options] of [[0, {}], [1, { mean: 2 }], [1, { mean: 6.5 }], [2, { mean: 4, spread: 1.3 }], [2, { mean: 1, spread: 2.4 }], [2, { mean: 7, spread: 1 }]]) {
    const best = flattest(options), top = entropy(best);
    close(moment(best, 0), 1, 1e-12, "Normalization");
    if (options.mean !== undefined) close(moment(best, 1), options.mean, 1e-8, "Mean");
    if (options.spread) close(moment(best, 2) - options.mean ** 2, options.spread ** 2, 1e-8, "Spread");
    for (const kind of ["comb", "camps", 1, 2, 3]) for (const amount of [-1, -.3, .3, 1]) {
      const p = deformed(best, deformation(best, kind, constraints), amount);
      for (let n = 0; n <= constraints; n++) close(moment(p, n), moment(best, n), 1e-7, "Bend keeps the facts");
      if (!(entropy(p) < top && Math.min(...p) >= 0)) throw new Error("The flattest shape is the top of the hill");
      cases++;
    }
  }
  // Loaded die with mean 4.5.
  const die = flattest({ count: 6, mean: 3.5 });
  close(die[5], .347, .001, "Loaded die"); close(die[0], .054, .001, "Loaded die");
  for (const rule of ["free", "share", "collide"]) for (const start of ["same", "camps"]) {
    const state = crowd({ rule, start, events: 10 });
    close(state.shares.reduce((a, b) => a + b, 0), 1, 1e-12, "Units are kept");
    close(state.history.at(-1)[1], state.limit, .02, "Final entropy");
    if (rule === "share") close(state.mean, 3, 1e-12, "Energy is kept");
    if (!(state.history[0][1] < .7)) throw new Error("Low starting entropy");
    cases++;
  }
  // Limits of the crystal models.
  close(debyeHeat(1, 344.5), 234 * 8.314462618 / 344.5 ** 3, 3e-7, "Cube law"); close(debyeHeat(5000, 300), 24.943, .01, "Warm limit"); close(einsteinHeat(5000, 300), 24.943, .01, "Warm limit");
  const copper = crystals.copper.data, warm = copper.filter(([t]) => t >= 60), cold = copper.filter(([t]) => t <= 6);
  for (const model of ["einstein", "debye"]) if (!(misfit(model, bestTheta(t => misfit(model, t, warm), 100, 2200), warm) < .025)) throw new Error("Both models fit warm copper");
  if (!(misfit("metal", 344.5, cold) < .02 && misfit("debye", 344.5, cold) > .5)) throw new Error("Cold copper needs its electrons");
  // The truth always survives, and the wrong stories fail once warm data are used.
  for (let sample = 1; sample <= 12; sample++) for (const hottest of [90, 600]) {
    const { truth, data } = blindSample(sample, hottest), scores = Object.keys(stories).map(key => [key, storyMisfit(key, bestTheta(g => storyMisfit(key, g, data), 50, 1500), data)]);
    for (const [key, score] of scores) if (key === truth ? score > 1.6 : hottest === 600 && score < 5) throw new Error(`Sample ${sample}: ${key} ${score}`);
    cases++;
  }
  const chain = pulledChain(40, .5);
  close(chain.weights.reduce((sum, w, k) => sum + w * (2 * k - 40) / 40, 0), Math.tanh(.5), 1e-9, "Average extension");
  close(entropy(pulledChain(1, .8).weights), chain ? pulledChain(1, .8).entropy : 0, 1e-12, "Entropy of a link");
  for (const error of [0, .1, .5]) if (demon({ units: 50, error, memory: 0 }).net > 1e-12) throw new Error("The demon cannot win without blank memory");
  close(demon({ units: 50, error: 0, memory: 0 }).net, 0, 1e-12, "Reversible demon");
  let light = 0;
  for (let i = 0; i < 20000; i++) light += planckLight((i + .5) * .01, 1000) * .01;
  close(light / radiatedPower(1000), 1, .001, "Stefan-Boltzmann law");
  close(planet({ distance: 1, albedo: .294, absorption: 0 }).bare, 254, 1.5, "Bare Earth");
  return cases + 14;
}
