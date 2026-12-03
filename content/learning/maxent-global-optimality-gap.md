---
{
  "title": "Proving that the maximum is global",
  "description": "Use a KL identity to verify the maximum over a feasible line, including its boundary.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Information and variational principles",
  "objectives": [
    "Solve a constrained maximum-entropy problem and characterize curvature in the optimized mean coordinate."
  ],
  "prerequisites": [
    "Lagrange multipliers, KL divergence, and energy variance."
  ],
  "concepts": [
    "maximum-entropy-and-conjugate-variables"
  ],
  "labs": [
    "constrained-probability-landscape"
  ],
  "checks": {
    "optimize": [
      {
        "id": "multiplier",
        "label": "Dimensionless multiplier b · Absolute tolerance 0.001",
        "target": 0.693147181,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Solve the mean constraint for the positive value of exp(−b)."
      },
      {
        "id": "optimal-entropy",
        "label": "Maximizer entropy divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": 0.955699891,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use all three weights of the exponential maximizer."
      }
    ],
    "gap": [
      {
        "id": "endpoint-entropy",
        "label": "Endpoint entropy divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": 0.682908105,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The third state has zero weight at this endpoint."
      },
      {
        "id": "entropy-gap",
        "label": "Maximum minus endpoint entropy divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": 0.272791786,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Compare two distributions with the same mean."
      }
    ],
    "curvature": [
      {
        "id": "variance",
        "label": "Variance of the reduced energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.530612245,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the squared mean from the second moment at the optimum."
      },
      {
        "id": "entropy-curvature",
        "label": "Curvature of optimized dimensionless entropy versus reduced mean energy (dimensionless) · Absolute tolerance 0.003",
        "target": -1.884615385,
        "abs_tol": 0.003,
        "rel_tol": 0,
        "feedback": "Invert the negative response of the mean to the multiplier."
      }
    ]
  }
}
---

A three-state unit has reduced energies $e=E/\epsilon=(0,1,2)$ and prescribed mean $u=4/7$. Use $H=S/k_B$.

## [optimize] Find the feasible set and the exponential candidate

Parameterize the feasible probabilities by $p_2$ and identify the endpoints. Derive the interior maximizer of entropy and solve for its multiplier and entropy.

### Hint: Eliminate two weights

The normalization and energy equations are linear. For the exponential family, put $t=e^{-b}$.

### Solution

If $y=p_2$ then $p_1=4/7-2y$, $p_0=3/7+y$, and $0\le y\le2/7$. The endpoints are $(3/7,4/7,0)$ and $(5/7,0,2/7)$. The interior stationarity condition from differentiating entropy with the two constraints is $-\ln q_i-1-\lambda-be_i=0$, hence $q_i=e^{-be_i}/z$ with $z=1+t+t^2$. The mean condition gives $10t^2+3t-4=0$, whose only positive root is $1/2$. Thus $b=\ln2$, $q=(4/7,2/7,1/7)$, and $H[q]=\ln(7/4)+(4/7)\ln2\approx0.955699891$.

## [gap] Prove global optimality

Evaluate the entropy of $(3/7,4/7,0)$ and its deficit from the candidate. Show that the same comparison proves global optimality, even for feasible probabilities with zeros.

### Hint: Use the log probability of the candidate

Average $\ln q_i=-be_i-\ln z$ under any trial with the required mean.

### Solution

The endpoint entropy is $0.682908105$ and the deficit is $0.272791786$. For every feasible $p$,

$$
D(p\Vert q)=-H[p]+bu+\ln z=H[q]-H[p].
$$

Every entry of $q$ is positive, so this argument includes the feasible boundary points. Nonnegativity and its equality condition make $q$ the unique global maximizer. The constrained optimum alone does not specify dynamics that would physically prepare it. The linked landscape uses a four-state analogue.

## [curvature] Change the mean coordinate

Derive the curvature of optimized entropy versus the prescribed mean. Evaluate the variance and curvature here. Explain how a prescribed mean differs from a sharp realization energy.

### Hint: Differentiate along the optimized family

Differentiate the log partition function and use $H_{\max}=\ln z+bu$.

### Solution

$du/db=-\operatorname{Var}_q(e)$ and $dH_{\max}/du=b$, so $d^2H_{\max}/du^2=-1/\operatorname{Var}_q(e)$ at interior means with nonzero variance. Here $\langle e^2\rangle=6/7$, giving variance $26/49$ and curvature $-49/26\approx-1.884615$. The curvature describes the optimized entropy in a mean-energy coordinate. The nonzero variance shows that realizations can have different energies at the same constrained mean.
