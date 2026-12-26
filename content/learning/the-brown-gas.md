---
{
  "title": "The brown gas",
  "description": "Warm a gas that changes color, and find out why a reaction stops halfway.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Separate energy and entropy in a chemical equilibrium.",
    "Predict the effect of pressure."
  ],
  "prerequisites": [
    "A body at fixed temperature balances energy against arrangements."
  ],
  "concepts": [
    "equilibrium-constant",
    "vant-hoff-equation",
    "reaction-pressure",
    "reaction-balance"
  ],
  "labs": [
    "bench-brown-gas",
    "balance-of-a-reaction"
  ],
  "checks": {
    "explain": [
      {
        "id": "heat",
        "label": "Energy of the bond (kJ/mol) · Absolute tolerance 4",
        "target": 57.2,
        "abs_tol": 4,
        "rel_tol": 0,
        "feedback": "Use readings at all three pressures and the best values of the third explanation."
      }
    ],
    "attack": [
      {
        "id": "even",
        "label": "Temperature at which K = 1 (K) · Absolute tolerance 12",
        "target": 325,
        "abs_tol": 12,
        "rel_tol": 0,
        "feedback": "The energy and T times the entropy must be equal."
      }
    ]
  }
}
---

$\mathrm{N_2O_4}$ is a colorless gas. Warm it and it turns brown, because each molecule can split into two brown $\mathrm{NO_2}$. Cool it and the color fades. You can follow a chemical reaction with your eyes. (Films of this are easy to find. Do not make the gas yourself. It is very poisonous.)

## [guess] All or nothing?

You warm the cell slowly from $300$ to $400\,\mathrm K$. Will it turn brown *at* a certain temperature, as ice melts? Or will it do so gradually? And if you squeeze the gas at a fixed temperature, will the share that has split grow or shrink?

{{notebook:guess|My guess, and my reason}}

### Solution: Compare with other guesses

Splitting costs energy, so you might say that nothing should split. Yet the gas is brown. Something must favor the pieces. You have met it at every stop since the third.

## [measure] Read the color

Measure at $1\,\mathrm{bar}$, then at $0.3$ and at $0.1\,\mathrm{bar}$.

{{experiment:bench-brown-gas}}

{{notebook:saw|What I saw}}

### Solution: What you should see

The share rises smoothly. At $1\,\mathrm{bar}$, $20\%$ has split at $300\,\mathrm K$ and $96\%$ at $400\,\mathrm K$. At $0.1\,\mathrm{bar}$ more has split at each temperature, already $54\%$ at $300\,\mathrm K$.

## [explain] Three stories

1. A substance has a splitting temperature.
2. A pair splits if thermal motion can pay for the bond.
3. The bond costs energy, but two free pieces have far more places to be than one pair.

Try them on all three pressures at once. Then draw the second graph, where $\alpha$ is the share that has split.

### Solution

The first story misses the smooth curve. The second one is better physics, and it fails completely. It can never give more than one half, and it does not know the pressure at all. The third one fits everything with two numbers: about $57\,\mathrm{kJ/mol}$ for the bond and about $176\,\mathrm{J/(mol\,K)}$ of entropy for the freedom.

In the second graph the three curves become one line:

$$
\ln K=-\frac{\Delta H}{RT}+\frac{\Delta S}{R},\qquad K=\frac{4\alpha^2P}{1-\alpha^2}\quad(P\text{ in bar}).
$$

The slope is the energy and the intercept is the entropy. A reaction stops halfway because the last pairs are cheap to keep and mixed company is rich in arrangements.

## [attack] Turn the story into predictions

At which temperature do energy and freedom balance at $1\,\mathrm{bar}$, so that $K=1$? Why does low pressure favor the pieces? And what would happen to the balance if you added helium but kept the *volume* of the cell?

### Solution

$K=1$ at $T=\Delta H/\Delta S=57\,200/176=325\,\mathrm K$.

At low pressure each free piece has more room, so freedom is worth more. Two pieces gain this twice and a pair only once.

Helium in a fixed volume changes nothing. The room for each molecule is the same as before, and the helium does not notice the others. If you expected a shift because "the pressure rises", then you were using the pressure as a rule and not as a picture of room.

## [close] Say it with everything closed

Making ammonia turns four molecules of gas into two and releases heat. Without any data, say which temperature and which pressure you would choose, and what will annoy you about your choice.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

High pressure, because the product takes less room. Low temperature, because then the released energy counts for more than freedom. The annoying part is that cold reactions are slow. Every ammonia plant is a [compromise](../concepts/when-molecules-react.html#worked-example-the-problem-haber-faced) between where the balance lies and how fast you get there.

Breaking a bond is an extreme step. Life prefers to hold on gently and to let go at the right moment.

*The theory:* [How K moves with temperature](../concepts/heat-and-yield-of-reactions.html#how-k-moves-with-temperature)
