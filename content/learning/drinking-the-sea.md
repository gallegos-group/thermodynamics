---
{
  "title": "Drinking the sea",
  "description": "Use osmotic pressure to judge a pump, a plant, and a survival story.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Estimate osmotic pressure by counting particles.",
    "Compare a process with its limit."
  ],
  "prerequisites": [
    "Dilute solutions."
  ],
  "concepts": [
    "osmotic-pressure",
    "henrys-law"
  ],
  "labs": [
    "strangers-in-a-crowd"
  ],
  "checks": {
    "brackish": [
      {
        "id": "pressure",
        "label": "Osmotic pressure (bar) · Absolute tolerance 0.1",
        "target": 2.5,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "Count both ions."
      }
    ]
  }
}
---

## [brackish] A well with salty water

Water from a well contains $0.050\,\mathrm{mol/L}$ of sodium chloride at $298\,\mathrm K$. What is its osmotic pressure?

### Solution

$\Pi=2\times0.050\times0.0831\times298=2.5\,\mathrm{bar}$.

## [compare] Choose a source

A town can desalinate this water or seawater at $27\,\mathrm{bar}$. Compare the least work. Why will the ratio of real costs be smaller than eleven?

### Solution

The least work is proportional to the osmotic pressure, so seawater needs about eleven times more. A real plant also pays for pumping water in, cleaning it, driving it through the membrane at a useful rate, and disposing of the brine. These costs are similar for both.

## [deep] Use the ocean

An inventor lowers a pipe with a membrane at its bottom into the sea. At a depth where the pressure exceeds $27\,\mathrm{bar}$, fresh water should enter and rise to the surface by itself. Where is the mistake?

### Solution

Fresh water enters the empty pipe at a depth of about $280$ meters, but it does not rise to the surface. The column inside pushes back. Seawater is only about $2.5$ percent denser than fresh water, so the pressure difference between outside and a full pipe grows slowly with depth. It would reach $27\,\mathrm{bar}$ only at about $10$ kilometers. Even there the energy is not free, because the salt distribution of the ocean would have to be kept out of equilibrium.
