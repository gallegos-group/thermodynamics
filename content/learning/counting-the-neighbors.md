---
{
  "title": "Counting the neighbors",
  "description": "Read a liquid from its pair distribution and connect the first shell with an energy.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Liquid state",
  "objectives": [
    "Turn a pair distribution into a neighbor count.",
    "Estimate a cohesive energy."
  ],
  "prerequisites": [
    "The pair distribution function."
  ],
  "concepts": [
    "pair-distribution"
  ],
  "labs": [
    "looking-around-a-molecule"
  ],
  "checks": {
    "count": [
      {
        "id": "neighbors",
        "label": "Neighbors in the first shell · Absolute tolerance 0.3",
        "target": 12.7,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "Multiply the density by the shell volume and by the average of g."
      }
    ],
    "energy": [
      {
        "id": "cohesion",
        "label": "Energy of vaporization (kJ/mol) · Absolute tolerance 0.5",
        "target": 8.4,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Each pair is shared by two molecules."
      }
    ]
  }
}
---

In liquid krypton near its boiling point the reduced density is $\rho\sigma^3=0.80$. Between $r=\sigma$ and $r=1.5\sigma$ the pair distribution has an average value of $1.60$. It is zero for $r<\sigma$.

## [count] Count them

How many neighbors does an atom have within $1.5\sigma$?

### Solution

$0.80\times1.60\times\tfrac{4\pi}{3}(1.5^3-1)=12.7$.

## [energy] From neighbors to energy

The well depth of krypton is about $\varepsilon/k_B=165\,\mathrm K$. Assume that each neighbor in the shell has an average pair energy of $-0.97\varepsilon$. Estimate the energy needed to separate one mole of atoms.

### Solution

$\tfrac12\times12.7\times0.97\times165\,\mathrm K\times8.314\,\mathrm{J/(mol\,K)}=8.4\,\mathrm{kJ/mol}$. The heat of vaporization of krypton is about $9\,\mathrm{kJ/mol}$, which includes $RT\approx1\,\mathrm{kJ/mol}$ for pushing back the surroundings.

## [remove] Remove the attraction

A student predicts that $g(r)$ of this liquid would become flat if the attraction were switched off at constant density. What would you say?

### Solution

The rings would remain. At this density the atoms are arranged by their repulsion. What would change is the pressure, which would rise to a few thousand bar because nothing would pull the liquid together.
