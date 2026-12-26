---
{
  "title": "A grain that never rests",
  "description": "Follow tiny spheres through a microscope, and count the molecules in a mole.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Recognize a random walk in data.",
    "Obtain Boltzmann’s constant and Avogadro’s number from a microscope."
  ],
  "prerequisites": [
    "Averages of independent steps grow with the square root of their number.",
    "Each direction of motion takes half a share of kT."
  ],
  "concepts": [
    "einstein-relation",
    "random-walk-diffusion",
    "equipartition"
  ],
  "labs": [
    "bench-restless-grains",
    "a-crowd-of-walkers"
  ],
  "checks": {
    "explain": [
      {
        "id": "boltzmann",
        "label": "Boltzmann’s constant (10⁻²³ J/K) · Absolute tolerance 0.09",
        "target": 1.38,
        "abs_tol": 0.09,
        "rel_tol": 0,
        "feedback": "Use all three sizes and take several series."
      }
    ],
    "attack": [
      {
        "id": "avogadro",
        "label": "Avogadro’s number (10²³ per mole) · Absolute tolerance 0.4",
        "target": 6.02,
        "abs_tol": 0.4,
        "rel_tol": 0,
        "feedback": "R = N k, with R = 8.314 J/(mol K)."
      }
    ]
  }
}
---

Put tiny resin spheres into water and look through a microscope. They never rest. They tremble and drift, day and night, for years. Robert Brown described this in 1827, and he showed that even dust from stones does it, so it is not life.

If molecules are real, then the water is a hail of blows from all sides. A small sphere is hit unevenly.

## [guess] How far in an hour?

In one minute a sphere wanders about $10\,\mathrm{\mu m}$ from its start. How far in four minutes? And does a sphere of twice the radius wander half as far, a quarter as far, or equally far?

{{notebook:guess|My guess, and my reason}}

### Solution: Compare with other guesses

If you said $40\,\mathrm{\mu m}$, you imagined swimming. Go back to the shaken box. What happens to a sum of many accidents that can cancel?

## [measure] Follow two hundred of them

Measure all three sizes along the whole range. The average of the *square* of the distance is what the instrument prints.

{{experiment:bench-restless-grains}}

{{notebook:saw|What I saw}}

### Solution: What you should see

Distance² grows in proportion to the time, so the distance grows with $\sqrt t$. Four minutes take the sphere only twice as far as one. Small spheres wander more. If you multiply distance² by the radius, all sizes fall on one line.

## [explain] A tug between two effects

Molecules kick the sphere. Water also slows it. For a sphere of radius $a$ in water of viscosity $\eta$, the friction is $6\pi\eta a$. Albert Einstein showed in 1905 that kicks and friction come from the same molecules, so the spreading is

$$
\langle r^2\rangle=4Dt,\qquad D=\frac{k_BT}{6\pi\eta a}
$$

for motion seen in a plane. Everything here can be measured with a clock, a ruler, and a thermometer, except $k_B$. Try all three explanations, and then use the last one to find it.

### Solution

"Swimming" gives a curve that bends upward, and the data do not bend. One walk for all sizes cannot follow three different slopes. The third explanation covers all readings with *one* number, $k_B\approx1.38\times10^{-23}\,\mathrm{J/K}$.

You have met this number. At the second stop each metal atom took three times this for every kelvin.

## [attack] Count a mole

The gas thermometer gives $R=8.314\,\mathrm{J/(mol\,K)}$ for a mole of anything. You now know the same constant for *one* particle. How many are in a mole?

A critic says: "Your spheres move because the lamp warms the water and makes it stream." Which of your results answers this?

### Solution

$N_A=R/k_B\approx6.0\times10^{23}$. Jean Perrin began experiments of this kind in 1908, with a microscope and much patience. His counts came within about a fifth of today's value, and [several independent methods agreed](../people/are-atoms-real.html). After that, hardly anybody doubted atoms.

A stream carries all spheres along, so distance² would grow with $t^2$, and large and small spheres would move alike. Your data show neither.

## [close] Say it with everything closed

You measured heat with a cup, pressure with a bulb, and wandering with a microscope. Write down how each of them led to the same small number. Why is this better evidence than one very accurate measurement?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

Metal atoms take $3k_B$ of heat each. Gas molecules push with $k_BT$ for each volume that they own. Spheres wander with $k_BT$ against friction. One experiment can agree with a wrong idea by luck or through a hidden mistake. Three that have nothing in common, except the idea, can hardly be wrong in the same way.

You now know how to do this. The last stop has no instrument. You bring your own.

*The theory:* [Einstein's argument](../concepts/diffusion-and-chemical-potential.html#einstein-s-argument)
