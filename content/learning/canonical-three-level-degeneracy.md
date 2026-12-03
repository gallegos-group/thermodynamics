---
{
  "title": "Energy levels are not microstates",
  "description": "Build canonical probabilities and microscopic entropy for a three-level spectrum.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Use degeneracy once in level weights and distinguish level probabilities from microscopic probabilities."
  ],
  "prerequisites": [
    "Canonical weights and discrete Gibbs entropy."
  ],
  "concepts": [
    "finite-reservoir-and-canonical-ensemble",
    "gibbs-entropy-and-helmholtz-identity"
  ],
  "labs": [
    "canonical-degeneracy"
  ],
  "checks": {
    "probabilities": [
      {
        "id": "partition-function",
        "label": "Partition function (dimensionless) · Absolute tolerance 0.001",
        "target": 2.529423,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Sum the Boltzmann weight once for each microstate."
      },
      {
        "id": "first-level",
        "label": "Total probability at e = 1 (decimal) · Absolute tolerance 0.0005",
        "target": 0.532923,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Include the three microstates in the first excited level."
      },
      {
        "id": "first-microstate",
        "label": "Probability of one specified microstate at e = 1 (decimal) · Absolute tolerance 0.0005",
        "target": 0.177641,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Divide the total first-level probability by its degeneracy."
      }
    ],
    "moments": [
      {
        "id": "mean-energy",
        "label": "Mean energy divided by epsilon (dimensionless) · Absolute tolerance 0.001",
        "target": 0.748113,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Average the reduced level energies using level probabilities."
      },
      {
        "id": "energy-variance",
        "label": "Variance divided by epsilon squared (dimensionless) · Absolute tolerance 0.001",
        "target": 0.618821,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the square of the reduced mean from the second moment."
      },
      {
        "id": "heat-capacity",
        "label": "Heat capacity divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": 0.396045,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Multiply the reduced variance by b squared."
      },
      {
        "id": "microscopic-entropy",
        "label": "Microscopic entropy divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": 1.526482,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Log each individual probability, not just the level probability."
      }
    ]
  }
}
---

One unit has reduced energies $e_j=E_j/\epsilon=(0,1,3)$ with degeneracies $g_j=(1,3,2)$, where $\epsilon>0$. Use $b=\beta\epsilon=0.8$.

## [probabilities] Find the probability hierarchy

Write the partition function and find each level probability and the probability of a specified microstate at that level. Compare the first excited level with the ground level in both descriptions.

### Hint: Normalize once across all microscopic states

All microstates at a given energy have equal probability. The level probability is the sum of those probabilities.

### Solution

$z=1+3e^{-b}+2e^{-3b}\approx2.529423$. The two kinds of probabilities are related by $P_j=g_j e^{-be_j}/z$.

| $e_j$ | Level probability | Probability of one microstate |
| ---: | ---: | ---: |
| 0 | 0.395347 | 0.395347 |
| 1 | 0.532923 | 0.177641 |
| 3 | 0.071730 | 0.035865 |

The first excited level carries more probability in total than the ground level. An individual microstate in that excited level has lower probability than the ground microstate.

## [moments] Calculate thermodynamic properties

Find $u=U/\epsilon$, $v=\operatorname{Var}(E)/\epsilon^2$, $c=C/k_B$, $S/k_B$ and $f=F/\epsilon$.

### Hint: Group energy moments, then count microscopic entropy

Energy is constant within each level. For entropy use the logarithm of the probability of an individual microstate.

### Solution

$u=\sum_j P_j e_j\approx0.748113$, and $v=\sum_j P_je_j^2-u^2\approx0.618821$. The fixed-spectrum heat capacity is $c=b^2v\approx0.396045$. Microscopic entropy includes the mean within-level entropy:

$$
\frac{S}{k_B}=-\sum_jP_j\ln(P_j/g_j)=\ln z+bu\approx1.526482.
$$

The reduced free energy is $f=-\ln z/b\approx-1.159989$.

## [limits] Consider the extreme limits

Find the limiting level probabilities as $b\to0$, $b\to+\infty$ and $b\to-\infty$. Why is a bounded spectrum relevant?

### Hint: Compare the dominant exponentials

At zero inverse temperature, first count all the microscopic states.

### Solution

At $b=0$ the six microstates are equally probable and the level probabilities are $(1/6,1/2,1/3)$. As $b\to+\infty$ the ground state dominates. As $b\to-\infty$ the highest level dominates, with half the probability on each of its two microstates. The finite bounded spectrum permits a normalized negative-$b$ law; unbounded translational energies do not permit that normalization. The linked lab illustrates degeneracy qualitatively with a different spectrum.
