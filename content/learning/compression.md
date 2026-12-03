---
{
  "title": "Isothermal compression workbook",
  "description": "Track the signs of work and heat for a reversible ideal-gas compression.",
  "slug": "isothermal-compression",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Work and heat",
  "objectives": [
    "Predict and check the signed work and heat for reversible compression."
  ],
  "prerequisites": [
    "Ideal-gas pressure and the first law for a closed system."
  ],
  "concepts": [
    "isothermal-work"
  ],
  "labs": [
    "isotherm"
  ],
  "checks": {
    "calculate": [
      {
        "id": "work-answer",
        "label": "Work on the gas (kJ)",
        "target": 1.73,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Check the sign for decreasing volume and convert joules to kilojoules."
      }
    ]
  }
}
---

One mole of an ideal gas is compressed reversibly at 300 K from 20 L to 10 L. Heat and work are positive into the gas.

## [predict] Predict before calculating

Is the work on the gas positive or negative? Is heat absorbed or released if the temperature stays constant?

### Hint: Hint about work

The volume decreases during compression while pressure stays positive.

### Hint: Hint about heat

The internal energy of an ideal gas depends only on temperature. Apply the first law with zero change in internal energy.

### Solution

Work is positive into the gas. To keep its internal energy constant, an equal amount of energy leaves as heat.

## [calculate] Calculate and check

Multiply $-nRT$ by the natural logarithm of the final-to-initial volume ratio. Use $R=8.314\,\mathrm{J/(mol\cdot K)}$ and report the work in kJ.

### Solution

For $P=nRT/V$ the work into the gas is
$$
W=-\int_{V_i}^{V_f}P\,dV=-nRT\ln(V_f/V_i)\approx +1.73\,\mathrm{kJ}.
$$
Since the internal energy is constant, $\Delta U=Q+W=0$ and $Q=-W\approx-1.73\,\mathrm{kJ}$. Heat leaves the gas.
