---
{
  "title": "Rescuing a poor yield",
  "description": "Use movers and energy to plan a process around an unfavorable equilibrium.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Reactions and binding",
  "objectives": [
    "Predict the effect of temperature, pressure, and dilution.",
    "Calculate a composition from K."
  ],
  "prerequisites": [
    "Reaction equilibrium."
  ],
  "concepts": [
    "equilibrium-constant",
    "reaction-pressure"
  ],
  "labs": [
    "balance-of-a-reaction"
  ],
  "checks": {
    "calculate": [
      {
        "id": "conversion",
        "label": "Fraction converted at 1 bar · Absolute tolerance 0.01",
        "target": 0.302,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "For A ⇌ B + C from pure A the fraction is the square root of K/(K + P)."
      }
    ]
  }
}
---

An alkane A loses hydrogen in the gas: ${\rm A\rightleftharpoons B+H_2}$. The reaction absorbs heat. At the temperature of the reactor $K=0.10$.

## [predict] Predict first

Would you raise or lower the temperature and the pressure? Give the reason in terms of energy and movers.

### Solution

Raise the temperature, because the reaction absorbs energy and creates movers. Lower the pressure, because one molecule becomes two.

## [calculate] How much reacts?

Start with pure A at $1\,\mathrm{bar}$. What fraction is converted at equilibrium?

### Hint: Set up the amounts

With a fraction $x$ converted there are $1-x$, $x$, and $x$ moles, and $1+x$ in total.

### Solution

$K=\dfrac{x^2}{(1-x)(1+x)}P$, so $x=\sqrt{K/(K+P)}=\sqrt{0.10/1.10}=0.30$.

## [steam] Add something useless

The plant adds nine moles of steam per mole of A at the same total pressure. Steam does not react. Why does it help? Name one more benefit and one cost.

### Solution

Steam lowers the partial pressures, as a larger volume would. The side with more movers gains, and the conversion rises above $60$ percent. The steam also carries heat into a reaction that needs it. The cost is the energy to make steam and to separate it by condensation.

## [membrane] A wall for hydrogen

A membrane that passes only hydrogen surrounds the catalyst. What happens to the equilibrium constant and to the yield?

### Solution

The constant stays the same. Hydrogen leaves, the balance cannot be reached, and the reaction continues. The yield can approach completion.
