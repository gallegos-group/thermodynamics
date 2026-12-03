---
{
  "title": "An isentrope that does not preserve populations",
  "description": "Use equilibrium response to follow a constant-entropy path through a nonuniformly changing spectrum.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Work, heat and thermodynamic processes",
  "objectives": [
    "Derive an isentropic temperature slope and distinguish it from population-preserving level changes."
  ],
  "prerequisites": [
    "Canonical covariance responses and mixed free-energy derivatives."
  ],
  "concepts": [
    "equilibrium-relations-and-process-paths",
    "microscopic-energy-transfer"
  ],
  "labs": [
    "two-state-process-paths"
  ],
  "checks": {
    "point": [
      {
        "id": "mean-energy",
        "label": "Mean energy divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.364853541,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Average the three reduced levels using the normalized canonical probabilities."
      },
      {
        "id": "force",
        "label": "Mean reduced force conjugate to lambda (dimensionless) · Absolute tolerance 0.001",
        "target": -0.329734514,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the negative derivative of each level, not its negative energy."
      },
      {
        "id": "heat-capacity",
        "label": "Heat capacity at fixed lambda divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": 0.442449596,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide the reduced energy variance by the squared reduced temperature."
      }
    ],
    "isentropic": [
      {
        "id": "temperature-slope",
        "label": "Derivative of reduced temperature with respect to lambda at fixed entropy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.79083769,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the force-energy covariance with the minus sign in the isentropic response."
      },
      {
        "id": "population-slope",
        "label": "Derivative of state 1 probability with respect to lambda at fixed entropy (dimensionless) · Absolute tolerance 0.0002",
        "target": -0.043587031,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Subtract the average exponent derivative from the derivative for state 1."
      }
    ]
  }
}
---

A three-state unit has fixed labels $0,1,2$ and reduced levels $\mathcal E=(0,\lambda,2\lambda+1)$, where $\mathcal E_i=E_i/E_*$ and $E_*>0$ is fixed. Let $t=k_BT/E_*$, $s=S/k_B$, $f=F/E_*$ and $Y=-\langle\partial_\lambda\mathcal E\rangle$. Evaluate the response at $\lambda=t=1$.

## [point] Compute the response ingredients

Find the probabilities, reduced internal energy $u$, mean force $Y$ and fixed-control heat capacity $c=C_\lambda/k_B$.

### Hint: Differentiate levels at fixed labels

The level energies and their slopes are different vectors, even at the specified point.

### Solution

At this point $\mathcal E=(0,1,3)$ and $y=-\partial_\lambda\mathcal E=(0,-1,-2)$. The normalized weights are approximately $(0.705384513,0.259496460,0.035119027)$. Thus $u\approx0.364853541$, $Y\approx-0.329734514$, and $c=\operatorname{Var}(\mathcal E)/t^2\approx0.442449596$. The covariance $\operatorname{Cov}(y,\mathcal E)\approx-0.349905817$.

## [isentropic] Follow the equilibrium isentrope

Derive $dt/d\lambda$ at fixed entropy. Compare it with $t/\lambda$ at the specified point and find $dp_1/d\lambda$ along the isentrope.

### Hint: Use a Maxwell relation

From $df=-s\,dt-Y\,d\lambda$, relate the entropy derivative in control to the force derivative in temperature.

### Hint: Differentiate the normalized exponent along the path

Use $b_i=\mathcal E_i/t$. The derivative of $p_i$ is minus $p_i$ times the deviation of $db_i/d\lambda$ from its ensemble mean.

### Solution

Mixed derivatives give $(\partial_\lambda s)_t=(\partial_tY)_\lambda$. Thus $ds=(c/t)dt+(\partial_tY)_\lambda\,d\lambda$ and $(\partial_tY)_\lambda=\operatorname{Cov}(y,\mathcal E)/t^2$. At a regular point with $c>0$,

$$
v\equiv\left.\frac{dt}{d\lambda}\right|_s
=-\frac{t\,\operatorname{Cov}(y,\mathcal E)}{\operatorname{Var}(\mathcal E)}
\approx0.790837690.
$$

This differs from $t/\lambda=1$. The vector of derivatives $db_i/d\lambda$ is $(0,1-v,2-3v)\approx(0,0.209162310,-0.372513071)$, with mean approximately $0.041194582$. Hence $dp_1/d\lambda=-p_1[(1-v)-\langle db/d\lambda\rangle]\approx-0.043587031$.

## [interpret] Distinguish an isentrope from frozen populations

How can entropy stay constant while probabilities change? What is needed to implement this trajectory as a reversible adiabatic process?

### Hint: Count the constraints

Entropy and normalization constrain the changes of three populations without requiring each change to vanish.

### Solution

Normalization and constant entropy impose two scalar conditions, allowing changes of individual probabilities in this three-level example. On one positive-temperature branch, a two-state spectrum uniformly scaled by its gap instead has fixed occupation along an isentrope. Here reversible adiabatic realization requires insulation, internal equilibration and reversible parameter control without added dissipative channels. An isolated noninteracting quantum system with frozen populations need not stay canonical when level spacings are changed nonuniformly. The linked two-state lab provides the uniformly scaled contrast.
