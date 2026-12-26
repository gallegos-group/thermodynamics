import { readFileSync } from "node:fs";
import { levels, mismatch, targetPoints, targets } from "../assets/js/statistical/ladder-models.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};
const k = 1.380649e-23, h = 6.62607015e-34, avogadro = 6.02214076e23, R = k * avogadro, hck = 1.438776877;
const argon = 39.948 / avogadro / 1000;
const { exp, log, sqrt, PI } = Math;

// Every answer of the pathway "Thermodynamics from one sum", calculated here without reading the pages.
function answers() {
  const ways = Array.from({ length: 7 }, (_, q) => (q + 1) * (q + 2) / 2);
  const unit = levels([[0, 1], [1, 1]], 1);
  const oscillator = x => x * x * exp(x) / (exp(x) - 1) ** 2;
  const vibrations = [667, 667, 1333, 2349].reduce((sum, wave) => sum + oscillator(wave * hck / 298.15), 0);
  const gamma = 1 + 1 / (2.5 + vibrations);
  const wavelength = h / sqrt(2 * PI * argon * k * 298.15);
  const statesEach = k * 298.15 / 1e5 / wavelength ** 3;
  const freedom = y => log(1 + exp(-y)) + y / (1 + exp(y));
  const gain = freedom(1) - freedom(3);
  const held = (energy, t) => (2 * PI * argon) ** 1.5 * 1.29e12 ** 3 / sqrt(k * t) * exp(-energy / t);
  const half = held(1500, 120);
  const slope = 1e-3;
  const well = t => 36.39 * (1 - (1.7 ** 3 - 1) * (exp(93.3 / t) - 1));
  const mass = (3.0219 ** 2 / (2.01565 * 4.0282)) ** 1.5, turning = 59.33 * 29.91 / 44.66 ** 2;
  const zero = exp(-(2 * 1890.3 - 2179.3 - 1546.5) * hck / 298.15);
  const air = 101325 * (500e-9) ** 3 / (k * 288);
  const scale = R * 288 / (.02897 * 9.81) / 1000;
  return {
    "why-heat-runs-downhill": { "all-ways": ways.reduce((sum, w, q) => sum + w * ways[6 - q], 0), share: 60 / 3 },
    "one-weight-for-everything": { "one-kt": exp(-1), "scale-height": scale, everest: exp(-8.849 / scale) },
    "ask-the-sum": { "z-value": unit.sum, "u-value": unit.energy, "s-value": unit.entropy, "f-value": unit.free, "c-value": unit.capacity },
    "a-gas-law-without-a-gas": { "t-final": 300 * 2 ** (2 / 3), "work-in": 1.5 * R * 300 * (2 ** (2 / 3) - 1) },
    "the-price-of-one-more": { "fake-entropy": 2 * R * log(2), "states-each": statesEach / 1e6, "mu-argon": -R * .29815 * log(statesEach) },
    "listen-to-a-molecule-bend": { "theta-bend": 667 * hck, "c-bend": oscillator(667 * hck / 298.15), gamma, speed: sqrt(gamma * R * 298.15 / .0440095) },
    "an-engine-made-of-rungs": { ds: gain, "q-hot": 600 * R * gain, "w-out": 300 * R * gain },
    "the-vapor-of-a-crystal": { "p-eighty": held(1026, 80) / 1000,
      heat: R * 80 ** 2 * log(held(1026, 80 + slope) / held(1026, 80 - slope)) / (2 * slope) / 1000 },
    "one-place-to-rest": { "p-half": half / 1000, "theta-bar": 1e5 / (1e5 + half) },
    "hydrogen-swaps-a-partner": { "k-count": 4, "zero-factor": zero, "k-full": 4 * mass * turning * zero },
    "when-two-molecules-meet": { "b-room": well(298.15), boyle: 93.3 / log(1 + 1 / (1.7 ** 3 - 1)) },
    "a-crowd-splits-in-two": { tc: 8 / 27 * 409, zc: (1 / 27) * 3 / (8 / 27) },
    "why-salt-melts-ice": { kf: R * 273.15 ** 2 / 55.51 / 6010, sea: 1.1 * R * 273.15 ** 2 / 55.51 / 6010, chi: 2 },
    "what-the-average-hides": { "count-cube": air / 1e6, ripple: 100 / sqrt(air) },
    "a-sum-of-your-own": { "t-melt": 33000 / 92 }
  };
}

