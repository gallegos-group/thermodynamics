---
{
  "title": "How many states can you afford?",
  "description": "A program predicts that a hot molecule refuses heat. Decide whether this is physics or a missing rung.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Read a partition function as the number of states within reach.",
    "Predict when a motion of a molecule takes up heat."
  ],
  "prerequisites": [
    "Boltzmann factor and heat capacity."
  ],
  "concepts": [
    "testing-an-ai",
    "partition-function-and-thermal-response",
    "vibrational-states"
  ],
  "labs": [
    "schottky-peak",
    "level-ladders-and-heat-capacity"
  ],
  "checks": {
    "known": [
      {
        "id": "two-rungs",
        "label": "Z of two rungs at kT equal to the step · Absolute tolerance 0.002",
        "target": 1.368,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Add 1 for the lower rung and e to the power of minus one for the upper one."
      }
    ],
    "chlorine": [
      {
        "id": "chlorine-vibration",
        "label": "Heat capacity of the vibration in units of k · Absolute tolerance 0.01",
        "target": 0.567,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "With x = 805/300, use x² eˣ/(eˣ − 1)²."
      }
    ]
  }
}
---

Heat a gas of chlorine. Some of the energy makes the molecules fly faster, some makes them tumble, and some makes them vibrate. Who gets how much, and why does it depend on the temperature?

A vibration has a ladder of energies with equal steps. For a short reading, take [the partition function in plain words](../concepts/partition-function-and-thermal-response.html#in-plain-words). If you do not use an AI, take [this program](../downloads/working-with-ai/ladder_heat.py). It was written for this workbook.

## [guess] Guess first

Sketch how the heat capacity of one vibration changes from very cold to very hot. Does it grow forever, level off, or rise and fall? Give a reason with rungs.

### Solution

Keep the sketch. For comparison, think of the two ends. In the cold the first step costs much more than $k_BT$, so nothing is taken up. In great heat, ask how many rungs there are left to climb.

## [known] Two rungs by hand

Take only two rungs, at the temperature where $k_BT$ equals the step. Calculate $Z$. What does the number say?

### Solution

$Z=1+e^{-1}=1.368$. The lower rung counts fully. The upper one counts about a third, because it is only partly within reach. **$Z$ is the number of states that the molecule can afford.**

The chance to be on the upper rung is $0.368/1.368=0.27$. The scatter of the energy then gives a heat capacity of $0.27\times0.73=0.197\,k_B$.

## [brief] Write the brief

Ask an AI for a program that calculates $Z$ and the heat capacity of a ladder with equal steps. The real ladder has no practical end. What does the computer have to be told?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. A molecule has energy levels 0, 1, 2, 3, ... in units of one step. For a list of temperatures (kT in units of the step), calculate the partition function and the heat capacity in units of k from the scatter of the energy. Let me choose the number of rungs, so that I can test it with two. Before you write it, list the choices that my description leaves open and what happens if each is chosen badly.

The computer has to be told where to stop. A good AI asks, or says what it chose.

## [run] Run it

The supplied program gives $1.368$ and $0.197$ for two rungs. For the molecule it prints:

| $k_BT$ / step | $0.1$ | $0.3$ | $0.5$ | $1$ | $2$ | $3$ | $5$ | $10$ |
|---|---|---|---|---|---|---|---|---|
| $Z$ | $1.00$ | $1.04$ | $1.16$ | $1.58$ | $2.52$ | $3.40$ | $4.77$ | $6.64$ |
| $C/k_B$ | $0.005$ | $0.426$ | $0.724$ | $0.916$ | $0.809$ | $0.565$ | $0.273$ | $0.078$ |

A very hot molecule takes up almost nothing. Can you explain this with a story about rungs?

### Solution

Yes, and that is the danger. "When all rungs are filled equally, there is nothing left to climb." It is a good story, and for a two-state unit it is true. Its heat capacity really does rise and fall. The question is whether a vibration is such a unit.

## [test] Physics or program?

Find one number in the program that is not physics. Change it, and say beforehand what should happen.

### Hint: How many can it afford?

Compare $Z$ at $k_BT=10$ with what you expect. A ladder with steps of one tenth of $k_BT$ should offer about ten rungs.

### Solution

The program adds up `RUNGS = 10`. With $40$ rungs the value at $k_BT=2$ rises from $0.809$ to $0.979$, and at $5$ from $0.273$ to $0.975$. At $k_BT\le0.5$ nothing changes. With $200$ rungs, $C/k_B$ is $0.999$ at $10$.

**The fall was the end of the list and not a property of the molecule.** Both your tests, two rungs and the cold molecule, could not notice it, because there the missing rungs are not needed. A list of $R$ rungs is long enough only if $k_BT$ is much smaller than $R$ steps.

A real molecule does have a last rung, because it breaks. But that happens far above the temperatures in this table.

## [chlorine] A real molecule

For the endless ladder the sum can be done by hand and gives

$$
\frac{C}{k_B}=\frac{x^2e^x}{(e^x-1)^2},\qquad x=\frac{\theta}{T}.
$$

The step of chlorine is $\theta=805\,\mathrm K$, and that of nitrogen is about $3390\,\mathrm K$. Predict in words which one vibrates at $300\,\mathrm K$. Then calculate chlorine.

### Solution

Chlorine has $x=2.68$ and $C=0.567\,k_B$. More than half of the vibration has woken up. Nitrogen has $x=11.3$ and $C=0.0016\,k_B$. Its first rung is out of reach. The atoms of chlorine are heavier and the bond is weaker, so the spring swings slowly, and slow swings have small steps.

## [question] Ask well

Suppose an AI had told you the story about filled rungs. Which question would separate it from the truth?

### Solution

For example: "How many rungs does the molecule have, and how many did you add up?" Or: "Make the list twice as long. Which part of your curve changes?" If something changes that is not physics, the result is not finished.

## [close] Close everything

Close the AI and this page. In five sentences, explain why nitrogen at room temperature does not store energy in its vibration. Then predict: iodine has a step of $308\,\mathrm K$. Is its vibration awake at $300\,\mathrm K$? And could a *spin* with only two states ever reach the value $1\,k_B$?

### Solution

Iodine is almost fully awake, with $0.92\,k_B$. A two-state spin can never reach $1\,k_B$. Its curve has a peak of $0.44\,k_B$ and falls again, because its list really does end after two states. The same picture that was a mistake for the molecule is the truth for the spin.

A complete explanation names the size of the step, compares it with $k_BT$, and says how many rungs are within reach.
