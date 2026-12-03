---
{
  "title": "What information does coarse-graining discard?",
  "description": "Separate the entropy of cell labels from microscopic entropy and uniform reconstruction.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Derive the conditional entropy identity and distinguish a change of description from physical entropy production."
  ],
  "prerequisites": [
    "Discrete probabilities and Gibbs entropy."
  ],
  "concepts": [
    "entropy-of-coarse-graining",
    "gibbs-entropy-and-helmholtz-identity"
  ],
  "labs": [
    "entropy-decomposition",
    "gibbs-entropy"
  ],
  "checks": {
    "decompose": [
      {
        "id": "label-entropy",
        "label": "Cell-label entropy H(P) (dimensionless)",
        "target": 0.6730116670092565,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Apply the entropy formula to the two cell probabilities."
      },
      {
        "id": "conditional-entropy",
        "label": "Weighted conditional entropy (dimensionless)",
        "target": 0.547595597543761,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Compute the microscopic conditional entropies separately and weight them by cell probability."
      },
      {
        "id": "original-entropy",
        "label": "Original microscopic entropy H(p) (dimensionless)",
        "target": 1.2206072645530175,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the original microscopic probabilities, with 0 ln 0 treated as zero."
      }
    ],
    "reconstruct": [
      {
        "id": "reconstructed-entropy",
        "label": "Reconstructed microscopic entropy H(r) (dimensionless)",
        "target": 1.5283448908124677,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide the cell probability by the number of states in that cell."
      },
      {
        "id": "reconstruction-increase",
        "label": "Reconstructed minus original microscopic entropy (dimensionless)",
        "target": 0.3077376262594502,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Compare the two microscopic distributions."
      }
    ]
  }
}
---

Five accessible states have probabilities $p=(0.5,0.1,0.2,0.2,0)$. An ideal coarse observation distinguishes $A=\{1,2\}$ from $B=\{3,4,5\}$. Write $H$ for $S/k_B$ of a specified distribution.

## [decompose] Resolve entropy by cell

Find both cell probabilities and the conditional microscopic distributions. Derive the conditional entropy identity and evaluate the label entropy, weighted conditional entropy and microscopic entropy.

### Hint: Factor each probability

Inside cell $c$, write $p_i=P_c\,p(i\mid c)$. Separate the logarithm of this product.

### Hint: Keep zero probabilities

A state can be accessible without positive weight in the preparation. Use the continuous convention $0\ln0=0$.

### Solution

| Cell | Probability | Conditional probabilities in label order |
| --- | ---: | --- |
| A | $0.6$ | $(5/6,1/6)$ |
| B | $0.4$ | $(1/2,1/2,0)$ |

Using the factorization and the normalization within each cell gives

$$
H(p)=-\sum_i p_i\ln p_i
=-\sum_c P_c\ln P_c-\sum_c P_c\sum_{i\in c}p(i\mid c)\ln p(i\mid c)
=H(P)+\sum_c P_c H(p\mid c).
$$

The contributions are $H(P)\approx0.6730117$ and $\sum_c P_cH(p\mid c)\approx0.5475956$. Their sum is $H(p)\approx1.2206073$.

## [reconstruct] Reconstruct and interpret

Keep the cell probabilities but assign equal weights within each cell. Find the resulting microscopic entropy and its change from $H(p)$. Which entropy describes the uncertainty in the observed label? Does the change imply physical entropy production?

### Hint: Use the cell sizes

Uniform reconstruction assumes maximum conditional entropy in each cell. It is a different probability law on the same microscopic state space.

### Solution

The reconstruction gives $r=(0.3,0.3,2/15,2/15,2/15)$. Thus $H(r)=H(P)+0.6\ln2+0.4\ln3\approx1.5283449$ and $H(r)-H(p)\approx0.3077376$. The increase equals $D(p\Vert r)$ because $\ln r_i$ is constant within each cell and both laws give the same cell probabilities.

Label uncertainty is $H(P)$. The reconstructed entropy includes the additional uniform within-cell uncertainty. Computing either from $p$ changes the description. Evidence of physical entropy production would require modeling an actual observation or mixing process.
