---
{
  "title": "What happens when we neglect correlations?",
  "description": "Compare exact finite-pair equilibrium with global minima over independent trial spins.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Information and variational principles",
  "objectives": [
    "Derive a restricted variational bound and identify artificial symmetry breaking."
  ],
  "prerequisites": [
    "Canonical Gibbs weights, concavity, and one-variable minimization."
  ],
  "concepts": [
    "information-and-correlated-fluctuations",
    "helmholtz-variational-equilibrium"
  ],
  "labs": [
    "free-energy-landscape"
  ],
  "checks": {
    "compute": [
      {
        "id": "exact-low",
        "label": "Exact total pair βF at K = 0.8 (dimensionless) · Absolute tolerance 0.001",
        "target": -1.677047921,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include both aligned and both anti-aligned states in Z."
      },
      {
        "id": "gap-low",
        "label": "Optimal product βF minus exact pair βF at K = 0.8 (dimensionless) · Absolute tolerance 0.001",
        "target": 0.29075356,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Compare the product optimum at m = 0 with the full canonical free energy."
      },
      {
        "id": "positive-root",
        "label": "Positive minimizing magnetization at K = 1.5 (dimensionless) · Absolute tolerance 0.001",
        "target": 0.858559637,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Solve the nonzero branch with m positive. The negative partner is equally valid in the derivation."
      },
      {
        "id": "trial-high",
        "label": "Optimal total product-pair βF at K = 1.5 (dimensionless) · Absolute tolerance 0.001",
        "target": -1.616682699,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include both spin entropies in the total functional."
      },
      {
        "id": "gap-high",
        "label": "Optimal product βF minus exact pair βF at K = 1.5 (dimensionless) · Absolute tolerance 0.001",
        "target": 0.625051833,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the full canonical pair value at the same K."
      }
    ]
  }
}
---

Two spins $\sigma,\tau\in\{-1,+1\}$ have energy $E=-J\sigma\tau$, zero external field, and $J>0$ at positive $T$. Write $K=\beta J$ and $\Phi=\beta F$ for the total pair.

## [exact] Solve the exact pair

Find the partition function, mean spins, correlation and equilibrium $\Phi$.

### Hint: Group by alignment

Compare the two sets of equal Boltzmann weights. Global spin reversal preserves energy.

### Solution

There are two aligned and two anti-aligned states. Thus $Z=4\cosh K$ and $\Phi_{\rm eq}=-\ln(4\cosh K)$. Spin reversal leaves the law invariant, so $\langle\sigma\rangle=\langle\tau\rangle=0$. The alignment difference gives $\langle\sigma\tau\rangle=\tanh K$.

## [restrict] Reduce the independent-trial problem

For independent trial spins of means $m_1,m_2$, derive $\Phi_{\rm trial}$ and prove that the global minimum can be sought with equal means. Classify the global minima across $K$.

### Hint: Average the magnetizations

Let $\bar m=(m_1+m_2)/2$. Compare $m_1m_2$ with $\bar m^2$ and apply concavity to the binary spin entropies.

### Hint: Check the whole interval

At an interior point the equation is $\operatorname{atanh}m=Km$. On the positive interval use the average slope of $\operatorname{atanh}m$ from zero to $m$.

### Solution

A spin with mean $m$ has weights $(1\pm m)/2$ and entropy $h_m=-\sum_\pm[(1\pm m)/2]\ln[(1\pm m)/2]$. The product expectation factorizes and its entropy adds, so $\Phi_{\rm trial}=-Km_1m_2-h_{m_1}-h_{m_2}$. Since $m_1m_2=\bar m^2-(m_1-m_2)^2/4$ and $h_m$ is concave,

$$
\Phi_{\rm trial}\ge -K\bar m^2-2h_{\bar m},
$$

with equality at $m_1=m_2$. Minimize $\phi(m)=-Km^2-2h_m$ on $[-1,1]$. In the interior $\phi'=2(\operatorname{atanh}m-Km)$ and $\phi''=2[1/(1-m^2)-K]$. At $K\le1$, $\operatorname{atanh}m>m$ for $m>0$, so the even function has the unique minimum $0$, including $K=1$ where its quadratic curvature there vanishes. For $K>1$, $\operatorname{atanh}(m)/m$ increases strictly from one to infinity on $(0,1)$. It is the average over $[0,m]$ of the strictly increasing derivative $1/(1-m^2)$. There is exactly one positive nonzero root, and its negative partner. For $m>0$ the derivative is negative before the root and positive after, so the two roots are global minima and the endpoints do not minimize.

## [compute] Evaluate the approximation and interpret the symmetry

Use $K=0.8$ and $1.5$. Calculate each optimal product free energy and its gap from equilibrium. At $K=1.5$ report the positive minimizing root for the numerical check. Does its appearance signal an exact finite-system transition?

### Hint: Compare three observables

Compare the exact and product mean spins, correlation, and free energy. Product correlations factorize even when the exact law does not.

### Solution

| $K$ | Minimizing $m$ | Product $\Phi$ | Exact $\Phi$ | Product minus exact |
| ---: | --- | ---: | ---: | ---: |
| 0.8 | 0 | −1.386294361 | −1.677047921 | 0.290753560 |
| 1.5 | $\pm 0.858559637$ | −1.616682699 | −2.241734532 | 0.625051833 |

The gaps equal $D(p_{\rm trial}\Vert q)$ and are nonnegative. At $K=0.8$, the independent optimum gets the mean spins right but gives zero correlation instead of $\tanh K$. At $K=1.5$ it gives product correlation $m^2$ and artificial nonzero means. A symmetric mixture of the two optima restores zero means but generally does not factorize, so it leaves the trial family. Exact mean spins stay zero, and the finite-pair partition function and free energy are analytic at finite real $K$. The broken symmetry belongs to the restriction, not to a proven phase transition. The linked landscape illustrates the variational principle, not this two-spin approximation.
