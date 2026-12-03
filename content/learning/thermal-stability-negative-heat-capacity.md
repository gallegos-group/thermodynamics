---
{
  "title": "Is equal temperature sufficient for equilibrium?",
  "description": "Test local entropy curvature when one hypothetical subsystem has negative heat capacity.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Distinguish thermal stationarity from stability under signed heat capacities."
  ],
  "prerequisites": [
    "Taylor expansion, thermodynamic temperature, and heat capacity at fixed constraints."
  ],
  "concepts": [
    "thermal-equilibrium-and-temperature",
    "finite-reservoir-and-canonical-ensemble"
  ],
  "checks": {
    "cases": [
      {
        "id": "curvature-small-b",
        "label": "Scaled curvature for C_B = C_0 (dimensionless)",
        "target": -0.5,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Add the inverse heat capacities before applying the minus sign."
      },
      {
        "id": "curvature-large-b",
        "label": "Scaled curvature for C_B = 4 C_0 (dimensionless)",
        "target": 0.25,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The negative inverse-capacity contribution is now larger in magnitude."
      },
      {
        "id": "change-small-b",
        "label": "Scaled quadratic entropy change for C_B = C_0 (dimensionless)",
        "target": -0.25,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The Taylor coefficient is half the scaled curvature."
      },
      {
        "id": "change-large-b",
        "label": "Scaled quadratic entropy change for C_B = 4 C_0 (dimensionless)",
        "target": 0.125,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the factor of one half in the quadratic term."
      }
    ]
  }
}
---

Consider two hypothetical macroscopic subsystems with smooth additive entropies and fixed total energy. Only energy can be exchanged. An interior stationary allocation has a common positive finite temperature $T_0$. The local heat capacities $C_A$ and $C_B$ are finite and nonzero at fixed remaining constraints.

## [criterion] Derive the curvature test

Starting from $S_i'(E_i)=1/T_i$, derive the curvature of the total entropy as a function of $E_A$ at the stationary allocation. Find the quadratic entropy change for a small transfer $\delta E$ to A.

### Hint: Differentiate through temperature

Use $dT_i/dE_i=1/C_i$. In the second derivative the two subsystem curvatures add because $E_B=E_{\rm total}-E_A$.

### Solution

The first derivative is $1/T_A-1/T_B$, which vanishes at equal temperature. The individual second derivatives are $S_i''=-1/(T_i^2 C_i)$. Therefore

$$
S_{\rm total}''=-\frac{1}{T_0^2}\left(\frac1{C_A}+\frac1{C_B}\right),\qquad
\Delta S=\frac12 S_{\rm total}''(\delta E)^2+o((\delta E)^2).
$$

A positive sum of inverse capacities gives a strictly negative quadratic term and a strict local maximum along the permitted exchange coordinate.

## [cases] Classify two stationary allocations

Let $C_0>0$ and $C_A=-2C_0$. Compare $C_B=C_0$ with $C_B=4C_0$. Compute the dimensionless curvature $T_0^2 C_0 S_{\rm total}''$ and the leading dimensionless change $\Delta S\,T_0^2 C_0/(\delta E)^2$. Classify each allocation.

### Hint: Compare the signed inverse capacities

The sign of the sum can change even with the same negative capacity in A.

### Solution

| Capacity of B | Sum of inverses | Scaled curvature | Scaled quadratic change | Classification |
| --- | ---: | ---: | ---: | --- |
| $C_0$ | $1/(2C_0)$ | $-1/2$ | $-1/4$ | Strict local maximum |
| $4C_0$ | $-1/(4C_0)$ | $1/4$ | $1/8$ | Strict local minimum |

The equal temperatures give zero first derivative in both cases. The curvature distinguishes their local stability.

## [limits] Explain the model's limits

Why is population inversion in an ordinary noninteracting binary model insufficient to produce negative heat capacity? What can be inferred when the quadratic coefficient vanishes?

### Hint: Examine the sign of the derivative

In the smooth binary model the slope decreases with energy on both sides of its zero.

### Solution

The binary entropy is concave at interior fractions. At finite nonzero temperature its smooth heat capacity is $C=Nk_B(\beta\epsilon)^2x(1-x)>0$, including negative-temperature states. For the fixed-Hamiltonian canonical model, heat capacity is proportional to energy variance and cannot be negative. The signed heat capacities in this problem are hypothetical local response parameters in an isolated, microcanonical-style exchange criterion. They do not model a particular material or the site's binary labs.

If the quadratic coefficient vanishes, higher-order or nonlocal information is needed. These derivative tests classify a permitted neighborhood around the allocation and do not establish global stability.
