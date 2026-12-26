---
{
  "title": "A simulation that remembers",
  "description": "Have an AI simulate hard spheres, and find out whether the result belongs to the fluid or to the starting point.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Test a simulation in a thin gas and recognize what this test cannot see.",
    "Tell equilibrium from a memory of the start."
  ],
  "prerequisites": [
    "Pressure of hard spheres and the Carnahan–Starling equation."
  ],
  "concepts": [
    "testing-an-ai",
    "carnahan-starling",
    "entropic-freezing"
  ],
  "labs": [
    "hard-spheres-under-pressure"
  ],
  "checks": {
    "known": [
      {
        "id": "thin-gas",
        "label": "P/(ρkT) at a filled fraction of 0.10 · Absolute tolerance 0.03",
        "target": 1.5,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Use the first two corrections, 4η and 10η²."
      }
    ],
    "cage": [
      {
        "id": "cage-pressure",
        "label": "P/(ρkT) of caged spheres at a filled fraction of 0.40 · Absolute tolerance 0.1",
        "target": 5.39,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "Compare 0.40 with 0.7405, take the cube root of the ratio, and subtract it from one."
      }
    ]
  }
}
---

Hard spheres have no energy to speak of, so a simulation needs only one rule. Move a sphere a little. If it would overlap another one, put it back. An AI can write this in seconds.

If you do not use an AI, take [this program](../downloads/working-with-ai/hard_spheres.py). It was written for this workbook. It needs a few seconds to run.

## [expect] What do you expect?

A box is filled to $40$ percent with hard spheres. By which factor is the pressure larger than that of an ideal gas? Give a rough number and a reason before you calculate anything.

### Hint: Two anchors

A thin gas has the factor $1$. Liquid argon, at $44$ percent, has almost $9$.

### Solution

A little below the value for liquid argon, so about $6$ to $8$. Crowding is strong, but the spheres can still pass each other.

## [known] A case you can do by hand

You need a test that does not depend on any simulation. Calculate $P/(\rho k_BT)$ for filled fractions of $0.05$ and $0.10$ from the first terms of the virial series.

### Solution

$1+4\eta+10\eta^2$ gives $1.225$ and $1.50$. The next term adds only $0.02$ at $\eta=0.10$. A correct program must reproduce these numbers.

## [brief] Write the brief

Ask an AI for the program. The rule of the motion is simple. What else must be decided?

### Hint: Before the first move and after the last

Where are the spheres when the program starts? How far does one move go? When do you begin to count?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. It simulates about 100 hard spheres in a periodic box by Monte Carlo moves. Calculate P/(rho kT) from the number of pairs that nearly touch. Let me set the filled fraction, the number of sweeps, the size of a move, and the seed. Print the share of accepted moves. List the choices you made about the starting arrangement, the size of a move, and the moment when counting begins, and say how each could spoil the result.

A crowded box cannot be filled at random, because the last spheres find no place. So most programs begin with a crystal. That is a sensible choice. It means that somebody must make sure that the crystal is gone before the counting begins.

## [run] Run it

The supplied program prints this. Which numbers do you believe?

| Filled fraction | $P/(\rho k_BT)$ | Accepted moves |
|---|---|---|
| $0.05$ | $1.23$ | $96\%$ |
| $0.10$ | $1.52$ | $94\%$ |
| $0.40$ | $5.21$ | $89\%$ |

### Solution

The first two agree with your hand calculation. The program knows how to count contacts and how to turn them into a pressure. The third is new territory. Carnahan–Starling gives $6.93$ there, so the simulation is $25$ percent lower.

The high share of accepted moves looks like a sign of quality. Keep it in mind.

## [rivals] Who is wrong?

Write down at least three explanations for the gap between $5.21$ and $6.93$. For each one, name something you could change in the program that would decide.

### Solution

