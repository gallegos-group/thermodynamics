---
{
  "title": "Hot metal in cold water",
  "description": "Drop hot metals into cold water, and find out what heat is counting.",
  "format": "investigation",
  "level": "foundational",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Use an energy balance to turn a temperature into a heat capacity.",
    "Find a pattern by asking the same data a different question."
  ],
  "prerequisites": [
    "Energy is conserved. A mole is a number of atoms."
  ],
  "concepts": [
    "einstein-crystal",
    "equipartition"
  ],
  "labs": [
    "bench-hot-metal"
  ],
  "checks": {
    "explain": [
      {
        "id": "mole",
        "label": "Heat per mole of atoms and kelvin for the four metals (J) · Absolute tolerance 1.5",
        "target": 24.9,
        "abs_tol": 1.5,
        "rel_tol": 0,
        "feedback": "Fit all four metals at once with the explanation that counts atoms."
      }
    ],
    "attack": [
      {
        "id": "silver",
        "label": "Heat per gram and kelvin for silver, 107.9 g/mol (J) · Absolute tolerance 0.02",
        "target": 0.231,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Divide the heat per mole by the molar mass."
      }
    ]
  }
}
---

Large things are calm, so a thermometer in a cup gives one number. Take a piece of metal from boiling water at $100\,^\circ\mathrm C$ and drop it into $200\,\mathrm g$ of water at $20\,^\circ\mathrm C$. You can do this in a kitchen.

## [guess] Where do they meet?

You drop in $200\,\mathrm g$ of copper. The masses are equal. Will both end at $60\,^\circ\mathrm C$? Then compare $200\,\mathrm g$ of aluminum with $200\,\mathrm g$ of lead. Which one warms the water more, and why?

{{notebook:guess|My guess, and my reason}}

### Solution: Compare with other guesses

Many people expect $60\,^\circ\mathrm C$, because it is fair. Many expect lead to win, because it is heavy and solid. Keep your guess in view while you measure.

## [measure] Drop them in

Measure aluminum, iron, copper, and lead over the whole range of masses. Leave the diamond for later.

{{experiment:bench-hot-metal}}

{{notebook:saw|What I saw}}

### Solution: What you should see

Water wins by far. With $200\,\mathrm g$ of copper, the mixture ends near $27\,^\circ\mathrm C$. Aluminum warms the water most, and lead hardly warms it at all. Fairness by weight is not how nature divides heat.

## [explain] Ask the data a better question

No heat is lost, so what the metal gives is what the water takes:

$$
m\,c\,(100-T)=m_w c_w\,(T-20),\qquad c_w=4.18\,\mathrm{J/(g\,K)} .
$$

Draw the heat given by each *gram*. The metals differ by a factor of seven. Now change only the question. Draw the heat given by each *mole of atoms*. Then try both explanations on all four metals together.

### Solution

Per gram there is no order. Per mole of atoms, all four metals give nearly the same amount, about $25\,\mathrm J$ per kelvin. Lead is poor because its atoms are heavy, so a gram contains few of them. Aluminum has light atoms, so a gram holds many.

**Heat does not care what an atom weighs. It counts atoms.** Pierre-Louis Dulong and Alexis Petit found this in 1819, when many chemists were still unsure whether atoms exist.

Divide by the number of atoms in a mole. Each atom takes $25/(6.02\times10^{23})=4.1\times10^{-23}\,\mathrm J$ per kelvin. This is three times $1.38\times10^{-23}\,\mathrm{J/K}$. Remember that small number. It is called $k_B$, and you will measure it at the end of this path.

## [attack] Predict a metal that you have not measured

Silver has $107.9\,\mathrm g$ per mole. Predict its heat per gram and kelvin.

Then test the rule where it might fail. Borrow the diamond.

### Solution

For silver, $25/107.9=0.23\,\mathrm{J/(g\,K)}$. Handbooks give $0.235$. That is a real success. The rule predicted a number that was not used to make it.

The diamond ruins the party. Its atoms take only $6\,\mathrm J$ per mole and kelvin, a quarter of the usual share. Noise cannot explain this. Neither can a leak in the cup, since the same cup worked for four metals.

## [close] Say it with everything closed

Why does a gram of lead store so little heat? What did changing the question from grams to atoms reveal? And what do you *not* understand yet?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

A complete answer says that at room temperature the atoms of these metals each take the same share of heat, so that a sample with fewer atoms stores less.

Two questions are open. Why does the exchange stop at one common temperature? The [next stop](why-does-heat-stop.html) watches it happen. And why does diamond refuse its share? That takes [one stop more](copper-in-the-cold.html).

*The theory:* [Every vibration takes its share](../concepts/the-crystal-that-would-not-warm.html#first-guess-every-vibration-takes-its-share).
