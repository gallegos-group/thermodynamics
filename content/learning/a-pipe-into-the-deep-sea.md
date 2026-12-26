---
{
  "title": "A pipe into the deep sea",
  "description": "A thought experiment that seems to give free energy, and what is wrong with it.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Combine osmosis with hydrostatic pressure.",
    "Resolve an apparent violation of the second law."
  ],
  "prerequisites": [
    "Osmotic pressure and chemical potential."
  ],
  "concepts": [
    "osmotic-pressure",
    "chemical-equilibrium-of-matter"
  ],
  "labs": [
    "strangers-in-a-crowd"
  ],
  "checks": {
    "depth": [
      {
        "id": "meters",
        "label": "Depth at which fresh water starts to enter (m) · Absolute tolerance 6",
        "target": 269,
        "abs_tol": 6,
        "rel_tol": 0,
        "feedback": "The water outside must push harder than the osmotic pressure."
      }
    ],
    "fountain": [
      {
        "id": "kilometers",
        "label": "Depth for a fountain (km) · Absolute tolerance 0.6",
        "target": 11,
        "abs_tol": 0.6,
        "rel_tol": 0,
        "feedback": "Compare the weight of the two columns. Only the difference in density counts."
      }
    ]
  }
}
---

A long pipe is closed at its lower end by a membrane that lets only water pass. It is empty and hangs vertically in the ocean. Seawater has an osmotic pressure of $27\,\mathrm{bar}$ and a density of $1025\,\mathrm{kg/m^3}$. Fresh water has $1000$.

## [depth] The first drops

How deep must the membrane be before fresh water enters the empty pipe?

### Solution

$\rho gh=2.7\times10^6\,\mathrm{Pa}$, so $h=2.7\times10^6/(1025\times9.81)=269\,\mathrm m$.

## [rise] Lower it further

Go down another $100\,\mathrm m$. How far does the fresh water rise in the pipe? Is it closer to the surface than before?

### Solution

The extra pressure is $1025\times9.81\times100$. It carries a column of fresh water of $102.5\,\mathrm m$. The level rises by $2.5\,\mathrm m$ relative to the sea.

## [fountain] A fountain

So with enough depth the fresh water reaches the surface and flows over. How deep must the pipe go? Is there such a place?

### Solution

$(1025-1000)\,g\,h=2.7\times10^6$ gives $h=11\,\mathrm{km}$. That is as deep as the deepest trenches.

## [paradox] Something is wrong

Imagine an ocean that is deep enough. A fountain of fresh water runs for free, drives a wheel, and falls back into the sea. Which law does this seem to break? Find the hidden assumption before you read on.

### Hint: Is the sea at rest?

What would the salt do if nobody ever stirred the ocean?

### Solution

It seems to take work from a single body at one temperature, against the second law. The hidden assumption is an ocean with equal salt content at all depths. That is not equilibrium. Salt is heavier than the water it displaces. In an ocean left alone for a very long time it would slowly gather below, until the change of pressure and of salt with depth balance gravity for the water at every depth, inside the pipe and outside. Then no fountain runs.

## [source] Who pays?

The real ocean is well mixed. If you built the fountain, where would its energy come from?

### Solution

From whatever stirs the ocean: wind, tides, and the sun. The fountain would make the salt layers uneven, and stirring them again costs work. *Whenever a machine seems to run for free, look for what is kept away from equilibrium.*
