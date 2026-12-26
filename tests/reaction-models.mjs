import { acidGroups, bindingSites, equilibriumMixture, flameTemperature, gasState, halfFilling, reactions, reactionState } from "../assets/js/statistical/reaction-models.js";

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

  // Acid groups: a chain without repulsion is a set of single groups, and symmetry fixes half charge for pair and chain.
  close(acidGroups(.7, 0).chain, acidGroups(.7, 0).single, 1e-12, "Independent acid groups");
  for (const shift of [.48, 1, 2]) {
    close(acidGroups(shift / 2, shift).pair, .5, 1e-12, "Half charged pair");
    close(acidGroups(shift, shift).chain, .5, 1e-12, "Half charged chain");
    // A ring of 14 groups, added up state by state, agrees with the endless chain.
    for (const gap of [-.5, .3, 1.4]) {
      let sum = 0, charges = 0, pairs = 0;
      for (let state = 0; state < 2 ** 14; state++) {
        let count = 0, touching = 0;
        for (let i = 0; i < 14; i++) { const on = state >> i & 1; count += on; touching += on & state >> (i + 1) % 14; }
        const weight = 10 ** (gap * count - shift * touching);
        sum += weight; charges += count * weight; pairs += touching * weight;
      }
      const chain = acidGroups(gap, shift);
      close(charges / sum / 14, chain.chain, .003, "Ring of acid groups");
      close(pairs / charges, chain.neighborCharged, .006, "Charged neighbors");
      cases += 2;
    }
  }
  // Values quoted in the workbook "A chain that keeps its protons".
  const cost = value => (value - Math.log10(4)) * Math.LN10;
  close(cost(1.08), 1.10, .005, "Glutaric acid"); close(cost(.86), .59, .005, "Azelaic acid");
  close(.71 / cost(1.08), .65, .005, "Distance in glutaric acid"); close(.71 / cost(.86), 1.2, .01, "Distance in azelaic acid");
  close(acidGroups(0, .48).chain, 1 / 3, .01, "A third of the chain is charged");
  return { cases: cases + 11 };
}
