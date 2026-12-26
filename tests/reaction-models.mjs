import { bindingSites, equilibriumMixture, flameTemperature, gasState, halfFilling, reactions, reactionState } from "../assets/js/statistical/reaction-models.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runReactionChecks() {
  let cases = 0;
  const log = (key, t) => reactionState(reactions[key].nu, t).lnK / Math.LN10;
  // JANAF log10 K of formation of ammonia, and combinations for the other two reactions at 1000 K.
  for (const [t, expected] of [[298.15, 2.867], [500, -.501], [600, -1.382], [700, -2.029], [800, -2.524], [900, -2.916]]) { close(log("ammonia", t), expected, .07, `Ammonia at ${t} K`); cases++; }
  close(log("shift", 1000), .16, .05, "Shift"); close(log("reforming", 1000), 1.41, .08, "Reforming");
  close(reactionState(reactions.ammonia.nu, 298.15).enthalpy, -45.9, .5, "Ammonia heat");
  close(reactionState(reactions.reforming.nu, 298.15).enthalpy, 206.1, 1, "Reforming heat");
  close(gasState("ammonia", 298.15).entropy, 192.774, .3, "Ammonia entropy");
  for (const [key, item] of Object.entries(reactions)) {
    const h = .01, t = 800, slope = (reactionState(item.nu, t + h).lnK - reactionState(item.nu, t - h).lnK) / (2 * h);
    close(slope, 1000 * reactionState(item.nu, t).enthalpy / (8.314462618 * t * t), 1e-6, "van 't Hoff equation");
    const mixture = equilibriumMixture(item.nu, item.feed, t, 10);
    close(mixture.quotient(mixture.extent), reactionState(item.nu, t).lnK, 1e-6, "Mass action");
    close(Object.values(mixture.fractions).reduce((a, b) => a + b, 0), 1, 1e-12, "Mole fractions");
    cases++;
  }
  // Dissociation A2 = 2A from pure A2 has extent sqrt(K/(K+4P)).
  const split = equilibriumMixture({ a: -1, b: 2 }, { a: 1 }, 500, 3, Math.log(2));
  close(split.extent, Math.sqrt(2 / (2 + 12)), 1e-9, "Dissociation");
  const heat = reactionState({ methane: -1, oxygen: -2, "carbon-dioxide": 1, water: 2 }, 298.15).enthalpy;
  close(heat, -802.3, .5, "Combustion of methane");
  close(flameTemperature(), 2330, 20, "Complete combustion flame");
  cases += 3;

  for (const x of [.2, 1, 5]) {
    close(bindingSites(4, x).filled, x / (1 + x), 1e-12, "Independent sites");
    const h = 1e-5, a = bindingSites(4, x * Math.exp(-h), 4).filled, b = bindingSites(4, x * Math.exp(h), 4).filled, middle = bindingSites(4, x, 4);
    close((b - a) / (2 * h) / (middle.filled * (1 - middle.filled)), middle.hill, 1e-6, "Hill slope equals fluctuation");
    cases++;
  }
  close(bindingSites(4, halfFilling(4, 4), 4).filled, .5, 1e-12, "Half filling");
  close(bindingSites(4, halfFilling(4, 4), 4).hill, 8 / 3, 1e-9, "Hill coefficient of four coupled sites");
  return { cases };
}
