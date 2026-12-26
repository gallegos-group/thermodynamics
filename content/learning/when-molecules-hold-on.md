---
{
  "title": "When molecules hold on",
  "description": "Bring water and ethanol to equations that know nothing about hydrogen bonds, and to one that does.",
  "format": "investigation",
  "level": "advanced",
  "audience": "shared",
  "topic": "Equations of state and real data",
  "objectives": [
    "Recognize the signs of hydrogen bonds in the errors of a model.",
    "Weigh a model with more physics against one with more fitting."
  ],
  "prerequisites": [
    "Hydrogen bonds as sticky spots.",
    "The interaction parameter of a mixture."
  ],
  "concepts": [
    "association",
    "saft",
    "azeotrope",
    "choosing-a-model"
  ],
  "labs": [
    "equation-league",
    "fit-a-mixture",
    "test-a-molecular-equation-of-state"
  ],
  "checks": {
    "hand": [
      {
        "id": "kelvin",
        "label": "Critical temperature expected for water without bonds (K) · Absolute tolerance 30",
        "target": 195,
        "abs_tol": 30,
        "rel_tol": 0,
        "feedback": "Water has the size and nearly the mass of methane. Take the critical temperature of methane as a guide."
      }
    ]
  }
}
---

Water should be a gas. A molecule of this size, with ordinary attraction, boils far below room temperature. Water does not, because its molecules hold on to each other with hydrogen bonds.

An equation such as Peng–Robinson does not know what a bond is. Can it describe water anyway? And can it describe water with ethanol?

## [hand] Water without bonds

Methane, $\mathrm{CH_4}$, has a mass of $16$ and a critical temperature of $191\,\mathrm K$. Water has a mass of $18$ and is even smaller. Estimate the critical temperature that water would have without bonds. The real value is $647\,\mathrm K$. What does an equation do that is told the real value?

### Solution

Something like $190\,\mathrm K$. Any value near that of methane is reasonable.

An equation that is told $647\,\mathrm K$ hides the bonds in its attraction $a$. It treats water as a fluid of round molecules with an enormous, uniform attraction. The strength may be right on average. But real bonds are few and directed, and they break when it gets warm.

## [guess] Where will it show?

You will compare Peng–Robinson with data for water from cold to hot. A bond is worth many $k_BT$ in the cold and few in the heat. Where should an equation without bonds go wrong, and in which direction?

{{notebook:guess|My prediction for the pressure and for the volume}}

### Solution: Compare with other guesses

In cold water nearly all bonds are closed. The molecules hold on more tightly than an average attraction says. One could expect that a model without bonds lets them escape too easily. But the model was also told $\omega$, which already contains a part of this effect. The honest answer is that you cannot be sure of the direction. You can expect an error that changes with temperature.

## [measure] Water on the bench

Choose water. Compare propane as a normal substance.

{{experiment:equation-league}}

{{notebook:saw|Errors for water against errors for propane}}

### Solution: What you should see

Peng–Robinson misses the vapor pressure of water by $5\%$ on average and by $18\%$ near room temperature, where it is too low. For propane the average was $0.3\%$. The volume of liquid water is $22\%$ too large. Van der Waals is off by a factor of more than $100$ in the cold.

PC-SAFT, which counts bonds, misses the pressure by $2\%$. But its volume is $6\%$ off, much worse than for propane. Even an equation with bonds does not fully understand water. Real water molecules arrange their four bonds in space, and this leaves holes. PC-SAFT knows how many bonds there are but not in which direction they point. So it misses, for example, that liquid water is densest near $4\,^\circ\mathrm C$.

## [mix] Add ethanol

Now mix water with ethanol. A water molecule can hold on to an ethanol molecule too. Do you expect a positive or a negative $k_{12}$ for Peng–Robinson? Set $k_{12}=0$ first and compare Peng–Robinson with PC-SAFT. Then find the best number for each.

For this mixture the points were measured at $1.013\,\mathrm{bar}$, each at its own boiling temperature. The equation calculates a pressure at each of these temperatures. A perfect equation would always give $1.013$.

