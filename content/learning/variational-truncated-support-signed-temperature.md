---
{
  "title": "Can removing microscopic states improve a free-energy estimate?",
  "description": "Find the exact support-restriction penalty and track the sign of the free-energy bound.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Information and variational principles",
  "objectives": [
    "Prove conditional-canonical optimality and distinguish minimization of βF from the sign-dependent extremum of F."
  ],
  "prerequisites": [
    "Canonical probabilities, KL identities, and finite bounded spectra."
  ],
  "concepts": [
    "helmholtz-variational-equilibrium",
    "maximum-entropy-and-conjugate-variables"
  ],
  "checks": {
    "positive": [
      {
        "id": "positive-kl",
        "label": "Positive-T dimensionless gap D(q_R ∥ q) (nats) · Absolute tolerance 0.001",
        "target": 0.223143551,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the full canonical probability of the retained subset."
      },
      {
        "id": "positive-free-gap",
        "label": "Positive-T restricted minus full F divided by epsilon (dimensionless) · Absolute tolerance 0.001",
        "target": 0.321928095,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide the KL penalty by positive b."
      }
    ],
    "negative": [
      {
        "id": "negative-kl",
        "label": "Negative-T dimensionless gap D(q_R ∥ q) (nats) · Absolute tolerance 0.001",
        "target": 1.609437912,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The relative weight of the lower-energy subset changes when b is negative."
      },
      {
        "id": "negative-free-gap",
        "label": "Negative-T restricted minus full F divided by epsilon (dimensionless) · Absolute tolerance 0.001",
        "target": -2.321928095,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide by signed b rather than its magnitude."
      }
    ]
  }
}
---

Use a fixed finite spectrum $e=E/\epsilon=(0,1,2,3)$ and $b=\beta\epsilon$ at finite nonzero temperature. Trials may occupy only states $R=\{0,1\}$. Write $\Phi=\beta F$ and $f=F/\epsilon$.

## [positive] Optimize at positive temperature

At $b=\ln2$, find the full and restricted partition functions, the restricted optimum, and its signed gap from full equilibrium. Prove the general projection formula for any nonempty retained set.

### Hint: Condition the full law on the retained states

On $R$, use $q_R(i)=q(i)/q(R)$ in the log ratio of any supported trial.

### Solution

The full weights are $(1,1/2,1/4,1/8)$, $Z=15/8$, and $Z_R=3/2$. The conditional law is $q_R=(2/3,1/3,0,0)$, and $q(R)=4/5$. For any trial supported on $R$,

$$
\Phi[p]-\Phi_{\rm eq}=D(p\Vert q)=D(p\Vert q_R)-\ln q(R).
$$

Only states with positive trial weight contribute. By KL nonnegativity, $q_R$ is uniquely optimal and its gap in $\Phi$ is $-\ln q(R)$. Here the gap is $\ln(5/4)\approx0.223143551$, giving $f_R-f_{\rm eq}\approx0.321928095$. The restricted minimum of $F$ is an upper bound.

## [negative] Repeat at negative temperature

At $b=-\ln2$ find both partition functions, the restricted optimizer and both gaps. State which quantity is minimized and which is maximized. Explain how nesting trial supports improves the estimate.

### Hint: Keep the sign when converting units

The identity uses $\Phi=\beta F$ at either sign. Convert the positive KL penalty to a gap in $f$ by dividing by $b$.

### Solution

The full weights are $(1,2,4,8)$, $Z=15$, and $Z_R=3$. The restricted optimum is $(1/3,2/3,0,0)$ and $q(R)=1/5$. The gap in $\Phi$ is $\ln5\approx1.609437912$ and the signed gap in $f$ is $-\ln5/\ln2\approx-2.321928095$. The KL projection minimizes $\Phi$ at either sign of finite nonzero temperature. For negative $\beta$ this maximizes $F$, so the restricted maximum is a lower bound. Increasing nested supports increases $q(R)$, decreases the KL penalty, and tightens the bound in the relevant direction. Negative temperature here relies on the fixed bounded spectrum; the result does not extend to unbounded translational energies, and these $f$ formulas do not apply at $b=0$.

The physical reference continues to use all four states. Removing levels from the actual Hamiltonian would define a different system, whereas the trial restriction only limits which distributions are considered.
