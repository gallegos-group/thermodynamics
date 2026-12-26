---
{
  "title": "How strongly must a pore attract a gas?",
  "description": "Estimate the attraction needed to concentrate a gas, then judge a proposal to release it by heating.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Turn a density ratio into an energy.",
    "Predict how heating changes the balance between energy and room."
  ],
  "prerequisites": [
    "Boltzmann factors and equality of chemical potential."
  ],
  "concepts": [
    "matter-crossing-a-boundary",
    "chemical-equilibrium-of-matter"
  ],
  "labs": [
    "atoms-choosing-between-two-boxes"
  ],
  "checks": {
    "size": [
      {
        "id": "attraction",
        "label": "Energy of attraction (kJ/mol) · Absolute tolerance 0.3",
        "target": 11.4,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "The energy must balance RT times the logarithm of the density ratio."
      }
    ],
    "heat": [
      {
        "id": "ratio-hot",
        "label": "Density ratio at 398 K · Absolute tolerance 1.0",
        "target": 31.5,
        "abs_tol": 1.0,
        "rel_tol": 0,
        "feedback": "The attraction stays the same while RT grows."
      }
    ]
  }
}
---

A storage tank is filled with a porous solid. Gas inside the pores should be $100$ times denser than the gas outside at $298\,\mathrm K$. Treat the gas in the pores as dilute, with a uniform attractive energy.

## [guess] Decide before calculating

Which is closest to the attraction you need: $0.1RT$, $5RT$, or $100RT$? Explain your choice in one or two sentences.

### Hint: Think in factors of e

Each $RT$ of attraction multiplies the density by about $2.7$.

### Solution

About $5RT$. Five factors of $e$ give roughly $150$, and four give $55$. An attraction of $0.1RT$ changes the density by ten percent. An attraction of $100RT$ would trap the molecules permanently.

## [size] Put a number on it

Calculate the attraction in $\mathrm{kJ/mol}$. Compare it with a chemical bond, which is a few hundred $\mathrm{kJ/mol}$.

### Solution

Equal chemical potentials require $RT\ln100=(8.314)(298)\ln100=11.4\,\mathrm{kJ/mol}$. This is far weaker than a chemical bond. Ordinary attractions between a molecule and a surface are enough, which is why physical adsorption can be reversed.

## [heat] Judge a proposal

A colleague proposes to release the gas by heating the solid to $398\,\mathrm K$ at the same outside density and expects the pores to empty. What density ratio remains? What would you suggest?

### Hint: Keep the energy fixed

The molecules feel the same attraction. Only $RT$ has changed.

### Solution

The ratio becomes $e^{11{,}416/(8.314\times398)}=31.5$. The pores still hold much more gas than the space outside. Heating helps but does not empty them. Lowering the outside pressure at the same time reduces the amount in direct proportion, so a combined temperature and pressure swing works better.
