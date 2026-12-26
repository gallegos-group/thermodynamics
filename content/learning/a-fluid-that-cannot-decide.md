---
{
  "title": "A fluid that cannot decide",
  "description": "A solver reports liquid and vapor with perfect zeros. One of its answers is no answer at all.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Explain why a cold fluid splits into liquid and vapor.",
    "Recognize a solution that satisfies all equations and says nothing."
  ],
  "prerequisites": [
    "The van der Waals equation."
  ],
  "concepts": [
    "testing-an-ai",
    "phase-coexistence-conditions",
    "van-der-waals-equation"
  ],
  "labs": [
    "splitting-a-fluid"
  ],
  "checks": {
    "known": [
      {
        "id": "liquid-side",
        "label": "Pressure on the liquid side · Absolute tolerance 0.006",
        "target": 0.646,
        "abs_tol": 0.006,
        "rel_tol": 0,
        "feedback": "P = 8Td/(3 − d) − 3d² with d = 1.657 and T = 0.9."
      }
    ],
    "trivial": [
      {
        "id": "slope-there",
        "label": "Slope of the pressure at d = 0.5205 and T = 0.80 · Absolute tolerance 0.01",
        "target": 0,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "The slope is 24T/(3 − d)² − 6d."
      }
    ]
  }
}
---

Cool a gas and squeeze it, and at some point it stops being one thing. Part of it becomes a liquid, and the rest stays a gas. Nobody tells the molecules to do this. What do they gain?

For a reading, take [Why a fluid splits in two](../concepts/why-a-fluid-splits-in-two.html). If you do not use an AI, take [this program](../downloads/working-with-ai/coexistence.py). It was written for this workbook.

Use the van der Waals fluid and measure everything in units of the critical point:

$$
P=\frac{8Td}{3-d}-3d^2 .
$$

The first part is the push of molecules in the room that is left. The second is the pull of the crowd.

## [guess] Guess first

You cool the fluid further and further below its critical temperature. Do the densities of liquid and vapor move closer together or farther apart? What does the vapor pressure do? Give reasons with molecules.

### Solution

Keep both predictions. They need no equation. In the cold, attraction wins more easily, so the liquid holds its molecules more tightly, and fewer escape into the vapor. You will use exactly this in a moment.

## [known] Check one pair by hand

At $T=0.90$ a table gives the densities $0.426$ for the vapor and $1.657$ for the liquid. Do both push equally?

### Solution

The vapor gives $\frac{8(0.9)(0.426)}{2.574}-3(0.426)^2=1.192-0.544=0.647$. The liquid gives $\frac{8(0.9)(1.657)}{1.343}-3(1.657)^2=8.88-8.24=0.646$. They agree within the rounding.

Look at the two sums. The vapor has a small push and a small pull. The liquid has an enormous push and an enormous pull that nearly cancel. The same pressure comes from two very different lives.

## [brief] Write the brief

Two phases can live together if neither side pushes the other away and no molecule gains by changing sides. Ask an AI for a program that finds the two densities. What do you have to give it?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. A van der Waals fluid in reduced units has the pressure P = 8Td/(3 − d) − 3d². Its chemical potential divided by RT is ln(d/(3 − d)) + d/(3 − d) − 9d/(4T), plus a part that depends only on T. For T = 0.80, 0.85, 0.90, 0.95, and 0.98, find the densities of vapor and liquid that have equal pressure and equal chemical potential. Print both densities, the pressure, and the two remaining differences. Before you write it, list your choices, and tell me how the search could end at a wrong place.

The equations have no starting point, but the search needs one.

## [run] Run it

The supplied program prints this. The last two columns are the remaining differences between the two phases.

| $T$ | Vapor | Liquid | Pressure | Difference in $P$ | Difference in $\mu/(RT)$ |
|---|---|---|---|---|---|
| $0.80$ | $0.520$ | $0.521$ | $0.531$ | $0.000000$ | $0.000000$ |
| $0.85$ | $0.320$ | $1.807$ | $0.504$ | $0.000000$ | $0.000000$ |
| $0.90$ | $0.426$ | $1.657$ | $0.647$ | $0.000000$ | $0.000000$ |
| $0.95$ | $0.579$ | $1.462$ | $0.812$ | $0.000000$ | $0.000000$ |
| $0.98$ | $0.727$ | $1.289$ | $0.922$ | $0.000000$ | $0.000000$ |

Everything is satisfied to six digits. Read the table from the bottom to the top and compare it with your guess.

### Solution

From $0.98$ to $0.85$ the phases move apart and the pressure falls, as you predicted. At $0.80$ they suddenly become the same, and the pressure *rises*. The program claims that the coldest fluid does not split at all. The molecules would have to change their minds: attraction wins at $0.85$ and gives up at $0.80$. That makes no sense.

## [trivial] Perfect zeros

Why are both differences zero at $T=0.80$? And what is special about the density where the search came to rest? Calculate the slope of the pressure there, $\frac{24T}{(3-d)^2}-6d$, for $d=0.5205$.

### Hint: Compare a thing with itself

What is the difference in pressure between two samples of the same density?

### Solution

The two densities are the same, so all differences vanish. A fluid is always in balance with itself. **The equations are satisfied because the answer says nothing.**

The slope is $19.2/6.148-3.123=0.000$. The search has stopped on the flat place at the edge of the forbidden range, where squeezing no longer meets any resistance. This is where a fluid begins to fall apart by itself, and not where liquid and vapor live together in peace.

## [repair] Repair it

The program begins its search at $0.5$ and $1.5$ for all temperatures. How would you choose better starting values for $T=0.80$? Try it.

### Hint: Use your guess

At $0.85$ the answer was $0.320$ and $1.807$. Which way do the densities go when it gets colder?

### Solution

Use the answer from the temperature just above as the new start. Beginning with $0.3$ and $1.8$, the program finds $0.240$ and $1.933$ at the pressure $0.383$. Now the pressure falls at every step, from $0.922$ to $0.383$, and the densities move apart.

Your guess from the first part did two jobs. It uncovered the mistake, and it told the computer where to look.

## [question] Ask well

Suppose that you had seen only the row for $T=0.80$, and an AI told you "the solver converged to machine precision". What do you ask?

### Solution

For example: "Is there another solution at the same temperature?" Or: "Would two samples of the same density pass your test?" Precision tells you how well the equations are fulfilled. It does not tell you that they are the right question.

## [close] Close everything

Close the AI and this page. In five sentences, explain why a cold fluid splits, and what both parts have in common. Then predict: you hold the temperature at $0.90$ and push more molecules into the container. What happens to the density of the liquid, the density of the vapor, and the pressure?

### Solution

None of them changes. More of the fluid is liquid and less is vapor. Only when the last vapor has gone does the pressure rise, and then steeply.

A complete explanation says that the dense part collects attraction and the thin part collects room, that a uniform fluid in between has too little of both, and that at balance the pushes are equal and no molecule gains by moving across.
