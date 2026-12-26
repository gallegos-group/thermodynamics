---
{
  "title": "An engine made of rungs",
  "description": "Drive one unit with two levels around a circle and find the efficiency that no engine can beat.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Follow heat and work through a cycle of levels and chances.",
    "Derive the Carnot efficiency from unchanged chances."
  ],
  "prerequisites": [
    "Heat changes chances, work moves levels.",
    "Entropy from chances."
  ],
  "concepts": [
    "carnot-cycle",
    "population-and-parameter-work"
  ],
  "labs": [
    "two-state-carnot-cycle"
  ],
  "checks": {
    "entropy": [
      {
        "id": "ds",
        "label": "Entropy gained in the hot step, ΔS/k · Absolute tolerance 0.003",
        "target": 0.391,
        "abs_tol": 0.003,
        "rel_tol": 0,
        "feedback": "S/k = ln(1 + e^(−y)) + yP. Take y = 1 minus y = 3."
      }
    ],
    "circle": [
      {
        "id": "q-hot",
        "label": "Heat from the hot bath (J/mol) · Absolute tolerance 15",
        "target": 1952,
        "abs_tol": 15,
        "rel_tol": 0,
        "feedback": "Q = T ΔS at 600 K."
      },
      {
        "id": "w-out",
        "label": "Work delivered by the unit (J/mol) · Absolute tolerance 10",
        "target": 976,
        "abs_tol": 10,
        "rel_tol": 0,
        "feedback": "The two heats differ by the work."
      }
    ]
  }
}
---

**A textbook gives you:** two isotherms, two adiabats, and after a page of integrals $\eta=1-T_c/T_h$. The gas in the piston seems to matter.

It does not. You will build the engine from a single unit with two levels, $0$ and $\varepsilon$. You can turn a knob that changes $\varepsilon$. There is a hot bath at $600\,\mathrm K$ and a cold one at $300\,\mathrm K$.

## [guess] Guess first

You want the unit to do work for you. Should it be in its upper level when you lower the gap, or when you raise it?

### Solution

When you *lower* the gap, a unit in its upper level comes down with it and gives you energy. When you raise the gap you want the unit in its lower level, where raising costs nothing. So: hot and often excited on the way down, cold and rarely excited on the way up. The engine is already designed.

## [list] One number describes everything

Show that the chance $P$ of the upper level, and so the entropy, depend only on $y=\varepsilon/k_BT$.

### Solution

$P=\dfrac{1}{1+e^{y}}$, and $\dfrac{S}{k_B}=\ln(1+e^{-y})+yP$. Neither contains $T$ or $\varepsilon$ alone.

## [entropy] The hot step

In contact with the hot bath, lower the gap slowly from $y=3$ to $y=1$. How much entropy does the unit gain?

### Solution

At $y=3$: $P=0.047$, $S=0.191\,k_B$. At $y=1$: $P=0.269$, $S=0.582\,k_B$. The gain is $0.391\,k_B$.

## [circle] Close the circle

Now go on without any bath: lower the gap further, until the unit is at $300\,\mathrm K$. Then touch the cold bath and raise the gap until $y=3$ again. Finally leave the bath and raise the gap until the unit is at $600\,\mathrm K$. What happens to $y$ in the two steps without a bath? Find the heat from the hot bath and the work for a mole of units.

### Hint: No bath

Nothing knocks the unit about. Its chances cannot change, and so $y$ cannot change.

### Solution

In the steps without a bath $y$ stays, so the temperature follows the gap. Half the gap means half the temperature.

In the hot step the unit takes up $Q_h=T_h\,\Delta S=600\times0.391R=1952\,\mathrm{J/mol}$. In the cold step $y$ runs back from $1$ to $3$, the *same* change of chances at half the temperature. It gives away $Q_c=976\,\mathrm{J/mol}$. After the circle the unit is as before, so it has delivered the difference, $976\,\mathrm{J/mol}$, as work.

## [ask] The efficiency

Find $W/Q_h$ for any two temperatures. Where did the properties of the unit go?

### Solution

$$
\frac{W}{Q_h}=\frac{T_h\Delta S-T_c\Delta S}{T_h\Delta S}=1-\frac{T_c}{T_h}.
$$

$\Delta S$ has canceled. A gas, a rubber band, or a magnet would give another $\Delta S$ and the same ratio.

Read it as a price. Entropy taken in must be handed out again, because the circle ends where it began. Handing it out costs $T_c\Delta S$. This part of the heat is never available, however clever the machine.

## [test] Try to cheat

You are in a hurry and touch the hot bath with $y=3$ when the unit is still at $300\,\mathrm K$. Then its chances jump until they fit $600\,\mathrm K$. Has the unit done work in the jump? What does the jump cost?

### Solution

No level moved, so no work was done, but heat flowed. This heat could have driven an engine and did not. The total number of states has grown: the entropy gained by the unit is larger than that lost by the bath. In the end more heat must go to the cold bath.

Every real loss has this form: chances change without a level moving in a useful way.

## [close] Say it with everything closed

Draw the circle with $\varepsilon$ on one axis and $P$ on the other, and explain each side. Then run it backward. What have you built?

### Solution

The hot step lowers $\varepsilon$ and raises $P$. The steps without a bath are straight, at constant $P$. The cold step raises $\varepsilon$ and lowers $P$. The area inside is the work.

Backward, it takes heat from the cold bath and gives it to the hot one while you turn the knob: a refrigerator. Practice the bookkeeping in [Two-state Carnot accounting](../problems/two-state-carnot-stroke-accounting.html).

**What is still missing.** The atoms of our gas have stayed gas. At the next stop they may choose.
