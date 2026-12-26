---
{
  "title": "Pull it and warm it",
  "description": "Use an oven to find out whether a spring is made of bonds or of disorder.",
  "format": "investigation",
  "level": "foundational",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Separate the energy and the entropy in a force.",
    "Choose the measurement on which two good stories disagree."
  ],
  "prerequisites": [
    "Entropy counts arrangements."
  ],
  "concepts": [
    "entropic-spring",
    "energy-or-entropy-in-a-force"
  ],
  "labs": [
    "bench-warm-and-pull",
    "pull-a-chain"
  ],
  "checks": {
    "explain": [
      {
        "id": "share",
        "label": "Share of the pull at 300 K that comes from the restless chains (%) · Absolute tolerance 7",
        "target": 85,
        "abs_tol": 7,
        "rel_tol": 0,
        "feedback": "Multiply the slope by 300 K and divide by the pull at 300 K."
      }
    ]
  }
}
---

Find a wide rubber band. Stretch it quickly and touch it to your lips. It is warm. Let it rest while stretched, let it shrink quickly, and touch it again. It is cool. (Skip this if latex bothers your skin.)

A steel spring and a rubber band both pull back when you stretch them. Are they the same kind of thing?

## [guess] Warm it. Does it pull harder?

You hold a rubber band at twice its length and warm it. Does its pull grow, shrink, or stay? And the steel spring?

{{notebook:guess|My guess for each, and my reason}}

### Solution: Compare with other guesses

Most people say that heat makes things soft, so both should pull less. This is a good guess. It has a picture behind it, stretched bonds, and it can be wrong.

## [measure] Turn on the oven

Measure the rubber along the whole range, and then the steel.

{{experiment:bench-warm-and-pull}}

{{notebook:saw|What I saw}}

### Solution: What you should see

The steel hardly notices. It loses a little under one percent for each $30\,\mathrm K$. The rubber pulls **harder** when it is warm, by about a quarter from $280$ to $360\,\mathrm K$.

## [explain] Two stories and one number

Fit the rubber with each story. Then use "some of each" and draw the line down to absolute zero. What is the meaning of the pull that is left at $T=0$? Which share of the pull at $300\,\mathrm K$ comes from the restless chains?

### Hint: What moves in rubber?

Rubber is a net of long chains whose links turn freely. In how many shapes can a chain lie when it is short? And when it is pulled straight?

### Solution

The line meets $T=0$ near $0.5\,\mathrm N$, out of $3.5\,\mathrm N$ at $300\,\mathrm K$. That small part belongs to energy and is there without any motion. The other $85\%$ is proportional to $T$, so it comes from motion.

A chain can fold in a huge number of ways and can be straight in only one. Its links move at random, so its ends come together. You pull shapes away from it, and it takes them back. **Rubber pulls because of entropy.** Energy and entropy together decide the force:

$$
f=\left(\frac{\partial U}{\partial L}\right)_T-T\left(\frac{\partial S}{\partial L}\right)_T .
$$

The quantity $F=U-TS$ collects both. A body at fixed temperature settles where $F$ is lowest, and that is a bargain between low energy and many arrangements.

## [attack] A critic speaks

"The rubber expanded in the oven, so of course it pushes differently." Take this seriously. In which direction would expansion change the pull of a band that is held at a fixed length?

### Solution

A band that has grown is less stretched at the same length, so it would pull *less*. The critic's effect is real, and it has the wrong sign. For a band that is stretched by only a few percent it even wins. This is why we stretched the band to twice its length. Always check where a rival explanation would be strongest.

## [close] Say it with everything closed

A weight hangs on a rubber band. You warm the band with a hair dryer. What does the weight do, and why? Then explain why the band felt warm on your lips when you stretched it.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

The weight rises. A warmer chain pulls harder. When you stretch the band you take shapes away and do work. The energy cannot go into the bonds, so it goes into motion, and the band warms up.

Something can push or pull without storing any energy in bonds. Is there an even simpler thing that does this? You are breathing it.

*The theory:* [A spring made of disorder](../concepts/rubber-bands-and-entropy.html). *More to play with:* [pull a chain](../lab/side-trails.html#pull-a-chain).
