---
{
  "title": "The sealed samples",
  "description": "Spend a small budget on the measurements that decide.",
  "format": "investigation",
  "level": "foundational",
  "audience": "shared",
  "topic": "Playing with probability and evidence",
  "objectives": [
    "Choose measurements that separate rival explanations.",
    "State what a result does not prove."
  ],
  "prerequisites": [
    "Two-state systems and vibrations, at the level of the research guide."
  ],
  "concepts": [
    "rival-explanations",
    "the-research-loop"
  ],
  "labs": [
    "two-stories-one-curve"
  ],
  "checks": {
    "limit": [
      {
        "id": "level",
        "label": "C/k of the ladder when hot · Absolute tolerance 0.02",
        "target": 1,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "A warm vibration takes kT, so each kelvin costs k."
      }
    ]
  }
}
---

A colleague hands you sealed samples. Each contains one kind of molecule that is a switch, a ladder, or a switch with three upper positions. A report must say which.

A campaign up to the temperature $T$ costs $T/10$ coins. You have $60$ coins for one sample, and every new campaign costs again.

## [plan] Plan before you pay

Draw the three curves by hand from zero to a high temperature. Mark where they differ most. Which temperature would you buy first?

### Solution

The switch and its cousin have a peak and fall again. The ladder levels off. So you need a temperature somewhat above the step. But you do not know the step yet. A cheap cold campaign tells you its size, and then you can choose the second campaign well. Two campaigns are better than one long one.

## [limit] A landmark

To which value of $C/k_B$ does the ladder rise when it is hot?

### Solution

It rises to $1$.

## [run] Three samples

Identify samples $1$, $2$, and $4$. Write in your notebook how many coins you spent on each.

### Solution

Sample $1$ is a switch, sample $2$ has three upper positions, and sample $4$ is a ladder. If you spent more than $45$ coins on any of them, look for the campaign that did not help you decide.

## [doubt] What did you not prove?

You showed that one of three explanations survived. Write down a fourth one that you have not excluded.

### Solution

There are many. The sample could be a ladder with a few hundred rungs that ends higher up. It could be a mixture of two kinds of switches with different steps. It could have a second step far above your hottest measurement. Your result is "the best of the three, below this temperature". Say it like that.

## [knobs] The danger of mixtures

Suppose you allow a mixture of five different switches, each with its own step. You could then fit all three samples. Why is this not a success?

### Solution

A model with ten adjustable constants forbids almost nothing. It would also have fitted data that nature never produced. An explanation gains support by excluding what does not happen.
