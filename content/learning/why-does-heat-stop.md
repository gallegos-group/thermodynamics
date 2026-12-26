---
{
  "title": "Why does heat stop?",
  "description": "Watch single packets of energy wander between two bodies, and find out what temperature is.",
  "format": "investigation",
  "level": "foundational",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Explain the direction of heat flow by counting.",
    "Say what is equal when two bodies are in balance."
  ],
  "prerequisites": [
    "Large numbers make averages sharp."
  ],
  "concepts": [
    "energy-and-statistical-equilibrium",
    "thermal-equilibrium-and-temperature",
    "entropy-and-statistical-irreversibility"
  ],
  "labs": [
    "monte-carlo-exchange",
    "macroscopic-reversal",
    "thermal-contact"
  ],
  "checks": {
    "measure": [
      {
        "id": "share",
        "label": "Average number of packets in A after a long time · Absolute tolerance 0.6",
        "target": 5,
        "abs_tol": 0.6,
        "rel_tol": 0,
        "feedback": "A has 20 of the 80 units, and no unit is special."
      }
    ]
  }
}
---

Hot metal and cold water met at one temperature and stayed there. No molecule knows what a temperature is. So who told the energy to stop?

Real atoms are hard to follow, so we shrink the experiment. Two bodies, A and B, are made of small units. Each unit can hold one packet of energy or none. The only rule is blind chance. Now and then a packet hops from one unit to another that has room.

## [guess] Who has more at the end?

A has $20$ units and B has $60$. There are $20$ packets, and all of them start in A. Will the packets spread until both bodies hold *the same number*? Or will something else be equal? Will the flow ever turn around?

{{notebook:guess|My guess, and my reason}}

### Solution: Compare with other guesses

"Ten packets each" sounds fair. So did $60\,^\circ\mathrm C$ at the last stop.

## [measure] Let chance run

Set $20$ units in A, $60$ in B, and a total of $20$ packets. Start with all of them in A. Watch single attempts first, then let it play for a long time. What is the average number of packets in A?

{{experiment:monte-carlo-exchange}}

{{notebook:saw|What I saw}}

### Solution: What you should see

The packets drain out of A and settle at about $5$ in A and $15$ in B. The *number* is not equal. The *share of busy units* is, one in four on both sides. The hopping never stops. In balance, as many packets go to the right as to the left.

## [explain] Count the arrangements

Nothing pulled the packets toward B. Count in how many ways $20$ packets can sit on the units when A holds $n$ of them. For $n=20$ there is one way for A. Why does the crowd end near $n=5$?

### Hint: A smaller case

Take $2$ units in A, $6$ in B, and $2$ packets. Count the ways for $n=2$, $1$, and $0$.

### Solution

In the small case there are $1$, $12$, and $15$ ways. With more units the peak becomes overwhelming. Almost every arrangement of the packets looks like $5$ and $15$, so blind hopping finds that place and stays. Multiplicities multiply. Their logarithms add, so we use the logarithm and call it **entropy**, $S=k_B\ln\Omega$.

The flow stops where moving one more packet no longer gains entropy. What A would lose, B would win:

$$
\frac{dS_A}{dE_A}=\frac{dS_B}{dE_B}.
$$

This slope is what is equal in balance. A body that gains a lot of entropy from a little energy is eager for it. We call such a body cold. So the slope is $1/T$.

## [attack] Could it run backward?

Each hop can go either way. So why do you never see the water return its heat to the metal? Predict first how the chance of a complete return changes with size. Then test it.

{{experiment:macroscopic-reversal}}

### Solution

Backward runs are not forbidden. They are outnumbered. For a few units you can watch them happen. For a thousand units per body the chance is about one in $10^{600}$. Nobody has to forbid something that unlikely. This is the second law of thermodynamics.

## [close] Say it with everything closed

Explain to a friend why heat flows from hot to cold. Do not use the words "wants" or "tries". Then say what temperature is.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

Energy wanders at random. Nearly all arrangements belong to one way of sharing it, so that is where it is found. Temperature tells how much entropy a body gains per packet of energy, and it is high when the gain is small.

You now have two tools, *shares* and *counting*. The diamond needs both.

*The theory:* [Follow one small portion](../concepts/thermal-equilibrium-and-temperature.html#6-energy-exchange-is-governed-by-an-entropy-slope). *More to play with:* [thermal contact](../lab/thermal-contact.html), where a body can even be hotter than infinitely hot.
