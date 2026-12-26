---
{
  "title": "Heating a house honestly",
  "description": "Compare four ways to keep a room warm with one measure.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Flow, power, and separation",
  "objectives": [
    "Calculate exergy of heat.",
    "Rank processes by lost work."
  ],
  "prerequisites": [
    "Heat pumps and exergy."
  ],
  "concepts": [
    "vapor-compression",
    "exergy"
  ],
  "labs": [
    "pumping-heat"
  ],
  "checks": {
    "least": [
      {
        "id": "work",
        "label": "Least work for 10 kJ of heat (kJ) · Absolute tolerance 0.01",
        "target": 0.683,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Heat Q at temperature T contains the work Q(1 − T0/T)."
      }
    ]
  }
}
---

It is $0\,^\circ\mathrm C$ outside and the room should stay at $20\,^\circ\mathrm C$. Every second $10\,\mathrm{kJ}$ leak through the walls.

## [least] The honest price

What is the least work that replaces the heat of one second?

### Solution

$10(1-273.15/293.15)=0.68\,\mathrm{kJ}$.

## [rank] Four ways

Rank by fuel use: an electric heater; a heat pump that delivers $4\,\mathrm{kJ}$ per $\mathrm{kJ}$ of electricity; a gas furnace that uses all the heat of the flame; a power plant that sends its waste heat to houses. The electricity comes from gas with $50$ percent efficiency.

### Solution

For $10\,\mathrm{kJ}$ of heat the heater needs $20\,\mathrm{kJ}$ of gas, the furnace $10$, and the heat pump $5$. The heated district uses waste heat, and its price is the electricity lost because the plant condenses at a higher temperature. This is often the smallest of all.

## [paradox] More than all of it

The heat pump delivers twice the energy of the gas burned for it. Where does the other half come from? Does it break the first or the second law?

### Solution

From the cold air outside. The first law counts it as an input. The second law allows it, because the work supplied, $2.5\,\mathrm{kJ}$, exceeds the least work of $0.68\,\mathrm{kJ}$.

## [design] Lower the price further

Name two changes to the house that let the same heat pump do better, and say which temperature each one changes.

### Solution

Large floor or wall heaters lower the condensation temperature. A pipe in the ground gives a warmer source than the winter air. Insulation reduces the heat itself and helps every method.
