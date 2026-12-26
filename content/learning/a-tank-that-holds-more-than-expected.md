---
{
  "title": "A tank that holds more than expected",
  "description": "Predict whether real tanks hold more or less than the ideal-gas law says, and choose an equation of state.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Real gases and equations of state",
  "objectives": [
    "Use reduced temperature and pressure to predict a departure.",
    "Judge an equation of state before trusting it."
  ],
  "prerequisites": [
    "Corresponding states and the Peng–Robinson equation."
  ],
  "concepts": [
    "equations-of-state-for-real-fluids",
    "from-crowding-and-attraction-to-an-equation-of-state"
  ],
  "labs": [
    "compressibility-of-real-gases"
  ],
  "checks": {
    "amount": [
      {
        "id": "moles",
        "label": "Amount in the tank (mol) · Absolute tolerance 8",
        "target": 204,
        "abs_tol": 2,
        "rel_tol": 0,
        "feedback": "Divide the ideal estimate by the compressibility factor."
      }
    ]
  }
}
---

A $20\,\mathrm L$ tank of carbon dioxide is kept at $320\,\mathrm K$. The critical point is $304.1\,\mathrm K$ and $73.8\,\mathrm{bar}$.

## [predict] Sketch before calculating

Sketch $\mathcal Z$ against pressure from $0$ to $400\,\mathrm{bar}$. Mark where attraction dominates and where crowding takes over. Explain each part of your sketch.

### Solution

The curve starts at one. With $T_r=1.05$ the molecules are sticky, so it falls steeply as the pressure approaches the critical pressure. It reaches a minimum near $0.34$ at about twice the critical pressure, where the molecules are nearly packed. Beyond that the volume hardly changes with pressure, so $\mathcal Z=Pv/(RT)$ rises almost in proportion to $P$.

## [amount] Fill the tank

At $100\,\mathrm{bar}$ the Peng–Robinson equation gives $\mathcal Z=0.391$ and the reference value is $0.369$. Use the reference value to calculate the amount in the tank and compare it with the ideal estimate.

### Solution

The ideal estimate is $(10^7)(0.020)/[(8.314)(320)]=75.2\,\mathrm{mol}$. The real amount is $75.2/0.369=204\,\mathrm{mol}$, almost three times as much. The equation of state changes the answer from a routine fill to a tank that is nearly full of dense fluid.

## [warm] Judge the risk

The filled tank is left in the sun and warms at constant volume. A colleague estimates the new pressure with $P_2=P_1T_2/T_1$. Is this safe? Explain using the two terms of the van der Waals equation.

### Solution

It is unsafe. At constant volume the attraction term stays the same while the thermal term grows. The thermal term is much larger than the total pressure, because attraction cancels most of it. A given percentage increase in temperature therefore raises the pressure by a much larger percentage. The colleague's estimate is too low.
