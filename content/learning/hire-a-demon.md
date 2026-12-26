---
{
  "title": "Hiring a demon",
  "description": "Decide whether a careless demon is worth its wages.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Side trails",
  "objectives": [
    "Convert information into work.",
    "Include the memory in the balance of entropy."
  ],
  "prerequisites": [
    "Entropy of a two-state distribution."
  ],
  "concepts": [
    "landauer-principle",
    "information-and-work"
  ],
  "labs": [
    "a-demon-at-the-door"
  ],
  "checks": {
    "bit": [
      {
        "id": "work",
        "label": "Work of one perfect bit at 300 K (10⁻²¹ J) · Absolute tolerance 0.03",
        "target": 2.87,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "kT ln 2 with k = 1.381×10⁻²³ J/K."
      }
    ],
    "careless": [
      {
        "id": "gain",
        "label": "Gain per molecule (kT) · Absolute tolerance 0.005",
        "target": 0.368,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "ln 2 minus the entropy of a 10/90 distribution."
      }
    ]
  }
}
---

## [bit] Wages

How much work can one bit deliver at $300\,\mathrm K$?

### Solution

$k_BT\ln2=2.87\times10^{-21}\,\mathrm J$.

## [careless] A careless demon

This demon decides wrongly in $10\%$ of the cases. What does it earn per molecule, in units of $k_BT$?

### Solution

The sorted gas still has the entropy $-0.9\ln0.9-0.1\ln0.1=0.325$ per molecule. The gain is $0.693-0.325=0.368\,k_BT$. A tenth of errors costs almost half of the wages.

## [cost] The bill

It writes one bit per molecule. What does erasing cost, and what is the balance of a cycle?

### Solution

Erasing costs at least $0.693\,k_BT$. The balance is $-0.325\,k_BT$ per molecule. The loss is the entropy of its mistakes.

## [clever] A clever clerk

A clerk reads both the notes and the gas. The clerk uses the correct results to reduce the cost of erasing. Can the balance become positive?

### Solution

It can reach zero, but not more. The best use of all the knowledge about the gas returns exactly what was invested, as in a reversible cycle.

## [life] Demons in the wild

Many proteins move ions from the side with few to the side with many. Which fuel plays the role of the blank paper? What would you measure to show that no law is broken?

### Solution

Many such pumps split ATP, whose reaction is far from equilibrium. Others let another ion run down its own gradient. Measure the free energy that the fuel gives up per cycle, and compare it with the work of moving the ions. The first must be at least as large as the second.
