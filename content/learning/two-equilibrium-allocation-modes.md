---
{
  "title": "Equilibrium does not require a unique allocation",
  "description": "Use a finite allocation distribution to compare its modes, mean, and underlying microstates.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Distinguish modal allocation, mean allocation, and the complete equilibrium law."
  ],
  "prerequisites": [
    "Binomial coefficients and discrete probability moments."
  ],
  "concepts": [
    "energy-and-statistical-equilibrium",
    "statistical-equilibrium-foundations"
  ],
  "labs": [
    "coupled-equilibrium"
  ],
  "checks": {
    "moments": [
      {
        "id": "allocation-mean",
        "label": "Mean excitation count in A (count)",
        "target": 1.5,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Average k with probabilities proportional to microstate multiplicities."
      },
      {
        "id": "allocation-variance",
        "label": "Variance of the excitation count in A (count squared)",
        "target": 0.5357142857142857,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Compute the second moment and subtract the square of the mean."
      }
    ],
    "ratio": [
      {
        "id": "middle-ratio",
        "label": "Adjacent probability ratio at k = 1 (dimensionless)",
        "target": 1,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Use consecutive feasible counts in A and decrement the corresponding count in B."
      }
    ]
  }
}
---

Systems A and B have three and five labeled equal-gap units, respectively. There are four total excitations, and the accessible shell is uniform. Let $k$ be the excitation count in A.

## [moments] Find the distribution and moments

List all feasible values of $k$, their multiplicities and probabilities. Identify all modes and compute $\mathbb E[k]$ and $\operatorname{Var}(k)$.

### Hint: Count each subsystem

For each $k$, multiply the number of configurations in A by the number in B. The total shell has $\binom84$ strings.

### Solution

| Count in A, $k$ | Count in B | Multiplicity | Probability |
| ---: | ---: | ---: | ---: |
| 0 | 4 | 5 | $1/14$ |
| 1 | 3 | 30 | $3/7$ |
| 2 | 2 | 30 | $3/7$ |
| 3 | 1 | 5 | $1/14$ |

The modes are 1 and 2. The symmetry gives $\mathbb E[k]=3/2$. The second moment is $(30+120+45)/70=195/70$, so the variance is $195/70-(3/2)^2=15/28$.

## [ratio] Explain the tie

For general subsystem sizes $N_A,N_B$ and total excitation count $n$, derive $P(k+1)/P(k)$ for consecutive feasible counts. Use it to explain the tie here. Does either mode specify one equilibrium microstate? Must the mean be an integer?

### Hint: Cancel neighboring binomial factors

Use the ratio of successive binomial coefficients in A and the reverse ratio in B.

### Solution

For consecutive counts inside the support,

$$
\frac{P(k+1)}{P(k)}
=\frac{N_A-k}{k+1}\frac{n-k}{N_B-n+k+1}.
$$

Here the ratios at $k=0,1,2$ are $6,1,1/6$. The probabilities rise, tie, then fall. Each mode groups 30 distinct microstates, each with probability $1/70$. Equilibrium specifies the full distribution. The mean is a weighted average and can lie between accessible counts.

The three-unit A example is analytical. Coupled equilibrium starts at four units per subsystem and illustrates the same counting rule at supported sizes.
