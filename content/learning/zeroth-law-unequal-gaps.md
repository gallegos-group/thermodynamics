---
{
  "title": "Equal temperature does not mean equal energy",
  "description": "Apply the stationary slope criterion and local stability to unequal excitation gaps.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Compare inverse temperatures on a common energy scale and distinguish them from mean energies."
  ],
  "prerequisites": [
    "Smooth binary entropy and entropy maximization under an energy constraint."
  ],
  "concepts": [
    "thermal-equilibrium-and-temperature"
  ],
  "labs": [
    "three-system-contact"
  ],
  "checks": {
    "compare": [
      {
        "id": "common-slope",
        "label": "Common smooth inverse temperature times the reference gap epsilon (dimensionless)",
        "target": 0.6931471805599453,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide the binary fraction slope by each system's own reduced gap."
      },
      {
        "id": "unit-energy-a",
        "label": "Energy per unit of A divided by epsilon (dimensionless)",
        "target": 0.3333333333333333,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Multiply the fraction in A by its gap in reference units."
      },
      {
        "id": "unit-energy-b",
        "label": "Energy per unit of B divided by epsilon (dimensionless)",
        "target": 0.4,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The B gap is twice the reference gap."
      },
      {
        "id": "unit-energy-c",
        "label": "Energy per unit of C divided by epsilon (dimensionless)",
        "target": 0.3333333333333333,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The C gap is three times the reference gap."
      }
    ],
    "alternate": [
      {
        "id": "alternative-slope-c",
        "label": "Alternative inverse temperature of C times epsilon (dimensionless)",
        "target": 0.46209812037329684,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the alternative excited fraction and the gap 3 epsilon."
      }
    ]
  }
}
---

Three large two-state systems A, B and C have gaps $\epsilon$, $2\epsilon$ and $3\epsilon$ with $\epsilon>0$. Their excited fractions are $1/3$, $1/5$ and $1/9$. Use the leading smooth entropy approximation.

## [compare] Compare slopes and energies

Calculate $\beta_i\epsilon$ for each system and compare their mean energies per unit in units of $\epsilon$.

### Hint: Apply the chain rule to the energy of each system

Each excited fraction converts to energy through a different gap, so the same fraction need not imply the same slope.

### Solution

For gap $\epsilon_i$, $\beta_i=\ln[(1-x_i)/x_i]/\epsilon_i$. The three reduced values are $\ln2$, $\tfrac12\ln4$ and $\tfrac13\ln8$, all equal to $\ln2$. Each shares $T=\epsilon/(k_B\ln2)$. The mean energies per unit in reference units are $1/3$, $2/5$ and $1/3$. A and C happen to match while B differs.

## [stability] Test local stability

Assume weak contact, additive energy and an accessible neighborhood of smooth exchange allocations. Show that the first variation vanishes and determine the sign of the second variation.

### Hint: Keep total energy fixed

For $\sum_i\delta E_i=0$, use the common slope in the first-order term. Then examine the individual curvatures.

### Solution

Each subsystem has

$$
S_i''(E_i)=-\frac{k_B}{N_i\epsilon_i^2 x_i(1-x_i)}<0.
$$

The first variation is $k_B\beta\sum_i\delta E_i=0$. The quadratic change is $\tfrac12\sum_i S_i''(\delta E_i)^2<0$ for any permitted nonzero exchange direction. The stationary allocation is a strict local entropy maximum in the smooth model. Microscopic finite-system exchanges still require compatible energies and dynamical accessibility.

## [alternate] Change the preparation of C

Prepare C at $x_C=1/5$ instead. In weak energy-exchanging contact with the original A, identify the locally favored transfer direction. Explain what additional inputs would be needed to calculate the final temperature.

### Hint: Compare inverse temperatures on the same reference scale

The excitation fractions alone do not determine the direction when the gaps differ.

### Solution

The new $\epsilon\beta_C=(\ln4)/3\approx0.462098$ is below $\epsilon\beta_A=\ln2\approx0.693147$. Transferring energy from C to A increases entropy locally. A final temperature would require, among other things, subsystem sizes and the conserved total energy and accessible exchange constraints. The linked three-system lab illustrates the equal-gap case; these unequal-gap values are analytical.
