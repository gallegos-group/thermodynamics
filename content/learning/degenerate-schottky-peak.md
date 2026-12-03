---
{
  "title": "Moving the Schottky peak",
  "description": "Derive and locate the heat-capacity maximum of a binary spectrum with a fourfold excited level.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Prove uniqueness of the positive-temperature peak and compare it with the fluctuation maximum."
  ],
  "prerequisites": [
    "Canonical level weights, differentiation, and scalar root finding."
  ],
  "concepts": [
    "partition-function-and-thermal-response"
  ],
  "labs": [
    "schottky-peak",
    "canonical-degeneracy"
  ],
  "checks": {
    "peak": [
      {
        "id": "peak-b",
        "label": "Reduced inverse temperature at the heat-capacity peak (dimensionless) · Absolute tolerance 0.002",
        "target": 2.997631,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Solve the positive root above ln 4."
      },
      {
        "id": "peak-t",
        "label": "Reduced temperature at the heat-capacity peak (dimensionless) · Absolute tolerance 0.001",
        "target": 0.333597,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Take the reciprocal of the peak inverse temperature."
      },
      {
        "id": "peak-population",
        "label": "Total excited-level probability at the peak (decimal) · Absolute tolerance 0.001",
        "target": 0.166403,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include excited-level degeneracy in the probability."
      },
      {
        "id": "peak-capacity",
        "label": "Peak single-unit heat capacity divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.002",
        "target": 1.246447,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Evaluate b squared times the Bernoulli variance at the peak."
      }
    ],
    "variance": [
      {
        "id": "variance-peak",
        "label": "Reduced inverse temperature at maximum energy variance (dimensionless) · Absolute tolerance 0.001",
        "target": 1.386294,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The variance is maximal at equal total level probabilities."
      }
    ]
  }
}
---

One unit has a nondegenerate ground state and four excited microstates at energy $\epsilon>0$. Use $b=\epsilon/(k_BT)>0$, $t=1/b$, $v=\operatorname{Var}(E)/\epsilon^2$ and $c=C/k_B$.

## [equation] Derive and classify the stationary point

Find the total excited-level probability and heat capacity. Derive the peak equation $b\tanh[(b-\ln4)/2]=2$ and prove the positive-$b$ maximum is unique.

### Hint: Differentiate the logarithm of the response

Use $dp/db=-p(1-p)$ and differentiate both the explicit $b^2$ factor and the variance.

### Hint: Split the domain at the equal-population point

Consider the sign and monotonicity of the left-hand side on either side of $b=\ln4$.

### Solution

$z=1+4e^{-b}$, $p=4/(4+e^b)$, and $c=b^2p(1-p)$. Therefore $d\ln c/db=2/b-(1-2p)$. Since $1-2p=\tanh[(b-\ln4)/2]$, stationarity gives the stated equation. Its left side is nonpositive for $0<b\le\ln4$. Above $\ln4$ it increases strictly from zero to infinity because both factors are positive and strictly increasing. There is one stationary point. Since $c>0$ and tends to zero at both ends of the positive branch, this point is the global maximum there.

## [peak] Locate and compare the peak

Find $b_{\rm peak}$, $t_{\rm peak}$, $p_{\rm peak}$ and $c_{\rm peak}$. Compare them with the equal-degeneracy benchmark $b\approx2.39936$, $c\approx0.43923$.

### Hint: Bracket the root

Bisection between $b=2$ and $b=4$ suffices. Evaluate the level probability after finding the root.

### Solution

Bisection gives $b_{\rm peak}\approx2.997631$, $t_{\rm peak}\approx0.333597$, $p_{\rm peak}\approx0.166403$, and $c_{\rm peak}\approx1.246447$. The peak is at lower $t$ and is higher than the equal-degeneracy peak.

## [variance] Compare with the variance maximum

Where does $v$ attain its maximum? Why does it occur at a different temperature?

### Hint: Inspect the occupation factor alone

Only the heat capacity contains the additional temperature-dependent factor $b^2$.

### Solution

$v=p(1-p)$ attains its maximum $1/4$ at $p=1/2$, or $b=\ln4\approx1.386294$. Multiplying by $b^2$ shifts the peak. The finite spectrum gives a smooth response through population redistribution. The peak does not imply a phase transition. The linked labs offer degeneracy and equal-degeneracy comparisons; this fourfold peak is analytical.
