---
{
  "title": "Listening to a heat of boiling",
  "description": "Read the inside of a liquid from its heat of vaporization.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Phase equilibrium",
  "objectives": [
    "Interpret an entropy of vaporization as a change in room and order.",
    "Detect directional attraction from thermal data."
  ],
  "prerequisites": [
    "Entropy of vaporization and corresponding states."
  ],
  "concepts": [
    "vapor-pressure",
    "why-a-fluid-splits-in-two"
  ],
  "labs": [],
  "checks": {
    "entropy": [
      {
        "id": "xenon-heat",
        "label": "Estimated heat of vaporization of xenon (kJ/mol) · Absolute tolerance 0.4",
        "target": 12.1,
        "abs_tol": 0.4,
        "rel_tol": 0,
        "feedback": "Simple fluids gain about 73 J/(mol K) on boiling."
      }
    ]
  }
}
---

Simple liquids gain about $73\,\mathrm{J/(mol\,K)}$ when they boil at one atmosphere.

## [entropy] Predict xenon

Xenon boils at $165\,\mathrm K$. Predict its heat of vaporization. What allows you to use data for argon and methane?

### Solution

$73\times165=12.0\,\mathrm{kJ/mol}$. The reference value is $12.5\,\mathrm{kJ/mol}$. Xenon atoms are round and interact with the same shape of pair energy as argon. By corresponding states they gain nearly the same entropy on boiling.

## [ethanol] Explain an outlier

Ethanol boils near $351\,\mathrm K$ and needs about $39\,\mathrm{kJ/mol}$. What is its entropy of vaporization? What does it say about the liquid?

### Solution

About $111\,\mathrm{J/(mol\,K)}$, similar to water. The molecules lose more than closeness when they leave. In the liquid they are held in particular orientations by hydrogen bonds, so the liquid is more ordered than one made of round molecules.

## [acid] A surprise

Acetic acid boils near $391\,\mathrm K$ and needs only about [$24\,\mathrm{kJ/mol}$](https://webbook.nist.gov/cgi/cbook.cgi?ID=C64197&Mask=4), or $61\,\mathrm{J/(mol\,K)}$. It certainly forms hydrogen bonds. How can its value be below that of argon?

### Hint: Ask what is in the vapor

Pressure counts independent movers.

### Solution

Many acetic acid molecules leave the liquid as pairs that remain bonded in the vapor. The bonds within a pair are never broken, and one mole of molecules yields much less than one mole of independent movers. Both effects reduce the heat and the entropy. To describe such a fluid, a model must follow which sticky spots are bonded in each phase.
