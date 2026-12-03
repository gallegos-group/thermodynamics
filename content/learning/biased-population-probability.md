---
{
  "title": "Counting is not probability",
  "description": "Compare multiplicities and probabilities for a biased binary population.",
  "format": "problem",
  "level": "foundational",
  "audience": "shared",
  "topic": "Counting and fluctuations",
  "objectives": [
    "Distinguish multiplicity from probability and identify the most probable population."
  ],
  "prerequisites": [
    "Binomial coefficients and independent events."
  ],
  "concepts": [
    "counting-and-fluctuations"
  ],
  "labs": [
    "statistical-preference"
  ],
  "checks": {
    "compare": [
      {
        "id": "probability-two",
        "label": "Probability of two excitations (decimal)",
        "target": 0.301989888,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Multiply the count of configurations by the probability of each configuration with two excitations."
      },
      {
        "id": "probability-five",
        "label": "Probability of five excitations (decimal)",
        "target": 0.0264241152,
        "abs_tol": 0.00005,
        "rel_tol": 0,
        "feedback": "Each five-excitation configuration has five factors of p and five factors of 1 − p."
      },
      {
        "id": "probability-ratio",
        "label": "Probability of two divided by probability of five (dimensionless)",
        "target": 11.4285714286,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Put the probability of two excitations in the numerator."
      }
    ],
    "moments": [
      {
        "id": "count-variance",
        "label": "Variance of the excitation count (count squared)",
        "target": 1.6,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Add the ten Bernoulli variances. The independent units have zero pair covariance."
      }
    ]
  }
}
---

Ten labeled, independent binary units each have probability $p=0.20$ of being excited. Let $K$ be the number excited.

## [compare] Compare two populations

Which population, $K=2$ or $K=5$, has more compatible configurations? Which is more probable? Calculate both probabilities as decimals and their ratio $P(K=2)/P(K=5)$.

### Hint: Count the configurations

How many ways can you choose which $k$ of ten units are excited?

### Hint: Weight the configurations

All configurations within a given population have the same probability. Write the weight of one configuration with $k$ excited units and $10-k$ unexcited units.

### Solution

The multiplicities are $\binom{10}{2}=45$ and $\binom{10}{5}=252$. Multiplying by the probability of one configuration gives
$$
P(K=k)=\binom{10}{k}p^k(1-p)^{10-k}.
$$
Thus $P(K=2)=0.301989888$, $P(K=5)=0.0264241152$ and their ratio is $80/7\approx11.42857$. Five excitations give more configurations, but those configurations are individually much less probable at $p=0.20$.

## [moments] Predict the most probable count

Find the mean, variance and most probable value of $K$. Explain why maximizing multiplicity alone fails.

### Hint: Compare adjacent probabilities

Write $P(K=k+1)/P(K=k)$ and find where it drops below one.

### Solution

Independence gives $\mathbb E[K]=10p=2$ and $\operatorname{Var}(K)=10p(1-p)=1.6$ in count squared. The adjacent ratio is $(10-k)p/[(k+1)(1-p)]$. It exceeds one for $k=0,1$ and is below one for $k=2,\ldots,9$, so two is the unique mode. Multiplicity instead peaks at five because it omits the microscopic weights. The mean and mode coincide here and can differ in other binomial distributions.
