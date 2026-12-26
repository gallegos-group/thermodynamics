---
{
  "title": "Size up a molecule from its liquid",
  "description": "Estimate the size and attraction of a krypton atom from its liquid and predict how the gas will behave.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Real gases and equations of state",
  "objectives": [
    "Estimate molecular constants from everyday properties.",
    "Predict which effect dominates in the gas."
  ],
  "prerequisites": [
    "The shape of the pair energy and the Boyle temperature."
  ],
  "concepts": [
    "when-molecules-feel-each-other",
    "pairs-and-the-virial-expansion"
  ],
  "labs": [
    "two-molecules-at-a-distance"
  ],
  "checks": {
    "size": [
      {
        "id": "diameter",
        "label": "Estimated diameter (nm) · Absolute tolerance 0.01",
        "target": 0.385,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Take the cube root of the volume per atom."
      }
    ],
    "strength": [
      {
        "id": "depth",
        "label": "Estimated well depth divided by kB (K) · Absolute tolerance 6",
        "target": 161,
        "abs_tol": 6,
        "rel_tol": 0,
        "feedback": "Share the energy among six pairs per atom."
      }
    ]
  }
}
---

Liquid krypton boils at $120\,\mathrm K$. There its molar volume is $34.3\,\mathrm{cm^3/mol}$, and separating the atoms takes about $8.0\,\mathrm{kJ/mol}$ after removing the work against the atmosphere.

## [size] How big is the atom?

Estimate the diameter from the volume of the liquid. Should krypton come out larger or smaller than argon, for which the same estimate gave $0.36\,\mathrm{nm}$?

### Solution

The volume per atom is $34.3/6.022\times10^{23}=5.70\times10^{-23}\,\mathrm{cm^3}=0.0570\,\mathrm{nm^3}$. The cube root is $0.385\,\mathrm{nm}$. Krypton has more electrons and is somewhat larger than argon.

## [strength] How sticky is it?

Estimate $\varepsilon/k_B$ by assuming twelve neighbors per atom.

### Hint: Share each pair

Twelve neighbors make six pairs per atom.

### Solution

$8000/6=1333\,\mathrm{J/mol}$ per pair. Dividing by $R$ gives $\varepsilon/k_B\approx160\,\mathrm K$. The larger, softer electron cloud of krypton is easier to distort, so its attraction is stronger than argon's.

## [predict] Predict the gas

Without further calculation, decide whether krypton gas at $298\,\mathrm K$ has a more or less negative second virial coefficient than argon. Then estimate the temperature at which $B$ changes sign.

### Hint: Use the shape of the curve

For this shape of pair energy, $B=0$ near $3.4\,\varepsilon/k_B$.

### Solution

More negative. Krypton atoms are stickier at the same temperature. The sign change should occur near $3.4\times160\approx550\,\mathrm K$, compared with about $410\,\mathrm K$ for argon. Room temperature is far below it, so krypton pushes softer than an ideal gas.
