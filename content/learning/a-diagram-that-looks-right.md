---
{
  "title": "A diagram that looks right",
  "description": "Have an AI draw a boiling diagram with an azeotrope, and find the mistake that no end point shows.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Use a relation between two curves to test a phase diagram.",
    "Explain why two activity coefficients cannot be chosen independently."
  ],
  "prerequisites": [
    "Modified Raoult’s law, activity coefficients, and azeotropes."
  ],
  "concepts": [
    "testing-an-ai",
    "azeotrope",
    "modified-raoult"
  ],
  "labs": [
    "boiling-diagram"
  ],
  "checks": {
    "known": [
      {
        "id": "trace-ratio",
        "label": "y/x for a trace of ethanol in benzene · Absolute tolerance 0.1",
        "target": 6.92,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "Use the activity coefficient at infinite dilution, e^1.95, and the ratio of the vapor pressures."
      }
    ],
    "area": [
      {
        "id": "signed-area",
        "label": "Area under ln(γ₁/γ₂) for the supplied program · Absolute tolerance 0.01",
        "target": 0.183,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "The correct curves give zero. Integrate the extra term 4(A₁₂ − A₂₁)x₁²x₂, which stays from 0 to 1."
      }
    ]
  }
}
---

Ethanol and benzene do not like each other much. You want the pressure at which their mixtures begin to boil at $70\,^\circ\mathrm C$, and the composition of the vapor. The vapor pressures are $0.723\,\mathrm{bar}$ for ethanol (1) and $0.734\,\mathrm{bar}$ for benzene (2).

Describe the liquid with the Margules equations. They come from $G^E/(RT)=x_1x_2(A_{21}x_1+A_{12}x_2)$ and have two constants, $A_{12}=1.95$ and $A_{21}=1.40$. These were chosen for this exercise and resemble the real mixture.

If you do not use an AI, take [this program](../downloads/working-with-ai/bubble_pressure.py). It was written for this workbook.

## [expect] What do you expect?

The two pure liquids boil at nearly the same pressure. Will a mixture boil at a higher or a lower pressure than both? Will there be an azeotrope?

### Solution

Each species is unhappy among the others and wants to leave, so the pressure of the mixture is higher than that of both pure liquids. The curve starts and ends at almost the same height, so it must have a top in between. There the liquid and the vapor have the same composition.

## [known] Cases you can do by hand

Find what the program must give for pure ethanol, for pure benzene, and for a trace of ethanol in benzene. For the trace, calculate $y_1/x_1$.

### Hint: A trace

The constant $A_{12}$ is $\ln\gamma_1$ when ethanol is surrounded only by benzene.

### Solution

The pure liquids give $0.723$ and $0.734\,\mathrm{bar}$. For a trace, $y_1/x_1=e^{1.95}\times0.723/0.734=6.92$.

## [brief] Write the brief

Ask an AI for the program. Give it the model and not only its name.

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. For a liquid mixture of two species at a fixed temperature, calculate the bubble pressure and the vapor composition with the modified Raoult's law. The excess Gibbs energy is G/(RT) = x1 x2 (A21 x1 + A12 x2). Derive both activity coefficients from it and show me the derivation. Print x1, y1, the pressure, and both activity coefficients for 21 compositions. Let me change the constants and the vapor pressures.

"Use the Margules model" would leave more open than it seems. The equations are written in several ways, and the indices 1 and 2 are easily exchanged. The free energy fixes all of it.

## [run] Look at the diagram

The supplied program passes your three tests. It also passes two more. With both constants zero it gives Raoult's law, and with equal constants it gives two mirrored curves. Here is a part of its table.

| $x_1$ | $0$ | $0.1$ | $0.2$ | $0.3$ | $0.4$ | $0.5$ | $0.6$ | $0.8$ | $1$ |
|---|---|---|---|---|---|---|---|---|---|
| $y_1$ | $0$ | $0.326$ | $0.422$ | $0.469$ | $0.501$ | $0.531$ | $0.562$ | $0.659$ | $1$ |
| $P$ (bar) | $0.734$ | $0.984$ | $1.037$ | $1.024$ | $0.994$ | $0.967$ | $0.948$ | $0.916$ | $0.723$ |

Draw $P$ against $x_1$ and against $y_1$. Would you hand this in?

### Solution

