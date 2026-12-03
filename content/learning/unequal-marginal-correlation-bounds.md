---
{
  "title": "How strongly can two unequal populations be correlated?",
  "description": "Find admissible joint weights and separate covariance, fluctuation size, and mutual information.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Information and variational principles",
  "objectives": [
    "Derive binary dependence bounds before evaluating collective fluctuations."
  ],
  "prerequisites": [
    "Joint probabilities, covariance, and mutual information."
  ],
  "concepts": [
    "information-and-correlated-fluctuations"
  ],
  "labs": [
    "joint-correlations-and-entropy"
  ],
  "checks": {
    "bounds": [
      {
        "id": "maximum-joint",
        "label": "Largest joint probability j (decimal) · Absolute tolerance 0.001",
        "target": 0.2,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The joint event cannot exceed either marginal probability."
      },
      {
        "id": "minimum-covariance",
        "label": "Minimum covariance (dimensionless) · Absolute tolerance 0.001",
        "target": -0.14,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the smallest admissible j and subtract the product of the marginals."
      },
      {
        "id": "maximum-covariance",
        "label": "Maximum covariance (dimensionless) · Absolute tolerance 0.001",
        "target": 0.06,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the independent joint weight from the largest feasible joint weight."
      }
    ],
    "fluctuations": [
      {
        "id": "lower-variance",
        "label": "Reduced energy variance at minimum j (dimensionless) · Absolute tolerance 0.001",
        "target": 0.09,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include the negative covariance twice in the variance of the sum."
      },
      {
        "id": "independent-variance",
        "label": "Reduced energy variance at independence (dimensionless) · Absolute tolerance 0.001",
        "target": 0.37,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "At independence the cross covariance vanishes."
      },
      {
        "id": "upper-variance",
        "label": "Reduced energy variance at maximum j (dimensionless) · Absolute tolerance 0.001",
        "target": 0.49,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include the positive covariance at this endpoint."
      }
    ],
    "information": [
      {
        "id": "lower-information",
        "label": "Mutual information at minimum j (nats) · Absolute tolerance 0.001",
        "target": 0.309448173,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the product of the same unequal marginals as the reference."
      },
      {
        "id": "upper-information",
        "label": "Mutual information at maximum j (nats) · Absolute tolerance 0.001",
        "target": 0.081613712,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Compare against the same product reference with the feasible endpoint weights."
      }
    ]
  }
}
---

Binary variables $s,t$ have $P(s=1)=0.2$ and $P(t=1)=0.7$. Let $j=P(11)$ and use state order $00,01,10,11$.

## [bounds] Find the allowed joint weights

Write all four probabilities in terms of $j$. Find the admissible intervals for $j$ and covariance.

### Hint: Use all four nonnegativity constraints

Specifying $P(11)$ and both marginals fixes the other three weights.

### Solution

The weights are $(0.1+j,0.7-j,0.2-j,j)$. Nonnegativity requires $\max(0,0.2+0.7-1)\le j\le\min(0.2,0.7)$, hence $0\le j\le0.2$. Covariance $j-0.14$ ranges from $-0.14$ to $0.06$.

## [fluctuations] Compute the energy variance

For $E=\epsilon(s+t)$, find $\operatorname{Var}(E)/\epsilon^2$ at both endpoints and at independence. Compare the mean energies.

### Hint: Sum variances and cross terms

Both marginals remain fixed. Only the cross covariance changes with $j$.

### Solution

The mean is $0.9\epsilon$ throughout. The variance in units of $\epsilon^2$ is $0.16+0.21+2(j-0.14)=0.09+2j$. At $j=0,0.14,0.2$ it gives $0.09,0.37,0.49$, respectively.

## [information] Compare information and attainable correlation

Find the mutual information at each endpoint. Does the larger variance go with a larger information deficit relative to independence? Explain why perfect positive and perfect negative Pearson correlation are unattainable.

### Hint: Hold the reference marginals fixed

The independent law has $j=0.14$. At either endpoint omit zero-weight terms when summing KL divergence.

### Solution

The independent reference is $q=(0.24,0.56,0.06,0.14)$. At $j=0$, the terms are $0.1\ln(0.1/0.24)+0.7\ln(0.7/0.56)+0.2\ln(0.2/0.06)$, giving $0.309448173$ nats. At $j=0.2$, they are $0.3\ln(0.3/0.24)+0.5\ln(0.5/0.56)+0.2\ln(0.2/0.14)$, giving $0.081613712$ nats. The larger variance corresponds to the smaller information deficit for these endpoints.

The Pearson bounds are $-0.14/\sqrt{0.16\cdot0.21}$ and $0.06/\sqrt{0.16\cdot0.21}$. Perfect positive correlation for nondegenerate binary variables requires $s=t$ almost surely, so the marginals must match. Perfect negative correlation requires $t=1-s$ almost surely, so the marginals must be complementary. Neither holds here. These are statistical preparations, not several canonical equilibria of one additive spectrum. The lab illustrates the fair-marginal special case.
