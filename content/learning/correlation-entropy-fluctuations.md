---
{
  "title": "Same entropy, different fluctuations",
  "description": "Compare two correlated preparations with equal mean energy and joint entropy.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Entropy and dependence",
  "objectives": [
    "Relate covariance to energy fluctuations and distinguish it from the information carried by dependence."
  ],
  "prerequisites": [
    "Discrete entropy, marginal probabilities and the variance of a sum."
  ],
  "concepts": [
    "information-and-correlated-fluctuations"
  ],
  "labs": [
    "joint-correlations-and-entropy"
  ],
  "checks": {
    "entropy": [
      {
        "id": "pair-entropy",
        "label": "Joint entropy divided by the Boltzmann constant (dimensionless)",
        "target": 1.1935496041,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Sum −p ln p over all four microstates, counting each probability twice."
      },
      {
        "id": "mutual-information",
        "label": "Mutual information (nats)",
        "target": 0.192744757,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Subtract the joint entropy in units of the Boltzmann constant from the two marginal entropies in nats."
      }
    ],
    "energy": [
      {
        "id": "variance-a",
        "label": "Preparation A energy variance divided by the squared gap (dimensionless)",
        "target": 0.8,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Group 00 and 11 at energies 0 and 2. Both are one unit away from the mean."
      },
      {
        "id": "variance-b",
        "label": "Preparation B energy variance divided by the squared gap (dimensionless)",
        "target": 0.2,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Most of preparation B is at the mean energy and contributes zero squared deviation."
      }
    ]
  }
}
---

Two binary units have additive energy $E=\epsilon(s_A+s_B)$, where $s_A,s_B\in\{0,1\}$ and $\epsilon>0$. Both marginals are fair.

| Preparation | $00$ | $01$ | $10$ | $11$ |
| --- | ---: | ---: | ---: | ---: |
| A | 0.40 | 0.10 | 0.10 | 0.40 |
| B | 0.10 | 0.40 | 0.40 | 0.10 |

## [entropy] Compare entropy and information

For both preparations, find the joint entropy in units of $k_B$ and the mutual information in nats.

### Hint: Compare the weights before assigning energies

The two lists of microstate probabilities differ only by a permutation. Each marginal has entropy $\ln 2$ in nats.

### Solution

Both give
$$
S_{AB}/k_B=-2(0.4\ln 0.4+0.1\ln 0.1)\approx1.193550.
$$
Thus $I(A;B)=2\ln 2-S_{AB}/k_B\approx0.192745$ nats.

## [energy] Compare the energy distributions

Calculate the mean energy in units of $\epsilon$ and the variance in units of $\epsilon^2$. Which observations can distinguish the preparations?

### Hint: Group by total energy

States $01$ and $10$ have the same energy. Group them before calculating moments.

### Solution

At reduced energies $0,1,2$ the probability vectors are $(0.4,0.2,0.4)$ for A and $(0.1,0.8,0.1)$ for B. Both means equal $\epsilon$. The reduced variances are $0.8$ and $0.2$. The correlations are $+0.6$ and $-0.6$, since the single-unit variances are $1/4$ and the covariances are $+0.15$ and $-0.15$. Mean and entropy agree, while the variance distinguishes the preparations.

## [equilibrium] Assess the canonical interpretation

Could either preparation be an unrestricted canonical equilibrium of the same additive Hamiltonian at a common temperature?

### Hint: Factor the Boltzmann weight

An exponential of a sum of single-unit energies factors into a product.

### Solution

The canonical measure for the given additive energy and unrestricted states factorizes. Fair marginals require $\beta\epsilon=0$, giving probability $1/4$ for every joint state. Neither correlated preparation has those weights. Constraints or preparation can create correlations even with an additive Hamiltonian.
