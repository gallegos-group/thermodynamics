---
{
  "title": "Stepping back",
  "description": "A thought experiment on what survives when details disappear.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Diffusion, interfaces, and the critical point",
  "objectives": [
    "Explain universality with blocks.",
    "Use a critical exponent."
  ],
  "prerequisites": [
    "Critical points and fluctuations."
  ],
  "concepts": [
    "universality",
    "critical-fluctuations"
  ],
  "labs": [
    "at-every-scale",
    "one-curve-for-many-fluids"
  ],
  "checks": {
    "gap": [
      {
        "id": "factor",
        "label": "Factor by which the gap shrinks · Absolute tolerance 0.03",
        "target": 2.12,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Raise ten to the exponent 0.326."
      }
    ]
  }
}
---

Stand close to a large poster and you see dots. Step back and you see a face. Now do the same with a fluid.

## [vote] A country that votes

Each house in a country talks only to its neighbors and tends to agree with them. Far below, near, and above a certain amount of independence, how does the map of opinions look from an airplane?

### Solution

With little independence nearly all houses agree. With much independence the map is a uniform grey. In between there are regions of agreement of every size, up to the size of the country, although nobody speaks to anyone farther than next door.

## [forget] What is forgotten?

Replace each group of nine houses by its majority. Which facts about the houses can you no longer recover? Which fact about the map remains if you do this many times at the special point?

### Solution

Lost are the shapes of streets and how strongly any two neighbors agree. What remains is the pattern of regions within regions, and how it changes with distance from the special point.

## [gap] Use the exponent

A fluid is at $1$ percent below its critical temperature. You move to $0.1$ percent. By which factor does the difference in density between liquid and vapor shrink? What would van der Waals say?

### Solution

$10^{0.326}=2.12$. A square root would give $3.16$. The real difference closes more slowly and then ends more abruptly.

## [details] When do details matter?

List two questions about a fluid that universality answers, and two that it cannot.

### Solution

It answers how the gap closes and how fluctuations grow near the critical point. It cannot tell the critical temperature or pressure, nor the density of the liquid at room temperature. Those need the molecules.
