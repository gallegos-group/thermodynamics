---
{
  "title": "Squeezing cold water",
  "description": "Use one landscape to predict a thermal effect from a volume.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Choose a free energy for given conditions.",
    "Apply a Maxwell relation."
  ],
  "prerequisites": [
    "Gibbs energy and Maxwell relations."
  ],
  "concepts": [
    "maxwell-relations",
    "gibbs-energy"
  ],
  "labs": [
    "trading-volume-for-pressure"
  ],
  "checks": {
    "warm": [
      {
        "id": "entropy",
        "label": "Entropy change of the oil (J/(mol K)) · Absolute tolerance 0.05",
        "target": -1.4,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Use the thermal expansion with the correct sign."
      }
    ]
  }
}
---

## [warm] Squeeze an oil

An oil has a molar volume of $200\,\mathrm{cm^3/mol}$ and $\alpha=7.0\times10^{-4}\,\mathrm{K^{-1}}$. It is compressed at constant temperature by $100\,\mathrm{bar}$. How much does its entropy change?

### Solution

$\Delta S=-V\alpha\,\Delta P=-200\times10^{-6}\times7.0\times10^{-4}\times10^{7}=-1.4\,\mathrm{J/(mol\,K)}$. Heat must leave the oil to keep it at constant temperature.

## [cold] Now squeeze water at 2 °C

Predict the sign of the entropy change and of the heat. Explain it with the arrangement of the molecules.

### Solution

Water at $2\,^\circ\mathrm C$ has a negative expansion coefficient. Its entropy rises on compression, and it absorbs heat. Pressure collapses part of the open structure that hydrogen bonds hold up, and the molecules gain freedom of orientation.

## [vessel] Pick the free energy

A sealed steel vessel is kept at constant temperature while a solid inside slowly releases gas. A student looks for the minimum of $G$ at the final pressure. What is wrong, and does it matter for the answer?

### Solution

The volume is fixed, not the pressure, so $A$ has its minimum. At the final equilibrium the chemical potentials satisfy the same condition, so a correct minimum of $G$ taken *at the final pressure* gives the same state. The danger is to use the initial pressure or to assume that $G$ decreases during the whole process.
