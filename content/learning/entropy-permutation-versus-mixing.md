---
{
  "title": "Does microscopic evolution increase entropy?",
  "description": "Compare permutations and doubly stochastic updates while the accessible shell stays fixed.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Prove Gibbs entropy nondecrease under a specified ensemble update and identify equality cases."
  ],
  "prerequisites": [
    "Gibbs entropy and Jensen's inequality."
  ],
  "concepts": [
    "entropy-and-statistical-irreversibility",
    "entropy-of-coarse-graining"
  ],
  "labs": [
    "entropy-decomposition",
    "gibbs-entropy"
  ],
  "checks": {
    "operations": [
      {
        "id": "initial-entropy",
        "label": "Initial Gibbs entropy divided by the Boltzmann constant (dimensionless)",
        "target": 0.9404479886553263,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Apply the entropy formula to the initial weights."
      },
      {
        "id": "first-update-entropy",
        "label": "Gibbs entropy after the first random update divided by the Boltzmann constant (dimensionless)",
        "target": 1.193549604098133,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Average the swapped and unchanged distributions before evaluating entropy."
      },
      {
        "id": "final-entropy",
        "label": "Gibbs entropy after both random updates divided by the Boltzmann constant (dimensionless)",
        "target": 1.3862943611198906,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Apply the two pair averages to the first updated distribution."
      }
    ]
  }
}
---

Four states of equal energy have initial probabilities $p=(0.7,0.1,0.1,0.1)$. Their accessible shell is fixed.

## [operations] Compare a permutation with mixing

First consider a deterministic exchange of labels 1 and 4 in the original ensemble. Separately start again from $p$, swap 1 and 2 with probability $1/2$ (otherwise do nothing), then average the probabilities within each of the pairs $(1,3)$ and $(2,4)$. Find the probability vectors and Gibbs entropies before and after the operations.

### Hint: Average the probability vectors first

A permutation preserves the set of weights. For a random operation, compute the ensemble law before applying the entropy formula.

### Solution

Initially $S/k_B\approx0.940448$. The deterministic exchange gives $(0.1,0.1,0.1,0.7)$ with the same entropy. The first random update gives $(0.4,0.4,0.1,0.1)$ and $S/k_B\approx1.193550$. Averaging the two pairs then gives $(1/4,1/4,1/4,1/4)$ and $S/k_B=\ln4\approx1.386294$.

## [proof] State when entropy cannot decrease

For a doubly stochastic matrix $K$, prove nondecrease under $p'_i=\sum_j K_{ij}p_j$. Explain why strict increase or convergence does not follow for an arbitrary evolution. Can the shell entropy change here?

### Hint: Use Jensen twice in different roles

Apply concavity with one row as the weights. Then sum over rows and use the column normalization.

### Solution

For $f(u)=-u\ln u$, concavity and row sums of one give $f(p'_i)\ge\sum_jK_{ij}f(p_j)$. Summing and using column sums of one gives $\sum_i f(p'_i)\ge\sum_j f(p_j)$. Equality is possible if every row only mixes equal weights or selects one input, as a permutation does. Repeating a permutation can preserve a nonuniform law's entropy indefinitely. A general stochastic map can instead concentrate weight; for example, a map sending every state to one fixed state decreases entropy of the uniform law.

The shell entropy remains $k_B\ln4$ because the accessible set is fixed. The nondecrease proof concerns the ensemble law for the specified updates and does not constrain every trajectory.
