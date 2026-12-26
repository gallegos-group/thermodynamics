---
{
  "title": "Two roads to one pressure",
  "description": "Use a theory's disagreement with itself to estimate its error, and find out when that works.",
  "format": "investigation",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Liquid state",
  "objectives": [
    "Use internal consistency as a test of an approximation.",
    "Recognize when consistency is not enough."
  ],
  "prerequisites": ["The Ornstein–Zernike equation and its closures."],
  "concepts": ["ornstein-zernike", "closure-relation"],
  "labs": ["how-influence-spreads-lab"],
  "checks": {}
}
---

You have a theory of a liquid and no data. Can you know how good it is?

## [thin] Start where you know the answer

Choose hard spheres and a density of $0.05$. Compare the two values of the pressure and both closures. Why do they agree?

### Solution

All values are close to $1.11$. In a thin gas only pairs matter, and both closures treat pairs exactly. Differences begin with three molecules at a time.

## [dense] Raise the density

Increase the density to $0.85$. Record both pressures for both closures, together with the Carnahan–Starling value. On which side of the accurate value does each road lie?

### Solution

Percus–Yevick gives $8.0$ and $9.6$. The accurate value is $9.1$. The hypernetted chain gives a pressure that is too high from the pushes and too low from the stiffness. In both cases the accurate value lies between the two roads.

## [rule] Propose a rule

Someone proposes: "The error of a theory is about half the gap between its two roads." Test the rule with your numbers. Would you use it for a fluid with attraction?

### Solution

For hard spheres the rule gives the right size of the error. With attraction we have no guarantee. Near condensation both roads can be wrong in the same direction, because the closure misses fluctuations that reach far. Then the gap is small and the error is not.

## [critical] Go near the critical point

Choose the fluid with attraction, a density of $0.30$, and lower the temperature to $1.4$. Watch $S(0)$ and $g(r)$. What do they announce, and what will happen to the solver if you could go colder?

### Solution

$S(0)$ rises to several times the ideal value, and $g(r)$ stays above one over a long range. The fluid is becoming soft and is close to condensation. In colder states the equation has no solution in a region around the critical density. A theory that fails to give an answer tells you something, though it does not mark the exact border of stability.

## [agree] When agreement deceives

You construct a closure with one adjustable number and choose it so that both roads agree exactly. Is the theory now exact?

### Solution

No. You removed the signal of the error and not necessarily the error. Such closures are often better, because they satisfy one more exact condition. To know, compare with something independent: a simulation, or the structure at another state.