{{experiment:fit-a-mixture}}

{{notebook:mix|Errors at zero correction, and the best correction for both equations}}

### Solution

| | Error of $P$ with $k_{12}=0$ | Best $k_{12}$ | Error of $P$ | Error of the vapor |
|---|---|---|---|---|
| Peng–Robinson | $64\%$ | $-0.09$ | $3.2\%$ | $0.030$ |
| PC-SAFT | $7\%$ | $-0.02$ | $2.8\%$ | $0.022$ |

The negative number means that the unlike pair attracts *more* than the geometric mean says. Peng–Robinson has no other way to express bonds between water and ethanol.

PC-SAFT predicts the mixture to within $7\%$ without having seen it. It knows the bonds of water and those of ethanol, and it assumes that a mixed bond is an average of the two. The correction that remains is small.

**The size of the correction tells you how much physics is missing.**

## [azeotrope] The point that matters

Distillation needs the difference between vapor and liquid. Look at the right end of the lower graph. The measurement gives equal compositions at $89\%$ ethanol. Do your two equations find this point? How much would you rely on them for a distillery?

{{notebook:azeotrope|What each equation says near 90 percent}}

### Hint: Which side of the diagonal?

At $351.33\,\mathrm K$ the liquid with $0.899$ ethanol has a vapor with $0.898$. So the measured point lies just below the diagonal. Is each calculated curve above or below it there?

### Solution

Neither equation finds it, even with its best $k_{12}$. At $x=0.899$, near the measured crossing, they say:

| | Vapor minus liquid |
|---|---|
| Measured | $-0.001$ |
| PC-SAFT, $k_{12}=-0.02$ | $+0.005$ |
| Peng–Robinson, $k_{12}=-0.09$ | $+0.018$ |

PC-SAFT misses by only $0.006$, which looks excellent on the graph. But the *sign* is wrong. Both equations still promise a vapor that is richer in ethanol than the liquid, at every measured point up to $95\%$. If you believed them, you would design a column that reaches nearly pure ethanol, and it would stop near $89\%$ no matter how many trays you added.

**A small error can still give the wrong answer.** It depends on what you ask.

This is why distilleries are designed with an [activity model](../concepts/local-composition-and-activity-models.html) that has been fitted to measurements like these. At $1\,\mathrm{bar}$ nobody needs one equation for both phases.

## [attack] Is it really the bonds?

PC-SAFT has five numbers for water, and Peng–Robinson has three. Perhaps PC-SAFT wins only because it has more numbers. How could you find out whether its bonds are real?

### Hint: Ask for something that was not fitted

A model with real bonds predicts how many of them are closed. Is there an experiment that sees a bond directly?

### Solution

More numbers do help, and this objection should always be raised. The mixture is a first test, because the constants came from the pure substances. PC-SAFT needed almost no correction there.

A stronger test counts the bonds. Infrared light is absorbed differently by a free and by a bonded $\mathrm{OH}$ group. The model predicts the share of free groups at each temperature without any fit to light. You can see its prediction for ethanol in [another experiment](../lab/liquid-state.html#test-a-molecular-equation-of-state).

If the vapor pressure were right and the number of bonds wrong, the model would be right for the wrong reason.

## [close] Say it with everything closed

Your friend always uses Peng–Robinson because "it worked for natural gas". Explain when this is wise, when it is not, and which warning sign to look for in the errors.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

It is wise for molecules that attract without direction, such as methane, propane, or nitrogen. It becomes doubtful when molecules hold on to each other. The warning signs are errors that change strongly with temperature, large corrections $k_{12}$, and corrections that must be changed with temperature.

You have now seen eight equations and three designs. The last step is to bring a fluid or an equation of your own.

*The theory:* [sticky spots and association](../concepts/sticky-spots-and-association.html) and [assembling SAFT](../concepts/assembling-saft.html). *Data:* Lai and coworkers, [Journal of Chemical Thermodynamics 68, 13 (2014)](https://trc.nist.gov/ThermoML/10.1016/j.jct.2013.08.020.html).
