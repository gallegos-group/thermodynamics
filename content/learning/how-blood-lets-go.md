---
{
  "title": "How blood lets go",
  "description": "Load two proteins with oxygen, and find out why four sites are better than one.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Fit a binding curve and see when one site at a time is not enough.",
    "Explain why cooperation helps to deliver a cargo."
  ],
  "prerequisites": [
    "Molecules balance a gain in energy against a loss of room."
  ],
  "concepts": [
    "langmuir-isotherm",
    "cooperative-binding"
  ],
  "labs": [
    "bench-oxygen-carriers",
    "filling-sites-together"
  ],
  "checks": {
    "explain": [
      {
        "id": "half",
        "label": "Pressure at which myoglobin is half full (torr) · Absolute tolerance 0.3",
        "target": 2.8,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "Take extra readings between 2 and 20 torr."
      }
    ],
    "attack": [
      {
        "id": "delivered",
        "label": "Share of all hemoglobin sites that unload between 100 and 20 torr (%) · Absolute tolerance 4",
        "target": 65,
        "abs_tol": 4,
        "rel_tol": 0,
        "feedback": "Read the filling at both pressures and subtract."
      }
    ]
  }
}
---

In the lungs the pressure of oxygen is about $100\,\mathrm{torr}$. In a muscle at work it is about $20$. Your blood must fill up at the first place and let go at the second. A carrier that only holds tightly is useless.

A site gains energy when an $\mathrm{O_2}$ sits down, and the $\mathrm{O_2}$ loses the freedom of the gas. The higher the pressure, the less freedom there is to lose.

## [guess] Two proteins

**Myoglobin** sits in the muscle and has one site. **Hemoglobin** travels in the blood and has four. Draw how the filling grows with the pressure. Will the two curves have the same shape?

{{notebook:guess|My two curves in words, and my reason}}

### Solution: Compare with other guesses

If all sites are equal and do not notice each other, then four sites on one protein do the same as one site on each of four proteins. The shapes should then agree.

## [measure] Offer oxygen

Take the whole range for each protein. Add readings between $2$ and $20\,\mathrm{torr}$, where most happens.

{{experiment:bench-oxygen-carriers}}

{{notebook:saw|What I saw}}

### Solution: What you should see

Myoglobin fills at once. It is $90\%$ full at $25\,\mathrm{torr}$. Hemoglobin hesitates, then rises steeply, and is nearly full at $100$. Its curve is an S.

## [explain] How many at a time?

Fit myoglobin first. Then try all explanations on hemoglobin.

### Solution

For one site, being filled competes with being empty, and the weight of "filled" is proportional to the pressure:

$$
\text{filling}=\frac{p}{p+p_{1/2}},\qquad p_{1/2}=2.8\,\mathrm{torr}\text{ for myoglobin.}
$$

Hemoglobin does not follow this. "All four or none" is much better but too steep. The best fit has a strength of about $n=2.6$. No two and a half molecules exist. The number says that the four sites help each other, but not perfectly. The first $\mathrm{O_2}$ makes it easier for the next.

Irving Langmuir used the simple formula for gases on metal surfaces. The same count of filled and empty places works for a protein, for an acid, and for a catalyst.

## [attack] Does cooperation matter?

What share of its sites does hemoglobin unload between the lungs, at $100\,\mathrm{torr}$, and a working muscle, at $20$? What would myoglobin unload? Then be careful. Which part of the data would show that the strength $n$ is only a summary and not a law?

### Solution

Hemoglobin falls from $96\%$ to $31\%$ and delivers about $65\%$ of its load. Myoglobin falls from $97\%$ to $88\%$ and delivers less than $10\%$. Teamwork makes the switch sharp enough for a small drop in pressure.

Draw "filled over empty" with logarithmic axes. A true power law is a straight line with the slope $n$. The data bend at both ends toward the slope $1$, because the very first and the very last molecule find no partner to help. The bend is small here and close to the noise. You need many readings below $10\,\mathrm{torr}$ to see it.

## [close] Say it with everything closed

Carbon monoxide sits on the same sites and holds more than two hundred times tighter. It takes half of the sites. Why is this worse than losing half of your blood cells?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

The sites that are left are on proteins that already carry partners. Those partners switch the whole protein to "hold on tightly". So the oxygen that is still carried is not released in the tissue. Losing half of the cells leaves the other half working normally.

Nature built a machine that takes heat, room, and energy into account. How good are the machines that we build?

*The theory:* [One guest per site](../concepts/sites-that-fill.html#one-guest-per-site)
