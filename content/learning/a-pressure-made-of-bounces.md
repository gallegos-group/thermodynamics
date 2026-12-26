---
{
  "title": "A pressure made of bounces",
  "description": "Build the ideal-gas law from single atoms, and find a gas that has the right pressure for the wrong reason.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Derive the pressure of a gas from the bounces of its atoms.",
    "Name a measurement that sees more than the pressure does."
  ],
  "prerequisites": [
    "Average kinetic energy and temperature."
  ],
  "concepts": [
    "testing-an-ai",
    "gas-of-particles",
    "speeds-of-molecules"
  ],
  "labs": [
    "speeds-of-gas-molecules"
  ],
  "checks": {
    "known": [
      {
        "id": "force-of-one-molecule",
        "label": "Average push of one molecule (10⁻²⁰ N) · Absolute tolerance 0.05",
        "target": 4.14,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "One bounce gives 2mv. The time between two bounces on the same wall is 2L/v."
      }
    ],
    "hole": [
      {
        "id": "hits-ratio",
        "label": "Hits of the flat gas divided by hits of the real gas · Absolute tolerance 0.004",
        "target": 1.085,
        "abs_tol": 0.004,
        "rel_tol": 0,
        "feedback": "Divide the average speeds toward the wall: (√3/2) by √(2/π)."
      }
    ]
  }
}
---

A tire pushes against the road with more than two bar. Inside is mostly empty space, with small molecules that never touch each other for long. How can so little push so hard?

For a short reading, take [a gas of particles in plain words](../concepts/gas-of-particles.html#in-plain-words). If you do not use an AI, take [this program](../downloads/working-with-ai/bouncing_atoms.py). It was written for this workbook.

## [guess] Guess first

Two boxes have the same size, the same temperature, and the same number of atoms. One holds light atoms, the other atoms that are ten times heavier. Which box has the higher pressure? Give a reason with bounces.

### Solution

Keep your answer. There are two good arguments that pull in opposite directions. Heavy atoms hit harder. Heavy atoms are slower and hit less often. You need numbers to see who wins.

## [known] One molecule by hand

A nitrogen molecule of mass $4.65\times10^{-26}\,\mathrm{kg}$ flies between two walls that are $10\,\mathrm{cm}$ apart, at $298\,\mathrm{m/s}$. How hard does it push on one wall, averaged over time?

### Hint: Two steps

How much momentum does the wall take in one bounce? How many bounces per second does this wall receive?

### Solution

One bounce turns the velocity around and gives $2mv$. The molecule returns after the path $2L$, so there are $v/(2L)=1490$ bounces per second. The average push is

$$
2mv\cdot\frac{v}{2L}=\frac{mv^2}{L}=4.1\times10^{-20}\,\mathrm N .
$$

Speed enters twice, once in the strength of the bounce and once in their number. The average of $mv^2$ in one direction is $k_BT$. So $N$ molecules push with $Nk_BT/L$, and dividing by the area of the wall gives $PV=Nk_BT$. The mass is gone. **Heavy and light atoms push equally.**

## [brief] Write the brief

Ask an AI for a program that lets many atoms bounce between two walls and measures the push. What must you tell it about the speeds?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. Many independent atoms move in one direction between two walls. They do not collide with each other. Draw each velocity at random for a given temperature and mass. Follow the atoms for a while, add up the momentum that one wall receives, and print PV/(NkT) and the number of hits per atom and unit of time. Compare three masses. Before you write it, list what my description leaves open.

"Draw at random for a given temperature" leaves a lot open. The temperature fixes the *average* of the squared velocity. It does not tell a stranger how the velocities are spread around it.

## [run] Run it

In units where a light atom at this temperature has $k_BT=1$ and $m=1$, the supplied program prints:

| Mass | $PV/(Nk_BT)$ | Hits per atom and time |
|---|---|---|
| $1$ | $1.003$ | $0.433$ |
| $4$ | $1.003$ | $0.217$ |
| $10$ | $1.003$ | $0.137$ |

Does the program contain the right gas?

### Solution

It gives the ideal-gas law for every mass. Four times the mass means half the hits, each twice as strong. Everything agrees with your calculation by hand. But your calculation used only the average of $v^2$, and so does the pressure. Neither can see anything else.

## [hole] Make a small hole

The program draws all velocities between $-\sqrt3$ and $+\sqrt3$ with equal chance. The real velocities follow the bell curve of Maxwell. Both have the average square $1$. Now make a tiny hole in the wall and count who escapes. The rate is that of the hits, half of the average speed per atom. This average is $\sqrt3/2$ for the flat gas and $\sqrt{2/\pi}$ for the real one. What is the ratio?

### Solution

$0.866/0.798=1.085$. The flat gas loses atoms $8.5\%$ too fast, at exactly the right pressure. With Maxwell's curve the program prints $0.399$ hits in place of $0.433$, and the pressure does not move.

**The right pressure for the wrong reason.** The pressure asks one question about the velocities, and countless wrong gases give the same answer. The hole asks another question.

## [tail] What else is missing?

In the flat gas no atom is ever faster than $1.73$ times the typical speed. In a real gas about one in $370$ moves toward or away from the wall faster than three times the typical speed. Name a process that lives on these few.

### Solution

Evaporation, chemical reactions, and boiling all need molecules with much more than the average energy. In the flat gas water would never dry, and a match would never light. The pressure gauge would show nothing unusual.

## [question] Ask well

Suppose an AI had given you the program with the flat velocities. Which question would lead it to the mistake?

### Solution

For example: "Which properties of the velocities does the pressure test, and which does it leave untested?" Or: "What is the fastest atom in your gas, and how does that compare with a real gas?"

## [close] Close everything

Close the AI and this page. In five sentences, explain how molecules that weigh almost nothing hold up a car. Then predict: you let a mixture of helium and nitrogen escape through a tiny hole. What happens to the composition of what remains?

### Solution

Both gases feel the same temperature, so the lighter helium is faster by $\sqrt{28/4}=2.6$ and finds the hole more often. The gas that remains becomes richer in nitrogen. A balloon of helium goes limp for a similar reason.

A complete explanation contains the two roles of the speed, the enormous number of molecules, and the reason why the mass disappears.
