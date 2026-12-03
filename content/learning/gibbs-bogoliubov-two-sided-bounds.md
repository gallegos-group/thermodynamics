---
{
  "title": "Estimating free energy without solving the interacting system",
  "description": "Derive free-energy perturbation bounds, directed KL errors, and the concavity of interpolation.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Information and variational principles",
  "objectives": [
    "Use the canonical variational principle to bound a free-energy shift and identify when the bounds are exact."
  ],
  "prerequisites": [
    "Canonical free energies, relative entropy, and derivatives of expectation values."
  ],
  "concepts": [
    "helmholtz-variational-equilibrium",
    "maximum-entropy-and-conjugate-variables"
  ],
  "checks": {
    "evaluate": [
      {
        "id": "beta-delta-free",
        "label": "Exact β-scaled free-energy change (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.113328685,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Take the logarithm of the reference-to-target partition function ratio."
      },
      {
        "id": "lower-bound",
        "label": "Lower bound on β times the free-energy change (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.055451774,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Use the target-model expectation of the perturbation."
      },
      {
        "id": "upper-bound",
        "label": "Upper bound on β times the free-energy change (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.198042052,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Use the reference-model expectation of the perturbation."
      },
      {
        "id": "upper-gap",
        "label": "Upper bound minus exact change, β-scaled (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.084713366,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Use the forward direction with q0 as the first KL argument."
      },
      {
        "id": "lower-gap",
        "label": "Exact change minus lower bound, β-scaled (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.057876911,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Use the reverse KL direction with q1 as the first argument."
      }
    ]
  }
}
---

On a common fixed finite state space, let $H_1=H_0+V$ and compare their normalized canonical distributions $q_0,q_1$ at the same positive $T$. Write $\Delta F=F_1-F_0$.

## [bounds] Derive two bounds

Use the canonical variational principle to bound $\Delta F$ above and below. What information does each bound require?

### Hint: Reuse the other equilibrium law as a trial

For $H_1$, evaluate its trial free energy at $q_0$. Then reverse the roles.

### Solution

At positive $T$, $F_1\le F_{T,1}[q_0]=F_0+\langle V\rangle_0$. For the other model, $F_0\le F_{T,0}[q_1]=F_1-\langle V\rangle_1$. Thus

$$
\langle V\rangle_1\le\Delta F\le\langle V\rangle_0.
$$

The Gibbs–Bogoliubov upper bound only needs the perturbation average in the reference ensemble. The reverse bound usually needs the target ensemble, so it may be less practical when just the reference is tractable.

## [evaluate] Evaluate the exact change, bounds, and errors

Use reduced energies $H_0/\epsilon=(0,1,2)$, $H_1/\epsilon=(0,1,4)$, and $b=\beta\epsilon=\ln2$. Compute $\beta\Delta F$, the two $\beta$-scaled bounds, and their errors. Prove the directed KL identities and state when equality holds.

### Hint: Track the probability ratio

The perturbation is nonzero only in the last state. Use $\ln(q_0/q_1)$ to compare its reference expectation with the partition function ratio.

### Solution

$Z_0=7/4$, $Z_1=25/16$, $q_0=(4/7,2/7,1/7)$, $q_1=(16/25,8/25,1/25)$ and $V/\epsilon=(0,0,2)$. Therefore $\beta\Delta F=\ln(28/25)\approx0.113328685$. The lower bound is $2\ln2/25\approx0.055451774$ and the upper bound is $2\ln2/7\approx0.198042052$.

The log ratio $\ln(q_0/q_1)=\beta V-\ln(Z_0/Z_1)$ gives

$$
D(q_0\Vert q_1)=\beta(\langle V\rangle_0-\Delta F),\qquad
D(q_1\Vert q_0)=\beta(\Delta F-\langle V\rangle_1).
$$

These are approximately $0.084713366$ and $0.057876911$, respectively. For finite nonzero $\beta$ and common support of positive canonical weights, either bound is saturated exactly when $q_0=q_1$, equivalently $V$ is constant there.

## [curvature] Interpret the bounds as tangents

Interpolate with $H_\lambda=H_0+\lambda V$. Derive the first and second derivatives of $F_\lambda$ at fixed temperature, and show how tangents at the two ends yield the same bounds.

### Hint: Differentiate the normalized canonical mean

Only the weight changes with $\lambda$ when averaging the fixed observable $V$.

### Solution

Differentiating $F_\lambda=-\ln Z_\lambda/\beta$ gives $F_\lambda'=\langle V\rangle_\lambda$. Differentiating the normalized weights gives $F_\lambda''=-\beta\operatorname{Var}_\lambda(V)\le0$. The concave function lies below its tangent at zero, giving $F_1-F_0\le F_0'$. Its tangent at one gives $F_0\le F_1-F_1'$, yielding the lower bound. These are rigorous bounds under the common-measure assumptions; replacing the free-energy change by the first-order term is generally an approximation. The example uses finite states without assuming any intermolecular potential.
