---
{
  "title": "Attraction from nothing",
  "description": "A thought experiment: particles that do not attract each other stick together.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Liquid state",
  "objectives": [
    "Count accessible room.",
    "Recognize forces that come from entropy."
  ],
  "prerequisites": [
    "Hard spheres and entropic freezing."
  ],
  "concepts": [
    "entropic-freezing",
    "carnahan-starling"
  ],
  "labs": [
    "hard-spheres-under-pressure"
  ],
  "checks": {
    "strength": [
      {
        "id": "gain",
        "label": "Gain in free energy (units of kT) · Absolute tolerance 0.2",
        "target": 3.2,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Multiply the freed volume by the number density of the small spheres."
      }
    ]
  }
}
---

Large hard balls float in a liquid that also contains many small hard balls. No ball attracts any other. The only rule is that two balls cannot be in the same place.

## [zone] A forbidden zone

The center of a small ball of radius $r$ cannot come closer to the surface of a large ball than $r$. Draw the forbidden zone around one large ball. What happens to the two zones when two large balls touch?

### Solution

Each large ball of radius $R$ has a forbidden sphere of radius $R+r$. When the large balls touch, the zones overlap. The total forbidden volume becomes smaller.

## [who] Who gains?

Who profits from the overlap? Which arrangement of the large balls will you therefore see more often?

### Solution

The small balls gain room, and there are very many of them. States with the large balls together have more arrangements in total. The large balls appear to attract each other, and nobody pulls.

## [strength] How strong is it?

Let $R=500$ and $r=50\,\mathrm{nm}$, and let the small balls fill a fraction $0.20$ of the volume. The overlap of the two zones is $8.4\times10^6\,\mathrm{nm^3}$. By how much does contact lower the free energy? Treat the small balls as an ideal gas.

### Hint: Work of an ideal gas

The osmotic pressure of the small balls is $nk_BT$, with $n$ their number per volume.

### Solution

One small ball has a volume of $5.24\times10^5\,\mathrm{nm^3}$, so $n=0.20/5.24\times10^5=3.8\times10^{-7}\,\mathrm{nm^{-3}}$. The gain is $nk_BT\times8.4\times10^6=3.2\,k_BT$. This is enough to make the large balls stick for a while and let go again.

## [tune] Tune it

You can add small balls, change their size, or heat the sample. How does each change the strength measured in $k_BT$?

### Solution

More small balls: stronger, in proportion. Smaller balls at the same filled fraction: many more of them, but a thinner zone, and the range becomes shorter. Heating: no change. Everything comes from entropy, so $k_BT$ is the only energy scale.

## [cell] In a living cell

A cell is filled with proteins to about a third. What could this effect do there?

### Solution

It pushes large structures together and favors compact shapes, without any specific bond. Two filaments that lie side by side leave more room for all others.
