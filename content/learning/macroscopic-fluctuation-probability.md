---
{
  "title": "How unlikely is a macroscopic fluctuation?",
  "description": "Compare an exact binomial tail with a distribution-free upper bound.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Distinguish a binomial probability from a rigorous bound and interpret count and fraction fluctuation scales."
  ],
  "prerequisites": [
    "Binomial probabilities and variance of independent observations."
  ],
  "concepts": [
    "counting-and-fluctuations",
    "size-and-ensemble-limits"
  ],
  "labs": [
    "macroscopic-predictability"
  ],
  "checks": {
    "size": [
      {
        "id": "sd-hundred",
        "label": "Fraction standard deviation for N = 100 (dimensionless)",
        "target": 0.05,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Divide the count standard deviation by N."
      },
      {
        "id": "sd-ten-thousand",
        "label": "Fraction standard deviation for N = 10,000 (dimensionless)",
        "target": 0.005,
        "abs_tol": 0.00001,
        "rel_tol": 0,
        "feedback": "The fraction standard deviation scales as the inverse square root of N."
      }
    ],
    "tail": [
      {
        "id": "exact-tail",
        "label": "Exact two-sided tail probability for N = 100 (decimal)",
        "target": 0.05688793364098,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Include the equality counts at both ends and use probability masses, not a density."
      }
    ],
    "bound": [
      {
        "id": "bound-hundred",
        "label": "Chebyshev upper bound for N = 100 (decimal)",
        "target": 0.25,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide the fraction variance by the squared deviation."
      },
      {
        "id": "bound-ten-thousand",
        "label": "Chebyshev upper bound for N = 10,000 (decimal)",
        "target": 0.0025,
        "abs_tol": 0.00001,
        "rel_tol": 0,
        "feedback": "Use the variance of the fraction for the larger sample."
      },
      {
        "id": "sufficient-size",
        "label": "Smallest size that meets the criterion by the bound (units)",
        "target": 2500,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Solve the inequality for the bound and retain the equality case."
      }
    ]
  }
}
---

Let $K$ count excitations among $N$ independent fair binary units and let $X=K/N$.

## [size] Derive the fluctuation scale

Derive $\mathbb E[X]$ and $\operatorname{SD}(X)$. Evaluate them for $N=100$ and $N=10{,}000$.

### Hint: Start with the count

Variances of independent indicators add. Scaling a variable by $1/N$ scales its variance by $1/N^2$.

### Solution

$\mathbb E[K]=N/2$ and $\operatorname{Var}(K)=N/4$. Thus $\mathbb E[X]=1/2$ and $\operatorname{SD}(X)=1/(2\sqrt N)$, giving $0.05$ and $0.005$. Count fluctuations grow as $\sqrt N$, while fraction fluctuations shrink as $1/\sqrt N$.

## [tail] Calculate the exact probability

At $N=100$, compute $P(|X-1/2|\ge0.10)$ from the binomial distribution. Include equality.

### Hint: Locate the endpoints

Translate each side of the fractional inequality into integer counts. The distribution is symmetric about $N/2$.

### Solution

The event is $K\le40$ or $K\ge60$. The tails are disjoint and equal by symmetry:

$$
P(|X-1/2|\ge0.10)=2\sum_{k=0}^{40}\binom{100}{k}2^{-100}
\approx0.05688793.
$$

## [bound] Find a sufficient size

Use Chebyshev's inequality $P(|X-\mathbb E[X]|\ge d)\le\operatorname{Var}(X)/d^2$ to bound the same event for both sizes. Find the smallest $N$ guaranteed by this bound to make the probability at most $0.01$. Explain how to interpret the guarantee.

### Hint: Use the squared deviation

Use $d=0.10$ with the fraction variance, then solve for $N$.

### Solution

The bound is $(1/4N)/0.10^2=25/N$, so the bounds are $0.25$ and $0.0025$. The condition $25/N\le0.01$ gives $N\ge2500$. This is a sufficient condition from the inequality. The true probability may already satisfy the criterion at a smaller size. At $N=100$, the exact result shows how loose the bound can be.

**Optional laboratory comparison.** In Macroscopic predictability, select exact distribution size 100 and use the count axis to inspect masses near the two tails. Keep the two-sided probability as an analytical sum. The large-system panel supports 10,000 and uses a Gaussian approximation. Its plotted density values are not exact binomial masses.
