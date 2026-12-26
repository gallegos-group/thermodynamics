---
{
  "title": "More heat than you paid for",
  "description": "Test a machine that delivers four units of heat for one unit of electricity, and find what limits it.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Find the limit that entropy sets for a heat pump.",
    "Separate the limit from the losses of a real machine."
  ],
  "prerequisites": [
    "Energy is conserved. Entropy does not fall in a closed whole."
  ],
  "concepts": [
    "vapor-compression",
    "carnot-bound",
    "reversibility-and-entropy-balances"
  ],
  "labs": [
    "bench-winter-heat-pump",
    "pumping-heat",
    "refrigerator-heat-pump"
  ],
  "checks": {
    "explain": [
      {
        "id": "quality",
        "label": "Share of the limit, in the best explanation · Absolute tolerance 0.05",
        "target": 0.55,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Measure both water temperatures and use the fourth explanation."
      },
      {
        "id": "push",
        "label": "Push at each side (K) · Absolute tolerance 1.5",
        "target": 5,
        "abs_tol": 1.5,
        "rel_tol": 0,
        "feedback": "Take two or three series at each water temperature, so that the noise averages out."
      }
    ]
  }
}
---

An electric heater turns one unit of electricity into one unit of heat. Energy is conserved, so it seems that nobody can do better. A salesperson offers you a machine that delivers *four*.

## [guess] Fraud?

Is this possible? If so, where does the energy come from? Will the machine work better or worse on a very cold day? Is there a limit that no salesperson can pass?

{{notebook:guess|My verdict, and my reason}}

### Solution: Compare with other guesses

"Impossible, energy is conserved" is a good instinct applied to the wrong balance. Ask what else crosses the wall of the house.

## [measure] Read the meters

Measure from $-25$ to $15\,^\circ\mathrm C$ outside, first for a warm floor and then for old radiators.

{{experiment:bench-winter-heat-pump}}

{{notebook:saw|What I saw}}

### Solution: What you should see

The ratio is always above one. With a warm floor it is about $4.3$ at $5\,^\circ\mathrm C$ and $2.5$ at $-25\,^\circ\mathrm C$. With old radiators it is lower everywhere. The machine is worst on the day when you need it most.

## [explain] Find the limit with entropy

The machine takes heat $Q_c$ from the cold outside and delivers $Q_h=Q_c+W$ inside. Taking heat from the outside lowers its entropy by $Q_c/T_c$. Delivering heat raises the entropy inside by $Q_h/T_h$. The electricity brings none. The total must not fall. What does this say about $Q_h/W$?

Then try the four explanations on all of your readings.

### Hint: Put it in one line

$Q_h/T_h\ge Q_c/T_c$, and $Q_c=Q_h-W$.

### Solution

$$
\frac{Q_h}{W}\le\frac{T_h}{T_h-T_c}\qquad\text{(temperatures in kelvin)}.
$$

For $35\,^\circ\mathrm C$ and $5\,^\circ\mathrm C$ the limit is $308/30=10.3$. Our machine reaches $4.3$. No energy is created. It is *lifted*, and the price of lifting grows with the height.

"A fixed performance" fails, since the ratio changes by more than a factor of two. "A fixed share of the limit" is much better, and still misses. The fourth explanation fits, with $55\%$ of the limit and a push of $5\,\mathrm K$ at each side.

## [attack] What is the push?

Look at what is left over from "a fixed share of the limit". On which days is it too optimistic? Why must the working fluid be colder than the outside air and warmer than the water? What would you change to save electricity: a better compressor, larger heat exchangers, or a warm floor?

### Solution

It is too optimistic when the lift is small. Heat only flows down a slope, so the fluid must be a little colder than the air outside and a little warmer than the water. The machine therefore lifts by $10\,\mathrm K$ more than it appears to. When the lift is $20\,\mathrm K$ these ten hurt badly. When it is $60\,\mathrm K$ they hurt less.

All three changes help. The warm floor costs no cleverness at all. It lowers $T_h$ from $55$ to $35\,^\circ\mathrm C$, and the ratio at $5\,^\circ\mathrm C$ goes from $3.1$ to $4.3$.

## [close] Say it with everything closed

A power plant turns $40\%$ of the heat of its fuel into electricity. Is it better to burn gas in your house or to burn it in the power plant and run a heat pump? For which performance is it equal? Then judge an inventor who promises a ratio of $12$ between $5$ and $35\,^\circ\mathrm C$.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

One unit of fuel gives $0.4$ units of electricity and then $0.4$ times the performance in heat. The two are equal at a performance of $2.5$ (a little less for a real gas heater, which loses some heat). Our machine wins except on the coldest days with old radiators.

The inventor is wrong, whatever is in the box. The limit is $10.3$. You do not need to open the box to know it.

We have trusted molecules at every stop, although nobody has shown you one. It is time to count them.

*The theory:* [Pumping heat uphill](../concepts/power-and-cold.html#pumping-heat-uphill). *More to play with:* [pumping heat](../lab/flow-and-cycles.html#pumping-heat).
