---
{
  "title": "Why heat runs downhill",
  "description": "Count the ways two tiny crystals can share six quanta, and find the second law and temperature in the list.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Derive the direction of heat from numbers of states.",
    "Define temperature as a slope of ln Ω."
  ],
  "prerequisites": [
    "Counting and the logarithm."
  ],
  "concepts": [
    "thermal-equilibrium-and-temperature"
  ],
  "labs": [
    "thermal-contact"
  ],
  "checks": {
    "list": [
      {
        "id": "all-ways",
        "label": "Number of ways in total · Absolute tolerance 0",
        "target": 462,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Add the seven products, from all six quanta in B to all six in A."
      }
    ],
    "ask": [
      {
        "id": "share",
        "label": "Quanta in A when the total is 60 · Absolute tolerance 0.5",
        "target": 20,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Equal slopes mean equal energy per unit when each unit has the same ladder."
      }
    ]
  }
}
---

**A textbook gives you:** heat flows from hot to cold, and entropy never decreases. You are asked to accept it, because no one has seen an exception.

Here you will find both in a list that fits on one page. You need two crystals so small that you can write down everything they can do.

Each crystal has $3$ units. A unit can hold $0,1,2,\dots$ quanta of energy, one step for each quantum. Together the crystals hold $6$ quanta. They touch, so quanta can move between them. Nothing else can happen.

## [guess] Guess first

All six quanta start in crystal A. You look again much later. Where do you expect them? How sure are you: would you bet a coffee, or your house?

### Solution

Keep your answer. Most people say "three and three". The list will show that this is the best single guess and still wrong more often than right. For six quanta, bet the coffee at most.

## [list] List what they can do

A crystal of $3$ units can hold $q$ quanta in $\Omega(q)=\tfrac12(q+1)(q+2)$ ways. Check this for $q=2$ by writing out all six ways. Then fill in the number of ways for each division of the six quanta.

| Quanta in A | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Ways for A | 1 | 3 | | | | | |
| Ways for B | 28 | 21 | | | | | |
| Ways together | 28 | 63 | | | | | |

### Hint: Where the formula comes from

Draw the quanta as dots and separate the three units by two bars. Each order of $q$ dots and $2$ bars is one way. There are $\tfrac12(q+2)(q+1)$ orders.

### Solution

For $q=2$: both quanta in one unit ($3$ ways), or in two different units ($3$ ways).

The bottom row is $28, 63, 90, 100, 90, 63, 28$. The sum is $462$.

## [rule] Use the one rule

Statistical mechanics needs one assumption: **a system left alone visits each of its states equally often.** How likely is it to find all six quanta back in A? How likely is an uneven division that is no worse than $2$ and $4$?

### Solution

All in A: $28/462=6$ percent. Heat has then gone back "uphill", and it does so all the time in a crystal this small.

Two, three, or four quanta in A: $280/462=61$ percent.

Nothing pushes the quanta toward the middle. The middle is where most of the list is. That is all the second law says, and for six quanta it is a weak statement.

## [ask] Ask for the top of the list

Now let the crystals be large. The most likely division maximizes $\Omega_A(U_A)\,\Omega_B(U-U_A)$. Take the logarithm and find the condition for the maximum. Which quantity becomes equal on both sides?

Then use it: A has $100$ units, B has $200$ of the same kind, and they share $60$ quanta. How many quanta does A hold at the maximum?

### Hint: Move one small portion

Move $dU$ from B to A. The logarithm changes by $\dfrac{d\ln\Omega_A}{dU_A}dU-\dfrac{d\ln\Omega_B}{dU_B}dU$. At the top the change is zero.

### Solution

At the top

$$
\frac{d\ln\Omega_A}{dU_A}=\frac{d\ln\Omega_B}{dU_B}.
$$

This slope is what two bodies in contact have in common. We call it $1/k_BT$. A body with a steep slope gains many new states from a little energy. We call such a body cold.

Now everything in the first paragraph follows. If the slopes differ, energy that moves to the steeper side multiplies the number of states. So it moves from the hot body to the cold one, until the slopes agree. With $S=k_B\ln\Omega$ the total entropy rises on the way.

For equal units, equal slopes mean equal energy for each unit. So A holds $60/3=20$.

## [test] Test it with size

In the small example a full return had a chance of $6$ percent. The number of states of a crystal grows like a power of its size: doubling both crystals and the energy roughly squares the number of ways. What happens to the chance of a full return? Look for the answer in [Thermal contact](../lab/thermal-contact.html) by making the systems larger.

### Solution

If every count is squared, so is each ratio. The return has $28/100$ of the ways of the best division. One doubling makes this ratio about $0.08$, the next about $0.006$. Each doubling squares it again. For a crystal that you can see, the ratio has more zeros after the decimal point than you could ever write. "Never" is the right word for that, although no law forbids it.

## [close] Say it with everything closed

Explain to a friend why a hot spoon cools in water. Do not use the words *entropy* or *second law*. Then say which question about the spoon your list cannot answer.

### Solution

A complete answer names three things: all states of spoon and water together are equally likely, energy in the water opens more new states than it closes in the spoon, and the numbers are so large that the exceptions never show.

The list does not say how long the cooling takes. It holds states, and no speeds.

**What is still missing.** You had to count both bodies. The water in a kitchen has far too many states to list. The next stop removes the water from the calculation.