| Explanation | What to change |
|---|---|
| The equation of Carnahan and Starling is poor at this density | Compare with an independent simulation |
| Bad luck | Use another seed |
| $108$ spheres are too few | Use $256$ |
| Contact is counted over a shell that is too thick | Make the shell thinner |
| The simulation is not finished | Run it longer |

An AI is good at making such a list. It cannot tell you which one is true. Another seed changes the result by about $0.1$, so it is not luck.

## [longer] Let it run

Increase the number of sweeps from $600$ to $1500$ and to $5000$. What do you see, and what does it mean?

### Solution

The result climbs from $5.2$ to $5.9$ and to $6.6$. **A property of the fluid cannot depend on how long you watch it.** So $5.21$ was not a property of the fluid. The program still remembers something.

Now set `SHOW_ORDER` to `True`. The program prints a number that is $1$ for the crystal in which it began and close to $0$ when the crystal is forgotten. After $600$ sweeps it is still about $0.6$.

## [cage] Why is the pressure too low?

It is strange that a leftover crystal should push *less*. Estimate it. At a filled fraction of $0.7405$ the spheres of this crystal would touch. At $0.40$ each sphere rattles in a cage whose walls are its neighbors. Let $s$ be the ratio of the sphere diameter to the distance between neighbors. A sphere in such a cage pushes with $P/(\rho k_BT)=1/(1-s)$. Calculate it.

### Hint: From volume to length

The filled fraction goes with the cube of $s$, so $s^3=0.40/0.7405$.

### Solution

$s=0.814$ and $P/(\rho k_BT)=5.39$, close to the $5.21$ of the program. The number was not nonsense. It was a good answer for a crystal.

The pressure is lower because order gives every sphere more room to rattle, so it hits its neighbors less often. This is the same gain that makes hard spheres [freeze when they are squeezed](../concepts/hard-spheres-the-skeleton-of-liquids.html#order-without-attraction). At $40$ percent the crystal is not the winner. The disordered fluid has far more arrangements, but the spheres need time to find them.

## [cause] Which choice did it?

The size of a move is set to one tenth of the gap between neighbors. Why does this look careful? Why did the thin gas not notice? Change it to one half and run again.

### Solution

Small moves are nearly always accepted, and $89$ percent looks excellent. But a sphere that takes tiny steps stays in its cage. With moves of half a gap only $41$ percent are accepted, and the same $600$ sweeps give $6.7$, with no order left. The remaining few percent come from the finite shell in which contacts are counted, and from the small box.

In the thin gas the gaps are wide, so even a tenth of a gap is a long step, and the crystal was gone at once. **The test was made where the difficulty does not exist.** An easy case can check the counting. It cannot check the patience.

## [question] Ask well

Suppose an AI gave you this program and the number $5.21$. Which question would have uncovered the problem without giving it away?

### Solution

For example: "Which starting arrangement did you use, and how do I know that the result has forgotten it?" Or: "What would this program print if I started from a different arrangement?" Compare this with "Is the simulation converged?", to which "yes, the acceptance rate is high" is an easy and useless reply.

## [close] Close everything

Close the AI and this page. Explain in five sentences why the first result was too low and why the thin gas gave no warning. Then predict: at a filled fraction of $0.58$ you use large moves and many sweeps, and the order *never* disappears. Is the program wrong again?

### Hint: What do hard spheres want at 58 percent?

At which density do they freeze?

### Solution

Not necessarily. Hard spheres freeze above $49$ percent, and at $58$ percent the crystal has more entropy than the fluid. The order stays because it is the equilibrium. The same picture, order that does not go away, meant a mistake at $40$ percent and the truth at $58$ percent.

How could you tell? Start from the other side, with a disordered arrangement, and see whether crystals grow. That is hard, because a crowded box is slow. A simulation can get stuck, and so can real matter. Glass is a liquid that was too slow to find its crystal.

Your explanation is complete if it names the start, the small moves, and the reason why a crystal pushes less.
