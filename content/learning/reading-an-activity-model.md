---
{
  "title": "Reading an activity model",
  "description": "Use dilute limits to predict which substance escapes and what a model may claim.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Interpret activity coefficients at infinite dilution.",
    "Recognize the limits of fitted models."
  ],
  "prerequisites": [
    "Local composition models."
  ],
  "concepts": [
    "local-composition",
    "activity-models"
  ],
  "labs": [
    "three-models-one-solution"
  ],
  "checks": {
    "volatility": [
      {
        "id": "alpha",
        "label": "Relative volatility of a trace of the solvent · Absolute tolerance 1",
        "target": 30,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "Multiply the ratio of vapor pressures by the activity coefficient."
      }
    ]
  }
}
---

A trace of an organic solvent contaminates water. Its activity coefficient at infinite dilution is $100$. At the operating temperature its vapor pressure is $0.3$ times that of water.

## [volatility] Can it be stripped?

Calculate the ratio of volatilities of solvent to water. A colleague says that a substance less volatile than water cannot be removed by boiling. Reply.

### Solution

$100\times0.3=30$. The pure solvent is less volatile, but in water it is so uncomfortable that it leaves thirty times more easily than water does. Boiling off a small part of the water removes most of the solvent.

## [layers] What if there is more of it?

Estimate the mole fraction at which the solvent would form its own liquid layer.

### Solution

The layer forms when $\gamma x\approx1$, since the solvent then has the chemical potential of the nearly pure liquid. That gives $x\approx0.01$. A large activity coefficient and a low solubility are the same fact.

## [trust] Judge the software

A simulator with the Wilson equation shows one liquid phase at $x=0.2$. Do you believe it?

### Solution

No. The Wilson equation cannot produce two liquids for any parameters, so its answer contains no information about this question. Use NRTL or UNIQUAC with parameters that reproduce the measured solubilities.
