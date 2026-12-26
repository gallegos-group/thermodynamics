import { bestKnobs, boilingLiquids, carnotHeating, hemoglobin, hydrogenHeat, instruments, measure, methaneZ, miss, mixedTemperature, mixturePressure, osmotic, pairs, pump, saltCoefficient, saturation, solutes, splitShare, sweep, vanDerWaalsZ, wander } from "../assets/js/statistical/bench-models.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};
const check = (condition, message) => { if (!condition) throw new Error(message); };
function seeded(seed) {
  return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}

// Readings with noise for each listed choice of settings, along the whole range.
function campaign(name, choices, random) {
  const instrument = instruments[name], base = Object.fromEntries(instrument.settings.map(item => [item.key, item.value]));
  return choices.flatMap(choice => [0, 1, 2].flatMap(() => sweep(instrument, { ...base, ...choice }, 12))).map(settings => measure(instrument, settings, random));
}

export function runBenchChecks() {
  let cases = 0;
  const near = (...values) => { close(...values); cases++; };
  // Reference values that were not used to build the models.
  near(mixedTemperature(200, .385), (77 * 100 + 836 * 20) / 913, 1e-9, "Energy balance of copper in water");
  // Hydrogen from its ideal-gas reference heat capacity, CoolProp 8.1.0.
  for (const [t, value] of [[60, 1.518], [100, 1.715], [150, 2.053], [200, 2.281], [300, 2.47], [500, 2.519]]) near(hydrogenHeat(t), value, .02, `Hydrogen at ${t} K`);
  // Normal boiling temperatures in K.
  for (const [name, t] of [["water", 373.12], ["ethanol", 351.57], ["benzene", 353.22], ["pentane", 309.21]]) near(saturation(boilingLiquids[name], t), 101.325, .5, `Boiling of ${name}`);
  // Methane: ideal when thin and hot, and the residual of the van der Waals equation is zero.
  check(Object.values(methaneZ).every(row => row.length === 40), "Methane table covers 10 to 400 bar");
  for (const [t, p, a, b] of [[300, 100, 1.8, .035], [200, 40, 2.3, .043], [600, 400, 1.4, .036]]) {
    const z = vanDerWaalsZ(t, p, a, b), v = z * .08314462618 * t / p;
    near((p + a / v ** 2) * (v - b), .08314462618 * t, 1e-9, "Van der Waals equation");
  }
  near(vanDerWaalsZ(300, 1e-6, 1.8, .035), 1, 1e-8, "Thin gas");
  // NaCl osmotic coefficients at 25 °C, tabulated by Robinson and Stokes.
  near(saltCoefficient(.1), .932, .002, "Salt at 0.1 mol/kg"); near(saltCoefficient(.3), .922, .003, "Salt at 0.3 mol/kg");
  near(osmotic(solutes.glucose, 18.016), 2.479, .001, "0.1 mol/L pulls with 0.1 RT");
  // Reaction, protein, machine, and spheres.
  for (const [t, p] of [[300, 1], [350, .1]]) {
    const share = splitShare(t, p, 57.2, 175.8);
    near(Math.log(4 * share ** 2 * p / (1 - share ** 2)), 175.8 / 8.314462618 - 57200 / (8.314462618 * t), 1e-9, "Equilibrium constant");
  }
  near(hemoglobin(26.8), .5, .001, "Half filling"); check(hemoglobin(100) > .95 && hemoglobin(.01) < .001, "Ends of the hemoglobin curve");
  near(carnotHeating(35, 5), 10.27, .01, "Limit of a heat pump"); check(pump(35, 5, .55, 5) < carnotHeating(35, 5), "The machine stays below the limit");
  near(wander(.5, 60), 102.8, .3, "Wandering in a minute");
  const { friends } = pairs, valley = Array.from({ length: 101 }, (_, i) => mixturePressure(friends, i / 100));
  near(valley.indexOf(Math.min(...valley)) / 100, .4, .03, "Lowest pressure of acetone and chloroform");

  // Each story: the explanation that the stop leads to agrees with noisy readings, its rivals do not, and its knobs mean something.
  const stories = [
    ["bench-shaken-box", [{}], [0, 1], 2, { c: [50, 2.5] }],
    ["bench-hot-metal", ["aluminum", "iron", "copper", "lead"].map(sample => ({ sample })), [0], 1, { c: [24.9, 1.5] }],
    ["bench-warm-and-pull", [{ sample: "rubber" }], [0, 1], 2, { bonds: [.525, .5], chains: [9.92, 1.5] }],
    ["bench-gas-thermometer", ["helium", "nitrogen"].flatMap(gas => ["40", "80", "120"].map(fill => ({ gas, fill }))), [0], 1, { zero: [-273.15, 6] }],
    ["bench-heated-gas", [{ gas: "nitrogen" }], [0], 1, { shares: [5, .1], step: [3350, 250] }],
    ["bench-squeezed-methane", [{ temperature: "400" }], [0, 1], 2, { a: [1.64, .15], b: [.0356, .002] }],
    ["bench-closed-kettle", [{ liquid: "water" }], [0], 1, { heat: [42.6, 1.5], boil: [373, 1.5] }],
    ["bench-two-liquids", [{ pair: "friends" }], [0], 1, { chi: [-.95, .08] }],
    ["bench-osmometer", ["sugar", "glucose", "protein"].map(solute => ({ solute })), [0], 2, { k: [24.8, .7] }],
    ["bench-brown-gas", ["0.1", "0.3", "1"].map(pressure => ({ pressure })), [0, 1], 2, { heat: [57.2, 4], freedom: [175.8, 12] }],
    ["bench-oxygen-carriers", [{ protein: "blood" }], [0, 1, 2], 3, { half: [26.8, .6], n: [2.63, .15] }],
    ["bench-oxygen-carriers", [{ protein: "muscle" }], [0, 2], 1, { half: [2.8, .3] }],
    ["bench-winter-heat-pump", [{ inside: "35" }, { inside: "55" }], [0, 1, 2], 3, { quality: [.55, .05], gap: [5, 1.5] }],
    ["bench-restless-grains", ["0.25", "0.5", "1"].map(radius => ({ radius })), [0, 1], 2, { k: [1.381, .09] }]
  ];
  for (const [name, choices, rivals, answer, expected] of stories) for (const seed of [11, 2026]) {
    const instrument = instruments[name], readings = campaign(name, choices, seeded(seed));
    const score = index => miss(instrument, instrument.models[index], bestKnobs(instrument, instrument.models[index], readings), readings);
    const knobs = bestKnobs(instrument, instrument.models[answer], readings), best = score(answer);
    check(best < 2.2, `${name}: the answer misses by ${best}`);
    for (const rival of rivals) check(score(rival) > 1.8 * best, `${name}: rival ${rival} is not excluded, ${score(rival)} against ${best}`);
    for (const [key, [value, tolerance]] of Object.entries(expected)) near(knobs[key], value, tolerance, `${name}, ${key}`);
  }
  // Settings of a sweep stay on the steps of the control.
  for (const [name, instrument] of Object.entries(instruments)) {
    const { key, min, max, step } = instrument.settings.find(item => item.key === instrument.sweep);
    for (const settings of sweep(instrument, Object.fromEntries(instrument.settings.map(item => [item.key, item.value])))) {
      const place = (settings[key] - min) / step;
      check(settings[key] >= min && settings[key] <= max && Math.abs(place - Math.round(place)) < 1e-6 && Number.isFinite(measure(instrument, settings).reading), `${name}: reading at ${settings[key]}`);
    }
    cases++;
  }
  return cases;
}
