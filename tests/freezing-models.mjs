import { cyclohexaneLine, freezingCurves, naphthaleneIn, naphthaleneLine } from "../assets/js/statistical/freezing-data.js";
import { freezingDefinitions } from "../assets/js/statistical/freezing-experiments.js";
import { crystalLead, crystalShare, deicers, entropyCrisis, eutectic, extraEntropy, freezingPoint, glassTemperature, idealSolubility, leftBehind, liquidus, meltingEntropy, meltingPoint, meltingSubstances, relaxation, solubility } from "../assets/js/statistical/freezing-models.js";

let count = 0;
const close = (a, b, tolerance, message) => {
  count++;
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runFreezingChecks() {
  count = 0;
  const { water, argon, naphthalene, cyclohexane, glycerol } = meltingSubstances, room = 298.15;
  // Melting: article why-crystals-melt.
  for (const s of Object.values(meltingSubstances)) close(crystalLead(s, s.melting), 0, 1e-9, `${s.name} melts`);
  [[argon, 1.7], [cyclohexane, 1.2], [water, 2.6], [naphthalene, 6.5], [glycerol, 7.6]].forEach(([s, value]) => close(meltingEntropy(s) / 8.314462618, value, .06, `${s.name} entropy`));
  close(crystalLead(water, 253.15), 440, 1, "Ice at −20 °C");
  close(crystalLead(water, meltingPoint(water, 5e7), 5e7), 0, 1e-6, "Both prices agree under pressure");
  close(1e6 / (meltingPoint(water, 1e6) - 273.15) / 1e6, -13.5, .05, "Slope for ice");
  close(1 / (meltingPoint(argon, 1e6) - argon.melting), 4, .1, "Slope for argon");
  close(meltingPoint(water, 47.2e6) - 273.15, -3.5, .05, "Joly's skate");
  // Solubility: the liquidus and the solubility are inverse to each other.
  close(idealSolubility(naphthalene, room), .30, .005, "Ideal naphthalene");
  for (const w of [0, 900, 1800]) for (const t of [285, 310, 340]) close(liquidus(naphthalene, solubility(naphthalene, t, w), w), t, 1e-6, "Inverse");
  naphthaleneIn.forEach(([name, x], i) => close(solubility(naphthalene, room, freezingDefinitions["how-much-dissolves"].evaluate({ celsius: 25, w: 0 }).rows[i][3]), x, 2e-4, name));
  const sister = (melting, heat) => idealSolubility({ melting, heat }, 298.2);
  close(sister(488.93, 29372), .0098, 1e-4, "Anthracene");
  close(sister(372.38, 16460), .27, .005, "Phenanthrene");
  // Eutectic: lies on both curves and below both melting points; measured points within 7 K.
  for (const w of [0, 1800]) {
    const e = eutectic(naphthalene, cyclohexane, w);
    close(liquidus(naphthalene, 1 - e.x, w), e.t, 1e-4, "First curve");
    close(liquidus(cyclohexane, e.x, w), e.t, 1e-4, "Second curve");
    close(e.t - 273.15, w ? -6.9 : -15.1, .1, "Coldest liquid");
  }
  for (const [x, t] of naphthaleneLine) close(liquidus(naphthalene, 1 - x, 1800), t, 7, "Measured naphthalene curve");
  for (const [x, t] of cyclohexaneLine) close(liquidus(cyclohexane, x, 1800), t, 1.5, "Measured cyclohexane curve");
  // Lever rule conserves both components.
  for (const t of [270, 290, 320]) { const x = solubility(naphthalene, t, 1800), s = crystalShare(.4, x); close(s + (1 - s) * Math.min(x, .4), .4, 1e-12, "Lever rule"); }
  // Brines: article how-crystals-dissolve and workbook choose-a-road-salt.
  close(freezingPoint(deicers.salt, .1), -6.8, .05, "Salt by count");
  close(freezingPoint(deicers.calcium, .2), -11.8, .05, "Calcium by count");
  close(freezingPoint(deicers.calcium, .2, 10), -19.1, .1, "Calcium with kept water");
  close(freezingPoint(deicers.calcium, .25, 10), -30.9, .1, "Calcium with kept water at 25%");
  const at = (table, t) => { const i = table.findIndex(p => p[1] <= t), [a, u] = table[i - 1], [b, v] = table[i], w = a + (b - a) * (t - u) / (v - u); return 1000 * w / (1 - w); };
  [["salt", -5, 86], ["salt", -10, 164], ["salt", -13, 205], ["calcium", -5, 99], ["calcium", -10, 164], ["calcium", -20, 265], ["glycol", -5, 162], ["glycol", -10, 305], ["glycol", -20, 567]].forEach(([k, t, g]) => close(at(freezingCurves[k], t), g, 1.5, `${k} at ${t}`));
  // Extraction: the formula agrees with a stage-by-stage balance.
  for (const e of [.6, 1, 1.5, 3]) for (const n of [1, 3, 7]) {
    let a = 1, sum = 1; for (let i = 0; i < n; i++) { a *= e; sum += a; }
    close(leftBehind.counter(e, 1, n), 1 / sum, 1e-9, "Opposite directions");
    close(leftBehind.fresh(e, 1, n), (1 + e / n) ** -n, 1e-12, "Fresh portions");
  }
  close(leftBehind.counter(1.5, 1.3333, 5), .016, .001, "Five contacts");
  close(leftBehind.counter(1.5, 1.3333, 4), .032, .001, "Four contacts are not enough");
  // Glass: article the-liquid-that-never-arrived.
  [[1e-6, 178], [1e-2, 189], [1, 196], [1e4, 218]].forEach(([rate, t]) => close(glassTemperature(rate), t, .7, `Glass at ${rate} K/s`));
  close(relaxation(190), 100, 1, "Hundred seconds");
  close(relaxation(160) / 4e19, 1, .1, "Thirty kelvin lower");
  close(extraEntropy(glassTemperature(1 / 60)), 24, .3, "Entropy left over");
  close(entropyCrisis, 145, .3, "Crisis");
  for (const definition of Object.values(freezingDefinitions)) for (const plot of definition.evaluate({ kind: "water", offset: 3, pressure: 10, celsius: 20, w: 500, x: .4, percentage: 12, kept: 2, ratio: 1.5, solvent: 2, stages: 3, log: 0, t: 190, ...(definition === freezingDefinitions["keep-the-road-wet"] ? { kind: "sugar" } : {}) }).plots) {
    for (const s of plot.series) for (const [x, y] of s.points ?? []) close(Number.isFinite(x) && Number.isFinite(y) ? 0 : 1, 0, 0, "Finite plot");
  }
  return count;
}
