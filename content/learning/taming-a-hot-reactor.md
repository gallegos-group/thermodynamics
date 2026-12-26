---
{
  "title": "Taming a hot reactor",
  "description": "Combine an energy balance with an equilibrium curve.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Reactions and binding",
  "objectives": [
    "Use formation enthalpies.",
    "Explain the limit of an adiabatic reactor."
  ],
  "prerequisites": [
    "Heats of reaction and the van ’t Hoff equation."
  ],
  "concepts": [
    "heat-of-reaction",
    "vant-hoff-equation"
  ],
  "labs": [
    "how-hot-is-a-flame",
    "balance-of-a-reaction"
  ],
  "checks": {
    "heat": [
      {
        "id": "enthalpy",
        "label": "Heat of reaction at 298 K (kJ/mol) · Absolute tolerance 0.2",
        "target": -41.2,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Products minus reactants, with the values in the article."
      }
    ]
  }
}
---

## [heat] Read the table

Use the enthalpies of formation in the article to find the heat of ${\rm CO+H_2O(g)\rightleftharpoons CO_2+H_2}$.

### Solution

$-393.5-(-110.5-241.8)=-41.2\,\mathrm{kJ/mol}$.

## [rise] How warm does it get?

A gas with $10$ percent carbon monoxide and much steam enters at $600\,\mathrm K$. Its heat capacity is about $33\,\mathrm{J/(mol\,K)}$. Estimate the temperature if all of the carbon monoxide reacts without heat loss. What does this do to the equilibrium?

### Solution

$0.10\times41{,}200/33\approx125\,\mathrm K$, so the gas reaches about $725\,\mathrm K$. Heating lowers $K$ of an exothermic reaction. The last part of the conversion becomes impossible at the higher temperature.

## [stages] Design with two beds

Plants use a hot bed followed by a cooler and a second, colder bed. Why not use only the cold bed?

### Solution

At low temperature the reaction is slow and would need a very large bed. The hot bed converts most of the gas quickly. The cold bed finishes the small remainder, where the equilibrium is favorable. The heat removed between them can make steam.
