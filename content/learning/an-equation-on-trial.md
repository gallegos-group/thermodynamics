---
{
  "title": "An equation on trial",
  "description": "Write your own equation of state, or bring your own substance, and let measured data decide.",
  "format": "investigation",
  "level": "advanced",
  "audience": "shared",
  "topic": "Equations of state and real data",
  "objectives": [
    "Plan a fair test of a model with data kept back.",
    "Write a defense of a model choice."
  ],
  "prerequisites": [
    "A few lines of Python, or an AI that helps you to write them."
  ],
  "concepts": [
    "choosing-a-model",
    "cubic-equations-of-state",
    "rival-explanations"
  ],
  "labs": [
    "build-an-equation",
    "equation-league"
  ],
  "checks": {
    "known": [
      {
        "id": "percent",
        "label": "Mean error of the vapor pressure of propane from the program (%) · Absolute tolerance 0.03",
        "target": 0.32,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Run the program without changes."
      }
    ]
  }
}
---

In 1972 Giorgio Soave changed one small function in an old equation. His version still runs in chemical plants everywhere. He did what you can do now: he had an idea, he had data, and he compared.

This last stop is open. Choose one of three trials.

- **A. A new equation.** Change how the attraction fades and try to beat Peng–Robinson.
- **B. A new substance.** Bring one that is not in the league and find out which equation serves it.
- **C. A new design.** Take a problem from your life, such as a camping stove in winter, a fire extinguisher, or a spray can.

## [tools] What you have

- [A program](../downloads/equations-of-state/try_your_equation.py) with one cubic equation, a solver for the vapor pressure, and the error against the data. It needs only plain Python.
- [Saturation data](../downloads/equations-of-state/saturation.csv) for eight fluids and [mixture data](../downloads/equations-of-state/mixtures.csv). Each row says whether it was measured, comes from a reference equation, or was simulated, and gives the source.
- For other substances, the [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/fluid/) gives reference values, and the [ThermoML archive](https://trc.nist.gov/ThermoML/) holds measurements as they were published.

You may work with an AI on the program. Follow [the usual rule](../concepts/learning-with-an-ai.html): you must be able to explain every line that matters.

## [known] A known case first

Run the program without changes. It uses the Peng–Robinson equation for propane. Which mean error of the vapor pressure does it report, and which value did the league give?

### Solution

The program reports $0.32\%$, the same as the league. Now you know that the tool works. If you change something and the error grows, it is your idea and not the tool.

## [plan] Decide the verdict before the trial

Write down four things *before* you calculate:

1. **The claim.** For example: "My function gives better vapor pressures below $0.6\,T_c$."
2. **The reason.** What do the molecules do that the old equation leaves out?
3. **The rule.** Which error, for which substances and temperatures, will count as success?
4. **The reserve.** Which data will you *not* look at until the end?

{{notebook:plan|Claim, reason, rule, and reserve}}

### Solution: A plan to compare with

*Claim:* An attraction that fades as $e^{c(1-T/T_c)}$ is better than Soave's in the cold and above the critical temperature. *Reason:* Soave's function is a square and rises again at very high temperatures, where a real attraction should keep fading. *Rule:* The mean error for propane and carbon dioxide must be smaller than that of Peng–Robinson. *Reserve:* methane and R-134a, which I do not use when I choose $c$.

The reserve is the important part. If you use all data to choose your numbers, no data are left to catch you.

## [trial] Run the trial

Do it. Change one thing at a time and keep a record, also of the ideas that failed.

{{notebook:trial|What I changed, what happened, and what I conclude}}

### Hint: If nothing works

Look at the *direction* of the error and at how it changes with temperature. An error of the same sign everywhere asks for a stronger or weaker attraction. An error that changes sign asks for another rate of fading.

### Solution: What usually happens

Most new functions do well where they were adjusted and poorly elsewhere. That is a result, and you should report it. If yours beats Peng–Robinson on the reserve data, check the units, and then be proud.

## [defense] Defend it

Write half a page for someone who has to decide. Include the claim, the evidence on data that you kept back, one case in which your equation fails, and the reason in terms of molecules. Then answer the hardest question that you can think of.

{{notebook:defense|My defense, and the hardest question}}

### Solution: What a good defense contains

- It says which data were measured and which came from another equation.
- It gives errors with a direction, not only a size.
- It names what the equation was told and what it predicted.
- It shows a failure. A model without a known failure has not been tested enough.
- It says when *not* to use the equation.

## [close] Say it with everything closed

Think back to the list in the simulator. How will you choose from now on?

{{notebook:own|My way to choose an equation of state}}

### Solution: Compare your explanation

One good way: ask what the molecules are like, and what I need to know about them. Pick two equations that rest on different ideas. Test both against data near my conditions, including some that nobody fitted. Look at the direction of the error, and ask which direction would hurt. Then decide, with a margin, and write down why.

*Where to go next:* [choosing a model](../concepts/choosing-a-model.html), or the road from [one pair of molecules](../concepts/when-molecules-feel-each-other.html) to [SAFT](../concepts/assembling-saft.html).
