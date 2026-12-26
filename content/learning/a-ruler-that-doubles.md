---
{
  "title": "A ruler that doubles",
  "description": "Remove every other site of a chain by hand, collect its free energy, and find an exponent from two growth factors.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Diffusion, interfaces, and the critical point",
  "objectives": [
    "Carry out an exact renormalization step.",
    "Explain why a power law follows from repeated steps."
  ],
  "prerequisites": [
    "Boltzmann factors.",
    "Critical fluctuations."
  ],
  "concepts": [
    "decimation",
    "renormalization-group"
  ],
  "labs": [
    "remove-every-other-site",
    "three-fluids-from-far-away"
  ],
  "checks": {
    "step": [
      {
        "id": "new-coupling",
        "label": "New coupling after one step from K = 0.8 · Absolute tolerance 0.003",
        "target": 0.4735,
        "abs_tol": 0.003,
        "rel_tol": 0,
        "feedback": "Use K′ = ½ ln cosh 2K."
      }
    ],
    "reach": [
      {
        "id": "reach-before",
        "label": "Reach at K = 0.8 (sites) · Absolute tolerance 0.02",
        "target": 2.444,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "The reach is −1/ln tanh K."
      }
    ],
    "exponent": [
      {
        "id": "beta",
        "label": "Exponent β · Absolute tolerance 0.003",
        "target": 0.125,
        "abs_tol": 0.003,
        "rel_tol": 0,
        "feedback": "Use ln(9/λh)/ln λt."
      }
    ]
  }
}
---

A chain of sites has the coupling $K=0.8$ between neighbors. You remove every other site.

## [guess] Guess first

Will the remaining neighbors be more or less alike than before? Will the chain reach farther or less far, measured in centimeters? And counted in sites?

### Solution

They are less alike, because the message now passes a removed site. In centimeters the reach is unchanged. Nothing was done to the chain. Counted in remaining sites it is half as large.

## [step] One step

Calculate the new coupling. Check it with the likeness of neighbors.

### Solution

$K'=\tfrac12\ln\cosh1.6=\tfrac12\ln2.577=0.473$. The likeness was $\tanh0.8=0.664$. Its square is $0.441$, and $\tanh0.473=0.441$.

## [reach] The reach

Calculate the reach before and after the step.

### Solution

Before: $-1/\ln0.664=2.44$ sites. After: $-1/\ln0.441=1.22$ sites. It is exactly half, since the logarithm of a square is twice the logarithm.

## [count] How many steps until nothing is left?

A chain has $K=3$, which is very cold. How many steps does it take until the reach is about one site? Estimate it without following the steps.

### Hint: Start with the reach

For large $K$, $\tanh K\approx1-2e^{-2K}$.

### Solution

The reach is about $e^{2K}/2=e^6/2\approx200$ sites. Each step halves it. $2^{7.6}=200$, so eight steps are enough. However large $K$ is, the number of steps is finite.

## [exponent] From growth to an exponent

For the flat lattice a step with blocks of $3\times3$ sites multiplies a small distance from the critical temperature by $3$ and a small push by $7.845$. Find the exponent of the density gap. Which value of the second factor would give the square root of the average theories?

### Solution

$\beta=\ln(9/7.845)/\ln3=0.125$. For $\beta=\tfrac12$ the factor would have to be $9/\sqrt3=5.2$. In a block of nine, disagreement would have to be far more common than it is.

## [rival] A doubt

A classmate says: "You chose blocks of three. With blocks of two you would get another exponent." How do you answer, and how would you test it?

### Solution

The growth factors change. With twice the block length in one step they are $2$ and $2^{15/8}$. Their logarithms change by the same ratio as $\ln b$, so the exponents stay. Test: compare one step of length nine with two steps of length three. The factors of the two small steps must multiply to that of the large one.
