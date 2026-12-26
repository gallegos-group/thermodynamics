---
{
  "title": "How cold is nothing?",
  "description": "Seal three gases in a bulb, warm and cool them, and find a temperature that nobody can reach.",
  "format": "investigation",
  "level": "foundational",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Find absolute zero from ordinary measurements.",
    "Explain why all thin gases agree."
  ],
  "prerequisites": [
    "Entropy counts arrangements, and temperature is a slope of entropy."
  ],
  "concepts": [
    "ideal-gas",
    "molecular-pressure",
    "pressure-from-levels"
  ],
  "labs": [
    "bench-gas-thermometer",
    "speeds-of-gas-molecules"
  ],
  "checks": {
    "explain": [
      {
        "id": "zero",
        "label": "Temperature at which the pressure would vanish (°C) · Absolute tolerance 6",
        "target": -273.15,
        "abs_tol": 6,
        "rel_tol": 0,
        "feedback": "Use the best value with readings from several gases and fillings."
      }
    ],
    "attack": [
      {
        "id": "nitrogen",
        "label": "Pressure of the 80 kPa helium bulb in liquid nitrogen at 77 K (kPa) · Absolute tolerance 0.8",
        "target": 22.55,
        "abs_tol": 0.8,
        "rel_tol": 0,
        "feedback": "The pressure is proportional to the temperature above absolute zero."
      }
    ]
  }
}
---

A rubber band pulls because its chains have more shapes when they are short. A gas pushes on its walls. Its molecules have more places when the box is large. If the two are relatives, then a warm gas should push harder, as warm rubber pulls harder.

## [guess] Three gases, one bath

You seal helium, nitrogen, and carbon dioxide in equal bulbs at $0\,^\circ\mathrm C$, each at $80\,\mathrm{kPa}$, and warm them all to $100\,^\circ\mathrm C$. A CO₂ molecule is eleven times heavier than a helium atom. Which pressure rises most?

{{notebook:guess|My guess, and my reason}}

### Solution: Compare with other guesses

"Helium, because it is light and fast." "Carbon dioxide, because heavy molecules hit harder." Both reasons sound right. Notice that they contradict each other.

## [measure] Seal and warm

Measure all three gases at one filling. Then measure one gas at all three fillings.

{{experiment:bench-gas-thermometer}}

{{notebook:saw|What I saw}}

### Solution: What you should see

The three gases cannot be told apart. The fast light atoms and the slow heavy molecules push equally hard. The filling matters. A bulb with twice the pressure gains twice as much for each degree.

## [explain] Follow the lines down

Try both explanations on all of your readings. Then draw "Extended far below". Where do the lines meet?

### Solution

All lines meet at one point near $-273\,^\circ\mathrm C$, whatever the gas and whatever the filling. Guillaume Amontons suspected such a point around 1700, from measurements with air. There the pressure would vanish, and since a pressure cannot be negative, nothing can be colder. Count the temperature from there, and everything becomes simple:

$$
P\propto T,\qquad PV=nRT=Nk_BT .
$$

Why does the kind of gas not matter? Give each of $N$ molecules a volume $V$ to roam. The number of places is proportional to $V$ for each one, so the arrangements grow as $V^N$ and the entropy contains $Nk_B\ln V$. The pressure is $T(\partial S/\partial V)$, which is $Nk_BT/V$. The mass never appears. A gas pushes because it has more places in a larger box.

You can also [follow the collisions](../concepts/molecular-pressure.html). Light atoms hit often and softly, heavy ones rarely and hard. The two guesses above were both half right, and the halves cancel exactly.

## [attack] A prediction far away

You measured from $-50$ to $150\,^\circ\mathrm C$. Predict the pressure of the $80\,\mathrm{kPa}$ helium bulb in liquid nitrogen at $77\,\mathrm K$. Would you trust the same prediction for carbon dioxide?

### Solution

For helium, $80\times77/273=22.6\,\mathrm{kPa}$, and it works. Carbon dioxide freezes on the way. Its molecules attract each other, and in the cold they stay together. Our bulb was too thin and too warm to show it. An explanation that fits everywhere you looked may still fail where you did not look.

## [close] Say it with everything closed

Why do all thin gases point to the same zero? Why is it wrong to say that water at $20\,^\circ\mathrm C$ is twice as hot as water at $10\,^\circ\mathrm C$?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

In a thin gas the molecules do not notice each other, so only their number and the room count. The Celsius zero is the freezing point of water, which means nothing to a gas. In kelvin the two temperatures are $293$ and $283$.

The gases agree perfectly about pressure. Do they also agree about heat?

*The theory:* [Why does one law fit every dilute gas?](../concepts/ideal-gas.html#why-use-the-ideal-gas-model)
