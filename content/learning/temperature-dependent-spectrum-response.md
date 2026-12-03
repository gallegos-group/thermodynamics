---
{
  "title": "What if the energy levels depend on temperature?",
  "description": "Differentiate a stipulated effective spectrum and identify which fixed-spectrum identities change.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Derive the explicit-energy and covariance terms and separate model Gibbs entropy from a free-energy derivative."
  ],
  "prerequisites": [
    "Normalized exponential weights, covariances, and thermodynamic derivatives."
  ],
  "concepts": [
    "partition-function-and-thermal-response",
    "gibbs-entropy-and-helmholtz-identity"
  ],
  "checks": {
    "example": [
      {
        "id": "excited-probability",
        "label": "Excited-state probability at t = 1 (decimal) · Absolute tolerance 0.0001",
        "target": 0.119203,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Use the reduced excited energy divided by t in the exponent."
      },
      {
        "id": "model-energy",
        "label": "Model mean energy at t = 1 divided by epsilon (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.238406,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Multiply by the temperature-dependent excited-level energy."
      },
      {
        "id": "response-derivative",
        "label": "Derivative of reduced model energy with respect to t at t = 1 (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.32919,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Differentiate both the energy and its probability."
      },
      {
        "id": "variance-response",
        "label": "Variance expression v divided by t squared at t = 1 (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.419974,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "The variance uses the squared reduced level separation at the stated temperature."
      }
    ],
    "free": [
      {
        "id": "free-derivative",
        "label": "Negative model free-energy temperature derivative at t = 1 divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.246131,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Subtract the mean explicit energy derivative from Gibbs entropy."
      }
    ]
  }
}
---

As a mathematical example, stipulate an effective spectrum $E_0=0$, $E_1=\epsilon(1+t)$ for $t=k_BT/\epsilon>0$. At each temperature let $p_i\propto e^{-E_i/(k_BT)}$. Define $U_{\rm model}=\sum_i p_i E_i$, $u_{\rm model}=U_{\rm model}/\epsilon$, $F_{\rm model}=-k_BT\ln Z$, and $v=\operatorname{Var}(E)/\epsilon^2$.

## [example] Compare two response calculations

Derive $p_{\rm exc}(t)$ and $u_{\rm model}(t)$. At $t=1$ calculate $du_{\rm model}/dt$ and compare it with $v/t^2$.

### Hint: Simplify the excited exponent

The excited exponent is $-1/t-1$. Differentiate the explicit energy factor in $u_{\rm model}$ as well as the probability.

### Solution

$p=p_{\rm exc}=[1+\exp(1/t+1)]^{-1}$ and $u_{\rm model}=(1+t)p$. Since $dp/dt=p(1-p)/t^2$,

$$
\frac{du_{\rm model}}{dt}=p+(1+t)\frac{p(1-p)}{t^2},\qquad
\frac{v}{t^2}=(1+t)^2\frac{p(1-p)}{t^2}.
$$

At $t=1$, $p\approx0.119203$, $u_{\rm model}\approx0.238406$, $du_{\rm model}/dt\approx0.329190$ and $v/t^2\approx0.419974$. These two response expressions differ.

## [general] Derive the full model response

For any differentiable temperature-dependent spectrum with fixed labels and finite sums, derive $dU_{\rm model}/dT$ in terms of explicit derivatives and covariances.

### Hint: Differentiate the normalized probability

The derivative of $\ln p_i$ is the derivative of the exponent minus its probability-weighted mean.

### Solution

Write $E_i'=dE_i/dT$ and $A_i=E_i/(k_BT^2)-E_i'/(k_BT)$. Thus $p_i'=p_i(A_i-\langle A\rangle)$. The product rule gives

$$
\frac{dU_{\rm model}}{dT}
=\langle E'\rangle+\operatorname{Cov}(E,A)
=\langle E'\rangle+\frac{\operatorname{Var}(E)}{k_BT^2}
-\frac{\operatorname{Cov}(E,E')}{k_BT}.
$$

## [free] Compare Gibbs entropy with the free-energy derivative

Derive $-dF_{\rm model}/dT$ and compare it with $S_G=-k_B\sum_i p_i\ln p_i$. Evaluate the derivative in units of $k_B$ at $t=1$ and explain the limits of interpreting these model quantities as physical observables.

### Hint: Use the log partition function

$d\ln Z/dT=\langle A\rangle$. The Gibbs entropy of this specified law can also be written as $k_B\ln Z+U_{\rm model}/T$.

### Solution

$$
-\frac{dF_{\rm model}}{dT}
=k_B\ln Z+\frac{U_{\rm model}}{T}-\langle E'\rangle
=S_G-\langle E'\rangle.
$$

Here $E_1'=k_B$ and $E_0'=0$, so at $t=1$ the negative derivative divided by $k_B$ is $\ln(1+e^{-2})+2p-p\approx0.246131$. If the spectrum is fixed, $\langle E'\rangle$ and the extra covariance vanish and the ordinary identities follow. For a coarse-grained model derived by eliminating degrees of freedom, physical energy and response require the appropriate full partition function and any temperature-dependent normalization or eliminated-mode contributions. This example stipulates probability weights and model definitions. It does not supply a physical heat capacity for an arbitrary material.
