---
{
  "title": "Energy exchange between unequal excitation gaps",
  "description": "Count an energy shell and construct a reversible move when one subsystem has twice the gap.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Identify the correct conserved quantity and distinguish possible transfers from a convergent sampler."
  ],
  "prerequisites": [
    "Energy shells and binomial multiplicities."
  ],
  "concepts": [
    "energy-and-statistical-equilibrium",
    "statistical-equilibrium-foundations"
  ],
  "checks": {
    "weights": [
      {
        "id": "shell-count",
        "label": "Total shell multiplicity (count)",
        "target": 22,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Sum the multiplicities of all feasible energy allocations."
      },
      {
        "id": "modal-probability",
        "label": "Probability of the modal allocation (decimal)",
        "target": 0.8181818181818182,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Normalize the largest allocation multiplicity by the full shell count."
      }
    ],
    "energies": [
      {
        "id": "mean-energy-a",
        "label": "Mean energy of A divided by epsilon (dimensionless)",
        "target": 1.8181818181818181,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Weight the excitation count in A at each allocation by its probability."
      },
      {
        "id": "mean-energy-b",
        "label": "Mean energy of B divided by epsilon (dimensionless)",
        "target": 2.1818181818181817,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Each excitation in B contributes two units of reduced energy."
      }
    ]
  }
}
---

A has four labeled binary units with gap $\epsilon$ and B has three with gap $2\epsilon$. The isolated total energy is $4\epsilon$. Use a uniform measure on the entire compatible shell for the counting and mean-energy calculations.

## [weights] Count the shell

List all feasible pairs $(n_A,n_B)$, their multiplicities and probabilities, and identify the mode.

### Hint: Conserve energy with the correct gaps

Use the energy contribution of an excitation in each subsystem before counting labels.

### Solution

The condition is $n_A+2n_B=4$. The weights are $\binom{4}{n_A}\binom{3}{n_B}$.

| Allocation $(n_A,n_B)$ | Multiplicity | Probability |
| --- | ---: | ---: |
| $(4,0)$ | 1 | $1/22$ |
| $(2,1)$ | 18 | $18/22$ |
| $(0,2)$ | 3 | $3/22$ |

The total is 22, and $(2,1)$ is the mode.

## [energies] Calculate mean subsystem energies

Find the mean energy of each subsystem in units of $\epsilon$ and check the total.

### Hint: Weight the population by its gap

Compute each mean from the same allocation probabilities, converting B's count to energy.

### Solution

$\mathbb E[E_A]/\epsilon=(4+2\cdot18)/22=20/11$ and $\mathbb E[E_B]/\epsilon=2(18+2\cdot3)/22=24/11$. Their sum is four, as required for every state in the shell.

## [moves] Propose an energy-conserving move

Would swapping a single A unit with a B unit in the opposite state conserve the energy? Propose a reversible move between neighboring allocations. What else would you need to show for a sampler to converge to the uniform shell?

### Hint: Match the packet of energy exchanged

One excitation in B has the energy of two in A.

### Solution

Swapping unequal states across the boundary changes energy by $\pm\epsilon$, despite conserving the total excitation count. A reversible proposal selects two distinct A units and one B unit uniformly, exchanges $(1,1,0)$ with $(0,0,1)$, and leaves other patterns unchanged. Within-subsystem swaps also conserve energy and can permute labels. The three allocations are linked by these transfers after suitable label permutations. A sampler must preserve the uniform measure, reach the whole shell and be aperiodic for convergence from every starting state. Symmetric proposals, the combined moves, and explicit laziness supply these properties. This is an algorithmic counting model. The existing equal-gap swap lab describes a different Hamiltonian.
