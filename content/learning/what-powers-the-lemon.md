---
{
  "title": "What powers the lemon?",
  "description": "A nail, a coin, and a lemon give almost a volt. Find out which of them pays, with a scale and a voltmeter.",
  "format": "investigation",
  "level": "foundational",
  "audience": "shared",
  "topic": "Batteries and fuel cells",
  "objectives": [
    "Connect a lost mass with the charge that has passed.",
    "Reject a wrong explanation of a battery by an experiment."
  ],
  "prerequisites": [
    "The free energy of a reaction and its voltage."
  ],
  "concepts": [
    "voltage-as-free-energy",
    "nernst-equation"
  ],
  "labs": [
    "a-voltage-from-counting"
  ],
  "checks": {
    "charge": [
      {
        "id": "nail-loss",
        "label": "Zinc that dissolves (mg) · Absolute tolerance 1",
        "target": 29.3,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "Charge is current times time. Each zinc atom gives two electrons, and a mole weighs 65.4 g."
      }
    ],
    "voltage": [
      {
        "id": "hydrogen-voltage",
        "label": "Voltage with hydrogen as the partner (V) · Absolute tolerance 0.02",
        "target": 0.8,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Use E = 0.762 − 0.0592 × pH − 0.0296 log₁₀[Zn²⁺]."
      }
    ]
  }
}
---

Push a zinc-coated nail and a copper coin into a lemon. A voltmeter shows $0.9$ to $1.0\,\mathrm V$. Children learn that "the lemon makes electricity". Does it?

You can think this through, or do it. You need lemons, zinc-coated nails, copper coins or wire, a cheap multimeter, and a kitchen scale for the last part. Do not eat the lemon afterwards, since metal has dissolved in it.

## [guess] Who pays?

Three candidates could deliver the energy: the lemon, the copper, and the zinc. Rank them, and write down one observation that would prove you wrong.

{{notebook:guess|My ranking, and what would prove me wrong}}

### Solution

Keep it. A good answer names something that you can *do*, such as exchanging one part and keeping the others.

## [swap] Exchange one thing at a time

Predict the voltmeter for each change. Then try as many as you can.

| | Zinc side | Copper side | Between |
|---|---|---|---|
| A | nail | coin | lemon |
| B | coin | coin | lemon |
| C | nail | coin | vinegar |
| D | nail | coin | potato |
| E | nail | pencil lead (graphite) | lemon |

{{notebook:swap|My predictions, and what I found}}

### Solution

B gives nearly zero, although the lemon is still there. So the lemon alone does not make a voltage. C and D give nearly the same as A. Lemon, vinegar, and potato have different sugars and acids, but they have one thing in common: they are wet and let ions move. E also gives a voltage. It shifts by some tenths of a volt and is not steady.

So the zinc is needed every time, the copper can be replaced, and the lemon too.

## [charge] Weigh the electrons

Let one milliampere flow for a whole day. How much zinc dissolves? Can your kitchen scale see it?

### Solution

The charge is $0.001\times86\,400=86.4\,\mathrm C$, or $0.896\,\mathrm{mmol}$ of electrons. Two electrons come from each atom, so $0.448\,\mathrm{mmol}$ or $29\,\mathrm{mg}$ of zinc dissolve. A kitchen scale shows grams, so you need ten lemons side by side and a week. You can see it sooner: the bright coating of the nail becomes dull and disappears.

If you measure *more* loss than this, the zinc also dissolves without sending its electrons through the wire. Look for bubbles on the nail.

## [voltage] What takes the electrons?

Zinc gives the electrons. Somebody at the copper must take them. The copper is a metal already, so it cannot. One candidate is the acid: $\rm 2H^++2e^-\to H_2$. Calculate the voltage for a pH of $2.3$ and a trace of zinc ions, $10^{-6}\,\mathrm{mol/L}$. The standard voltage of zinc against hydrogen is $0.762\,\mathrm V$.

{{experiment:a-voltage-from-counting}}

### Hint: Nernst for this reaction

$\rm Zn+2H^+\to Zn^{2+}+H_2$ passes two electrons. So $E=0.762-\dfrac{0.0592}{2}\log_{10}\dfrac{[\rm Zn^{2+}]}{[\rm H^+]^2}$, with hydrogen at one bar.

### Solution

$E=0.762-0.0296\times(-6)-0.0592\times2.3=0.762+0.178-0.136=0.80\,\mathrm V$. As zinc collects around the nail, this value falls.

## [attack] A suspicious tenth of a volt

You measure $0.95\,\mathrm V$, but hydrogen can give at most $0.80$. A cell cannot give more than its free energy. So something is wrong. Find a second candidate that could take the electrons, and invent a test.

{{notebook:attack|My second candidate, and my test}}

### Hint: What else is in the lemon?

What is in the juice, and on the surface of an old coin, that likes electrons more than a proton does?

### Solution

Two good candidates:

- **Oxygen from the air.** With oxygen and zinc the limit is about $1.8\,\mathrm V$. The reaction is slow on copper, so one sees only a part of it.
- **Copper ions.** An old coin carries copper oxide, which dissolves in acid. Zinc and copper ions give up to $1.1\,\mathrm V$.

Tests: boil the juice to drive out the oxygen and keep it under oil. Clean the coin until it shines. Or let the cell run for ten minutes. A thin store of oxide or dissolved oxygen is used up quickly, and then the voltage should fall toward the hydrogen value. We have *not* proved which candidate is right. You can.

## [lamp] Light a lamp

A red LED needs about $1.8\,\mathrm V$ and one milliampere. A lemon gives $0.9\,\mathrm V$ at rest, and it has an inner resistance of about $1000\,\Omega$ (measure yours). How many lemons do you need in a row? Would thicker nails help?

### Solution

$n$ lemons give $0.9n$ volts at rest, and at one milliampere each loses $1\,\mathrm V$ in its own resistance. So each has $-0.1\,\mathrm V$ left. No number of lemons in a row can do it! With $0.3\,\mathrm{mA}$ each has $0.6\,\mathrm V$ left, and three of them light the lamp dimly.

For more current you need lemons *side by side*, or larger metal surfaces closer together. Both lower the resistance. The energy was never the problem. The hurry is.

## [close] Close everything

Explain to a child what the lemon does, what the zinc does, and why the lamp goes out in the end. Then say what a battery factory must do to turn the battery back into its first state.

### Solution

The zinc gives electrons and dissolves. They run through the lamp to the copper, where something in the wet lemon takes them. The lemon is the road for the ions, so that no charge piles up. The lamp goes out when the zinc is gone or when nobody is left to take electrons. To go back, somebody must push the electrons in the other direction and turn zinc ions into metal. This costs at least the energy that you got. The zinc on your nail was made in this way, in a factory with a large electricity bill.