// The binding energy and the frequency quoted for argon follow from the Lennard-Jones pair energy,
// with neighbors at the measured distance of the cold crystal.
function argonCrystal() {
  const epsilon = 119.8, sigma = 3.405, nearest = 3.7555 / sigma, reach = 12;
  const sum = { 6: 0, 8: 0, 12: 0, 14: 0 };
  for (let x = -reach; x <= reach; x++) for (let y = -reach; y <= reach; y++) for (let z = -reach; z <= reach; z++) {
    if ((x + y + z) % 2 || !(x || y || z)) continue;
    const square = (x * x + y * y + z * z) / 2 * nearest ** 2;
    for (const power of [6, 8, 12, 14]) sum[power] += square ** (-power / 2);
  }
  const curvature = 4 * epsilon * k * (132 * sum[14] - 30 * sum[8]) / 3 / (sigma * 1e-10) ** 2;
  return { energy: -2 * epsilon * (sum[12] - sum[6]), frequency: sqrt(curvature / argon) / (2 * PI) };
}

export function runOneSumChecks() {
  let cases = 0;
  const found = answers();
  const pathway = JSON.parse(readFileSync(new URL("../content/pathways.json", import.meta.url)))["thermodynamics-from-one-sum"];
  for (const { resource } of pathway.steps) {
    const source = readFileSync(new URL(`../content/learning/${resource}.md`, import.meta.url), "utf8");
    const { checks } = JSON.parse(source.split("\n---\n")[0].slice(4));
    const list = Object.values(checks).flat();
    if (list.length !== Object.keys(found[resource]).length) throw new Error(`${resource}: a check has no calculation`);
    for (const { id, target, abs_tol } of list) {
      // A page may round its target, but only well inside the tolerance that it grants.
      close(found[resource][id], target, abs_tol / 2 + 1e-9, `${resource}, ${id}`);
      cases++;
    }
  }
  const crystal = argonCrystal();
  close(crystal.energy, 1026, 2, "Binding energy of argon");
  close(crystal.frequency / 1e12, 1.29, .01, "Frequency of argon");

  // Levels: the heat capacity is the slope of the energy, F and S are consistent, and degeneracy acts as copies.
  const list = [[0, 2], [150, 1], [420, 3]];
  for (const t of [10, 90, 400, 2000]) {
    const step = t * 1e-4, here = levels(list, t);
    close((levels(list, t + step).energy - levels(list, t - step).energy) / (2 * step), here.capacity, 1e-6, "Heat capacity");
    close(-(levels(list, t + step).free - levels(list, t - step).free) / (2 * step), here.entropy, 1e-6, "Entropy");
    close(levels([[0, 1], [0, 1], [150, 1], [420, 1], [420, 1], [420, 1]], t).free, here.free, 1e-9, "Copies of a state");
    const shifted = levels(list.map(([energy, states]) => [energy + 70, states]), t);
    close(shifted.free - here.free, 70, 1e-9, "Shifted free energy");
    close(shifted.capacity, here.capacity, 1e-9, "Shifted heat capacity");
    cases++;
  }
  for (const target of Object.values(targets)) close(mismatch(target.list, targetPoints(target)), 0, 1e-12, "A ladder matches itself");
  // The controls move in steps of 5 K, and that must be enough to match the real ladders.
  if (mismatch([[0, 2], [175, 2]], targetPoints(targets.oxide)) > .008) throw new Error("Nitric oxide cannot be matched");
  if (mismatch([[0, 5], [230, 3], [325, 1]], targetPoints(targets.oxygen)) > .008) throw new Error("Oxygen cannot be matched");
  // Warm data cannot tell a ladder of four equal steps from a single step with the same spread.
  const warm = targetPoints(targets.third);
  if (mismatch([[0, 1], [90, 1], [180, 1], [270, 1]], warm) > .008) throw new Error("Another ladder must match the warm data");
  if (mismatch([[0, 1], [90, 1], [180, 1], [270, 1]], targetPoints({ ...targets.third, temperatures: [20, 40, 60, 80, 100] })) < .05) {
    throw new Error("Cold data must tell the two ladders apart");
  }
  return { cases: cases + 5 };
}
