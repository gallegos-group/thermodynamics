---
{
  "title": "A helium atom as a two-state unit",
  "description": "Find the gap set by the walls of a nanometer box and use Part I results to predict populations and cooling.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Connect confinement to the gap of a two-state unit.",
    "Predict the effect of moving a wall at fixed populations."
  ],
  "prerequisites": [
    "Two-state populations, generalized forces, and particle-in-a-box levels."
  ],
  "concepts": [
    "particle-in-a-box",
    "pressure-from-levels"
  ],
  "labs": [
    "from-two-levels-to-a-moving-atom"
  ],
  "checks": {
    "gap": [
      {
        "id": "level-gap",
        "label": "Gap between the lowest two levels divided by kB (K) · Absolute tolerance 0.01",
        "target": 1.794,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "The gap is three times the ground energy."
      }
    ],
    "population": [
      {
        "id": "excited",
        "label": "Excitation probability at 0.60 K (percent) · Absolute tolerance 0.05",
        "target": 4.79,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Use the two-state formula with the gap you found."
      }
    ],
    "expand": [
      {
        "id": "temperature",
        "label": "Temperature after slow expansion to 2 nm (K) · Absolute tolerance 0.001",
        "target": 0.15,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Every level is proportional to the inverse square of the length."
      }
    ]
  }
}
---

A helium atom of mass $6.6465\times10^{-27}\,\mathrm{kg}$ is confined to a line of length $1.00\,\mathrm{nm}$ at $0.60\,\mathrm K$. Use $h=6.62607\times10^{-34}\,\mathrm{J\,s}$ and $k_B=1.38065\times10^{-23}\,\mathrm{J/K}$.

## [gap] Let the walls set the gap

Calculate the gap between the two lowest levels, expressed as a temperature $\epsilon/k_B$. How would it change for argon?

### Hint: Start with the ground energy

$\varepsilon_1=h^2/(8mL^2)$ and $\varepsilon_n=n^2\varepsilon_1$.

### Solution

$\varepsilon_1=8.257\times10^{-24}\,\mathrm J$, or $\varepsilon_1/k_B=0.598\,\mathrm K$. The gap is $3\varepsilon_1$, so $\epsilon/k_B=1.794\,\mathrm K$. The gap is inversely proportional to mass. Argon is about ten times heavier, so its gap is about ten times smaller.

## [population] Test the two-state description

Use the two-state formula to find the probability of the upper level. Then estimate the probability of the third level and decide whether ignoring it was justified.

### Hint: Compare Boltzmann factors

Relative to the ground level, the second level lies at $3\varepsilon_1$ and the third at $8\varepsilon_1$.

### Solution

$x=1/(1+e^{1.794/0.60})=0.0479$, or $4.79$ percent. The third level has relative weight $e^{-8(0.598)/0.60}=3.4\times10^{-4}$, so its probability is about $0.03$ percent. The two-state description is accurate here.

## [expand] Move a wall slowly

The atom is isolated from heat and the wall moves slowly until $L=2.00\,\mathrm{nm}$. Find the new temperature. Does the atom do work? Which Part I process is this?

### Hint: Keep the populations fixed

The Boltzmann factor $e^{-\epsilon/(k_BT)}$ must not change.

### Solution

Every level falls by a factor of four. Fixed populations require $\epsilon/T$ to stay constant, so $T_2=0.60/4=0.150\,\mathrm K$. The energy of the atom also falls by a factor of four. No heat flows, so the atom does work on the wall. This is the population-preserving gap change of Part I. Adiabatic demagnetization lowers the temperature of a spin in the same way.
