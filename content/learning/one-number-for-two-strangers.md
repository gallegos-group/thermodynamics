---
{
  "title": "One number for two strangers",
  "description": "Predict how a mixture boils, fail, repair the equation with one number, and test the repair where it was not fitted.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Equations of state and real data",
  "objectives": [
    "Calculate and judge the boiling pressure of a mixture.",
    "Fit an interaction parameter and test it at other temperatures."
  ],
  "prerequisites": [
    "Raoult's law.",
    "The attraction between unlike molecules as an average of the like pairs."
  ],
  "concepts": [
    "modified-raoult",
    "cubic-equations-of-state",
    "choosing-a-model"
  ],
  "labs": [
    "fit-a-mixture"
  ],
  "checks": {
    "hand": [
      {
        "id": "raoult",
        "label": "Pressure from Raoult's law (bar) · Absolute tolerance 0.2",
        "target": 13.8,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Add x P for both substances."
      }
    ],
    "fit": [
      {
        "id": "kij",
        "label": "Correction for Peng–Robinson at 273.15 K · Absolute tolerance 0.011",
        "target": 0.13,
        "abs_tol": 0.011,
        "rel_tol": 0,
        "feedback": "Look for the smallest mean error of the pressure, then check the vapor."
      }
    ]
  }
}
---

You know everything about carbon dioxide. You know everything about propane. What do you know about their mixture?

Nothing certain. In the mixture there is a new kind of pair, one molecule of each. No measurement on the pure substances has ever seen it.

## [guess] Friends or strangers?

Propane is a short, oily chain. Carbon dioxide is a small rod whose ends are slightly negative and whose middle is slightly positive, so that two of them can lock into each other.

Compare the attraction between the unlike pair with the two like pairs. Will the mixture have a higher or a lower pressure than you would expect from the pure liquids?

{{notebook:guess|My guess, with a sketch of the three kinds of pairs}}

### Solution: Compare with other guesses

The rod-shaped partners can lock into each other. The chain has nothing to lock into. So a carbon dioxide molecule among propane molecules loses something. An unhappy molecule leaves sooner.

## [hand] First estimate

At $273.15\,\mathrm K$ the vapor pressures are $34.8\,\mathrm{bar}$ for carbon dioxide and $4.74\,\mathrm{bar}$ for propane. A liquid contains $30\%$ carbon dioxide. Estimate its pressure with Raoult's law, $P=x_1P_1+x_2P_2$. Kim and Kim measured $18.2\,\mathrm{bar}$. What does the difference tell you?

### Solution

$0.3\times34.8+0.7\times4.74=10.4+3.3=13.8\,\mathrm{bar}$. The measured pressure is $32\%$ higher. The molecules leave more easily than they would among their own kind. The guess was right.

## [measure] Ask an equation of state

An equation of state needs the attraction for each kind of pair. For unlike pairs people usually take the geometric mean of the two like pairs and allow a correction:

$$
a_{12}=\sqrt{a_1a_2}\,(1-k_{12}) .
$$

Start with $k_{12}=0$, which means that you trust the mean. Use Peng–Robinson and the mixture of carbon dioxide and propane at $273.15\,\mathrm K$. Look at the pressure *and* at the vapor.

{{experiment:fit-a-mixture}}

{{notebook:saw|Size and direction of the errors. Is it the same for other equations?}}

### Solution: What you should see

With $k_{12}=0$ Peng–Robinson misses the pressure by $24\%$. For the liquid with $30\%$ carbon dioxide it gives $12.3\,\mathrm{bar}$, even less than Raoult's law. The two best equations for pure propane, Peng–Robinson and PC-SAFT, are among the worst here. PC-SAFT misses by $32\%$.

**Knowing the pure substances perfectly does not mean knowing the mixture.** The error does not come from the equation. It comes from the geometric mean, which both of them use.

## [fit] Give the pair a number

Move $k_{12}$ until the pressures at $273.15\,\mathrm K$ fit best. What does its sign mean? Did you also look at the vapor while you fitted?

### Solution

About $0.13$ is best, with an error of $1.3\%$. A value of $0.12$ is nearly as good. It means that the unlike pair attracts about $13\%$ less than the geometric mean says. That agrees with the picture of the lost lock.

The vapor compositions were *not* used in the fit. They improve from an error of $0.10$ to about $0.005$. This is a first independent sign that the repair is more than a trick.

## [test] The real test

Keep the number and change the temperature. Try $253$, $303$, and $323\,\mathrm K$. Before each step write down what you expect.

Then give the other equations their own best number. Open the table below the graphs for a quick overview.

{{notebook:test|Errors at the other temperatures, with the same number}}

### Solution

With $k_{12}=0.13$ the errors are $1.9\%$, $0.8\%$, and $0.5\%$. One number, fitted at one temperature, describes a hundred points between $253$ and $323\,\mathrm K$. This is what makes such a correction useful.

Soave's equation wants $0.14$ and PC-SAFT $0.11$. The numbers are similar because they describe the same pair. But **they cannot be exchanged.** Each number also repairs the small errors of its own equation. A value from a handbook is only valid with the equation for which it was fitted.

Van der Waals and Redlich–Kwong do not get far with any number. They already fail for the pure substances, and a correction for the unlike pair cannot help there.

## [attack] What else could it be?

A colleague says: "You have one adjustable number. Of course it fits." When would this objection be fair? Which prediction could still prove you wrong?

### Hint: Count

How many points did you fit, and how many did you predict?

### Solution

The objection is fair if you fit and test with the same points. Here one number had to serve eight isotherms and two different properties, so there were many chances to fail.

You can still try to break it. Go to the highest pressures, where the two phases become alike. There the equation finds no boiling for a few of the measured points, because it closes the two-phase region too early. That is a real limit, and it has a reason. Close to such a critical point fluctuations matter that [no equation of this kind contains](../concepts/near-the-critical-point.html).

## [close] Say it with everything closed

Explain what $k_{12}$ is, why it cannot be found from the pure substances, and how you would test a value that somebody gives you.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

It corrects the attraction between unlike molecules. The pure substances contain no such pair, so no measurement on them can reveal it. To test a value, ask for which equation it was made, predict points at another temperature, and compare the vapor as well as the pressure.

An error of $24\%$ in a pressure sounds bad. Is it bad enough to ruin a plant? Next you build one.

*The theory:* [mixtures](../concepts/equations-of-state-for-real-fluids.html#mixtures) and [Raoult's law from counting](../concepts/boiling-a-mixture.html#raoult-s-law-from-counting). *Data:* Kim and Kim, [Fluid Phase Equilibria 238, 13 (2005)](https://trc.nist.gov/ThermoML/10.1016/j.fluid.2005.09.006.html).
