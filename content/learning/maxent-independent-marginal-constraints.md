---
{
  "title": "When does maximum entropy imply independence?",
  "description": "Maximize joint entropy at prescribed binary marginals and analyze a correlated trial.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Information and variational principles",
  "objectives": [
    "Identify the independent maximizer for separate constraints and derive its entropy Hessian."
  ],
  "prerequisites": [
    "Binary entropy, mutual information, and two-variable derivatives."
  ],
  "concepts": [
    "maximum-entropy-and-conjugate-variables",
    "information-and-correlated-fluctuations"
  ],
  "labs": [
    "joint-correlations-and-entropy"
  ],
  "checks": {
    "maximum": [
      {
        "id": "lambda-s",
        "label": "Conjugate multiplier for s (dimensionless) · Absolute tolerance 0.001",
        "target": 1.098612289,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the odds of the first marginal."
      },
      {
        "id": "lambda-t",
        "label": "Conjugate multiplier for t (dimensionless) · Absolute tolerance 0.001",
        "target": -0.405465108,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The second occupied probability is above one half."
      },
      {
        "id": "optimal-entropy",
        "label": "Maximum joint entropy divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": 1.235346812,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Add the two fixed marginal entropies at independence."
      }
    ],
    "trial": [
      {
        "id": "entropy-deficit",
        "label": "Trial entropy deficit relative to the maximum (nats) · Absolute tolerance 0.0001",
        "target": 0.029718579,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Subtract the trial joint entropy from the sum of its marginal entropies."
      },
      {
        "id": "trial-covariance",
        "label": "Trial covariance of s and t (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.05,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Subtract the product of means from the probability of 11."
      }
    ],
    "response": [
      {
        "id": "curvature-aa",
        "label": "Second derivative in the first mean (dimensionless) · Absolute tolerance 0.005",
        "target": -5.333333,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Differentiate binary entropy twice at a = 0.25."
      },
      {
        "id": "curvature-dd",
        "label": "Second derivative in the second mean (dimensionless) · Absolute tolerance 0.005",
        "target": -4.166667,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Use the second marginal when differentiating the second diagonal entry."
      }
    ]
  }
}
---

Two binary variables $s,t$ have prescribed means $a=0.25$ and $d=0.60$. Use joint state order $00,01,10,11$ and $H=S/k_B$.

## [maximum] Maximize entropy at fixed marginals

Derive the maximizing law and its multipliers in $q_{st}\propto e^{-\lambda_s s-\lambda_t t}$. Give the probabilities and the maximum entropy.

### Hint: Factor the partition sum

Separate linear terms factorize. Alternatively, compare joint entropy with the sum of the two fixed marginal entropies.

### Solution

The interior variational equation gives the stated exponential form. Its partition function is $(1+e^{-\lambda_s})(1+e^{-\lambda_t})$. The means give $\lambda_s=\ln3\approx1.098612289$ and $\lambda_t=\ln(2/3)\approx-0.405465108$, so $q=(0.30,0.45,0.10,0.15)$. The product is feasible and uniquely maximizes entropy because $H_{\rm joint}=H_s+H_t-I$ and $I$ vanishes only at independence. The entropy is $1.235346812$. The multipliers label statistical constraints; their signs need not describe thermal inverse temperatures.

## [trial] Evaluate a correlated trial

For the feasible law $p=(0.35,0.40,0.05,0.20)$, compute the entropy deficit and covariance.

### Hint: Compare with the product of the same marginals

Use $p(11)$ for the joint moment and use the fixed product as the KL reference.

### Solution

$H[p]\approx1.205628232$, giving a deficit of $0.029718579$ nats, equal to $I_p=D(p\Vert q)$. The covariance is $0.20-0.25(0.60)=0.05$.

## [response] Derive and delimit this result

Find the Hessian in the two optimized mean coordinates. Would the independent solution still apply if $\langle st\rangle$ were constrained?

### Hint: Differentiate the separated entropy

At independence $H_{\max}=h(a)+h(d)$, where $h(v)=-v\ln v-(1-v)\ln(1-v)$.

### Solution

The Hessian in order $(a,d)$ is diagonal, with entries $-1/[a(1-a)]\approx-5.333333$ and $-1/[d(1-d)]\approx-4.166667$. The off-diagonal derivative is zero. A fixed joint moment can exclude the product law, and the relevant exponential family then includes a cross term. The linked lab uses fair marginals as a special case.
