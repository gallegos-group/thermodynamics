---
{
  "title": "Are the microcanonical and canonical ensembles equivalent?",
  "description": "Compare fixed-site, growing-block, and full-distribution tests of ensemble equivalence.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Explain how local equivalence and energy-density concentration can coexist with globally distinct distributions."
  ],
  "prerequisites": [
    "Binomial and hypergeometric distributions, variance, and total variation."
  ],
  "concepts": [
    "size-and-ensemble-limits",
    "finite-reservoir-and-canonical-ensemble"
  ],
  "labs": [
    "local-ensemble-equivalence",
    "finite-environment"
  ],
  "checks": {
    "local": [
      {
        "id": "pair-twenty",
        "label": "Microcanonical joint excitation probability for two specified sites at N = 20 (decimal) · Absolute tolerance 0.0001",
        "target": 0.236842,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Sample without replacement from ten excitations among twenty sites."
      },
      {
        "id": "pair-hundred",
        "label": "Microcanonical joint excitation probability for two specified sites at N = 100 (decimal) · Absolute tolerance 0.0001",
        "target": 0.247475,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "The second site is conditioned on the first being excited."
      }
    ],
    "block": [
      {
        "id": "ratio-twenty",
        "label": "Microcanonical-to-canonical half-block variance ratio at N = 20 (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.526316,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Use a block of ten rather than a fixed single-site marginal."
      },
      {
        "id": "ratio-hundred",
        "label": "Microcanonical-to-canonical half-block variance ratio at N = 100 (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.505051,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "The observed block grows to half of the system."
      }
    ],
    "global": [
      {
        "id": "tv-twenty",
        "label": "Full microscopic total variation distance at N = 20 (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.823803,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Subtract the canonical probability of the fixed shell from one."
      },
      {
        "id": "tv-hundred",
        "label": "Full microscopic total variation distance at N = 100 (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.920411,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Compare microscopic distributions on and off the selected energy shell."
      }
    ]
  }
}
---

Compare a uniform microcanonical shell of even $N$ labeled binary units with exactly $N/2$ excitations with a canonical system at $b=0$. The common gap is $\epsilon>0$.

## [local] Look at two labels

Find the probability that two specified distinct sites are both excited in each ensemble at $N=20$ and $N=100$. Show how their difference scales as $N$ grows.

### Hint: Condition on the first site

In the fixed shell, selecting an excited site changes the number of excitations available for the next site.

### Solution

In the shell the pair probability is $(N/2)(N/2-1)/[N(N-1)]=(N-2)/[4(N-1)]$, giving $0.236842$ at 20 and $0.247475$ at 100. Canonically the sites are independent and the pair probability is $1/4$. The difference is $-1/[4(N-1)]\to0$.

## [block] Let the observed block grow

Find the ratio of microcanonical to canonical count variance in a block of $m=N/2$ units. Evaluate at the same sizes and take the limit.

### Hint: Count covariances across the block

Every pair has the same negative covariance implied by the fixed-shell pair probability.

### Solution

The shell variance is $m/4-m(m-1)/[4(N-1)]$ while the canonical variance is $m/4$. Their ratio is $(N-m)/(N-1)=N/[2(N-1)]$. The values are $0.526316$ and $0.505051$, tending to one half. The observed fraction of the total system stays macroscopic, unlike the two-site comparison.

## [global] Compare the complete distributions

Prove the total variation formula for the full microscopic distributions and evaluate it at 20 and 100. Reconcile it with local agreement and energy-density concentration.

### Hint: Separate the shell and its complement

Canonical probabilities are $2^{-N}$ at every state. Microcanonical probability is uniform on the shell and vanishes elsewhere.

### Solution

Let $\Omega=\binom{N}{N/2}$ and $q=\Omega/2^N$. The sum of absolute differences on the shell is $1-q$ and the canonical mass off the shell is also $1-q$. Hence

$$
\operatorname{TV}=1-q=1-\binom{N}{N/2}2^{-N}.
$$

The values are $0.823803$ and $0.920411$. Stirling's approximation gives $q\sim\sqrt{2/(\pi N)}\to0$, so the full microscopic distance tends to one. The event of exactly $N/2$ excitations almost perfectly distinguishes the distributions in this limit. Yet the canonical energy per unit has variance $\epsilon^2/(4N)$ and concentrates at the fixed-shell value $\epsilon/2$. A fixed number of labels can agree in the limit, while half-system fluctuation ratios and microscopic laws remain distinct.
