---
{
  "title": "Can we trust a Monte Carlo histogram?",
  "description": "Compare a hypothetical histogram with exact equilibrium and identify assumptions behind its uncertainty.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Distinguish independent-snapshot uncertainty from the uncertainty of a correlated trajectory."
  ],
  "prerequisites": [
    "Hypergeometric weights, Bernoulli variance, and covariance sums."
  ],
  "concepts": [
    "stochastic-energy-exchange",
    "statistical-equilibrium-foundations"
  ],
  "labs": [
    "monte-carlo-exchange"
  ],
  "checks": {
    "histogram": [
      {
        "id": "sample-mean",
        "label": "Hypothetical sample mean excitation count in A (count)",
        "target": 1.6142857142857143,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Weight each allocation by its observed frequency."
      }
    ],
    "uncertainty": [
      {
        "id": "event-probability",
        "label": "Exact probability of at least three excitations in A (decimal)",
        "target": 0.11904761904761904,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Normalize the exact weights for k = 3 and k = 4."
      },
      {
        "id": "event-frequency",
        "label": "Hypothetical observed frequency of at least three excitations in A (decimal)",
        "target": 0.11428571428571428,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Use both observed event counts and divide by the number of snapshots."
      },
      {
        "id": "event-se",
        "label": "Independent-draw standard error of the event frequency (dimensionless)",
        "target": 0.022347396082116805,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Divide the event indicator variance by the number of independent snapshots before taking its square root."
      },
      {
        "id": "event-discrepancy",
        "label": "Absolute discrepancy measured in standard errors (dimensionless)",
        "target": 0.21308544156137327,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Use the absolute difference between the observed frequency and the exact probability."
      }
    ]
  }
}
---

Four equal-gap excitations are distributed over a uniform shell with four labels in A and six in B. The following counts are a **hypothetical teaching dataset** of $L=210$ independent equilibrium snapshots. They are not measurements from an experiment or a simulation.

| Excitations in A, $k$ | Hypothetical observed count |
| ---: | ---: |
| 0 | 14 |
| 1 | 78 |
| 2 | 94 |
| 3 | 23 |
| 4 | 1 |

## [histogram] Compare the histogram and mean

Compute the equilibrium probabilities and expected histogram over 210 snapshots. Find the sample mean from the supplied counts and compare it with the exact equilibrium mean.

### Hint: Assign a weight to each allocation

Count the microstates in A and B independently for each feasible $k$ and normalize by the total shell multiplicity.

### Solution

The weights $\binom4k\binom6{4-k}$ are $(15,80,90,24,1)$. They sum to $\binom{10}{4}=210$. Dividing each by 210 gives its probability, and multiplying each probability by $L=210$ gives an expected count equal to the original weight. The expected histogram sums to the sample size.

The hypothetical sample mean is $(78+2\cdot94+3\cdot23+4\cdot1)/210=339/210\approx1.61429$. The exact equilibrium mean is $4(4/10)=1.6$.

## [uncertainty] Quantify discrepancy for independent snapshots

For $k\ge3$, find the equilibrium probability, the hypothetical observed frequency and the theoretical standard error of the frequency under independent draws. Express the absolute discrepancy in standard errors.

### Hint: Introduce an event indicator

Each independent draw either meets the threshold or does not. The variance of the event count is $Lp(1-p)$.

### Solution

The exact event probability is $p=25/210=5/42$, and the observed frequency is $24/210=4/35$. The independent standard error is

$$
\sqrt{\frac{p(1-p)}{210}}\approx0.0223474.
$$

The discrepancy is $1/210\approx0.004762$, or about $0.2131$ standard errors. This describes one event in the supplied dataset. It does not establish equilibration of a full distribution.

## [dependence] Reassess uncertainty for a single trajectory

Suppose the snapshots instead come in succession from one stationary lazy-swap chain. Explain whether the independent standard error still applies. Derive the variance of the mean event indicator in terms of lag correlations. What information would you need to make an uncertainty claim for a laboratory run?

### Hint: Include all within-run covariances

Stationarity makes each marginal event probability the same. The covariance sum contains $L-h$ pairs at each positive lag $h$ and their reversed counterparts.

### Solution

With $I_j=\mathbf 1_{\{k_j\ge3\}}$ and $\rho_h$ its lag-$h$ correlation, summing variances and covariances gives

$$
\operatorname{Var}(\overline I)
=\frac{p(1-p)}{L}
\left[1+2\sum_{h=1}^{L-1}(1-h/L)\rho_h\right].
$$

Successive draws can be correlated even in stationarity. Positive contributions can inflate the variance and negative ones can reduce it. Without information on the dependence, the independent formula is unjustified.

**Optional laboratory comparison.** Set Monte Carlo exchange to A = 4, B = 6 and four excitations. Record the initialization, seed, attempted updates, any discarded transient, available measurement interval and histogram. A reproducible analysis needs the update rule, equilibration criteria, and precisely defined measurement window and spacing. For uncertainty, use independent replications or a justified correlation-aware analysis. Identify anything the lab does not supply and avoid assigning an error bar when the available information is insufficient.
