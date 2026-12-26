---
{
  "title": "Two ways to unmix",
  "description": "Calculate the least work of a separation and judge a distillation column.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Flow, power, and separation",
  "objectives": [
    "Calculate minimum work of separation.",
    "Judge a process by exergy."
  ],
  "prerequisites": [
    "Exergy and mixing."
  ],
  "concepts": [
    "minimum-work-of-separation"
  ],
  "labs": [
    "price-of-separation"
  ],
  "checks": {
    "minimum": [
      {
        "id": "work",
        "label": "Least work (kJ per mole of feed) · Absolute tolerance 0.02",
        "target": 0.81,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Use the entropy of ideal mixing at 298 K."
      }
    ]
  }
}
---

A stream has mole fraction $0.10$ of a valuable product in a solvent. The mixture is nearly ideal.

## [minimum] The least work

Find the least work at $298\,\mathrm K$ to separate one mole of feed completely.

### Solution

$-RT\,[0.1\ln0.1+0.9\ln0.9]=2.479\times0.325=0.81\,\mathrm{kJ}$.

## [column] Which one should boil?

The product boils *higher* than the solvent. A column would evaporate all the solvent. Its heat of vaporization is $35\,\mathrm{kJ/mol}$. Compare the heat with the least work. What if the product were the one that boils lower?

### Solution

At least $0.9\times35\approx32\,\mathrm{kJ}$ of heat are needed, about forty times the least work. If the product boiled lower, only a tenth of the feed, plus the reflux, would have to evaporate.

## [idea] A cheaper idea

Propose a method that touches the rare molecule and not the solvent. What must be paid afterwards?

### Solution

A solid or a second liquid can pick up the product. It must bind strongly enough to work at low concentration. The bond must be broken again to release the product, and this costs work. The best sorbent binds just strongly enough.
