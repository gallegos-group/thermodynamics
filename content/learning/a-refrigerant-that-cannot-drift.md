---
{
  "title": "A refrigerant that cannot drift",
  "description": "Design problem: find a blend of two refrigerants that keeps its composition when it leaks.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Equations of state and real data",
  "objectives": [
    "Predict and locate an azeotrope with an equation of state.",
    "Explain an azeotrope by the unlike attraction."
  ],
  "prerequisites": [
    "The interaction parameter of a mixture.",
    "A bubble-point calculation."
  ],
  "concepts": [
    "azeotrope",
    "modified-raoult",
    "choosing-a-model"
  ],
  "labs": [
    "fit-a-mixture"
  ],
  "checks": {
    "hand": [
      {
        "id": "ratio",
        "label": "Ratio of the two pure vapor pressures at 278.1 K · Absolute tolerance 0.03",
        "target": 1.73,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Divide 9.56 bar by 5.53 bar."
      }
    ],
    "find": [
      {
        "id": "blend",
        "label": "Mole fraction of R-32 in the blend at 278.1 K · Absolute tolerance 0.02",
        "target": 0.67,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Find where the vapor curve crosses the diagonal, or where the pressure is highest."
      }
    ]
  }
}
---

A heat pump leaks. This is annoying but common. If its fluid is a mixture, the more volatile part escapes first, and what remains is a different fluid. After a year the machine runs with something that nobody designed.

You want a blend of **R-32** and **propane** that cannot drift. Whatever leaves must have the composition of what stays.

## [guess] Is there such a blend?

R-32 has the higher vapor pressure at every temperature here. So R-32 should always leave first, whatever the blend. Is this argument right?

{{notebook:guess|Yes or no, and where the argument could fail}}

### Solution: Compare with other guesses

The argument compares two *pure* liquids. In a mixture a molecule does not care how it would feel at home. It matters how it feels among its present neighbors.

## [hand] How big must the effect be?

At $278.1\,\mathrm K$ the measured vapor pressures are $9.56\,\mathrm{bar}$ for R-32 and $5.53\,\mathrm{bar}$ for propane. For equal volatility the activity coefficients must make up for this:

$$
\gamma_1P_1=\gamma_2P_2 .
$$

By what factor must propane be less comfortable than R-32 in the blend? In which blend would you look, one with much R-32 or one with much propane?

### Hint: Who is the minority?

The minority has the unfamiliar neighbors.

### Solution

$\gamma_2/\gamma_1=9.56/5.53=1.73$. Propane must be the uncomfortable one, so it must be in the minority. Look at blends with more than half R-32.

## [measure] Predict it, then look

Choose R-32 and propane at $278.1\,\mathrm K$. First trust the pure substances and keep $k_{12}=0$. Does the equation find a blend that cannot drift? Only then compare with the points.

{{experiment:fit-a-mixture}}

{{notebook:saw|Without correction, and with the best correction}}

### Solution: What you should see

Without a correction the vapor curve stays on one side of the diagonal. The equation says: "There is no such blend. R-32 always leaves first." It misses the pressure by $31\%$. A search by computer would have thrown this pair out at the first step.

The measured points cross the diagonal, and the pressure passes through a maximum that is higher than *both* pure pressures. The blend exists.

## [find] Find the blend

Fit $k_{12}$. Read off the blend that cannot drift at $278.1\,\mathrm K$. Then check it at $313.26\,\mathrm K$, where the heat pump gives off its heat.

{{notebook:find|My correction, and the blend at both temperatures}}

### Solution

About $k_{12}=0.19$ is best for Peng–Robinson, with an error of $1.4\%$. Coquelet and coworkers found the blend from their measurements:

| Temperature | Measured, mole fraction of R-32 | Peng–Robinson with $0.19$ |
|---|---|---|
| $278.10\,\mathrm K$ | $0.663$ | $0.682$ |
| $294.83\,\mathrm K$ | $0.679$ | $0.700$ |
| $303.23\,\mathrm K$ | $0.683$ | $0.709$ |
| $313.26\,\mathrm K$ | $0.702$ | $0.720$ |

The equation finds the blend to within $0.03$, and it also predicts that it moves slowly toward R-32 on heating.

## [explain] Why is the correction so large?

For carbon dioxide and propane $0.13$ was enough. Here it is $0.19$. R-32 is $\mathrm{CH_2F_2}$. One side carries two fluorine atoms and the other two hydrogen atoms. Explain the larger number with a picture.

### Solution

The fluorine side is negative and the hydrogen side positive. R-32 molecules line up and attract each other strongly. Part of what the equation counts as the attraction $a_1$ of R-32 is this special attraction between partners. Propane has no charges to offer. The geometric mean credits the unlike pair with a share of an attraction that it cannot have. The more special the attraction of one partner, the larger the correction.

## [attack] Does it really not drift?

The blend that cannot drift at $278\,\mathrm K$ is not exactly the one at $313\,\mathrm K$. A machine works at both temperatures. How bad is that? Use the points at $278.1\,\mathrm K$. If the liquid contains $70\%$ R-32 instead of $66\%$, how far is the vapor from the liquid?

### Hint: Read the points near the crossing

At $278.1\,\mathrm K$ the measured pairs of liquid and vapor are $0.628\to0.651$, $0.673\to0.664$, and $0.680\to0.666$.

### Solution

The vapor differs from the liquid by only $0.01$ to $0.02$. A leak then changes the blend very slowly. Around the crossing the vapor curve and the diagonal stay close together, so you do not have to hit the point exactly. Engineers speak of a *near-azeotropic* blend.

A blend of $20\%$ R-32 would be a poor choice. There the vapor holds about half R-32, and every leak changes the machine.

Your report should also say what thermodynamics does not decide. Propane burns easily, and R-32 burns too, although less readily. The blend is a safety question as well.

## [close] Say it with everything closed

Explain how a mixture can have a higher vapor pressure than each of its parts. Then explain why the vapor and the liquid must have the same composition at the maximum of the pressure.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

If unlike molecules attract each other less than like ones, every molecule in the mixture finds it easier to leave. Together they can produce more pressure than either pure liquid.

Suppose the vapor at the maximum were richer in R-32. Removing it would leave a liquid with less R-32. In general the more volatile substance is the one whose addition raises the pressure. At a maximum neither addition raises it. So neither substance can be the more volatile one, and both leave in the proportion in which they are present.

One number was enough for strangers that merely attract each other less. Some molecules do more. They hold on to each other with bonds.

*The theory:* [where distillation gets stuck](../concepts/boiling-a-mixture.html#where-distillation-gets-stuck). *Data:* Coquelet and coworkers, [Journal of Chemical and Engineering Data 48, 317 (2003)](https://trc.nist.gov/ThermoML/10.1021/je020115d.html).