It has everything one expects: the right ends, a top between them, and an azeotrope near $x_1=0.54$, where $y_1=x_1$. Many people would accept it. Look once more at the top of the curve and at the azeotrope.

## [touch] Two things that must meet

In the table, where is the pressure highest, and where is $y_1=x_1$? Think of molecules: if the vapor is richer in ethanol than the liquid, what happens to the pressure when you add ethanol?

### Hint: Who is helping?

If the vapor contains more ethanol than the liquid, ethanol is the one that leaves more easily.

### Solution

The highest pressure is near $x_1=0.21$, and the azeotrope is at $0.54$. Between them, the vapor is richer in ethanol, yet adding ethanol *lowers* the pressure. This makes no sense. Adding the species that leaves more easily must raise the pressure. The pressure has to rise as long as $y_1>x_1$ and fall as soon as $y_1<x_1$. So **the top of the curve and the azeotrope are the same point**.

You did not need any data to see this, nor a line of the program.

<details class="scientific-extension">
<summary>Mathematics: why the two points meet</summary>

At equilibrium the changes of the two fugacities along the curve obey the [Gibbs–Duhem equation](../concepts/mixtures-and-the-phase-rule.html), $x_1\,d\ln(y_1P)+x_2\,d\ln(y_2P)=0$, for a thin vapor at fixed temperature. Collect $d\ln P$:

$$
d\ln P=-\left(\frac{x_1}{y_1}-\frac{x_2}{y_2}\right)dy_1=\frac{y_1-x_1}{y_1y_2}\,dy_1 .
$$

The slope vanishes exactly where $y_1=x_1$. The model of the liquid does not appear, so this holds for every mixture.

</details>

## [area] A test for the activity coefficients

The pressure uses both activity coefficients, so one of them may be wrong. The [Gibbs–Duhem equation](../concepts/mixtures-and-the-phase-rule.html) ties them together. At fixed temperature it leads to $\int_0^1\ln(\gamma_1/\gamma_2)\,dx_1=0$. Calculate this area for the supplied program, by adding up its table or by hand.

### Hint: By computer

Add $\ln(\gamma_1/\gamma_2)$ for all $21$ compositions, count the first and the last one half, and multiply by $0.05$.

### Hint: By hand

Compare the line for $\ln\gamma_2$ in the program with your derivation from $G^E$.

### Solution

The area is $0.18$ and not zero. The model gives

$$
\ln\gamma_2=x_1^2\,[A_{21}+2(A_{12}-A_{21})x_2],
$$

but the program has $2(A_{21}-A_{12})x_2$. One sign is wrong. The difference in $\ln\gamma_2$ is $4(A_{12}-A_{21})x_1^2x_2$, and its integral is $4(0.55)/12=0.183$.

Now you see why nothing caught it. The wrong term contains $x_2$ and $x_1^2$, so it vanishes at both ends. It contains $A_{12}-A_{21}$, so it vanishes for equal constants. **Every easy test was made at a place where the mistake is zero.**

## [repair] Repair it

Correct the sign and run it again. What happens to the top and to the azeotrope?

### Solution

Both move to $x_1=0.455$, at $1.111\,\mathrm{bar}$. They now meet, although nobody told the program that they must. This is a good sign, because it was not put in.

The mistake would have mattered. A distillation gets stuck at the azeotrope, and the wrong program places it at $54$ percent ethanol instead of $46$ percent.

## [meaning] What does the rule say?

Why can you not choose $\gamma_1$ and $\gamma_2$ freely? Answer with neighbors, not with an equation.

### Solution

Every contact between an ethanol and a benzene molecule belongs to both. If ethanol dislikes such contacts, benzene is part of the same contacts. Making one species unhappier at some composition changes what the other one feels. One free energy describes the whole crowd, and both activity coefficients are read from it. The wrong program had two curves that no single free energy can produce.

## [close] Close everything

Close the AI and this page. Explain in five sentences how you can find a mistake in a boiling diagram without data. Then predict: another program places an azeotrope at the *lowest* pressure of the curve. Must it be wrong?

### Solution

No. If the two species like each other better than themselves, they leave less easily, and the curve has a valley. At the bottom of the valley the slope is also zero, and there $y_1=x_1$. The rule asks for a flat curve at the azeotrope and does not ask for a top. Acetone and chloroform are an example.

Your explanation is complete if it says why the slope and the difference $y_1-x_1$ belong together, and why the ends of the diagram are poor places for a test.
