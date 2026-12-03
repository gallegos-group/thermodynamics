---
{
  "title": "Predicting the approach to equilibrium",
  "description": "Derive an ensemble mean from pair proposals and test what it says about equilibration.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Derive exact ensemble-mean relaxation and distinguish it from the evolution of a trajectory or a full law."
  ],
  "prerequisites": [
    "Conditional expectations, binomial counting, and geometric decay."
  ],
  "concepts": [
    "stochastic-energy-exchange",
    "energy-and-statistical-equilibrium"
  ],
  "labs": [
    "monte-carlo-exchange"
  ],
  "checks": {
    "predict": [
      {
        "id": "equilibrium-count",
        "label": "Equilibrium mean excitation count in A (count)",
        "target": 1.6,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Find the mean for the uniform fixed-count shell or the fixed point of the mean recurrence."
      },
      {
        "id": "ten-attempt-mean",
        "label": "Ensemble mean excitation count in A after ten attempts (count)",
        "target": 2.33907075438,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Apply the decay factor to the deviation from equilibrium, then restore the equilibrium mean."
      },
      {
        "id": "minimum-attempts",
        "label": "Minimum attempted updates to meet the relative deviation criterion (count)",
        "target": 26,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Solve for the first integer meeting the inequality. Count all attempts, including lazy attempts."
      }
    ]
  }
}
---

A contains four units and B six, with four equal-gap excitations. On each attempted update, do nothing with probability $1/2$. Otherwise choose an unordered pair uniformly from all $\binom{10}{2}$ pairs and swap the two states. Start with every excitation in A.

## [drift] Derive the conditional drift

Given count $k$ in A, derive the probabilities of increasing or decreasing it by one. Use the conditional drift to find a recurrence for the ensemble mean $m_t$.

### Hint: Count cross-boundary pairs

Only pairs with opposite excitations produce a change in A's count. Include the lazy probability and all unordered proposals in the normalization.

### Solution

There are $4-k$ empty units in A and $4-k$ excited units in B. There are $k$ occupied units in A and $2+k$ empty units in B. Thus

$$
P_+(k)=\frac{(4-k)^2}{90},\qquad P_-(k)=\frac{k(2+k)}{90},
\qquad P_0(k)=1-P_+(k)-P_-(k).
$$

The drift is $P_+-P_-=(16-10k)/90=(1.6-k)/9$. This is affine, so taking its expectation closes the recurrence: $m_{t+1}-1.6=(8/9)(m_t-1.6)$.

## [predict] Find the mean and a stopping threshold

Compute the equilibrium mean and $m_{10}$. Find the smallest number of attempted updates at which the absolute mean deviation is at most 5% of the initial deviation.

### Hint: Use a ratio of deviations

Divide out the initial deviation before taking logarithms. Pay attention to the sign of the logarithm of the decay factor.

### Solution

The fixed point is $1.6$, which also equals $4(4/10)$ for the uniform shell. The initial mean is four, giving

$$
m_t=1.6+2.4(8/9)^t,\qquad m_{10}\approx2.33907075.
$$

The condition is $(8/9)^t\le0.05$, giving $t_{\min}=\lceil\ln(0.05)/\ln(8/9)\rceil=26$. At 25 attempts the deviation is still above the threshold.

## [interpret] Interpret the mean curve

Give a preparation with the equilibrium mean and a different allocation distribution. Explain why one trajectory can wander away from the analytical mean curve.

### Hint: Mix two adjacent counts

Use two counts bracketing the equilibrium mean and choose their weights to keep the mean fixed.

### Solution

A mixture of $k=1$ with probability $0.4$ and $k=2$ with probability $0.6$ has mean $1.6$. Its allocation law has zero mass at $k=0,3,4$, all feasible under the equilibrium law. Even a stationary mean therefore fails to establish distributional equilibrium. Individual trajectories fluctuate because the prediction averages over repeated preparations and update randomness. The attempt index measures algorithmic updates.

**Optional laboratory comparison.** Select A = 4 and B = 6, set total excitations to 4, and choose the initial configuration with maximum energy in A. Record the actual settings and compare one trajectory with the expected mean versus attempted updates.
