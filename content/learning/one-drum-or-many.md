---
{
  "title": "One drum or many?",
  "description": "Follow a flash, a cascade, and an azeotrope with physical reasoning.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Solve an ideal flash.",
    "Explain how to pass an azeotrope."
  ],
  "prerequisites": [
    "Raoult’s law and phase diagrams."
  ],
  "concepts": [
    "modified-raoult",
    "azeotrope"
  ],
  "labs": [
    "boiling-diagram"
  ],
  "checks": {
    "flash": [
      {
        "id": "liquid",
        "label": "Benzene mole fraction in the liquid · Absolute tolerance 0.01",
        "target": 0.41,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "At fixed T and P the two compositions follow from the two vapor pressures."
      }
    ]
  }
}
---

A mixture of benzene and toluene is held at $368\,\mathrm K$ and $1.013\,\mathrm{bar}$, where $P^{\rm sat}=1.56$ and $0.633\,\mathrm{bar}$.

## [flash] The liquid composition

Find the mole fraction of benzene in the liquid. Do you need to know the composition of the feed?

### Solution

$x(1.56)+(1-x)(0.633)=1.013$ gives $x=0.41$. The feed is not needed. With two components, two phases, and fixed $T$ and $P$, the phase rule leaves no freedom.

## [feed] Change the feed

The feed changes from $50$ to $30$ percent benzene. What happens in the drum?

### Solution

The liquid would have to contain $41$ percent and the vapor $63$ percent. A feed with $30$ percent lies outside this range, so no vapor forms and the drum contains only liquid.

## [break] Pass the azeotrope

Ethanol and water are distilled at $1\,\mathrm{bar}$ to near the azeotrope. Suggest two ways to obtain pure ethanol, and name the term in $x_i\gamma_iP_i^{\rm sat}$ that each one changes.

### Solution

Lower the pressure: the ratio of vapor pressures changes, and the azeotrope moves toward pure ethanol. Add a third substance that likes water, such as ethylene glycol: it changes the activity coefficients and holds the water back. A molecular sieve changes neither. It selects by size.
