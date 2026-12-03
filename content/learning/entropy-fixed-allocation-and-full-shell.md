---
{
  "title": "When is entropy additive?",
  "description": "Compare the entropy of a specified allocation with the entropy of the full accessible shell.",
  "format": "problem",
  "level": "foundational",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Distinguish a product of microstate sets from a union over allocations."
  ],
  "prerequisites": [
    "Binomial counting and natural logarithms."
  ],
  "concepts": [
    "logarithmic-multiplicity-and-entropy",
    "entropy-of-coarse-graining"
  ],
  "labs": [
    "logarithmic-multiplicity",
    "entropy-probability-ratio"
  ],
  "checks": {
    "count": [
      {
        "id": "count-0",
        "label": "Multiplicity for k = 0 (count)",
        "target": 20,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Multiply the choices of excited labels in A and B."
      },
      {
        "id": "count-1",
        "label": "Multiplicity for k = 1 (count)",
        "target": 60,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Multiply the choices of excited labels in A and B."
      },
      {
        "id": "count-2",
        "label": "Multiplicity for k = 2 (count)",
        "target": 36,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Multiply the choices of excited labels in A and B."
      },
      {
        "id": "count-3",
        "label": "Multiplicity for k = 3 (count)",
        "target": 4,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Multiply the choices of excited labels in A and B."
      }
    ],
    "shell": [
      {
        "id": "total-count",
        "label": "Full shell multiplicity (count)",
        "target": 120,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Sum the counts of all mutually exclusive allocations."
      },
      {
        "id": "entropy-difference",
        "label": "Full shell entropy minus entropy at k = 1, divided by the Boltzmann constant (dimensionless)",
        "target": 0.6931471805599453,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Take the logarithm after forming the ratio of the two counts."
      },
      {
        "id": "allocation-probability",
        "label": "Probability of k = 1 (decimal)",
        "target": 0.5,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide the allocation count by the full shell count."
      }
    ],
    "fixed": [
      {
        "id": "entropy-a",
        "label": "Entropy of A at k = 1 divided by the Boltzmann constant (dimensionless)",
        "target": 1.3862943611198906,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Take the natural logarithm of the A count."
      },
      {
        "id": "entropy-b",
        "label": "Entropy of B at k = 1 divided by the Boltzmann constant (dimensionless)",
        "target": 2.70805020110221,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "B has the remaining two excitations."
      }
    ]
  }
}
---

Systems A and B have four and six labeled binary units, respectively, with a common positive excitation gap $\epsilon$. The combined system has three excitations, and all compatible composite microstates are accessible and equally probable. Let $k$ count excitations in A.

## [count] Count each allocation

List the feasible allocations and compute the multiplicity of each.

### Hint: Choose the excited labels

For fixed $k$, choose labels in each subsystem separately.

### Solution

The multiplicity is $\Omega(k)=\binom4k\binom6{3-k}$.

| Excitations in A | Excitations in B | Multiplicity |
| ---: | ---: | ---: |
| 0 | 3 | 20 |
| 1 | 2 | 60 |
| 2 | 1 | 36 |
| 3 | 0 | 4 |

## [fixed] Calculate entropy at a fixed allocation

At $k=1$, find $S_A/k_B$, $S_B/k_B$, and the fixed-allocation entropy divided by $k_B$.

### Hint: Take the logarithm of a product

At fixed counts, every compatible A state can pair with every compatible B state.

### Solution

The subsystem counts are $\Omega_A=4$ and $\Omega_B=15$. Thus $S_A/k_B=\ln4\approx1.386294$ and $S_B/k_B=\ln15\approx2.708050$. The conditional distribution is uniform on the Cartesian product, so its entropy is $S(1)=k_B\ln60=S_A+S_B$.

## [shell] Compare with the full shell

Find the full-shell entropy, its difference from $S(1)$, and the probability of $k=1$. Explain why the full-shell entropy differs even when $k=1$ is the most probable allocation.

### Hint: Sum counts before taking a logarithm

Different allocations correspond to disjoint sets of states.

### Solution

The shell has $20+60+36+4=120=\binom{10}{3}$ states. Its entropy is $S_{\rm shell}/k_B=\ln120\approx4.787492$. The probability is $P(1)=60/120=1/2$, and $(S_{\rm shell}-S(1))/k_B=\ln2=-\ln P(1)\approx0.693147$. The full shell is a disjoint union of Cartesian products. Its larger entropy reflects the additional compatible states; the interaction energy is unchanged.
