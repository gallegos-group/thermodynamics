import assert from "node:assert/strict";
import topics from "../content/self-check.json" with { type: "json" };
import { advise, judge } from "../assets/js/self-check.js";

function crossing(f, low, high) {
  for (let step = 0; step < 60; step++) {
    const middle = (low + high) / 2;
    if (f(low) * f(middle) <= 0) high = middle;
    else low = middle;
  }
  return low;
}

// The best x on a fine grid, found without calculus.
function best(f, low, high) {
  let winner = low;
  for (let x = low; x <= high; x += 1e-4) if (f(x) > f(winner)) winner = x;
  return winner;
}

function area(f, low, high, steps = 20000) {
  const width = (high - low) / steps;
  let sum = 0;
  for (let step = 0; step < steps; step++) sum += f(low + (step + .5) * width) * width;
  return sum;
}

function chance(sides, throws, wanted) {
  let hits = 0;
  for (let code = 0; code < sides ** throws; code++) {
    const faces = Array.from({ length: throws }, (_, index) => Math.floor(code / sides ** index) % sides);
    hits += wanted(faces);
  }
  return hits / sides ** throws;
}

const AVOGADRO = 6.02214076e23;
const NUMBERS = {
  "ln-20": Math.log(20),
  "doublings": Math.log2(1e6),
  "peak": best(x => x * Math.exp(-x), .1, 5),
  "valley": best(x => -(x * x + 16 / x), .1, 5),
  "spring": area(x => 10 * x / .4, 0, .4),
  "one-over-x": area(x => 1 / x, 2, 6),
  "partial": (2.001 ** 2 * 3 - 1.999 ** 2 * 3) / .002,
  "quotient": 100 * (1.02 / 1.03 - 1),
  "two-of-three": chance(2, 3, faces => faces.filter(Boolean).length === 2),
  "average": .7 * 0 + .2 * 10 + .1 * 20,
  "at-least-one": chance(6, 2, faces => faces.includes(5)),
  "fixed-point": crossing(x => Math.exp(-x) - x, 0, 1),
  "fixed-point-again": crossing(x => x + Math.log(x) - 3, 1, 3),
  "liter-bar": 1e-3 * 1e5,
  "car": .5 * 1000 * (36000 / 3600) ** 2 / 1000,
  "water-molecules": 36 / 18.015 * AVOGADRO,
  "mole-fraction": (4 / 2) / (4 / 2 + 32 / 32),
  "heated-tank": 3 * (127 + 273.15) / (27 + 273.15),
  "ideal-pressure": 8.314 * 300 / 5e-3 / 1e5,
  "falling-ball": Math.sqrt(2 * 9.81 * 5),
  "piston": 2e5 * .01 * .1,
  "dilution": crossing(water => 10 / (100 + water) - .04, 0, 1000),
  "leftover": 2 - 3 / 2,
  "ammonia-moles": .6 + (3 - 3 * .4) + 2 * .4,
};
const CHOICES = {
  "same-fraction": "It again falls to $37\\%$ of its value.",
  "water-level": "It rises, more and more slowly.",
  "ratio": "They are equal.",
  "percent": "It grows by about $1\\%$.",
  "log-plot": "$y=Ae^{-2x}$",
  "energy-units": "pressure × volume",
  "most-molecules": "Hydrogen, $\\mathrm{H_2}$",
  "equal-tanks": "Both hold the same number.",
  "sliding-book": "It is the same, and now belongs to the disordered motion of many molecules.",
  "energy-valley": "They pull each other together.",
  "boiling-breaks": "The attraction between neighboring molecules.",
  "ethane-methanol": "Methanol molecules form hydrogen bonds with each other.",
};

export function runSelfChecks() {
  let cases = 0;
  for (const question of topics.flatMap(topic => [...topic.first, ...topic.again])) {
    if (question.choices) {
      assert.equal(question.choices[question.answer], CHOICES[question.id], question.id);
    } else {
      assert.ok(question.id in NUMBERS, `${question.id} has no independent calculation`);
      const rule = { target: question.target, absTol: question.abs_tol, relTol: question.rel_tol };
      assert.equal(judge(String(NUMBERS[question.id]), rule), "correct", question.id);
    }
    cases++;
  }
  // Common wrong turns must not pass.
  const rules = Object.fromEntries(topics.flatMap(topic => [...topic.first, ...topic.again])
    .filter(question => !question.choices)
    .map(question => [question.id, { target: question.target, absTol: question.abs_tol, relTol: question.rel_tol }]));
  for (const [id, wrong] of [["spring", "4"], ["average", "10"], ["at-least-one", "0.333"], ["heated-tank", "14.1"],
    ["mole-fraction", "0.11"], ["water-molecules", "6.02e23"], ["quotient", "1"], ["car", "648"], ["dilution", "250"]]) {
    assert.equal(judge(wrong, rules[id]), "incorrect", id);
    cases++;
  }
  assert.equal(judge(" ", rules.spring), "open");
  assert.equal(judge("two", rules.spring), "invalid");
  const sure = { verdict: "correct", sure: true };
  const guess = { verdict: "correct", sure: false };
  const wrong = { verdict: "incorrect", sure: true };
  assert.equal(advise([sure, sure]), "ready");
  assert.equal(advise([sure, guess]), "refresh");
  assert.equal(advise([sure, wrong]), "refresh");
  assert.equal(advise([wrong, { verdict: "open", sure: true }]), "begin");
  return { cases: cases + 6 };
}
