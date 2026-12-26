---
{
  "title": "Room for one rod",
  "description": "Have an AI write a density functional program, and test it in a corridor where the answer needs no theory.",
  "format": "workbook",
  "level": "advanced",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Test a density functional with an exact limit.",
    "Distinguish a consistent theory from a correct one."
  ],
  "prerequisites": [
    "Rods on a line, the contact theorem, and functionals of a density profile."
  ],
  "concepts": [
    "testing-an-ai",
    "layering-at-a-wall",
    "contact-theorem"
  ],
  "labs": [
    "a-crowd-in-a-corridor"
  ],
  "checks": {
    "known": [
      {
        "id": "flat-density",
        "label": "Density in a corridor of length 1.8 · Absolute tolerance 0.01",
        "target": 1.054,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Calculate z first. It is 1.5 e^1.5. Then divide by the total weight of the empty corridor and the corridor with one rod."
      }
    ],
    "why": [
      {
        "id": "rod-ends",
        "label": "Density of rod ends at the middle of the corridor of length 1.8 · Absolute tolerance 0.001",
        "target": 0,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Where would the center of a rod have to be if one of its ends lies in the middle?"
      }
    ]
  }
}
---

Rods of length one live on a line between two walls. The corridor is open to a reservoir with the density $\rho_b=0.6$. You want the density profile $\rho(x)$ of the rod centers from density functional theory.

The article [Crowds against a wall](../concepts/crowds-against-a-wall.html) gives the exact functional of Percus,

$$
F_{\rm ex}=-k_BT\int n_0(x)\ln[1-n_1(x)]\,dx .
$$

If you do not use an AI, take [this program](../downloads/working-with-ai/rods_at_a_wall.py). It was written for this workbook.

## [expect] What do you expect?

Describe the profile near one wall when the other is far away. Where is the density highest? What does it approach?

### Solution

It is highest at contact, because rods are pushed against the wall by their neighbors on the other side. Then it falls, rises again in fading waves, and settles at $0.6$.

## [known] A corridor for one rod

Now make the corridor so short that a second rod can never enter, with a length of $1.8$. What does the profile look like? Calculate the density. For rods the reservoir supplies

$$
z=\frac{\rho_b}{1-\rho_b}\,e^{\rho_b/(1-\rho_b)} .
$$

### Hint: Who pushes?

A single rod in the corridor has no neighbors. Does it prefer any place?

### Hint: Two situations

The corridor is empty with weight $1$, or it holds one rod with weight $z$ times the free length.

### Solution

Nobody pushes, so all allowed positions are equal and **the profile is flat**. The free length is $1.8-1=0.8$. With $z=1.5\,e^{1.5}=6.72$ the density is $z/(1+0.8z)=1.054$.

You have an exact answer for a nonuniform crowd, and you did not need a functional. Keep it.

## [brief] Write the brief

Ask an AI for the program. Which quantities would you define with formulas, because their names are not enough?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. It finds the density profile of hard rods of length 1 between two hard walls, open to a reservoir of density 0.6, with the exact functional of Percus. Use n1(x) = the integral of rho from x - 1/2 to x + 1/2, and n0(x) = [rho(x - 1/2) + rho(x + 1/2)]/2. The excess free energy is F/kT = - integral of n0 ln(1 - n1). Derive the functional derivative and show it to me before you write the program. Solve by repeated substitution with mixing. Let me set the length of the corridor and the grid. Tell me how you treat the edges of the integrals.

Note that $n_0$ is the density of rod *ends*. If you only write "the local density", you invite another meaning.

## [run] A long corridor

The supplied program gives, for a corridor of length $12$:

| | Program | Expected |
|---|---|---|
| Middle of the corridor | $0.600$ | $0.6$ |
| At the wall | $1.472$ | $P/(k_BT)=\rho_b/(1-\rho_b)=1.5$ |

The profile has layers that fade. On a grid that is four times finer the density at the wall is $1.493$. Do you accept the program?

### Solution

