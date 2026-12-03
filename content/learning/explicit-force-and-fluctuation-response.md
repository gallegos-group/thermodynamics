---
{
  "title": "Can fluctuations reverse a mechanical response?",
  "description": "Separate the explicit derivative of a microscopic force from the response of equilibrium weights.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Work, heat and thermodynamic processes",
  "objectives": [
    "Derive a generalized-force response and distinguish controlled equilibrium from the stability of a mobile control."
  ],
  "prerequisites": [
    "Canonical differentiation and covariances."
  ],
  "concepts": [
    "microscopic-energy-transfer"
  ],
  "checks": {
    "evaluate": [
      {
        "id": "zero-slope-a",
        "label": "Value of a for zero force slope at the stated control (dimensionless) · Absolute tolerance 0.001",
        "target": 0.196611933,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Balance the explicit term against the positive fluctuation term."
      },
      {
        "id": "slope-small-a",
        "label": "Reduced force slope for a = 0.1 (dimensionless) · Absolute tolerance 0.001",
        "target": 0.096611933,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Combine the explicit derivative and variance terms."
      },
      {
        "id": "slope-large-a",
        "label": "Reduced force slope for a = 0.4 (dimensionless) · Absolute tolerance 0.001",
        "target": -0.203388067,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The explicit contribution is more negative here."
      },
      {
        "id": "force-small-a",
        "label": "Mean reduced force for a = 0.1 (dimensionless) · Absolute tolerance 0.001",
        "target": -0.368941421,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Average both the common and state-dependent contributions to the force."
      },
      {
        "id": "force-large-a",
        "label": "Mean reduced force for a = 0.4 (dimensionless) · Absolute tolerance 0.001",
        "target": -0.668941421,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include the common term at lambda = 1."
      }
    ]
  }
}
---

A binary unit at fixed reduced temperature $t=k_BT/E_*=1$ has reduced energies $\mathcal E_s=a\lambda^2/2+\lambda s$ for $s=0,1$, dimensionless control $\lambda$, and $a>0$. Define $y_s=-\partial_\lambda\mathcal E_s$, $Y=\langle y\rangle$, and $f=F/E_*$.

## [derive] Derive the controlled response

Find $Y$ and $\partial_\lambda Y$ at fixed $t$. Derive the explicit-force and covariance contributions by differentiating the canonical probabilities.

### Hint: Differentiate the force as well as the weights

The common offset cancels from the normalized probabilities but survives in $y_s$.

### Solution

The excited fraction is $x=[1+\exp(\lambda/t)]^{-1}$, $y_s=-a\lambda-s$ and $Y=-a\lambda-x$. Since $\partial_\lambda p_s=p_s(y_s-Y)/t$, averaging the derivative of the force yields

$$
\partial_\lambda Y=\langle\partial_\lambda y\rangle+\frac{\operatorname{Var}(y)}{t}
=-a+\frac{x(1-x)}{t}.
$$

## [evaluate] Evaluate both contributions

At $\lambda=t=1$, find the force, both contributions to the slope, and $f''$ at $a=0.1$ and $0.4$. Find $a$ for which the force slope vanishes.

### Hint: Relate the free energy and force

At fixed $t$, $f'=-Y$. The covariance term is the same for both $a$ values at these controls.

### Solution

$x\approx0.268941421$ and $\operatorname{Var}(y)/t\approx0.196611933$. The explicit slope terms are $-0.1$ and $-0.4$.

| $a$ | $Y$ | $\partial_\lambda Y$ | $f''$ |
| ---: | ---: | ---: | ---: |
| 0.1 | −0.368941421 | 0.096611933 | −0.096611933 |
| 0.4 | −0.668941421 | −0.203388067 | 0.203388067 |

The slope vanishes for $a\approx0.196611933$.

## [stability] Interpret a positive force slope

Does a positive slope make the equilibrium canonical probabilities invalid? What changes if the control can move?

### Hint: Decide what is fixed in the equilibrium calculation

A prescribed setting and a mechanical degree of freedom have different equilibrium conditions.

### Solution

The canonical probabilities are well defined at imposed $\lambda$ regardless of its response slope. For a mobile control the complete apparatus energy, couplings and constraints determine its stationary points and stability. The unit's $f''$ at a point where the total force need not vanish does not settle that question.
