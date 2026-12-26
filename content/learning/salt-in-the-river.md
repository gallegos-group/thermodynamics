---
{
  "title": "Salt in the river",
  "description": "Use the screening length to explain sediment, solubility, and membranes.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Estimate a Debye length.",
    "Predict the effect of charge."
  ],
  "prerequisites": [
    "Debye–Hückel theory."
  ],
  "concepts": [
    "debye-length",
    "debye-huckel"
  ],
  "labs": [
    "ions-and-their-clouds"
  ],
  "checks": {
    "length": [
      {
        "id": "debye",
        "label": "Debye length in river water (nm) · Absolute tolerance 0.3",
        "target": 9.6,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "Use 0.304 nm divided by the square root of the ionic strength."
      }
    ]
  }
}
---

River water has an ionic strength of $0.0010\,\mathrm{mol/L}$ and seawater about $0.7\,\mathrm{mol/L}$. Clay particles carry negative charge.

## [length] How thick is the cloud?

Calculate the Debye length in the river.

### Solution

$0.304/\sqrt{0.0010}=9.6\,\mathrm{nm}$. In the sea it is $0.36\,\mathrm{nm}$.

## [delta] Build a delta

Explain why the clay settles where the river meets the sea. Which force pulls the particles together, and why did it not act in the river?

### Solution

The ordinary attraction between surfaces acts over a few nanometers. In the river the clouds extend farther than that, and their repulsion keeps the particles apart. In the sea the clouds are thinner than the range of the attraction, so the particles stick together and sink.

## [alum] Clear the water

Water works add aluminum salts with ions of charge $+3$ to remove clay. Give two reasons why they work better than table salt.

### Solution

The ionic strength contains the square of the charge, so each ion contributes nine times as much to screening. In addition, the electric energy of a triply charged ion next to a negative surface is much larger than $k_BT$. Such ions bind to the clay and neutralize it.
