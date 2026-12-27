---
{
  "title": "Clean it by cooling",
  "description": "Design problem: purify a solid by dissolving it and letting it crystallize, and choose between more product and a purer one.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Freezing and dissolving",
  "objectives": [
    "Calculate how much of a solid returns from a cooled solution.",
    "Explain where an impurity goes and what brings it back."
  ],
  "prerequisites": [
    "The solubility of a solid and the lever rule."
  ],
  "concepts": [
    "ideal-solubility",
    "eutectic-point"
  ],
  "labs": [
    "the-coldest-mixture",
    "how-much-dissolves"
  ],
  "checks": {
    "yield": [
      {
        "id": "solvent",
        "label": "Cyclohexane for 100 mol of naphthalene (mol) · Absolute tolerance 1",
        "target": 44.5,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "At 64 °C the saturated liquid holds 0.692 naphthalene and 0.308 cyclohexane."
      },
      {
        "id": "returned",
        "label": "Naphthalene that returns as crystals (mol) · Absolute tolerance 0.6",
        "target": 95.8,
        "abs_tol": 0.6,
        "rel_tol": 0,
        "feedback": "At 10 °C each mole of solvent keeps 0.087/0.913 mol of naphthalene."
      }
    ],
    "purity": [
      {
        "id": "trapped",
        "label": "Impurity in the crystals after filtering (percent) · Absolute tolerance 0.03",
        "target": 0.21,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "The 5 mol of liquid have the same composition as the rest of the liquid."
      }
    ]
  }
}
---

A chemical plant makes naphthalene with a stain in it. For every $100\,\mathrm{mol}$ of naphthalene there are $2\,\mathrm{mol}$ of a yellow stranger. The customer accepts one mole in a thousand. You have cyclohexane, steam, and cold water. Can you clean the product without a column and without boiling it?

## [guess] Where does the stranger go?

You dissolve everything in warm cyclohexane and cool it. Naphthalene comes back as crystals. Will the stranger come back too? What do you assume about the shape of the molecules?

{{notebook:guess|My guess, and what it depends on}}

### Solution

If the stranger does not fit into the crystal of naphthalene, it is left in the liquid. It stays there as long as it is itself not saturated. So the crystals should be pure, and all the dirt should be in the liquid. This is an idealization. A molecule of nearly the same shape can slip in.

## [yield] A first design

These are [measured saturated solutions](https://trc.nist.gov/ThermoML/10.1016/j.fluid.2015.11.035.html).

| Temperature (°C) | Share of naphthalene |
|---:|---:|
| $64.2$ | $0.692$ |
| $53.2$ | $0.490$ |
| $37.5$ | $0.269$ |
| $27.2$ | $0.179$ |
| $10.3$ | $0.087$ |

Use just enough cyclohexane to dissolve the $100\,\mathrm{mol}$ at $64\,^\circ\mathrm C$, and cool to $10\,^\circ\mathrm C$. How much solvent do you need, and how much naphthalene returns? Ignore the stranger here.

### Hint: Follow the solvent

The cyclohexane never leaves the liquid. So calculate everything for one mole of cyclohexane.

### Solution

At $64\,^\circ\mathrm C$ one mole of cyclohexane holds $0.692/0.308=2.25$ moles of naphthalene. You need $100/2.25=44.5\,\mathrm{mol}$. At $10\,^\circ\mathrm C$ one mole holds $0.087/0.913=0.095$. So $4.2\,\mathrm{mol}$ stay dissolved and $95.8\,\mathrm{mol}$ return.

## [purity] The liquid that clings

You filter the crystals. They are wet. For the $95.8\,\mathrm{mol}$ of crystals about $5\,\mathrm{mol}$ of liquid cling to them, and when they dry the solvent leaves and the stranger does not. How pure is the product? Does it meet the specification of $0.1\%$?

### Solution

The liquid holds $44.5$ solvent, $4.2$ naphthalene, and $2$ stranger, together $50.7\,\mathrm{mol}$. The $5\,\mathrm{mol}$ that cling carry $5\times2/50.7=0.20\,\mathrm{mol}$ of the stranger. The crystals contain $0.21\%$. That is ten times better than before, and twice too much for the customer.

Notice where the dirt is. Not *in* the crystals, but *on* them.

## [improve] Three ways to improve

Compare three changes, and calculate each: (a) twice as much solvent, (b) washing the crystals with $10\,\mathrm{mol}$ of cold, clean cyclohexane that is already saturated with naphthalene, which removes nine tenths of the clinging dirt, (c) doing the whole operation twice.

{{notebook:improve|My comparison}}

### Hint: What changes in (a)?

Twice the solvent keeps twice as much naphthalene. It also dilutes the stranger to about one half.

### Solution

| | Returned (mol) | Impurity |
|---|---:|---:|
| First design | $95.8$ | $0.21\%$ |
| (a) Twice the solvent | $91.5$ | $0.11\%$ |
| (b) Wash | $95.8$ | $0.02\%$ |
| (c) Do it twice | about $92$ | $0.02\%$ |

More solvent costs product and does not quite reach the goal. Doing it twice works, but takes heat, solvent, and time again. The wash is the best offer. It attacks the dirt where it is. In (b) the wash must be *saturated*. Clean cyclohexane would dissolve a part of the product, about one mole for each ten moles of solvent.

## [colder] Why not colder?

Somebody proposes to cool to $-10\,^\circ\mathrm C$ to win the last $4\,\mathrm{mol}$. Look at the map of the two substances first.

{{experiment:the-coldest-mixture}}

### Solution

Below about $-7\,^\circ\mathrm C$ everything is solid. Cyclohexane crystals would lie beside the naphthalene, and the stranger would have nowhere to go. You would get all your naphthalene back, together with all the dirt.

Already near the eutectic you gain little. At $0\,^\circ\mathrm C$ the model of the map keeps a third less in the liquid than at $10$. So about $3\,\mathrm{mol}$ stay instead of $4.2$. For another solvent with a lower freezing point the answer could be different.

## [attack] Which assumption worries you most?

The calculation assumes equilibrium, pure crystals, and 5 moles of clinging liquid. You cool the tank ten times faster to save time. Which of the three fails first, and what do you see in the product?

{{notebook:attack|The assumption I would test first}}

### Solution

Quick cooling makes the liquid strongly supersaturated, and [many crystals begin at once](../concepts/interfaces-and-nucleation.html). They stay small. Small crystals have more surface, so more liquid clings to them. Fast growth can also enclose drops of liquid inside. Both make the product dirtier, although the equilibrium has not changed at all.

A test: crush a sample, wash it again, and measure. If the impurity falls strongly, it was enclosed or on the surface. If it does not, the stranger fits into the crystal, and you need another method.

## [close] Close everything

Explain why a crystal can be much purer than the liquid from which it grows, and why it never quite is.

### Solution

A crystal is a pattern. A molecule of another shape breaks it and costs much energy, so it is kept out by a large Boltzmann factor. The dirt then collects in the liquid. It comes back only with the liquid that clings to the crystals or is caught inside.