These are serious tests. The density far from the walls is right. The [contact theorem](../concepts/crowds-against-a-wall.html#the-wall-feels-the-pressure) is an exact result, and the program approaches it as the grid becomes finer. In many projects this would be the end of testing.

But you still have your corridor for one rod.

## [short] The short corridor

Set `LENGTH` to $1.8$. What do you find?

### Solution

The program gives $1.60$ at the walls and $0.39$ in the middle. It should be $1.05$ everywhere. The finer grid does not help. The program believes that rods are pushed to the walls by neighbors that cannot exist.

## [why] Find the wrong idea

Look at the line in the program that begins with `crowd`, and compare it with $n_0$. In words: whose room does the program charge for? As a help, answer this first: in the corridor of length $1.8$, what is the density of rod *ends* exactly in the middle?

### Hint: Where is the rod?

A rod whose end lies at $x=0.9$ has its center at $0.4$ or at $1.4$. Which centers are allowed?

### Solution

Centers are allowed from $0.5$ to $1.3$, so no rod can end at $0.9$. The density of ends is zero there, while the density of centers is not.

The program uses the density of *centers*, $\rho(x)$, where the functional has the density of *ends*, $n_0(x)$. It pays for free room at the middle of each rod. But two rods meet at their ends. A rod in the middle of the short corridor then feels its own presence as a crowd and avoids the place.

In a uniform fluid both densities are the same number. So the density in the middle of the long corridor and the pressure could not notice.

<details class="scientific-extension">
<summary>Mathematics: the two derivatives</summary>

The program solves the theory with $F=-k_BT\int\rho\,\ln(1-n_1)\,dx$. Its derivative is

$$
\frac{1}{k_BT}\frac{\delta F}{\delta\rho(x)}=-\ln[1-n_1(x)]+\int_{x-1/2}^{x+1/2}\frac{\rho(y)}{1-n_1(y)}\,dy .
$$

The exact functional gives

$$
\frac{1}{k_BT}\frac{\delta F_{\rm ex}}{\delta\rho(x)}=-\tfrac12\ln\!\big[1-n_1(x-\tfrac12)\big]-\tfrac12\ln\!\big[1-n_1(x+\tfrac12)\big]+\int_{x-1/2}^{x+1/2}\frac{n_0(y)}{1-n_1(y)}\,dy .
$$

Both places must be changed, the logarithm and the integral. If you repair only one of them, the result is not the derivative of any free energy, and the density at the wall misses the contact theorem as well.

</details>

## [contact] Why did the contact theorem not help?

The contact theorem is exact, and the program obeys it. How can the program be wrong?

### Hint: What does the theorem need?

It follows when the profile minimizes *some* free energy that does not care where the walls are.

### Solution

The program does minimize a free energy, only not that of rods. It describes some other fluid with the same pressure in the bulk. For that fluid the push on the wall must also equal the pressure. The theorem asks whether the parts of a theory fit together. It does not ask whether the theory describes your particles.

**A consistent theory can be consistently wrong.** You met the [reverse case](a-diagram-that-looks-right.html) with a boiling diagram. There the parts did not fit together, and that alone was enough to reject it. To accept a theory you need more. You need a case where the truth is known.

## [repair] Repair it

Change the logarithm and the integral, or ask your AI to do so with the formula in the box above. Which numbers do you expect?

### Solution

The short corridor becomes flat. On the original grid the density is $1.03$, and it approaches $1.054$ when the grid becomes finer. The wall of the long corridor gives $1.48$ and approaches $1.5$. Now the small deviations are those of a grid, and they shrink. The earlier deviation did not.

The layers in the long corridor change too. The right program has its first valley one rod length from contact, with a density of only $0.35$, because the first rod keeps the next one away. The wrong program had the valley at half that distance, and its waves were almost gone after one rod length. Did that profile look wrong to you when you first saw it? A picture alone would not have told you.

## [close] Close everything

Close the AI and this page. In five sentences, explain why a corridor for one rod is a better test than a corridor for ten. Then predict: the corridor has a length of $2.2$, so two rods barely fit. Where is the density highest, and why?

### Hint: Where must they stand?

If two rods are in the corridor, which places are left for each of them?

### Solution

At the walls. With two rods inside, one must stand close to each wall. A rod in the middle blocks the way for a second one, so that situation has only one arrangement of the other parts, the empty one. The exact formula gives the ratio of the densities at the wall and in the middle as $\Xi(1.7)/\Xi(0.6)^2=1+0.7z=5.7$. A few tenths of a rod length more or less decide who fits, and this is why narrow pores choose between molecules so sharply.

Your explanation is complete if it says that the exact answer is known without any theory, that a uniform fluid hides the difference between centers and ends, and that the contact theorem tests consistency.
