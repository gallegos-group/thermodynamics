---
{
  "title": "Equilibrium in a disconnected state space",
  "description": "Construct a transition matrix and compare stationary laws with the limit from a fixed preparation.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Distinguish stationary measures from preparation-dependent limiting distributions."
  ],
  "prerequisites": [
    "Finite stochastic matrices and stationary probability vectors."
  ],
  "concepts": [
    "statistical-equilibrium-foundations",
    "dynamical-accessibility",
    "stochastic-energy-exchange"
  ],
  "labs": [
    "restricted-energy-exchange"
  ],
  "checks": {
    "matrix": [
      {
        "id": "sector-swap",
        "label": "Swap probability within the occupied sector per attempt (decimal)",
        "target": 0.25,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Multiply the probability of choosing the occupied subsystem by the probability of swapping."
      }
    ],
    "limit": [
      {
        "id": "limiting-mean-a",
        "label": "Limiting excitation count in A from 1000 (count)",
        "target": 1,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "All probability stays in states where the excitation belongs to A."
      },
      {
        "id": "uniform-mean-a",
        "label": "Mean excitation count in A under the full uniform law (count)",
        "target": 0.5,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Average the excitation count over both sectors."
      }
    ]
  }
}
---

Four equal-gap labeled units share one excitation. Units 1 and 2 belong to A, and units 3 and 4 to B. Each attempted update selects A or B with equal probability and then swaps that subsystem's two labels with probability $1/2$. Transfers across the boundary are blocked.

## [matrix] Construct a transition matrix

Write the transition matrix in the order $1000,0100,0010,0001$, with rows denoting initial states. Show that the full-shell uniform law is stationary.

### Hint: Count only proposals that move the excitation

Choosing the empty subsystem leaves the state fixed, even if a swap is proposed there.

### Solution

The probability of swapping the occupied sector is $(1/2)(1/2)=1/4$ per attempt. Thus

$$
P=\begin{pmatrix}
3/4 & 1/4 & 0 & 0\\
1/4 & 3/4 & 0 & 0\\
0 & 0 & 3/4 & 1/4\\
0 & 0 & 1/4 & 3/4
\end{pmatrix}.
$$

Rows and columns each sum to one. The full uniform row vector $\pi=(1/4,1/4,1/4,1/4)$ therefore satisfies $\pi P=\pi$.

## [limit] Follow the preparation

Start from $1000$. Find the limiting distribution and the limiting mean count in A. Compare that mean with the full uniform law. Then find all stationary laws and explain what changes if the update can occasionally transfer the excitation symmetrically across the boundary.

### Hint: Track the total weight in each sector

Separate the conserved sector weights from mixing between the two states within each sector.

### Solution

The initial A-sector weight is one and never changes. Each sector has a two-state block with eigenvalues $1$ and $1/2$, so the population imbalance inside A decays. The limit is $(1/2,1/2,0,0)$, yielding mean one in A. The full uniform law instead puts half the weight in each sector and gives mean $1/2$.

Every stationary vector has form

$$
\bigl(w/2,w/2,(1-w)/2,(1-w)/2\bigr),\qquad 0\le w\le1.
$$

Stationarity forces equal weights within each sector but leaves $w$ free. Adding symmetric positive-probability cross-sector transitions while retaining self-loops makes the chain irreducible and aperiodic. Uniformity remains stationary and becomes the unique limiting law from every preparation. A small cross-sector rate can make mixing slow. This four-label matrix is analytical. The restricted-exchange lab illustrates sector confinement with larger selectable subsystems.
