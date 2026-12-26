---
{
  "title": "A cloud in a bottle",
  "description": "A workbook that rebuilds Wilson’s experiment step by step.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Diffusion, interfaces, and the critical point",
  "objectives": [
    "Combine expansion, vapor pressure, and nucleation.",
    "Explain the sharp onset of condensation."
  ],
  "prerequisites": [
    "Adiabatic expansion, vapor pressure, and nucleation."
  ],
  "concepts": [
    "nucleation",
    "kelvin-equation"
  ],
  "labs": [
    "birth-of-a-droplet"
  ],
  "checks": {
    "cool": [
      {
        "id": "temperature",
        "label": "Temperature after the expansion (K) · Absolute tolerance 0.5",
        "target": 263.1,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "For air T V^0.4 stays constant."
      }
    ],
    "excess": [
      {
        "id": "ratio",
        "label": "Supersaturation S · Absolute tolerance 0.3",
        "target": 5.8,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "Reduce the pressure by 1.31^1.4, then divide by the new equilibrium pressure."
      }
    ]
  }
}
---

You need a clear bottle, a little water, and a match. Squeeze the closed bottle, release it, and look. Then add a breath of smoke and repeat. If you have no bottle, imagine it. Now explain what Wilson measured with a better apparatus.

Air saturated with water at $293.15\,\mathrm K$ expands suddenly by a factor of $1.31$ in volume.

## [cool] Cool the air

Find the temperature after the expansion. No heat enters.

### Solution

$293.15\times1.31^{-0.4}=263.1\,\mathrm K$.

## [excess] Count the excess

The equilibrium pressure of water is $2313\,\mathrm{Pa}$ at the start and $273\,\mathrm{Pa}$ for supercooled water at the end. Find $S$.

### Hint: The pressure of the vapor

All partial pressures fall in the same ratio, $1.31^{1.4}=1.46$.

### Solution

$2313/1.46/273=5.8$.

## [hill] Find the hill

Use the experiment with $S=5.8$ and $263\,\mathrm K$. Note the critical radius, the number of molecules, and the rate. Then repeat for $S=4$. Which of the numbers changes most, and why?

### Solution

The radius is about $0.72\,\mathrm{nm}$ with some $50$ molecules, and the rate is near $10^5$. At $S=4$ the radius grows only by a quarter, but the rate falls by about twelve powers of ten. The barrier is in the exponent.

## [smoke] Explain the smoke

Why does smoke turn the invisible result into a thick fog, although it adds no water? Where does its effect appear in the formula?

### Solution

A particle offers a curved surface that is already much larger than the critical radius. The water only has to cover it, so the barrier almost disappears. The volume term is the same.

## [ends] Change one thing

Predict what happens with (a) helium in place of air, (b) a slow expansion, (c) a bottle at $313\,\mathrm K$.

### Solution

(a) Helium cools more, $TV^{2/3}$ is constant, so $S$ is larger. (b) Heat enters from the walls, and little fog forms. (c) The warm air holds more vapor, and the fog is denser.
