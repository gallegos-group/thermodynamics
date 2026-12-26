import {
  activity, bjerrumLength, bubblePoint, commonTangent, criticalChi, debyeLength, flash, floryHuggins, ionActivity, liquids,
  mixingFreeEnergy, osmoticPressure, solvePair, vanLaarFrom, vaporPressure
} from "../assets/js/statistical/mixture-models.js";
import { ethanolModels } from "../assets/js/statistical/mixture-experiments.js";
import { ethanolWater, singleIons } from "../assets/js/statistical/mixture-data.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runMixtureChecks() {
  let cases = 0;
  // Normal boiling points (reference: 353.22, 383.75, 351.57 and 373.12 K).
  for (const [key, temperature] of [["benzene", 353.216], ["toluene", 383.746], ["ethanol", 351.570], ["water", 373.124]]) {
    close(vaporPressure(liquids[key], temperature), 1.01325, .004, `${key} vapor pressure`);
    cases++;
  }
  // Every activity model must be the derivative of its excess free energy and obey Gibbs-Duhem.
  for (const [name, gamma] of [["regular", activity.regular(1.4)], ["van Laar", activity.vanLaar(1.68, .92)], ["Wilson", activity.wilson(.2, .9)], ["NRTL", activity.nrtl(.4, 1.3)]]) {
    for (const x of [.1, .4, .8]) {
      const h = 1e-6, [a, b] = [gamma(x - h), gamma(x + h)];
      close(x * (b[0] - a[0]) + (1 - x) * (b[1] - a[1]), 0, 1e-9, `${name} Gibbs-Duhem`);
      close((mixingFreeEnergy(gamma, x + h) - mixingFreeEnergy(gamma, x - h)) / (2 * h), Math.log(x / (1 - x)) + gamma(x)[0] - gamma(x)[1], 1e-6, `${name} slope`);
      cases++;
    }
  }
  const [A, B] = vanLaarFrom(.3, activity.vanLaar(1.2, .7)(.3));
  close(A, 1.2, 1e-9, "Van Laar inversion"); close(B, .7, 1e-9, "Van Laar inversion");
  const wilson = solvePair(activity.wilson, .4, activity.wilson(.3, .8)(.4), [.5, .5]);
  activity.wilson(...wilson)(.4).forEach((value, i) => close(value, activity.wilson(.3, .8)(.4)[i], 1e-9, "Wilson inversion"));

  // Symmetric regular solution: ln(x/(1-x)) = χ(2x-1) on the coexistence curve; none below χ = 2.
  const pair = commonTangent(x => mixingFreeEnergy(activity.regular(2.5), x));
  close(Math.log(pair[0] / (1 - pair[0])), 2.5 * (2 * pair[0] - 1), .01, "Symmetric coexistence");
  close(pair[0] + pair[1], 1, 1e-3, "Symmetry");
  if (commonTangent(x => mixingFreeEnergy(activity.regular(1.98), x))) throw new Error("Splitting below the critical value");
  close(criticalChi(1), 2, 1e-12, "Critical value"); close(criticalChi(1e12), .5, 1e-5, "Long-chain critical value");
  if (!commonTangent(p => floryHuggins(p, 100, .65)) || commonTangent(p => floryHuggins(p, 100, .59))) throw new Error("Flory-Huggins critical value");
  cases += 5;

  // Ethanol and water against tabulated data.
  for (const [name, gamma] of Object.entries(ethanolModels)) {
    close(gamma(0)[0], 1.68, 1e-6, `${name} dilute ethanol`); close(gamma(1)[1], .923, 1e-6, `${name} dilute water`);
    for (const [temperature, x, y] of ethanolWater) {
      const point = bubblePoint([liquids.ethanol, liquids.water], gamma, x, 1.01325);
      close(point.temperature - 273.15, temperature, 2.2, `${name} boiling temperature`);
      close(point.y, y, .1, `${name} vapor composition`);
      cases++;
    }
  }
  // Worked flash; compare with the lever rule and material balance.
  const k = [liquids.benzene, liquids.toluene].map(fluid => vaporPressure(fluid, 368) / 1.01325);
  const drum = flash([.5, .5], k);
  close(drum.vapor, .412, .002, "Flash"); close(drum.x[0], (1 - k[1]) / (k[0] - k[1]), 1e-9, "Ideal binary flash");
  close(drum.vapor * drum.y[0] + (1 - drum.vapor) * drum.x[0], .5, 1e-12, "Material balance");
  close(osmoticPressure(1.1, 298.15), 27.3, .1, "Seawater osmotic pressure");
  cases += 2;

  close(bjerrumLength(), .7149, .001, "Bjerrum length"); close(debyeLength(.1), .9613, .002, "Debye length");
  close(ionActivity(.01) / Math.LN10, -.0511, .0003, "Limiting law");
  for (const charge of [1, 2, 3]) singleIons.strengths.forEach((strength, i) => {
    close(Math.exp(ionActivity(strength, charge ** 2, singleIons[charge].size)), singleIons[charge].values[i], .02, `Charge ${charge} at ${strength}`);
    cases++;
  });
  return { cases };
}
