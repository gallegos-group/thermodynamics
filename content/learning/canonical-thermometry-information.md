---
{
  "title": "Can fluctuations be used as a thermometer?",
  "description": "Fit inverse temperature from independent equilibrium preparations and compare uncertainty in two parametrizations.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Connect equilibrium fluctuations to likelihood curvature and propagate local temperature uncertainty."
  ],
  "prerequisites": [
    "Binomial likelihood, derivatives, and first-order uncertainty propagation."
  ],
  "concepts": [
    "partition-function-and-thermal-response",
    "maximum-entropy-and-conjugate-variables"
  ],
  "labs": [
    "canonical-monte-carlo"
  ],
  "checks": {
    "estimate": [
      {
        "id": "fitted-b",
        "label": "Fitted reduced inverse temperature b (dimensionless) · Absolute tolerance 0.001",
        "target": 1.386294,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Solve for the Boltzmann exponent using the observed excited fraction."
      },
      {
        "id": "fitted-t",
        "label": "Fitted reduced temperature t (dimensionless) · Absolute tolerance 0.001",
        "target": 0.721348,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Take the reciprocal of the fitted reduced inverse temperature."
      }
    ],
    "precision": [
      {
        "id": "information-b",
        "label": "Total Fisher information in b for 200 preparations (dimensionless) · Absolute tolerance 0.01",
        "target": 32,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Multiply the Bernoulli variance at the fit by the number of independent preparations."
      },
      {
        "id": "standard-error-b",
        "label": "Approximate standard error of b (dimensionless) · Absolute tolerance 0.001",
        "target": 0.176777,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the inverse square root of the information at the fit."
      },
      {
        "id": "standard-error-t",
        "label": "Approximate standard error of t (dimensionless) · Absolute tolerance 0.001",
        "target": 0.0919844,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Propagate the uncertainty through t = 1/b using the derivative at the fit."
      }
    ]
  }
}
---

A binary unit with a calibrated known gap $\epsilon>0$ is prepared independently $M=200$ times at an unknown positive temperature. Exactly $K=40$ preparations are excited. Write $b=\epsilon/(k_BT)$ and $t=k_BT/\epsilon=1/b$.

## [estimate] Estimate the reduced temperature

Write the likelihood of the count and maximize with respect to $b>0$. Give the fitted $b$ and $t$.

### Hint: Separate the count from the partition factor

Up to constants, the log likelihood is $-Kb-M\ln(1+e^{-b})$.

### Solution

With $p=(1+e^b)^{-1}$, the likelihood is $\binom{M}{K}p^K(1-p)^{M-K}$. The score is $-K+Mp$ and the second derivative is $-Mp(1-p)<0$. The zero-score solution has $\hat p=0.2$, so $\hat b=\ln4\approx1.386294$ and $\hat t\approx0.721348$. This is an interior fit. Extreme counts or a fitted probability outside the positive-temperature branch require separate boundary treatment.

## [precision] Derive and transform information

Find the mean and variance of the score at the model parameter, and estimate the large-sample standard errors of $b$ and $t$ using the observed fraction.

### Hint: Use the binomial variance

Only $K$ is random in the score at fixed $b$. For $t$, use the magnitude of the local derivative $dt/db$.

### Solution

The score has mean zero and variance $\mathcal I_b=Mp(1-p)$, equal to the total reduced energy variance for the independent preparations. The fitted information is $32$. The local large-sample estimates are

$$
\operatorname{SE}(\hat b)\simeq\frac1{\sqrt{32}}\approx0.176777,\qquad
\operatorname{SE}(\hat t)\simeq\frac{\operatorname{SE}(\hat b)}{\hat b^2}\approx0.0919844.
$$

They are not exact confidence intervals. The nonlinear transform can produce asymmetric uncertainty. The standard error in physical temperature is $\epsilon/k_B$ times the reduced-temperature error.

## [dependence] Interpret precision and independence

Where is the information in $b$ largest for fixed $M$? Does a large energy variance guarantee precision in estimating $T$? Explain whether 200 consecutive Monte Carlo states can replace the stated independent preparations.

### Hint: Change the parametrization

Transform information with $(db/dt)^2$ and distinguish a marginal distribution from joint independence.

### Solution

$\mathcal I_b$ approaches its largest value $M/4$ as $b\to0^+$, where $p\to1/2$. This is an infinite-temperature boundary, not a finite positive temperature. In $t$, $\mathcal I_t=Mp(1-p)/t^4$ tends to zero as $t\to\infty$ even while $\mathcal I_b$ stays finite. Consecutive stationary Markov states can show canonical marginals yet remain correlated. Their count variance and the justified likelihood can differ from the independent binomial case. The linked lab provides a conceptual comparison, not the independent data used here.
