---
{
  "title": "How extensive is entropy?",
  "description": "Derive the finite-size correction and compare entropy errors on absolute and per-unit scales.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Derive the logarithmic finite-size correction and identify its regime of validity."
  ],
  "prerequisites": [
    "Binomial coefficients, natural logarithms, and Stirling's approximation."
  ],
  "concepts": [
    "logarithmic-multiplicity-and-entropy",
    "size-and-ensemble-limits"
  ],
  "labs": [
    "finite-shell-entropy",
    "finite-size-scaling"
  ],
  "checks": {
    "compare": [
      {
        "id": "exact-twenty",
        "label": "Exact entropy for N = 20 divided by the Boltzmann constant (dimensionless)",
        "target": 9.648853,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Take the logarithm of the exact binomial count."
      },
      {
        "id": "exact-two-hundred",
        "label": "Exact entropy for N = 200 divided by the Boltzmann constant (dimensionless)",
        "target": 109.734114,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use an integer binomial coefficient or log factorials."
      },
      {
        "id": "corrected-twenty",
        "label": "Corrected entropy for N = 20 divided by the Boltzmann constant (dimensionless)",
        "target": 9.666886,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the logarithmic correction from the extensive term."
      },
      {
        "id": "corrected-two-hundred",
        "label": "Corrected entropy for N = 200 divided by the Boltzmann constant (dimensionless)",
        "target": 109.73592,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Keep the fraction fixed at one quarter and retain the logarithmic prefactor."
      }
    ],
    "scale": [
      {
        "id": "per-unit-twenty",
        "label": "Leading error for N = 20 divided by N and the Boltzmann constant (dimensionless)",
        "target": 0.0798925,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Subtract the exact entropy from the leading estimate, then divide by N."
      },
      {
        "id": "per-unit-two-hundred",
        "label": "Leading error for N = 200 divided by N and the Boltzmann constant (dimensionless)",
        "target": 0.0136646,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Divide by the number of units after computing the absolute error."
      }
    ]
  }
}
---

An isolated shell contains $N$ labeled equal-gap binary units and $n=N/4$ excitations. Its entropy is $S=k_B\ln\binom{N}{n}$.

## [derive] Retain the logarithmic terms

Let $x=n/N$ and $h(x)=-x\ln x-(1-x)\ln(1-x)$. Derive the large-$N$ expression for $S/k_B$ through the logarithmic term at a fixed interior fraction.

### Hint: Keep the prefactor

Use $\ln m!\simeq m\ln m-m+\tfrac12\ln(2\pi m)$ separately for the numerator and both denominator factorials.

### Solution

The linear terms cancel. The $m\ln m$ terms give $Nh(x)$. The log prefactors give

$$
\frac12\ln\!\frac{2\pi N}{(2\pi n)[2\pi(N-n)]}
=-\frac12\ln[2\pi N x(1-x)].
$$

Thus $S/k_B=Nh(x)-\tfrac12\ln[2\pi Nx(1-x)]+O(N^{-1})$ at fixed interior $x$. This expansion is not uniform toward the empty or full endpoints.

## [compare] Evaluate the three expressions

For $N=20$ and $N=200$ calculate the exact entropy, the extensive estimate, and the corrected estimate, all divided by $k_B$.

### Hint: Retain the precision of the count

Use an exact binomial coefficient before taking its logarithm, or compute the log factorials directly.

### Solution

| $N$ | Exact | Extensive estimate | Corrected estimate | Extensive error | Extensive error per unit |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 20 | 9.648853 | 11.246703 | 9.666886 | 1.597850 | 0.0798925 |
| 200 | 109.734114 | 112.467029 | 109.735920 | 2.732915 | 0.0136646 |

The corrected estimates exceed the exact values by approximately $0.0180331$ and $0.00180553$.

## [scale] Interpret the finite-size error

Compare the absolute and per-unit errors of the extensive approximation. How can entropy per unit approach a limit without exact finite-size proportionality?

### Hint: Divide a logarithm by system size

The absolute leading error grows on the order of $\ln N$. Consider its growth relative to $N$.

### Solution

The absolute error grows logarithmically, but its ratio to $N$ tends to zero. Thus $S/N\to k_Bh(x)$ along sizes compatible with the fixed fraction. Two separately constrained uniform shells have additive entropy. Permitting energy exchange at fixed combined energy generally adds allocations and changes the constraint.
