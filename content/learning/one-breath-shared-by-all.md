---
{
  "title": "One breath, shared by all",
  "description": "A thought experiment about how many molecules there are.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Estimate large numbers from simple data.",
    "Use the Poisson law for rare events."
  ],
  "prerequisites": [
    "Counting independent choices."
  ],
  "concepts": [
    "counting-and-fluctuations",
    "number-fluctuations"
  ],
  "labs": [
    "a-window-in-a-gas"
  ],
  "checks": {
    "share": [
      {
        "id": "count",
        "label": "Expected molecules in one new breath · Absolute tolerance 0.15",
        "target": 1.4,
        "abs_tol": 0.15,
        "rel_tol": 0,
        "feedback": "Multiply the molecules in a breath by the share of the atmosphere that they make up."
      }
    ]
  }
}
---

Somebody who lived long ago breathed out half a liter of air. Since then the winds have stirred it into the whole atmosphere. You breathe in half a liter. Does it contain a molecule from that breath?

## [guess] Decide first

Write down "surely", "perhaps", or "never", and a reason.

### Solution

There is no wrong answer here. Most people find "never" natural, because the atmosphere is so large. The surprise is that a breath contains just as absurd a number of molecules.

## [weigh] Weigh the atmosphere

You do not need to know its volume. Pressure is the weight of the air above each square meter. The surface of the Earth is $5.1\times10^{14}\,\mathrm{m^2}$. How many molecules are there?

### Hint: From weight to number

The mass over a square meter is $P/g$. The molar mass of air is $0.029\,\mathrm{kg/mol}$.

### Solution

$1.013\times10^5\times5.1\times10^{14}/9.81=5.3\times10^{18}\,\mathrm{kg}$. This is $1.8\times10^{20}\,\mathrm{mol}$, or about $1.1\times10^{44}$ molecules.

## [share] One new breath

Half a liter at $1\,\mathrm{atm}$ and $298\,\mathrm K$ holds $1.2\times10^{22}$ molecules. How many of the old ones do you expect to inhale?

### Solution

$(1.2\times10^{22})^2/(1.1\times10^{44})\approx1.4$.

## [none] The chance of none

What is the probability that this breath contains none of them? Which law of the book did you use, and which assumption?

### Solution

Each old molecule independently chooses a place, so the number follows a Poisson law: $e^{-1.4}\approx0.25$. We assumed perfect stirring and that the molecules still exist. Oxygen is used and made again by living things, and nitrogen mostly survives.

## [meaning] What did you learn?

Give a sentence that connects this result with the fact that thermodynamics works so well.

### Solution

A handful of matter contains so many molecules that averages are practically certain, and even one part in $10^{22}$ is still a countable number.
