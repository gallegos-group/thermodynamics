---
{
  "title": "Which direction does energy flow?",
  "description": "Compare a smooth entropy preference with an exact change in allocation weight.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Use reduced inverse temperatures and discrete allocation ratios to analyze contact."
  ],
  "prerequisites": [
    "Binary entropy slopes and fixed-excitation multiplicities."
  ],
  "concepts": [
    "thermal-equilibrium-and-temperature",
    "energy-and-statistical-equilibrium"
  ],
  "labs": [
    "thermal-contact",
    "negative-temperature"
  ],
  "checks": {
    "slopes": [
      {
        "id": "slope-a",
        "label": "Smooth inverse temperature of A times the gap (dimensionless)",
        "target": 1.0986122886681098,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the unexcited-to-excited fraction ratio in A."
      },
      {
        "id": "slope-b",
        "label": "Smooth inverse temperature of B times the gap (dimensionless)",
        "target": -1.3862943611198906,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "B has more excited than unexcited units, which fixes the slope's sign."
      }
    ],
    "transfer": [
      {
        "id": "exact-ratio",
        "label": "Allocation probability after transfer divided by probability before transfer (dimensionless)",
        "target": 8,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Multiply the exact multiplicity ratio for A gaining one excitation by the ratio for B losing one."
      },
      {
        "id": "exact-change",
        "label": "Exact allocation entropy change divided by the Boltzmann constant (dimensionless)",
        "target": 2.0794415416798357,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Take the natural logarithm of the ratio of discrete allocation weights."
      }
    ]
  }
}
---

Systems A and B each have 20 labeled units and a common positive gap $\epsilon$. They begin with $n_A=5$ and $n_B=16$. Put them in weak energy-exchanging contact with additive energy, no external work, and no other restriction. Use uniform weighting of the combined energy shell for the allocation probabilities.

## [slopes] Predict the smooth preference

Calculate the leading reduced inverse temperatures $\epsilon\beta_A$ and $\epsilon\beta_B$. Which transfer direction increases the smooth entropy locally? Explain the sense in which a negative-temperature preparation is hotter here.

### Hint: Add the entropy changes

A gain $\delta E$ in A is a loss of $\delta E$ in B. Use each system's slope with its signed change.

### Solution

The fractions are $x_A=1/4$ and $x_B=4/5$. With $\epsilon\beta=\ln[(1-x)/x]$, A gives $\ln3\approx1.098612$ and B gives $\ln(1/4)\approx-1.386294$. A gain $\delta E>0$ in A increases entropy to first order by $k_B(\beta_A-\beta_B)\delta E$. Thus energy transfer from B to A is locally favored. The bounded spectrum supports an inverted population with negative slope. The smaller inverse temperature favors giving up energy in contact with the larger one.

## [transfer] Compare the exact one-excitation transfer

Find the ratio of the allocation probabilities at $(6,15)$ and $(5,16)$ and the exact change in allocation entropy. Compare with the smooth slope estimate over one gap. Does the ratio specify any microscopic transfer probability?

### Hint: Use one forward ratio and one backward ratio

Normalize each changed subsystem multiplicity by its value before the transfer.

### Solution

The exact ratio is

$$
\frac{P(6,15)}{P(5,16)}=\frac{20-5}{5+1}\frac{16}{20-16+1}=8.
$$

The exact change is $\Delta S/k_B=\ln8\approx2.079442$; the smooth one-gap estimate gives $\ln12\approx2.484907$. A finite step samples more than the initial slope. Random transfers can run either way in an exchange dynamics. The equilibrium multiplicity ratio alone supplies neither a microscopic transition probability nor its reverse ratio without assumptions about the update rule.
