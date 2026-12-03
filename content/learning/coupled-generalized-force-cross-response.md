---
{
  "title": "Coupled generalized forces",
  "description": "Derive a cross response from correlation even though the Hamiltonian has no explicit mixed control derivative.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Work, heat and thermodynamic processes",
  "objectives": [
    "Connect the mixed free-energy derivative to the fluctuation response and interpret its sign."
  ],
  "prerequisites": [
    "Canonical expectation derivatives and covariance matrices."
  ],
  "concepts": [
    "microscopic-energy-transfer",
    "equilibrium-relations-and-process-paths"
  ],
  "checks": {
    "response": [
      {
        "id": "force-lambda",
        "label": "Reduced mean force conjugate to lambda (dimensionless) · Absolute tolerance 0.001",
        "target": -0.30434782608695654,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use minus the probability that s is one."
      },
      {
        "id": "force-mu",
        "label": "Reduced mean force conjugate to mu (dimensionless) · Absolute tolerance 0.001",
        "target": -0.21739130434782608,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use minus the probability that the second variable is one."
      },
      {
        "id": "cross-response",
        "label": "Cross force response in lambda, mu order (dimensionless) · Absolute tolerance 0.0001",
        "target": -0.022684310018903593,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Subtract the product of means from the joint mean."
      },
      {
        "id": "diagonal-lambda",
        "label": "Lambda diagonal force response (dimensionless) · Absolute tolerance 0.001",
        "target": 0.21172022684310018,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the variance of s at reduced temperature one."
      },
      {
        "id": "diagonal-mu",
        "label": "Mu diagonal force response (dimensionless) · Absolute tolerance 0.001",
        "target": 0.17013232514177692,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the variance of the second binary variable."
      }
    ]
  }
}
---

Two binary variables $s,t_b$ have $\mathcal E=E/E_*=\lambda s+\mu t_b+Jst_b$ at reduced temperature $t=k_BT/E_*=1$. Set $\lambda=\ln2$, $\mu=\ln3$, $J=\ln2$. The reduced forces are $Y_\lambda=-\langle s\rangle$ and $Y_\mu=-\langle t_b\rangle$.

## [probabilities] Find the canonical law

Compute the probabilities of $00,01,10,11$ in that order. Include the coincidence weight from the interaction.

### Hint: Compute one weight per state

Only state $11$ receives the energy term $J$.

### Solution

The weights are $1$, $1/3$, $1/2$, and $1/12$, with $z=23/12$. Thus $p=(12,4,6,1)/23$.

## [response] Find forces and the response matrix

Calculate the two forces, covariance, and full force-response matrix. Show why the cross derivatives are equal.

### Hint: Differentiate each mean at fixed temperature

The derivative of a normalized expectation contains the covariance with the microscopic energy derivative.

### Solution

$\langle s\rangle=7/23$, $\langle t_b\rangle=5/23$, and $\langle st_b\rangle=1/23$. The forces are $-7/23$ and $-5/23$. The cross covariance is $-12/529$. With rows and columns ordered $(\lambda,\mu)$ and $t=1$, the response is

$$
\begin{pmatrix}
\partial_\lambda Y_\lambda & \partial_\mu Y_\lambda\\
\partial_\lambda Y_\mu & \partial_\mu Y_\mu
\end{pmatrix}
=\frac{1}{529}\begin{pmatrix}112&-12\\-12&90\end{pmatrix}.
$$

The diagonals are the two variances, and the cross derivatives are the same symmetric covariance. The negative off-diagonal entry does not imply a negative variance or a negative eigenvalue: any quadratic form of a covariance matrix is the variance of a linear combination.

## [mixed] Separate explicit and fluctuation effects

Derive the mixed derivative of $f=F/E_*$ for smooth nonlinear reduced energies at fixed positive $t$ and fixed state measure. Explain how an interaction can produce a cross response here even though the explicit mixed derivative vanishes. Does zero covariance imply independence?

### Hint: Differentiate the observable and its law

The first free-energy derivative is the mean of the corresponding energy derivative. Its second derivative includes a second term from the changing equilibrium weights.

### Solution

$$
\partial_\mu\partial_\lambda f
=\left\langle\partial_\mu\partial_\lambda\mathcal E\right\rangle
-\frac{\operatorname{Cov}(\partial_\lambda\mathcal E,\partial_\mu\mathcal E)}{t}.
$$

The sign is the opposite of the force response because $Y_\lambda=-\partial_\lambda f$. The interaction changes joint occupations and hence covariance even though $\partial_\mu\partial_\lambda\mathcal E=0$. For a binary pair, zero covariance sets the probability of $11$ to the product of means and therefore fixes the whole table to independence. For arbitrary variables it is insufficient.
