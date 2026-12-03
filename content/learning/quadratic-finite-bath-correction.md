---
{
  "title": "Beyond the Boltzmann factor",
  "description": "Compare exact, linear, and quadratic finite-bath predictions after normalization.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Derive a curvature correction and test it against exact probabilities."
  ],
  "prerequisites": [
    "Binomial multiplicities, Taylor expansions, and total variation distance."
  ],
  "concepts": [
    "finite-reservoir-and-canonical-ensemble",
    "thermal-equilibrium-and-temperature"
  ],
  "labs": [
    "reservoir-approximation"
  ],
  "checks": {
    "compare": [
      {
        "id": "exact-low",
        "label": "Exact probability at reduced deviation d = −2 (decimal) · Absolute tolerance 0.0005",
        "target": 0.904052,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Normalize the exact weights from all three bath occupations."
      },
      {
        "id": "exact-high",
        "label": "Exact probability at reduced deviation d = 2 (decimal or scientific notation) · Absolute tolerance 0.00001",
        "target": 0.00423302,
        "abs_tol": 0.00001,
        "rel_tol": 0,
        "feedback": "Use the bath occupation 6 minus d, and divide by the exact sum of weights."
      },
      {
        "id": "linear-tv",
        "label": "Linear approximation total variation distance (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.03367734,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Compare normalized probabilities rather than the reference-relative weights."
      },
      {
        "id": "quadratic-tv",
        "label": "Quadratic approximation total variation distance (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.00610477,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Normalize the curvature-corrected weights before computing half the summed absolute differences."
      }
    ]
  }
}
---

Bath B has 30 binary units of gap $\epsilon>0$, with reference occupation six. A has three nondegenerate levels $0,2\epsilon,4\epsilon$. Total energy is $8\epsilon$, and A's reference energy is $2\epsilon$. Write $d=(E_A-2\epsilon)/\epsilon\in\{-2,0,2\}$. The complete compatible shell is uniform.

## [derive] Derive exact and approximate weights

Find the exact weight relative to $d=0$. Then expand the leading smooth bath entropy through first and second order about six bath excitations.

### Hint: Reverse the sign of the change in B

The bath occupation is $6-d$. Use $x_B^*=6/30$ to evaluate the first and second derivatives in the bath count.

### Solution

$w_{\rm exact}(d)=\binom{30}{6-d}/\binom{30}{6}$, giving $(9.857143,1,0.04615385)$ in increasing $d$. The smooth slope is $b^*=\ln4$ and its derivative with respect to the bath count is $-1/[30(0.2)(0.8)]=-1/4.8$. Therefore

$$
\ln w_{\rm lin}=-b^*d,\qquad
\ln w_{\rm quad}=-b^*d-\frac{d^2}{9.6}.
$$

The linear weights are $(16,1,0.0625)$ and the quadratic weights are approximately $(10.547850,1,0.04120254)$. The derivatives describe the smooth entropy at the stated reference; they are not exact finite-shell increments.

## [compare] Normalize and evaluate the error

Normalize each set of weights, then compute its total variation distance from the exact law. Does the curvature correction guarantee an improvement in general?

### Hint: Normalize before taking differences

Divide by the sum of each weight set and use half the sum of absolute probability differences.

### Solution

| Reduced deviation $d$ | Exact | Linear | Quadratic |
| ---: | ---: | ---: | ---: |
| $-2$ | 0.90405160 | 0.93772894 | 0.91015637 |
| $0$ | 0.09171538 | 0.05860806 | 0.08628833 |
| $2$ | 0.00423302 | 0.00366300 | 0.00355530 |

The total variation distances are about $0.03367734$ and $0.00610477$ for the linear and quadratic models. The quadratic result is better overall in this example even though its probability at $d=2$ is worse. Higher derivatives, finite-count corrections and loss of support near the endpoints can change the comparison. A chosen reference need not equal the exact mean, and normalization removes common factors rather than curvature error. The lab illustrates smooth reservoir weights; this three-level finite system is an analytical extension.
