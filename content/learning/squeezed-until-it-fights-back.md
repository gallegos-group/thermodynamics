---
{
  "title": "Squeezed until it fights back",
  "description": "Compress methane to 400 bar, and find the two things that every molecule does to its neighbors.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Read crowding and attraction from measured compressibility.",
    "Judge a model by where it fails."
  ],
  "prerequisites": [
    "The ideal-gas law, and why it does not depend on the kind of gas."
  ],
  "concepts": [
    "van-der-waals-equation",
    "second-virial-coefficient",
    "cubic-equations-of-state"
  ],
  "labs": [
    "bench-squeezed-methane",
    "crowding-against-lingering",
    "room-and-attraction"
  ],
  "checks": {
    "explain": [
      {
        "id": "b",
        "label": "Room taken by a mole of methane at 400 K, b (L/mol) · Absolute tolerance 0.002",
        "target": 0.0356,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Keep only readings at 400 K and fit the third explanation."
      }
    ],
    "attack": [
      {
        "id": "volume",
        "label": "Free space for each molecule at 300 K and 200 bar (nm³) · Absolute tolerance 0.01",
        "target": 0.172,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "V/N = Z k T / P with Z near 0.83."
      }
    ]
  }
}
---

Thin gases agree with $PV=nRT$ because their molecules do not notice each other. A tank of natural gas holds methane at $200\,\mathrm{bar}$. Do the molecules still ignore each other there?

The instrument prints $Z=PV/(nRT)$. For molecules that ignore each other it is $1$.

## [guess] Above one or below one?

Squeeze methane at $300\,\mathrm K$ from $10$ to $400\,\mathrm{bar}$. Will $Z$ rise above $1$, fall below it, or do both? What would each result say about the molecules?

{{notebook:guess|My curve in words, and my reason}}

### Solution: Compare with other guesses

"Molecules take up room, so the gas resists more, and $Z$ is above $1$." "Molecules attract each other, so they pull inward, and $Z$ is below $1$." Again both are good reasons with opposite signs. The data must decide which one wins, and where.

## [measure] Squeeze

These are values of real methane from a reference equation. Take the whole range at $300\,\mathrm K$, then at $600\,\mathrm K$, then at $200\,\mathrm K$.

{{experiment:bench-squeezed-methane}}

{{notebook:saw|What I saw}}

### Solution: What you should see

At $300\,\mathrm K$, $Z$ falls to about $0.82$ near $170\,\mathrm{bar}$ and then climbs above $1$ at the highest pressures. At $600\,\mathrm K$ it only climbs. At $200\,\mathrm K$ it plunges to $0.31$. Attraction wins at moderate pressure and in the cold. Crowding wins when the molecules are packed or hot.

## [explain] Two knobs with a meaning

Remove everything except one temperature. Try room alone, and then room and attraction together. The second is the [van der Waals equation](../concepts/from-crowding-and-attraction-to-an-equation-of-state.html):

$$
\left(P+\frac{a n^2}{V^2}\right)(V-nb)=nRT .
$$

Fit $400\,\mathrm K$. What is $b$, and what does it tell you about the size of a molecule?

### Solution

Room alone can only push $Z$ up, so it cannot make the dip. With both, the curve at $400\,\mathrm K$ is followed within the noise, with $b\approx0.036\,\mathrm{L/mol}$ and $a\approx1.6\,\mathrm{bar\,L^2/mol^2}$.

Divide $b$ by Avogadro's number. Each molecule closes off $0.06\,\mathrm{nm^3}$ to the others. For hard balls this is four times their own volume, so the ball has a diameter of about $0.3\,\mathrm{nm}$. You have just measured the size of a molecule with a pressure gauge.

## [attack] One pair of knobs for all temperatures?

If $a$ and $b$ belong to the molecule, they should not change with the temperature. Put $300$, $400$, and $600\,\mathrm K$ back and fit them together. Then add $200\,\mathrm K$. Where are the points that will not obey?

Also find out how crowded it is. How much space does each molecule have at $300\,\mathrm K$ and $200\,\mathrm{bar}$?

### Solution

The common fit misses by more than the noise, and $200\,\mathrm K$ makes it much worse. The model has the right two causes, and it treats them too simply. It spreads the attraction evenly, as if every molecule felt an average crowd. In the cold, molecules gather around each other, and an average crowd is a poor picture.

Each molecule has $ZkT/P\approx0.17\,\mathrm{nm^3}$, a cube with a side of $0.56\,\mathrm{nm}$. The molecule itself is between $0.3$ and $0.4\,\mathrm{nm}$ wide. This is no longer a thin gas. It is a crowd.

Engineers repair the model with [a pull that depends on temperature](../concepts/equations-of-state-for-real-fluids.html). People who want to know why it fails [look at the liquid itself](../concepts/what-a-liquid-looks-like.html).

## [close] Say it with everything closed

A tank of methane at $300\,\mathrm K$ and $200\,\mathrm{bar}$ holds more gas than $PV=nRT$ says. Why? Does the same tank hold more or less than the ideal law says at $600\,\mathrm K$?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

With $Z=0.83$ the tank holds $1/0.83$, or $20\%$, more. The attraction helps to pack the molecules. At $600\,\mathrm K$ they fly past each other too fast to linger, $Z$ is above $1$, and the tank holds less.

At $200\,\mathrm K$ attraction almost won. Cool a little more, and it does.

*The theory:* [From crowding and attraction to an equation of state](../concepts/from-crowding-and-attraction-to-an-equation-of-state.html). *More to play with:* [crowding against lingering](../lab/real-fluids.html#crowding-against-lingering).
