---
{
  "title": "Which gases does a planet keep?",
  "description": "Reason from the speeds of atoms to the makeup of an atmosphere.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Compare thermal speeds of different gases.",
    "Explain why rare fast atoms matter."
  ],
  "prerequisites": [
    "The Maxwell–Boltzmann distribution of speeds."
  ],
  "concepts": [
    "speeds-of-molecules"
  ],
  "labs": [
    "speeds-of-gas-molecules"
  ],
  "checks": {
    "compare": [
      {
        "id": "rms-helium",
        "label": "Typical speed of helium at 1000 K (km/s) · Absolute tolerance 0.03",
        "target": 2.5,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Use the square root of 3RT/M with the molar mass in kilograms per mole."
      }
    ]
  }
}
---

High above a planet, at $1000\,\mathrm K$, atoms rarely collide. An atom moving upward faster than the escape speed may leave. For Earth that speed is about $10.8\,\mathrm{km/s}$ at this height.

## [predict] Predict the ranking

Hydrogen atoms, helium atoms, and oxygen atoms are all at $1000\,\mathrm K$. Which has the largest mean kinetic energy? Which moves fastest?

### Solution

They all have the same mean kinetic energy, $\tfrac32k_BT$. The lightest moves fastest, so the order is hydrogen, helium, oxygen.

## [compare] Compare with escape

Calculate the root-mean-square speed of helium. It is well below the escape speed. Does that settle whether helium stays?

### Solution

$\sqrt{3(8.314)(1000)/0.004003}=2.50\,\mathrm{km/s}$. This does not settle the question. The speeds are spread out, and an atmosphere has had billions of years to lose its fastest atoms. As long as collisions keep refilling the fast tail, the loss continues. The size of the tail matters, not only the typical speed.

## [moon] Transfer the idea

The Moon's escape speed is about a quarter of Earth's near the surface, and its sunlit side is hot. Explain why the Moon has almost no atmosphere. Would a cold, small body far from the Sun be able to keep one?

### Hint: Look at the exponent

The fraction of escaping atoms contains $e^{-mv^2/(2k_BT)}$ with $v$ the escape speed.

### Solution

A quarter of the escape speed makes the exponent sixteen times smaller, so even heavy gases have a large fast tail over long times. A cold body can do better, because lowering $T$ raises the exponent again. What matters is the ratio of the energy needed to escape to the thermal energy.
