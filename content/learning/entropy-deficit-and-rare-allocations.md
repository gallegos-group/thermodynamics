---
{
  "title": "Can an isolated system fluctuate toward lower entropy?",
  "description": "Distinguish relative allocation probability, absolute probability, and trial statistics.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Use an entropy deficit to compare weights without interpreting it as a rate."
  ],
  "prerequisites": [
    "Binomial coefficients, natural logarithms, and independent trials."
  ],
  "concepts": [
    "logarithmic-multiplicity-and-entropy",
    "entropy-and-statistical-irreversibility"
  ],
  "labs": [
    "entropy-probability-ratio",
    "macroscopic-reversal"
  ],
  "checks": {
    "weights": [
      {
        "id": "entropy-deficit",
        "label": "Allocation II entropy minus allocation I entropy, divided by the Boltzmann constant (dimensionless)",
        "target": -13.759534484883936,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Take the logarithm of the ratio of their multiplicities, with allocation II in the numerator."
      },
      {
        "id": "relative-probability",
        "label": "Probability of II divided by probability of I (decimal or scientific notation)",
        "target": 0.0000010575723789845308,
        "abs_tol": 1e-9,
        "rel_tol": 0,
        "feedback": "Normalize the weight of allocation II by the weight of I."
      },
      {
        "id": "absolute-probability",
        "label": "Absolute probability of allocation II (decimal or scientific notation)",
        "target": 2.6188544832448686e-7,
        "abs_tol": 3e-10,
        "rel_tol": 0,
        "feedback": "Normalize the weight of allocation II by the count of all accessible states."
      }
    ],
    "trials": [
      {
        "id": "expected-count",
        "label": "Expected occurrences in one million independent preparations (count)",
        "target": 0.26188544832448685,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Multiply the absolute probability by the number of independent preparations."
      },
      {
        "id": "at-least-one",
        "label": "Probability of at least one occurrence (decimal)",
        "target": 0.23040084885743936,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the chance of zero occurrences from one."
      }
    ]
  }
}
---

A and B each have 20 labeled binary units with the same positive gap. The isolated system shares 20 excitations and is uniform on the full accessible shell. Allocation I has $k=10$ excitations in A. Allocation II has $k=2$.

## [weights] Compare the allocation and shell weights

Calculate both multiplicities, the allocation entropy difference $S_{\rm II}-S_{\rm I}$, the probability ratio $P({\rm II})/P({\rm I})$, and the absolute probability $P({\rm II})$.

### Hint: Use two different denominators

For a relative probability, compare the counts for the two allocations. For an absolute probability, count all configurations on the shell.

### Solution

The allocation count is $\binom{20}{k}\binom{20}{20-k}$. Thus $\Omega_{\rm I}=184756^2=34134779536$ and $\Omega_{\rm II}=190^2=36100$. Consequently

$$
\frac{S_{\rm II}-S_{\rm I}}{k_B}=\ln\frac{\Omega_{\rm II}}{\Omega_{\rm I}}\approx-13.7595345,
\qquad
\frac{P({\rm II})}{P({\rm I})}\approx1.05757238\times10^{-6}.
$$

The absolute probability is $p=36100/\binom{40}{20}\approx2.61885448\times10^{-7}$.

## [trials] Predict rare observations and interpret them

For one million independent equilibrium preparations, find the expected number of occurrences and the probability of at least one. Would seeing II violate the statistical second law? Could the probability ratio give the chance of going from I to II in one attempted swap?

### Hint: Start with the probability of no events

Independence applies to the stated preparations. It need not hold for successive configurations in an exchange trajectory.

### Solution

For $M=10^6$ the expected count is $Mp\approx0.26188545$. The chance of at least one event is

$$
1-(1-p)^M=1-\exp[M\ln(1-p)]\approx0.2304.
$$

For numerical evaluation, use a stable log-one-plus calculation for $\ln(1-p)$ and a stable exponential-minus-one calculation for the subtraction. The equilibrium weight ratio contains no kinetic information. A single-excitation swap cannot change $k$ by eight in one attempt. Observing II is a permitted rare allocation fluctuation. The full shell and the equilibrium ensemble Gibbs entropy stay fixed even when the allocation entropy of a sampled macrostate is lower.
