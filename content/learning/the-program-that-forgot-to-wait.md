---
{
  "title": "The program that forgot to wait",
  "description": "Have an AI write the smallest simulation of a warm molecule, test it, and find a mistake that passes the obvious test.",
  "format": "workbook",
  "level": "foundational",
  "audience": "undergraduate",
  "topic": "Working with an AI",
  "objectives": [
    "Derive the rule for accepting a move from balanced traffic.",
    "Choose a test that can find a counting mistake in a simulation."
  ],
  "prerequisites": [
    "The Boltzmann factor for a molecule in a warm bath."
  ],
  "concepts": [
    "metropolis-rule",
    "testing-an-ai"
  ],
  "labs": [
    "a-rule-for-yes-and-no"
  ],
  "checks": {
    "traffic": [
      {
        "id": "uphill-chance",
        "label": "Chance to accept one rung uphill at kT = 2 · Absolute tolerance 0.005",
        "target": 0.6065,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "The rung above should hold exp(−1/2) as many copies."
      }
    ],
    "known": [
      {
        "id": "bottom-share",
        "label": "Share of the time on the lowest rung at kT = 2 · Absolute tolerance 0.005",
        "target": 0.394,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Each rung holds 0.6065 times the share of the one below. Add the series and make the sum one."
      }
    ],
    "cause": [
      {
        "id": "stay-chance",
        "label": "Chance that one try moves a molecule off the lowest rung at kT = 2 · Absolute tolerance 0.005",
        "target": 0.303,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Half of the tries point below the ladder. The other half need permission to climb."
      }
    ]
  }
}
---

A molecule stands on a ladder with twelve rungs. Each rung costs one unit of energy more than the one below. The surroundings are warm, with $k_BT=2$ units. You will simulate it with dice. The program has about ten lines, and one of the ways to get it wrong is very popular.

If you do not use an AI, take [this program](../downloads/working-with-ai/yes_or_no.py). It was written for this workbook and contains a mistake on purpose.

## [guess] Where does the molecule live?

Before you calculate: does it spend most of its time on the lowest rung, near the middle, or equally on all? Is it on the lowest rung more than half of the time?

{{notebook:guess|My guess, and my reason}}

### Solution

The lowest rung is the most popular single place. But with $k_BT=2$ the climb to the next rung is cheap, so the molecule is often away. You will find the number in a moment.

## [traffic] Balance the traffic

Think of $1000$ copies on one rung. How many should stand on the next rung above? All downhill moves are allowed. Which chance to say yes keeps the numbers constant?

### Solution

The rung above should hold $1000\,e^{-1/2}=607$ copies. The same share of both groups tries to use the road between them. All of the $607$ may come down, so $607$ of the $1000$ may go up. The chance is $0.607$.

## [known] Calculate one case by hand

What share of the time should the molecule spend on the lowest rung? Treat the ladder as endless, which changes little.

### Hint: A series

The shares are $p,\ 0.6065p,\ 0.6065^2p,\dots$ They must add up to one.

### Solution

$p\,/(1-0.6065)=1$, so $p=0.394$. The average height is $0.6065/(1-0.6065)=1.54$ rungs, or $1.51$ for a ladder with twelve rungs.

## [brief] Write the brief

Ask an AI for the program. Do not tell it how to count. Ask it to list its choices.

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. A molecule stands on a ladder with 12 rungs, one unit of energy apart, at temperature kT = 2. Simulate it with the Metropolis rule. Each try goes one rung up or down with equal chance. Print the share of the time spent on each rung and the ratio of neighboring shares. Tell me what happens in your program when a move is refused or would leave the ladder.

The last sentence asks for the choice that matters here. An AI may well do it correctly. Test it anyway.

## [test] Run it and test it

The supplied program prints this. A friend checks the ratio of rung 3 to rung 2, finds $0.60$, and is satisfied. Are you?

| Rung | Share | Compared with the rung below |
|---|---:|---:|
| 0 | $0.201$ | |
| 1 | $0.322$ | $1.60$ |
| 2 | $0.193$ | $0.60$ |
| 3 | $0.115$ | $0.60$ |
| 4 | $0.069$ | $0.60$ |

### Solution

The lowest rung has $0.20$ in place of $0.39$. It is less popular than the rung above, which no temperature can explain. Your friend's test was a real test, and the program passed it. It was made at a place where the mistake does not show.

## [cause] Find the cause

Everything above the first rung has the right ratios. What is special about the lowest rung? Calculate the chance that a single try moves the molecule away from it. Compare with a rung in the middle.

### Hint: How long does it stay?

Read the two lines in the program that say `continue`. What is written down when the answer is no?

### Solution

From the lowest rung half of the tries point off the ladder. The other half succeed with chance $0.607$. So one try in $3.3$ moves the molecule: $0.5\times0.607=0.303$. From a rung in the middle the chance is $0.5+0.303=0.803$.

The program writes down a rung only when the molecule *arrives*. It counts visits, and not time. A visit to the lowest rung lasts $1/0.303=3.3$ tries, and a visit in the middle lasts $1/0.803=1.2$. The lowest rung is counted once for a stay that is $2.7$ times as long.

All middle rungs have the same length of stay, so their ratios come out right.

**Repair:** write down the present rung after *every* try, whatever the answer was. Move the line `visits[rung] += 1` so that it is reached in all cases.

## [question] Ask well

Which question to the AI would have found this without giving it away?

### Solution

For example: "If the molecule tries to move ten times and is refused each time, what does your program record?" Compare it with "Is the Metropolis rule implemented correctly?" The rule itself *is* correct in this program.

## [close] Close everything

Close the AI and this page. Explain why a refusal must be counted, and why the test of the upper rungs could not find the mistake. Then predict: the same mistake is made in a simulation of a liquid drop in its vapor. Which arrangements are counted too rarely, those with one tight drop or those with a thin gas?

### Solution

The shares of a warm molecule are shares of *time*. A state that is hard to leave holds the molecule for many tries, and each of them belongs to the record. Comparing two states that are equally easy to leave cannot show that something is missing.

In a tight drop most moves are refused, because neighbors are in the way. In a thin gas most are accepted. The program would count the arrangements with a drop too rarely, and the liquid would look less stable than it is. You might then blame the force between the molecules.
