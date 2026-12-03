---
{
  "title": "Beyond the mean and variance",
  "description": "Derive the third cumulant and compare skewness under inversion and changing system size.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Interpret canonical third derivatives and distinguish symmetry from Gaussianity."
  ],
  "prerequisites": [
    "Canonical expectation derivatives, central moments, and independent sums."
  ],
  "concepts": [
    "partition-function-and-thermal-response",
    "size-and-ensemble-limits"
  ],
  "labs": [
    "partition-derivatives"
  ],
  "checks": {
    "moments": [
      {
        "id": "mean-energy",
        "label": "Total mean energy of eight units divided by epsilon (dimensionless) · Absolute tolerance 0.001",
        "target": 1.6,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Multiply the single-unit occupation by eight."
      },
      {
        "id": "variance",
        "label": "Total energy variance of eight units divided by epsilon squared (dimensionless) · Absolute tolerance 0.001",
        "target": 1.28,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Add the eight Bernoulli variances."
      },
      {
        "id": "third-cumulant",
        "label": "Total third energy cumulant divided by epsilon cubed (dimensionless) · Absolute tolerance 0.001",
        "target": 0.768,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the third central moment; the third derivative of log Z carries the opposite sign."
      },
      {
        "id": "skewness",
        "label": "Standardized skewness for eight units (dimensionless) · Absolute tolerance 0.001",
        "target": 0.53033,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide the third central moment by the variance to the power three halves."
      }
    ],
    "inversion": [
      {
        "id": "inverted-skewness",
        "label": "Standardized skewness at negative b for eight units (dimensionless) · Absolute tolerance 0.001",
        "target": -0.53033,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Reflecting the distribution reverses odd central moments."
      },
      {
        "id": "large-skewness",
        "label": "Standardized skewness for 800 units at positive b (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.053033,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Independent cumulants add before standardization."
      }
    ]
  }
}
---

Eight independent binary units of gap $\epsilon$ have $b=\beta\epsilon=\ln4$. Write $e=E/\epsilon$, $u=\langle e\rangle$, $v=\operatorname{Var}(e)$, and $\kappa_3=\langle(e-u)^3\rangle$.

## [derivation] Relate derivatives to cumulants

Derive the first three derivatives of $\ln Z$ in $b$, including the sign of the third derivative.

### Hint: Differentiate normalized weights

For a fixed observable $A$, $\partial_b\langle A\rangle=-\operatorname{Cov}(A,e)$. Apply this rule to both terms of the variance.

### Solution

$\partial_b\ln Z=-u$ and $\partial_b^2\ln Z=v$. Differentiating $\langle e^2\rangle-u^2$ yields

$$
\partial_b^3\ln Z=-\langle e^3\rangle+u\langle e^2\rangle+2uv
=-\langle(e-u)^3\rangle=-\kappa_3.
$$

## [moments] Evaluate central moments

Find $u$, $v$, $\kappa_3$ and the standardized skewness for the eight units.

### Hint: Sum cumulants before standardizing

For one Bernoulli unit the variance is $p(1-p)$ and the third central moment is $p(1-p)(1-2p)$.

### Solution

$p=1/(1+e^b)=0.2$. Therefore $u=8p=1.6$, $v=8p(1-p)=1.28$, and $\kappa_3=8p(1-p)(1-2p)=0.768$. The ratio $\gamma_1=\kappa_3/v^{3/2}$ is approximately $0.530330$.

## [inversion] Compare inversion and larger size

Find variance and skewness at $b=-\ln4$. Then compare skewness at $b=\ln4$ for 800 units. Give a counterexample to identifying zero skewness with a Gaussian distribution.

### Hint: Reflect the excitation count

Changing $p$ to $1-p$ reflects the count about $N/2$. For changing size, compare the powers of $N$ in the skewness ratio.

### Solution

At negative $b$ the occupation is $0.8$. The variance remains $1.28$ and the skewness flips to $-0.530330$. For 800 at the original $b$, skewness is $0.0530330$ since $\gamma_1$ scales as $1/\sqrt{N}$. Independent bounded units at fixed interior probability obey the central limit theorem for standardized fluctuations. Zero skewness alone cannot establish that result or Gaussianity. A single fair unit at $b=0$ has zero skewness but has only two point masses. The derivatives here are with respect to $b$ and do not substitute an infinite $T$ into a temperature derivative.
