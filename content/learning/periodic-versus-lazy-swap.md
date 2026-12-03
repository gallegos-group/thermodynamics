---
{
  "title": "The stationary distribution that is never reached",
  "description": "Contrast one-time laws and time averages for a deterministic swap and a lazy swap.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Explain why detailed balance and irreducibility alone do not ensure convergence in distribution."
  ],
  "prerequisites": [
    "Two-state transition rules and geometric sequences."
  ],
  "concepts": [
    "stochastic-energy-exchange",
    "dynamical-accessibility"
  ],
  "labs": [
    "monte-carlo-exchange"
  ],
  "checks": {
    "periodicity": [
      {
        "id": "time-average",
        "label": "Limiting time average of the first unit's excitation (dimensionless)",
        "target": 0.5,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Count the fraction of updates spent in each alternating state."
      }
    ],
    "lazy": [
      {
        "id": "lazy-three",
        "label": "First unit excited after three attempted updates with swap probability 1/4 (decimal)",
        "target": 0.5625,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Iterate the probability recurrence from an initially excited unit."
      },
      {
        "id": "lazy-one",
        "label": "First unit excited after one attempted update with swap probability 1/2 (decimal)",
        "target": 0.5,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "For one attempt, the first unit remains excited only when the swap does not occur."
      }
    ]
  }
}
---

Two equal-gap units share one excitation. Start in $(1,0)$ and swap the two units at every update.

## [periodicity] Separate stationarity and convergence

Write the probability distribution after even and odd updates. Show that the uniform law is stationary and satisfies detailed balance. Does the one-time law from $(1,0)$ converge? What is the limiting time average of the first unit's excitation?

### Hint: Follow successive states

The non-lazy matrix has off-diagonal entries one. Compare the ensemble at one update with the average along many updates.

### Solution

In the order $(1,0),(0,1)$ the distribution is $(1,0)$ after even updates and $(0,1)$ after odd updates. Uniform weights stay uniform because the swap is a permutation. Each stationary flux is $1/2$, giving detailed balance. The connected chain has period two, so its law from the specified start oscillates. The trajectory spends asymptotically half its updates in each state, giving a time average of $1/2$.

## [lazy] Add a chance to stay put

Swap with probability $r$ and otherwise do nothing. Derive the probability $p_t$ that the first unit is excited after $t$ attempted updates. Evaluate it at $r=1/4,t=3$ and $r=1/2,t=1$. For which $r$ does the law approach the uniform distribution from the stated initial condition?

### Hint: Condition on the current state

An excited first unit stays excited with probability $1-r$. An unexcited one becomes excited with probability $r$.

### Hint: Center the recurrence

Subtract the uniform law's first-state probability from both sides.

### Solution

$p_{t+1}=(1-r)p_t+r(1-p_t)=r+(1-2r)p_t$. With $p_0=1$, the centered recurrence gives

$$
p_t=\frac12+\frac12(1-2r)^t,\qquad t\ge1.
$$

At $r=1/4$ this gives $p_3=9/16$. At $r=1/2$ it gives $p_1=1/2$, then stays there. For $0<r<1$, $|1-2r|<1$. At $r=0$ the specified start is frozen, and at $r=1$ it is periodic. The time average of the deterministic alternating trajectory converges even though the one-time probability law does not.

**Optional laboratory comparison.** Monte Carlo exchange illustrates lazy updates and trajectory fluctuations for systems with at least four units in each subsystem. Use its supported defaults to observe the distinction. The two-label periodic and lazy models above are analytical, and update counts are not seconds.
