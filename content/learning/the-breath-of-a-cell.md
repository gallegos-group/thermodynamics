---
{
  "title": "How large can a cell be?",
  "description": "A thought experiment on why life is small and needs pipes.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Diffusion, interfaces, and the critical point",
  "objectives": [
    "Use the square-root law of diffusion.",
    "Decide between diffusion and flow."
  ],
  "prerequisites": [
    "Random walks and Fick’s law."
  ],
  "concepts": [
    "random-walk-diffusion"
  ],
  "labs": [
    "a-crowd-of-walkers"
  ],
  "checks": {
    "time": [
      {
        "id": "seconds",
        "label": "Diffusion time across 20 µm (s) · Absolute tolerance 0.01",
        "target": 0.1,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Use t = x²/(2D) with x in meters."
      }
    ]
  }
}
---

Oxygen diffuses in water with $D\approx2\times10^{-9}\,\mathrm{m^2/s}$. Imagine yourself without lungs, heart, and blood.

## [guess] A body of still water

Oxygen enters only through the skin. Guess how long it takes to reach the middle of a finger, $1\,\mathrm{cm}$ in.

### Solution

About $7$ hours. The cells there would have suffocated long before.

## [time] One cell

How long does oxygen need to cross $20\,\mathrm{\mu m}$?

### Solution

$(20\times10^{-6})^2/(2\times2\times10^{-9})=0.1\,\mathrm s$.

## [pipes] Design a supply

Most cells of your body lie within a few hundredths of a millimeter of a blood vessel. Explain this number. Why would vessels ten times as far apart not serve ten times as many cells ten times as slowly, but fail?

### Solution

At ten times the distance diffusion takes a hundred times as long, while the cell uses oxygen at the same rate. The supply would fall far behind, and the tissue in the middle would die.

## [giant] The giant bacterium

A few bacteria are almost a millimeter long. Suggest two tricks that let them survive.

### Solution

They can keep the living material in a thin layer around an empty or stored center, so distances stay short. They can stir themselves, or live where nutrients flow past. They can also live slowly.

## [plant] A chemical plant

A porous catalyst bead has a diameter of $3\,\mathrm{mm}$. A fast reaction takes place inside. Is the center of the bead useful? What would you change?

### Solution

If the reaction uses up the molecules faster than they can diffuse in, the center is starved. Use smaller beads, a thin active shell, or wide channels that lead inside. Smaller beads cost more pressure drop.
