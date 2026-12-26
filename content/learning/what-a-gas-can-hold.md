---
{
  "title": "What a gas can hold",
  "description": "Heat four gases, and watch their molecules begin to turn and to shake.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Read the motions of a molecule from its heat capacity.",
    "Predict when a motion freezes."
  ],
  "prerequisites": [
    "Energy comes in steps, and the surroundings offer about kT."
  ],
  "concepts": [
    "ideal-gas-heat-capacity",
    "vibrational-states",
    "rotational-states",
    "equipartition"
  ],
  "labs": [
    "bench-heated-gas",
    "molecular-heat-capacity",
    "level-ladders-and-heat-capacity"
  ],
  "checks": {
    "explain": [
      {
        "id": "shares",
        "label": "Half shares that are always open in nitrogen · Absolute tolerance 0.2",
        "target": 5,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Use the second explanation with its best values."
      },
      {
        "id": "step",
        "label": "Step of the nitrogen vibration, θ (K) · Absolute tolerance 250",
        "target": 3350,
        "abs_tol": 250,
        "rel_tol": 0,
        "feedback": "Take many readings above 600 K. Then use the best values."
      }
    ]
  }
}
---

Helium, nitrogen, and carbon dioxide push equally hard. Now put a heating wire into the bulb and ask how much energy each one takes for a kelvin.

Remember two facts. In a solid, every vibration that can pay for its steps takes a full share of heat. And a motion whose step is too large takes nothing.

## [guess] A ball, a stick, and a longer stick

An argon atom is a small ball. A nitrogen molecule is a short stick. A CO₂ molecule is a longer stick with three atoms. Rank them by the heat that one mole takes for a kelvin at room temperature. Will the order change at $1500\,\mathrm K$? Will any of the values change with temperature?

{{notebook:guess|My ranking, and what can move in each molecule}}

### Solution: Compare with other guesses

A common guess is that a thing with more parts takes more heat. This is a good start. The question is *which* parts are awake.

## [measure] Four gases

Measure argon, nitrogen, and CO₂ along the whole range. Then take hydrogen, with extra readings below $400\,\mathrm K$.

{{experiment:bench-heated-gas}}

{{notebook:saw|What I saw}}

### Solution: What you should see

Argon stays at $1.5$ at all temperatures. Nitrogen sits at $2.5$ and begins to rise above about $600\,\mathrm K$. CO₂ rises everywhere. Hydrogen does something wonderful. It begins at $1.5$, like a ball, climbs to $2.5$, like a stick, and starts to climb again near $1000\,\mathrm K$.

## [explain] Count the half shares

Draw $2C/R$. Each direction in which a molecule can move or turn is worth one half share of $R$. How many has argon? How many has nitrogen? Fit nitrogen with the second explanation.

### Hint: How does a stick turn?

A stick can tumble end over end in two directions. Turning about its own axis has an enormous step, because almost all of its mass lies on the axis.

### Solution

Argon has $3$, for the three directions of flight. Nitrogen has $5$, three for flight and two for tumbling. Its bond can also vibrate, but the step is $\theta\approx3350\,\mathrm K$. That is eleven times room temperature, so the vibration sleeps. It wakes slowly as the gas becomes hot, and in the end it is worth two half shares.

Hydrogen shows the whole staircase because it is so light. Even its tumbling has large steps, and at $60\,\mathrm K$ it is frozen. A cold hydrogen molecule flies like an atom.

## [attack] Where one vibration is not enough

Fit CO₂ with the same explanation. It misses badly, even at its best values. Look at what is left over. What does CO₂ have that nitrogen does not?

### Solution

CO₂ has three atoms and four ways to vibrate. Two are soft bending motions with $\theta\approx960\,\mathrm K$, and they are partly awake in this room. The other two are stiffer. One step size cannot stand for four. The model is not wrong. It is a model of a molecule with one bond.

If you add four adjustable vibrations you can surely fit the curve. That proves little. It is better to take the four steps from the infrared light that the molecule absorbs, and to turn no knob at all. The [molecular heat capacity](../lab/molecular-motion.html#molecular-heat-capacity) experiment does this.

## [close] Say it with everything closed

James Clerk Maxwell knew that nitrogen has $5$ half shares and that a stick with a bond should have $7$. He called it the greatest difficulty of his theory. Explain to him what he could not know. Then predict: does iodine vapor, with heavy atoms and a soft bond, have $5$ or nearly $7$ at $500\,\mathrm K$?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

Energy comes in steps, and the step of the nitrogen bond is too large for a room. Iodine has nearly $7$. Its step is only about $310\,\mathrm K$.

So far each molecule lived alone. Next we push them together until they notice each other.

*The theory:* [Why does nitrogen store more energy than argon?](../concepts/molecular-rotation-and-vibration.html#why-does-nitrogen-store-more-energy-than-argon)
