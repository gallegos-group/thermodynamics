---
{
  "title": "Thermal equilibration of two finite bodies",
  "description": "Use changing temperatures and equilibrium endpoint entropies to analyze irreversible contact.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Work, heat and thermodynamic processes",
  "objectives": [
    "Compute entropy generation for isolated finite bodies and prove its sign by concavity."
  ],
  "prerequisites": [
    "Constant heat capacity, logarithmic entropy changes, and Jensen's inequality."
  ],
  "concepts": [
    "reversibility-and-entropy-balances",
    "thermal-equilibrium-and-temperature"
  ],
  "labs": [
    "reservoir-entropy-generation"
  ],
  "checks": {
    "energy": [
      {
        "id": "final-temperature",
        "label": "Final common temperature (K) · Absolute tolerance 0.1",
        "target": 340,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "Use the total-heat-capacity-weighted mean."
      },
      {
        "id": "heat-a",
        "label": "Signed heat into A (J) · Absolute tolerance 0.1",
        "target": -120,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "Use A's heat capacity times final minus initial temperature."
      },
      {
        "id": "heat-b",
        "label": "Signed heat into B (J) · Absolute tolerance 0.1",
        "target": 120,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "The colder body gains the heat lost by the hotter one."
      }
    ],
    "entropy": [
      {
        "id": "entropy-a",
        "label": "Entropy change of A (J/K) · Absolute tolerance 0.0001",
        "target": -0.325037859,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Use A's heat capacity times the natural logarithm of its temperature ratio."
      },
      {
        "id": "entropy-b",
        "label": "Entropy change of B (J/K) · Absolute tolerance 0.0001",
        "target": 0.375489429,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Use the positive temperature ratio change of the initially cooler body."
      },
      {
        "id": "entropy-generation",
        "label": "Total entropy generated in the isolated pair (J/K) · Absolute tolerance 0.0001",
        "target": 0.05045157,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Sum the state changes because the pair exchanges no entropy with the surroundings."
      },
      {
        "id": "initial-estimate",
        "label": "Entropy-generation estimate using only the initial temperatures (J/K) · Absolute tolerance 0.0001",
        "target": 0.1,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Multiply heat into B by its initial inverse temperature minus A's."
      }
    ]
  }
}
---

Two rigid, internally equilibrated bodies exchange heat within an otherwise isolated pair. Their constant total heat capacities are $C_A=2\,\mathrm{J/K}$ and $C_B=3\,\mathrm{J/K}$. Initially $T_A=400\,\mathrm K$ and $T_B=300\,\mathrm K$. Assume negligible interface energy, no phase change and no work. Heat into a body is positive.

## [energy] Find the final temperature and heats

Determine the final common temperature and signed heat into each body.

### Hint: Conserve total energy

For each body the change is its total heat capacity times the temperature change. These changes must add to zero.

### Solution

$T_f=(2\cdot400+3\cdot300)/5=340\,\mathrm K$. Therefore $Q_A=2(340-400)=-120\,\mathrm J$ and $Q_B=3(340-300)=+120\,\mathrm J$.

## [entropy] Use endpoint entropies

Calculate $\Delta S_A$, $\Delta S_B$, and $S_{\rm gen}$. Compare with $Q_B(1/T_{B,i}-1/T_{A,i})$. Explain the discrepancy.

### Hint: Use the logarithmic state change

Compute each change along a reversible comparison path between its endpoints, even though the actual contact is irreversible.

### Solution

$\Delta S_A=C_A\ln(340/400)\approx-0.325037859\,\mathrm{J/K}$ and $\Delta S_B=C_B\ln(340/300)\approx0.375489429\,\mathrm{J/K}$. The isolated outer boundary transfers no entropy, so $S_{\rm gen}=\Delta S_A+\Delta S_B\approx0.050451570\,\mathrm{J/K}$. Using initial inverse temperatures gives $120(1/300-1/400)=0.1\,\mathrm{J/K}$. That estimate treats the inverse-temperature difference as constant. It decreases as these finite bodies approach one another in temperature. The linked lab illustrates constant-temperature reservoirs, a different assumption.

## [proof] Establish the sign for general initial temperatures

Prove nonnegativity for arbitrary positive initial temperatures and positive constant total capacities in this model. State the equality condition.

### Hint: Normalize the heat capacities into weights

Use the concavity of $\ln T$ at their weighted arithmetic mean.

### Solution

Let $C_\Sigma=C_A+C_B$ and $w_i=C_i/C_\Sigma$. The final temperature is $T_f=\sum_iw_iT_i$. Using a common reference temperature $T_*$ to keep logarithms dimensionless,

$$
S_{\rm gen}=C_\Sigma\left[\ln(T_f/T_*)-\sum_iw_i\ln(T_i/T_*)\right]\ge0.
$$

Strict concavity gives equality only when both initial temperatures coincide. Individual entropies need not share that sign.
