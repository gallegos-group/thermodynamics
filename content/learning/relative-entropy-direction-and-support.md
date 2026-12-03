---
{
  "title": "How different are two statistical descriptions?",
  "description": "Compare the two directions of KL divergence and identify when missing support makes it infinite.",
  "format": "problem",
  "level": "foundational",
  "audience": "shared",
  "topic": "Information and variational principles",
  "objectives": [
    "Distinguish divergence, distance, and microscopic support."
  ],
  "prerequisites": [
    "Discrete probabilities and the natural logarithm."
  ],
  "concepts": [
    "information-and-correlated-fluctuations"
  ],
  "checks": {
    "compare": [
      {
        "id": "forward-divergence",
        "label": "D(p ∥ q) (nats) · Absolute tolerance 0.0005",
        "target": 0.334795287,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Use p as the averaging distribution."
      },
      {
        "id": "reverse-divergence",
        "label": "D(q ∥ p) (nats) · Absolute tolerance 0.0005",
        "target": 0.381908501,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Reverse both the weights and the probability ratio."
      }
    ],
    "support": [
      {
        "id": "deterministic-forward",
        "label": "D(p ∥ q) for the deterministic trial (nats) · Absolute tolerance 0.0005",
        "target": 0.693147181,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Only the occupied trial state contributes."
      }
    ]
  }
}
---

Use natural logarithms and $D(p\Vert q)=\sum_i p_i\ln(p_i/q_i)$ for discrete probability laws. First take $p=(0.8,0.2)$ and $q=(0.4,0.6)$.

## [compare] Compare both directions

Compute $D(p\Vert q)$ and $D(q\Vert p)$. Can this divergence serve as a metric?

### Hint: Follow the first argument

The logarithmic ratio is averaged using the first argument, even after the arguments are reversed.

### Solution

$D(p\Vert q)=0.8\ln2+0.2\ln(1/3)\approx0.334795287$ nats. The reverse divergence is $0.4\ln(1/2)+0.6\ln3\approx0.381908501$ nats. The asymmetry already rules out a metric.

## [proof] Prove nonnegativity and characterize equality

Use $\ln y\le y-1$. Handle states on which the trial or reference has zero weight.

### Hint: Sum only over occupied trial states

If all reference weights there are positive, apply the inequality to $y=q_i/p_i$. Account separately for any remaining reference mass.

### Solution

For $p_i,q_i>0$, the inequality gives $-p_i\ln(q_i/p_i)\ge p_i-q_i$. Summing gives

$$
D(p\Vert q)\ge 1-\sum_{i:p_i>0}q_i\ge0.
$$

Equality requires $p_i=q_i$ on the trial support and no reference mass outside it, hence $p=q$. If $p_i>0$ where $q_i=0$, the divergence is infinite. A zero trial weight contributes zero by convention.

## [support] Change the support and interpret the result

Let $p=(1,0)$ and $q=(1/2,1/2)$. Evaluate the forward divergence, describe the reverse divergence, and explain whether these numbers reveal the direction of heat transfer or the entropy produced.

### Hint: Check support before applying a numeric formula

Look at the state occupied by the first argument but missing from the second.

### Solution

$D(p\Vert q)=\ln 2$ nats. In reverse, $q$ places weight on a state missing from $p$, so $D(q\Vert p)=+\infty$. The divergences compare statistical descriptions. Relating a divergence to physical entropy production requires a specified process, the relevant reservoir and balances. The two distributions alone determine neither heat direction nor physical entropy production.
