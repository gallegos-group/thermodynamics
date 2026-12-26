---
{
  "title": "Who wins, crowding or lingering?",
  "description": "Use a square well to calculate the balance between room and attraction, then explain it.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Real gases and equations of state",
  "objectives": [
    "Calculate a second virial coefficient from an excess chance.",
    "Explain a sign change without equations."
  ],
  "prerequisites": [
    "The second virial coefficient as an integral of excess chance."
  ],
  "concepts": [
    "pairs-and-the-virial-expansion"
  ],
  "labs": [
    "crowding-against-lingering"
  ],
  "checks": {
    "balance": [
      {
        "id": "boyle",
        "label": "Reduced Boyle temperature kBT/ε · Absolute tolerance 0.03",
        "target": 2.85,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Set the gain in the well equal to the loss in the core."
      }
    ],
    "estimate": [
      {
        "id": "factor",
        "label": "PV/(RT) at 10 bar · Absolute tolerance 0.003",
        "target": 0.978,
        "abs_tol": 0.003,
        "rel_tol": 0,
        "feedback": "Use one plus BP divided by RT."
      }
    ]
  }
}
---

Two molecules cannot come closer than $\sigma$. Between $\sigma$ and $1.5\sigma$ they attract with constant energy $-\varepsilon$. Farther apart they ignore each other.

## [balance] Find the balance

The core removes a volume proportional to $\sigma^3$. The well has a volume proportional to $(1.5^3-1)\sigma^3=2.375\,\sigma^3$, and there the excess chance is $e^{\varepsilon/(k_BT)}-1$. At what $k_BT/\varepsilon$ do the two cancel?

### Hint: Write the condition

$2.375\,(e^{\varepsilon/(k_BT)}-1)=1$.

### Solution

$e^{\varepsilon/(k_BT)}=1.421$, so $\varepsilon/(k_BT)=0.3514$ and $k_BT/\varepsilon=2.85$. The well is shallow compared with thermal energy, but it covers more volume than the core. Lingering a little in a large region balances total exclusion from a small one.

## [explain] Explain without equations

A friend says that real gases always take less space than ideal gases because molecules attract. Correct the statement in three sentences or fewer.

### Solution

Attraction makes a gas softer only when molecules move slowly enough to linger near each other. At high temperature they do not, and the space that each one occupies makes the gas harder to compress. Which effect wins depends on the ratio of thermal energy to attraction.

## [estimate] Use it

Nitrogen at $200\,\mathrm K$ has $B=-36\,\mathrm{cm^3/mol}$, and at $500\,\mathrm K$ it has $B=+17\,\mathrm{cm^3/mol}$. A design uses the ideal-gas law at $10\,\mathrm{bar}$. Estimate the $\mathcal Z$ that it ignores at $200\,\mathrm K$. Would you accept the ideal-gas law at both temperatures?

### Solution

At $200\,\mathrm K$, $RT/P=1663\,\mathrm{cm^3/mol}$ and $\mathcal Z=1-36/1663=0.978$. At $500\,\mathrm K$ the correction is about $+0.4$ percent. The ideal-gas law is acceptable at the higher temperature for nearly any purpose. At the lower one it is two percent off, which is fine for a pipe and poor for a flow meter.
