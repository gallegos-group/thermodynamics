---
{
  "title": "How much information survives an imperfect measurement?",
  "description": "Compare distributions before and after a common channel and prove KL contraction.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Information and variational principles",
  "objectives": [
    "Separate lost statistical distinguishability from physical entropy production."
  ],
  "prerequisites": [
    "Conditional probabilities, KL nonnegativity, and stationary distributions."
  ],
  "concepts": [
    "information-and-correlated-fluctuations",
    "helmholtz-variational-equilibrium"
  ],
  "checks": {
    "channel": [
      {
        "id": "input-divergence",
        "label": "Input KL divergence D(p ∥ q) (nats) · Absolute tolerance 0.001",
        "target": 0.534110809,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Average the input log ratio under p."
      },
      {
        "id": "output-divergence",
        "label": "Observed KL divergence at r = 0.1 (nats) · Absolute tolerance 0.001",
        "target": 0.333296248,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "First pass both laws through the same instrument."
      },
      {
        "id": "information-loss",
        "label": "Input minus observed divergence (nats) · Absolute tolerance 0.001",
        "target": 0.200814561,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the same divergence direction before and after the measurement."
      }
    ]
  }
}
---

Two preparations have binary distributions $p=(0.8,0.2)$ and $q=(0.3,0.7)$. A common instrument reports the wrong bit with probability $r$, independent of preparation.

## [channel] Compare the input and observed laws

Find $p',q'$ at $r=0.1$ and compare the observed KL divergence with the input divergence. Explain what happens at $r=0,1/2,1$.

### Hint: Condition on the input bit

If the input first-component probability is $u$, the measured first-component probability is $(1-r)u+r(1-u)$.

### Solution

For $r=0.1$, the output laws are $p'=(0.74,0.26)$ and $q'=(0.34,0.66)$. Evaluating the two KL sums gives $D(p\Vert q)\approx0.534110809$ and $D(p'\Vert q')\approx0.333296248$, a decrease of $0.200814561$ nats. At $r=0$ the observation is identity, and at $r=1$ it is a bijective relabeling. Both preserve divergence. At $r=1/2$ the output is uniform for both preparations and the observed divergence vanishes.

## [proof] Prove contraction for a shared channel

Form $P(i,j)=p_i K(j\mid i)$ and $Q(i,j)=q_i K(j\mid i)$. Use the input and output factorizations of the joint laws.

### Hint: Split the joint log ratio twice

Factoring by input cancels the channel factors. Factoring by output isolates a weighted sum of conditional divergences.

### Solution

For terms of positive joint trial weight the common conditional factor cancels, giving $D(P\Vert Q)=D(p\Vert q)$. If the latter is infinite the contraction inequality is immediate. Otherwise output factorization yields

$$
D(P\Vert Q)=D(p'\Vert q')+\sum_j p'_j\,D(P(i\mid j)\Vert Q(i\mid j)).
$$

The terms for zero output trial mass contribute zero. The conditional term is nonnegative, proving $D(p'\Vert q')\le D(p\Vert q)$.

## [physical] State what is needed for a physical interpretation

Under what additional conditions does a similar argument establish monotonic free energy? Does the measurement result alone imply physical entropy production?

### Hint: Follow the reference under time evolution

To compare each evolving law with the same reference, the evolution must preserve that reference.

### Solution

For a repeated stochastic update $K$, suppose $q$ is stationary, $Kq=q$. Then $D(Kp\Vert q)\le D(p\Vert q)$. With $q$ the canonical stationary law for a fixed Hamiltonian and fixed positive bath temperature, the identity $F[p]-F_{\rm eq}=k_BT D(p\Vert q)$ gives nonincrease of the trial free energy. An observation channel alone shows how descriptions lose distinguishability. It does not establish a physical heat balance or entropy production.
