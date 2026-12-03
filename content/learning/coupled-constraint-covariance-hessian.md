---
{
  "title": "Coupled constraints and conjugate variables",
  "description": "Invert the covariance response and identify what fails with redundant coordinates.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Information and variational principles",
  "objectives": [
    "Connect coupled response, entropy curvature, and identifiability of conjugate parameters."
  ],
  "prerequisites": [
    "Exponential families, covariances, and matrix inversion."
  ],
  "concepts": [
    "maximum-entropy-and-conjugate-variables"
  ],
  "checks": {
    "means": [
      {
        "id": "mean-a",
        "label": "Mean a (dimensionless) · Absolute tolerance 0.001",
        "target": 0.8,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Average A over all four normalized state weights."
      },
      {
        "id": "mean-d",
        "label": "Mean d (dimensionless) · Absolute tolerance 0.001",
        "target": 0.2,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "B is one only in state 11."
      }
    ],
    "covariance": [
      {
        "id": "cov-aa",
        "label": "Covariance matrix entry C_AA (dimensionless) · Absolute tolerance 0.001",
        "target": 0.56,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract a squared from the second moment."
      },
      {
        "id": "cov-ab",
        "label": "Covariance matrix entry C_AB (dimensionless) · Absolute tolerance 0.001",
        "target": 0.24,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the product of the means from the cross moment."
      },
      {
        "id": "cov-det",
        "label": "Determinant of the covariance matrix (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.032,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Use both diagonal entries and the square of the cross entry."
      }
    ],
    "inverse": [
      {
        "id": "hessian-aa",
        "label": "Entropy Hessian entry in a,a (dimensionless) · Absolute tolerance 0.01",
        "target": -5,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Use the negative inverse of the covariance matrix."
      },
      {
        "id": "hessian-ad",
        "label": "Entropy Hessian entry in a,d (dimensionless) · Absolute tolerance 0.01",
        "target": 7.5,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Invert the full coupled matrix before applying the minus sign."
      },
      {
        "id": "hessian-dd",
        "label": "Entropy Hessian entry in d,d (dimensionless) · Absolute tolerance 0.01",
        "target": -17.5,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Use the second diagonal of the negative inverse."
      },
      {
        "id": "delta-lambda-a",
        "label": "First-order change in multiplier for A (dimensionless) · Absolute tolerance 0.0005",
        "target": -0.05,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Multiply the first Hessian row by the mean increment."
      },
      {
        "id": "delta-lambda-b",
        "label": "First-order change in multiplier for B (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.075,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "The cross curvature changes this multiplier even with no increment in d."
      }
    ]
  }
}
---

For binary variables $s,t$, define $A=s+t$, $B=st$, and $q\propto e^{-\lambda_A A-\lambda_B B}$. Use state order $00,01,10,11$ and consider $\lambda_A=\ln2$, $\lambda_B=-\ln2$.

## [means] Calculate the weights and means

Find the four unnormalized weights, normalized probabilities, $a=\langle A\rangle$, and $d=\langle B\rangle$.

### Hint: List observables first

The values of $A$ are $0,1,1,2$. The values of $B$ are $0,0,0,1$.

### Solution

The weights are $(1,1/2,1/2,1/2)$, giving $q=(0.4,0.2,0.2,0.2)$. Therefore $a=0.8$ and $d=0.2$.

## [covariance] Derive the normalized response

For observables $A_r$ and $A_s$, derive the derivative of $\langle A_r\rangle$ with respect to $\lambda_s$. Compute the covariance matrix $C$ in order $(A,B)$ and its determinant.

### Hint: Include the normalization derivative

Differentiate $\ln q_i=-\sum_s\lambda_s A_s(i)-\ln Z$.

### Solution

The derivative is $\partial_{\lambda_s}q_i=-q_i(A_s(i)-\langle A_s\rangle)$. Averaging with $A_r$ gives $\partial_{\lambda_s}\langle A_r\rangle=-\operatorname{Cov}(A_r,A_s)$. The second moments are $\langle A^2\rangle=1.2$, $\langle AB\rangle=0.4$, and $\langle B^2\rangle=0.2$. Hence

$$
C=\begin{pmatrix}0.56&0.24\\0.24&0.16\end{pmatrix},\qquad \det C=0.032.
$$

## [inverse] Invert the response in mean coordinates

Give the Hessian of the optimized entropy and estimate the first-order multiplier changes for $\delta a=0.01$, $\delta d=0$.

### Hint: Differentiate the optimum value along the family

Use $H_{\max}=\ln Z+\lambda_Aa+\lambda_Bd$. The derivatives of $\ln Z$ cancel the terms from differentiating the multipliers.

### Solution

$dH_{\max}=\lambda_A\,da+\lambda_B\,dd$, so the Hessian in $(a,d)$ is the inverse of the mean response:

$$
\nabla^2 H_{\max}=-C^{-1}=\begin{pmatrix}-5&7.5\\7.5&-17.5\end{pmatrix}.
$$

This yields $\delta\lambda_A\simeq-0.05$ and $\delta\lambda_B\simeq0.075$. These are first-order estimates at an interior point with independent mean coordinates and nonsingular covariance.

## [redundancy] Add a redundant observable

Append $A'=2A+1$. Explain what becomes singular and what remains unique.

### Hint: Find a combination with zero variance

A constant observable has zero covariance with all other observables.

### Solution

In order $(A,B,A')$, the covariance has null vector $(-2,0,1)$ because $A'-2A=1$. In the exponent, only $\lambda_A+2\lambda_{A'}$ matters among those two coefficients; the constant term cancels on normalization. Compatible additional mean data leave the feasible set unchanged. Strict concavity preserves uniqueness of the maximizing law, while the multipliers become nonunique and there is no inverse Hessian construction in the full redundant mean coordinates.
