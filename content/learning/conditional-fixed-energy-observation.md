---
{
  "title": "Learning from a partial observation",
  "description": "Use conditional counts to explain statistical dependence in a fixed-energy shell.",
  "format": "problem",
  "level": "foundational",
  "audience": "shared",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Calculate conditional probabilities and explain negative covariance without interaction energy."
  ],
  "prerequisites": [
    "Conditional probability and covariance of binary indicators."
  ],
  "concepts": [
    "energy-and-statistical-equilibrium",
    "statistical-equilibrium-foundations"
  ],
  "labs": [
    "energy-constraints"
  ],
  "checks": {
    "condition": [
      {
        "id": "posterior-count",
        "label": "Number of strings after the observation (count)",
        "target": 10,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Allocate the remaining excitations among the five unobserved labels."
      },
      {
        "id": "prior",
        "label": "Prior excitation probability of unit 2 (decimal)",
        "target": 0.5,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Before observing unit 1, all six labels are equivalent."
      },
      {
        "id": "posterior",
        "label": "Conditional excitation probability of unit 2 (decimal)",
        "target": 0.4,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the excitation fraction of the five unobserved units."
      }
    ],
    "covariance": [
      {
        "id": "joint",
        "label": "Joint excitation probability of units 1 and 2 (decimal)",
        "target": 0.2,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Multiply the probability of observing unit 1 excited by the probability of unit 2 being excited conditional on that observation."
      },
      {
        "id": "indicator-covariance",
        "label": "Covariance of the indicators (dimensionless)",
        "target": -0.05,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the product of the original marginal means from the joint probability."
      }
    ]
  }
}
---

Six labeled equal-gap units share exactly three excitations. All compatible strings are equally probable. An ideal observation reveals that unit 1 is excited and leaves the microstate unchanged.

## [condition] Update the probability

Count the strings compatible with the observation. Find $P(s_2=1)$ before and after observing unit 1.

### Hint: Remove one known label

After observing unit 1, allocate the remaining excitations among the other labels.

### Solution

The original shell has $\binom63=20$ strings. After the observation, $\binom52=10$ remain equally probable. By symmetry, the prior probability is $3/6=1/2$ and the conditional probability is $2/5$.

## [covariance] Diagnose the dependence

In the original ensemble, calculate $P(s_1=1,s_2=1)$ and $\operatorname{Cov}(s_1,s_2)$. Explain why negative covariance can occur for additive energies with no interactions.

### Hint: Express the product of indicators

The product $s_1s_2$ equals one only when both units are excited.

### Solution

The joint probability is $(1/2)(2/5)=1/5$. Both original marginal means are $1/2$, giving

$$
\operatorname{Cov}(s_1,s_2)=\mathbb E[s_1s_2]-\mathbb E[s_1]\mathbb E[s_2]
=\frac15-\frac14=-\frac1{20}.
$$

One excited unit leaves fewer excitations available to others. Fixing the total creates statistical dependence even for an additive Hamiltonian. The nonperturbing observation updates the conditional law without transferring heat or work.
