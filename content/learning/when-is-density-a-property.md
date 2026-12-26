---
{
  "title": "When is density a property?",
  "description": "Predict what a small window in a gas contains and decide when a density can be trusted.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Estimate the mean number of molecules in a small volume.",
    "Judge when fluctuations matter for a measurement."
  ],
  "prerequisites": [
    "The Poisson distribution and the ideal-gas law."
  ],
  "concepts": [
    "number-fluctuations"
  ],
  "labs": [
    "a-window-in-a-gas"
  ],
  "checks": {
    "mean": [
      {
        "id": "mean-count",
        "label": "Mean number in a 5 nm cube · Absolute tolerance 0.05",
        "target": 3.04,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Each molecule has about 41 cubic nanometers to itself."
      }
    ],
    "sensor": [
      {
        "id": "side-length",
        "label": "Side of the cube for one percent fluctuations (nm) · Absolute tolerance 1.0",
        "target": 74.4,
        "abs_tol": 1.0,
        "rel_tol": 0,
        "feedback": "One percent requires ten thousand molecules on average."
      }
    ]
  }
}
---

A gas is held at $298\,\mathrm K$ and $1\,\mathrm{bar}$, where each molecule has $41.1\,\mathrm{nm^3}$ to itself on average.

## [mean] Look into a small cube

Predict whether a cube with $5\,\mathrm{nm}$ sides usually contains no molecules, a few, or hundreds. Then calculate the mean number and the chance that the cube is empty.

### Solution

The cube has a volume of $125\,\mathrm{nm^3}$, so it holds $125/41.1=3.04$ molecules on average. The chance of finding none is $e^{-3.04}=4.8$ percent. The number varies by about $1.7$ from look to look.

## [sensor] Design a measurement

A sensor counts the molecules in a cube at one instant. How large must the cube be if single readings should vary by only one percent?

### Hint: Work backward from the spread

The relative spread is $1/\sqrt{\langle N\rangle}$.

### Solution

One percent requires $\langle N\rangle=10^4$ and a volume of $4.11\times10^5\,\mathrm{nm^3}$. The side is $74.4\,\mathrm{nm}$. A cube smaller than the wavelength of visible light already contains enough molecules for a fairly steady density.

## [explain] Explain it to someone else

A classmate says that a fluctuating number means the gas is not at equilibrium. Respond in a few sentences.

### Solution

Equilibrium fixes the probabilities, not the number at each instant. Molecules keep entering and leaving, and the count wanders around a steady mean with a steady spread. A system out of equilibrium would show a mean that drifts in time.
