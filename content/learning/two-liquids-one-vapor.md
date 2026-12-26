---
{
  "title": "Two liquids, one vapor",
  "description": "Mix liquids that like, ignore, or dislike each other, and read their feelings from a pressure gauge.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Predict the vapor pressure of an ideal mixture.",
    "Explain deviations by comparing neighbors."
  ],
  "prerequisites": [
    "The vapor pressure measures how easily a molecule escapes."
  ],
  "concepts": [
    "modified-raoult",
    "ideal-mixing",
    "regular-solution",
    "azeotrope"
  ],
  "labs": [
    "bench-two-liquids",
    "mixing-on-a-lattice",
    "boiling-diagram"
  ],
  "checks": {
    "explain": [
      {
        "id": "chi",
        "label": "χ for acetone and chloroform · Absolute tolerance 0.08",
        "target": -0.95,
        "abs_tol": 0.08,
        "rel_tol": 0,
        "feedback": "Measure the mixture along the whole range and use the best value."
      }
    ]
  }
}
---

A molecule that escapes pays for leaving its neighbors. Now give it new neighbors. Mix two liquids in the closed kettle and read the pressure of their common vapor.

## [guess] Three friendships

- Benzene and toluene are nearly the same molecule.
- Water molecules hold each other tightly. Ethanol disturbs them.
- Chloroform and acetone bind to each other. Neither binds well to its own kind.

Draw the pressure against composition for each pair, from pure to pure. Which one is a straight line? Which one bends up, and which one bends down?

{{notebook:guess|My three curves in words, and my reasons}}

### Solution: Compare with other guesses

If you found it hard, ask for each pair: is a molecule happier among strangers or at home? An unhappy molecule leaves sooner.

## [measure] Mix them

Take the whole range for each pair.

{{experiment:bench-two-liquids}}

{{notebook:saw|What I saw}}

### Solution: What you should see

Benzene and toluene give a straight line. Ethanol and water lie well above a straight line. Acetone and chloroform sag below it, so far that the mixture has a *lower* pressure than either pure liquid. The minimum is near $40\%$ acetone.

## [explain] One number for a friendship

The simplest idea is that a molecule escapes as if it were at home, and that only its number counts. Half as many benzene molecules at the surface give half the benzene pressure. This is **Raoult's law**. Try it on all three.

Then let the neighbors matter. The knob $\chi$ is the energy cost of having the other kind next to you, in units of $RT$.

### Solution

Raoult's law fits the first pair without any knob. For acetone and chloroform $\chi\approx-0.95$. The minus sign means that they like each other. For ethanol and water, $\chi\approx1.2$ is the best value, but it leaves misses of several times the noise.

Even when $\chi=0$, mixing happens. Nothing attracts benzene to toluene. There are simply more ways to arrange a mixture than two separate liquids. Entropy mixes them.

## [attack] The mixture that will not obey

Look at the points left over for ethanol and water. They form a wave. What does one common $\chi$ assume, and how could that be false for a small and a larger molecule?

And here is a practical question. You boil the acetone mixture with the lowest pressure, near $40\%$. What is the composition of the vapor?

### Hint: At the bottom of a valley

If the vapor were richer in acetone, removing it would move the liquid. In which direction would the pressure go?

### Solution

One $\chi$ says that an ethanol molecule in water suffers exactly as much as a water molecule in ethanol. But the ethanol molecule is three times larger and has an oily end. So the curve is lopsided. Models with two numbers, one for each side, [repair this](../concepts/local-composition-and-activity-models.html).

At the minimum the vapor has the *same* composition as the liquid. Distillation comes to a stop there. Such a mixture is called an **azeotrope**. Chemical engineers spend a lot of money to get around them.

## [close] Say it with everything closed

You have an unknown pair of liquids and one pressure gauge. How do you find out whether they like each other? What could you say if the line is straight?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

Measure the two pure pressures and a mixture. If the mixture lies above the straight line, the molecules prefer their own kind. If it lies below, they prefer each other. If it is straight, the two kinds of neighbor cost the same. It does not mean that there are no forces.

Now let one of the partners stay behind. Dissolve something that cannot escape at all.

*The theory:* [Raoult's law from counting](../concepts/boiling-a-mixture.html#raoult-s-law-from-counting). *More to play with:* [mixing on a lattice](../lab/mixtures.html#mixing-on-a-lattice).
