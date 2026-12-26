---
{
  "title": "Copper in the cold",
  "description": "Follow real measurements down to one kelvin, and break a model each time they surprise you.",
  "format": "investigation",
  "level": "foundational",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Explain why heat capacities vanish in the cold.",
    "Improve a model by looking at where it fails."
  ],
  "prerequisites": [
    "Each atom of a warm metal takes about 25 J per mole and kelvin."
  ],
  "concepts": [
    "einstein-crystal",
    "debye-waves",
    "electron-heat-capacity"
  ],
  "labs": [
    "which-model-of-a-crystal",
    "level-ladders-and-heat-capacity"
  ],
  "checks": {
    "explain": [
      {
        "id": "theta",
        "label": "Best θ for diamond (K), with atoms that vibrate alone · Absolute tolerance 60",
        "target": 1270,
        "abs_tol": 60,
        "rel_tol": 0,
        "feedback": "Choose diamond, the model in which atoms vibrate alone, and then the best θ."
      }
    ]
  }
}
---

Diamond took only a quarter of the share that every metal atom takes. Is diamond special? Or is it an ordinary solid that we caught in an unusual state?

One way to find out is to change the temperature. This stop uses **real measurements** on copper from $1$ to $300\,\mathrm K$ and on diamond.

## [guess] What does cold copper do?

At room temperature a mole of copper takes $24.5\,\mathrm J$ for each kelvin. What does it take at $100\,\mathrm K$? At $10\,\mathrm K$? Draw a curve before you look. If each atom always takes its share, what must the curve be?

{{notebook:guess|My curve in words, and my reason}}

### Solution: Compare with other guesses

If the rule of equal shares is a law, the curve is a flat line. Nothing in that rule mentions the temperature.

## [measure] Look at the data

Start warm, with the crimson line at $100\,\mathrm K$, and choose the model in which every atom takes $3R$, the full share of $25\,\mathrm J$. Then allow colder and colder data.

{{experiment:which-model-of-a-crystal}}

{{notebook:saw|What I saw, and where the first model broke}}

### Solution: What you should see

The curve is not flat at all. Copper takes $16\,\mathrm J$ at $100\,\mathrm K$, $6$ at $50\,\mathrm K$, and $0.06$ at $10\,\mathrm K$. Cold copper hardly takes any heat. So diamond is not strange. At room temperature it is already in its cold state.

## [explain] What has the first model forgotten?

An atom in a crystal shakes like a ball on a spring. Suppose its energy can rise only in **steps** of a fixed size. The surroundings offer about $k_BT$. What happens when the step is much larger than that? Switch to the second model, in which atoms vibrate alone, and find the best step for copper and for diamond. The slider shows the step divided by $k_B$, a temperature $\theta$.

### Hint: Think of a shop

Everything costs a hundred dollars, and most customers carry five.

### Solution

A vibration that cannot pay for one step takes nothing. In the cold nearly all vibrations are frozen. In the warm the steps are too small to matter, and every vibration takes its full share. The formula is on the [theory page](../concepts/the-crystal-that-would-not-warm.html#second-guess-vibrations-have-steps).

For copper the best step is about $230\,\mathrm K$ (times $k_B$), below room temperature. For diamond it is about $1270\,\mathrm K$. Its atoms are light and its bonds are stiff, so it shakes fast, and fast vibrations have large steps. Einstein made this argument in 1907. Energy comes in steps, and a warm stone knows it.

## [attack] Now try to break the good model

The model of steps fits copper well above $60\,\mathrm K$. Go to colder data and use logarithmic axes. Which way does it miss? What could the atoms do that a single ball on a spring cannot? Try the third and the fourth model, and stop at each one to say what was missing.

### Solution

Near $10\,\mathrm K$ the model of equal steps gives far too little. Real atoms are tied to each other, so they can also move together in long, slow waves. Slow waves have small steps, and the cold can still pay for them. That is the third model.

Below about $4\,\mathrm K$ even the waves are too expensive, and yet copper still takes a little heat. Something else is inside. Copper is a metal, and its free electrons take a small amount proportional to $T$.

Each model was right where it was made and wrong further on. The data did not change. You only looked somewhere new.

## [close] Say it with everything closed

Why does diamond take less heat than copper at room temperature? Predict which solid freezes its vibrations first when cooled from high temperature: soft, heavy lead or hard, light beryllium.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

Beryllium. Light atoms and stiff bonds mean large steps. Lead takes its full share far below room temperature.

Energy must be paid in steps, and $k_BT$ is what the surroundings offer. So far we have only asked about energy. The next material holds almost no energy when you pull it, and it pulls back all the same.

*More to play with:* [three energy ladders](../lab/molecular-motion.html#level-ladders-and-heat-capacity).
