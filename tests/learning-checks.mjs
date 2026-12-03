import assert from "node:assert/strict";
import { checkNumber } from "../assets/js/workbook.js";

const cases = [
  ["+1.73", 1.73, .02, 0, "correct"],
  [" -4.5e-2 ", -.045, .0001, 0, "correct"],
  ["0", 0, 0, 0, "correct"],
  ["-0.0", 0, 0, 0, "correct"],
  ["1e-9", 0, 0, 1, "incorrect"],
  [".5", .5, 0, 0, "correct"],
  ["1.", 1, 0, 0, "correct"],
  ["1.125", 1, .125, 0, "correct"],
  ["1.12501", 1, .125, 0, "incorrect"],
  ["11", 10, .25, .1, "correct"],
  ["11.01", 10, .25, .1, "incorrect"],
  ["9.5", 10, .5, .01, "correct"],
  ["-1.5e308", 1.5e308, 0, 1.5, "incorrect"],
  ["-1.5e308", 1.5e308, 0, 2, "correct"],
  ...["", " ", "Infinity", "-Infinity", "NaN", "1e999", "2 kJ", "1,000", "0x10", "1e", "--1"]
    .map(raw => [raw, 0, 0, 0, "invalid"]),
];
for (const [raw, target, absolute, relative, expected] of cases) {
  assert.equal(checkNumber(raw, target, absolute, relative), expected, JSON.stringify(raw));
}
console.info("Numerical feedback:", cases.length, "cases passed");
