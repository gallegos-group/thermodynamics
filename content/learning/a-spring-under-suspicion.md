---
{
  "title": "A spring under suspicion",
  "description": "Use a thermometer to find out whether a spring is made of bonds or of entropy.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Side trails",
  "objectives": [
    "Separate energy and entropy in a force.",
    "Predict the effect of heating on rubber."
  ],
  "prerequisites": [
    "Free energy and Maxwell relations."
  ],
  "concepts": [
    "entropic-spring",
    "energy-or-entropy-in-a-force"
  ],
  "labs": [
    "pull-a-chain"
  ],
  "checks": {
    "split": [
      {
        "id": "energy",
        "label": "Energetic part of the force (N) · Absolute tolerance 0.02",
        "target": 0.15,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Extend the line to T = 0."
      }
    ],
    "warm": [
      {
        "id": "rise",
        "label": "Temperature rise (K) · Absolute tolerance 0.3",
        "target": 2.5,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "All of the work becomes thermal energy."
      }
    ]
  }
}
---

A band is held at three times its natural length. Its force is measured while it is warmed. The numbers are invented for this exercise, but they are typical.

| $T$ (K) | 280 | 320 | 360 |
|---|---|---|---|
| $f$ (N) | 1.90 | 2.15 | 2.40 |

## [predict] Direction first

Which material can you exclude before any calculation?

### Solution

A metal spring. Its force falls slightly when it is heated.

## [split] Two parts

Which part of the force at $320\,\mathrm K$ comes from energy?

### Hint: A line with two meanings

$f=(\partial U/\partial L)_T+T(\partial f/\partial T)_L$.

### Solution

The slope is $0.00625\,\mathrm{N/K}$. At $320\,\mathrm K$ the entropic part is $2.00\,\mathrm N$, which leaves $0.15\,\mathrm N$ of energy. The spring is $93\%$ entropy.

## [warm] How warm on your lips?

Quick stretching to five times its length costs a soft rubber about $4.5\,\mathrm{MJ}$ of work per cubic meter. The heat capacity is $1.8\,\mathrm{MJ/(m^3\,K)}$. How much warmer does it become?

### Solution

$2.5\,\mathrm K$. A lip notices this easily.

## [doubt] An honest worry

A critic says that the band was warm because your fingers rubbed it. Design a test that uses only the band and your lips.

### Solution

Let it shrink quickly after it has cooled to room temperature in the stretched state. Rubbing can only warm it. The band becomes colder than the room, which no friction can explain.

## [engine] A rubber engine

Imagine a wheel whose spokes are rubber bands, with a lamp on one side. Does it turn? In which direction?

### Solution

The warm spokes pull harder and shorten, so the rim comes closer to the hub on the lamp side. The center of mass moves away from the lamp, and gravity turns the wheel so that this heavier side goes down. It is a heat engine that uses entropy as its working substance. The lamp is the hot source, and the room is the cold one.
