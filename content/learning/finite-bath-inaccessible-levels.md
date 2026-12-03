---
{
  "title": "When the reservoir approximation predicts impossible states",
  "description": "Find the exact support of a small-bath marginal and compare it with a canonical approximation.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Distinguish a bath multiplicity per specified microstate from a subsystem level weight."
  ],
  "prerequisites": [
    "Binomial counting and normalized discrete probabilities."
  ],
  "concepts": [
    "finite-reservoir-and-canonical-ensemble",
    "energy-and-statistical-equilibrium"
  ],
  "labs": [
    "finite-environment"
  ],
  "checks": {
    "exact": [
      {
        "id": "shell-size",
        "label": "Full composite shell multiplicity (count) · Exact",
        "target": 14,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Multiply by subsystem degeneracy only when summing across subsystem microstates."
      },
      {
        "id": "probability-zero",
        "label": "Total probability of the level at energy zero (decimal) · Absolute tolerance 0.001",
        "target": 0.42857142857142855,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Normalize the ground-level weight by the complete shell count."
      },
      {
        "id": "probability-one",
        "label": "Total probability of the level at energy epsilon (decimal) · Absolute tolerance 0.001",
        "target": 0.5714285714285714,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Sum the weights of the two microstates at this energy."
      },
      {
        "id": "probability-three",
        "label": "Total probability of the level at energy 3 epsilon (decimal) · Exact",
        "target": 0,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Check whether the bath can supply a compatible energy when the subsystem occupies this level."
      }
    ],
    "approximation": [
      {
        "id": "level-tv",
        "label": "Level total variation distance (dimensionless) · Absolute tolerance 0.001",
        "target": 0.25,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Sum absolute differences of the normalized level probabilities and halve the result."
      }
    ]
  }
}
---

A has levels $0,\epsilon,3\epsilon$ with degeneracies $1,2,1$. Bath B has four independent binary units with gap $\epsilon>0$. The weakly coupled isolated system is uniform on the complete shell of energy $2\epsilon$.

## [exact] Determine the finite-bath support

For a specified A microstate at each level, count the compatible B configurations. Find the full shell count, then the exact level and microscopic probabilities of A.

### Hint: Subtract A's energy before counting the bath

At A energy $j\epsilon$, B must have $2-j$ excitations. A count outside the allowed range gives zero configurations.

### Solution

| A energy | Bath count per A microstate | A level weight | A level probability |
| --- | ---: | ---: | ---: |
| $0$ | 6 | 6 | $3/7$ |
| $\epsilon$ | 4 | 8 | $4/7$ |
| $3\epsilon$ | 0 | 0 | $0$ |

Thus the shell has 14 states. In order of increasing energy the four A microstate probabilities are $3/7,2/7,2/7,0$.

## [approximation] Compare a canonical approximation

Use the smooth bath entropy slope at the reference energy $E_B^*=2\epsilon$. Compare canonical and exact level probabilities and find the total variation distance, half the sum of absolute probability differences. What condition besides a nearly constant entropy slope is needed for the reservoir approximation?

### Hint: Distinguish weights within the support from the support itself

The bath reference is half-filled. Check what bath energy the highest A level would require.

### Solution

The leading smooth slope has $\epsilon\beta^*=\ln[(1-1/2)/(1/2)]=0$. The canonical model then gives microscopic probabilities $1/4$ and level probabilities $(1/4,1/2,1/4)$. The total variation is $\bigl(|3/7-1/4|+|4/7-1/2|+|0-1/4|\bigr)/2=1/4$.

The top A level would require bath energy $-\epsilon$, which is impossible. The approximation needs both negligible canonical weight outside the exact support and sufficiently small weight errors within it. Restricting support alone does not generally restore the remaining relative weights. The slope at the reference is a smooth estimate and not a unique derivative of the four-unit shell. The linked lab illustrates support constraints in its equal-gap model.
