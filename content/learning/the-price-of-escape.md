---
{
  "title": "The price of escape",
  "description": "Boil four liquids in a closed kettle, and measure what a molecule pays to leave its neighbors.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Get a heat of vaporization from pressures alone.",
    "Compare the entropy gained by molecules that escape."
  ],
  "prerequisites": [
    "Probabilities that fall with energy over kT.",
    "Molecules attract each other."
  ],
  "concepts": [
    "vapor-pressure",
    "phase-coexistence-conditions"
  ],
  "labs": [
    "bench-closed-kettle",
    "splitting-a-fluid",
    "vapor-pressure-from-an-equation-of-state"
  ],
  "checks": {
    "explain": [
      {
        "id": "water-price",
        "label": "Price of escape for water (kJ/mol) · Absolute tolerance 1.5",
        "target": 42.6,
        "abs_tol": 1.5,
        "rel_tol": 0,
        "feedback": "Measure water along the whole range and use the best values of the second explanation."
      }
    ],
    "attack": [
      {
        "id": "mountain",
        "label": "Boiling temperature of water where the air has 0.70 atm (°C) · Absolute tolerance 1.5",
        "target": 90.4,
        "abs_tol": 1.5,
        "rel_tol": 0,
        "feedback": "Set the vapor pressure equal to 0.70 atm and solve for 1/T."
      }
    ]
  }
}
---

In cold methane the attraction almost won. In a liquid it has won. The molecules stay together, and each one that leaves must break away from its neighbors.

Pump all air out of a small kettle and leave some liquid in it. Molecules leave the liquid until as many return as escape. The gauge shows the pressure of the vapor that is then above the liquid.

## [guess] Twice as warm, twice the pressure?

In a sealed bulb of gas, the pressure rose by about a third from $20$ to $120\,^\circ\mathrm C$. How much does the vapor pressure of water rise over the same range? By a third? Ten times? A hundred times?

{{notebook:guess|My guess, and my reason}}

### Solution: Compare with other guesses

If only the speed of the molecules mattered, a third would be right. Ask yourself what else changes when a liquid is warmed. Is the *number* of molecules in the vapor fixed?

## [measure] Heat the kettle

Measure water along the whole range, and then the other three liquids.

{{experiment:bench-closed-kettle}}

{{notebook:saw|What I saw}}

### Solution: What you should see

Water goes from about $2\,\mathrm{kPa}$ at $293\,\mathrm K$ to about $200\,\mathrm{kPa}$ at $393\,\mathrm K$. That is a factor of nearly a hundred. The curves bend upward steeply. Drawn as $\ln P$ against $1/T$, all four become nearly straight lines.

## [explain] What does a straight line mean here?

A molecule in the liquid needs an energy $L$ to leave. Thermal motion offers about $RT$ per mole. What share of the molecules can pay? Try both explanations on water.

### Hint: You have met this before

In cold copper, a vibration with a step $\theta$ was open with a chance near $e^{-\theta/T}$.

### Solution

The chance to pay is $e^{-L/(RT)}$, so

$$
\ln P=\text{constant}-\frac{L}{RT},
$$

a straight line against $1/T$ with the slope $-L/R$. For water $L\approx43\,\mathrm{kJ/mol}$. You have measured the heat of boiling without measuring any heat. With a calorimeter, one finds $40.7\,\mathrm{kJ/mol}$ at $100\,^\circ\mathrm C$ and $44$ at $25\,^\circ\mathrm C$.

## [attack] A pattern, and a small lie

First use the result. On a mountain at $3000\,\mathrm m$ the air has $0.70\,\mathrm{atm}$. At which temperature does water boil there?

Then divide the price of escape by the boiling temperature for all four liquids. What do pentane and benzene have in common? What is different about ethanol and water?

Last, look at what is left over from the best line. Is it noise?

### Solution

$\frac1T=\frac1{373}+\frac{8.314\times0.357}{42\,600}$ gives $363.5\,\mathrm K$, about $90\,^\circ\mathrm C$.

| | $L$ (kJ/mol) | $T_b$ (K) | $L/T_b$ (J/(mol K)) |
|---|---|---|---|
| Pentane | 26.6 | 309 | 86 |
| Benzene | 32.6 | 354 | 92 |
| Ethanol | 41.2 | 352 | 117 |
| Water | 42.6 | 373 | 114 |

$L/T_b$ is the entropy that a mole of molecules gains when it escapes. Pentane and benzene gain about the same, since each molecule gets about the same extra room. Frederick Trouton noticed this in 1884. Water and ethanol gain more. They must have been *more ordered as liquids*. Their molecules hold on to each other in fixed directions, by hydrogen bonds.

The residue is a shallow arch, so it is not noise. The price of escape is a little lower when it is warmer, because the warm liquid is looser. We called it constant, and that was the small lie.

## [close] Say it with everything closed

Why does a pressure cooker work? Why does the vapor pressure rise so much faster than the pressure of a gas?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

In a sealed gas the number of molecules is fixed, and only their motion grows. Over a liquid the number grows too, and very fast, because each kelvin lets many more molecules pay the price. In a pressure cooker, the water must reach a higher vapor pressure before it can boil, so it becomes hotter.

Here all molecules paid the same price, because all neighbors were alike. What if they are not?

*The theory:* [Why does the vapor pressure rise so steeply?](../concepts/why-a-fluid-splits-in-two.html#why-does-the-vapor-pressure-rise-so-steeply) *More to play with:* [splitting a fluid](../lab/phase-equilibrium.html#splitting-a-fluid).
