---
{
  "title": "A crowd splits in two",
  "description": "Guess the sum of a dense fluid with two ideas and find boiling and a critical point inside.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Derive the van der Waals equation from an approximate sum.",
    "Connect the critical temperature with the Boyle temperature."
  ],
  "prerequisites": [
    "The second virial coefficient.",
    "Free energy from a sum."
  ],
  "concepts": [
    "van-der-waals-equation",
    "common-tangent"
  ],
  "labs": [
    "room-and-attraction",
    "splitting-a-fluid"
  ],
  "checks": {
    "critical": [
      {
        "id": "tc",
        "label": "Predicted critical temperature of argon (K) · Absolute tolerance 1",
        "target": 121.2,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "T_c is 8/27 of the Boyle temperature, 409 K."
      },
      {
        "id": "zc",
        "label": "Predicted Pv/RT at the critical point · Absolute tolerance 0.001",
        "target": 0.375,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use P = a/27b², v = 3b and the critical temperature."
      }
    ]
  }
}
---

**A textbook gives you:** the van der Waals equation, and a picture of boiling as a separate topic.

Here boiling is not put in. It comes out of the same sum as the gas law, as soon as molecules may crowd and attract.

## [guess] Guess first

A fluid has no plan. Each molecule only follows its weights. Why should billions of them agree to form a dense part and a thin part with a sharp surface between them?

### Solution

Remember the crystal and the lone site. A place is good if others are there. Agreement comes from this feedback. Now you will see it in the sum.

## [add] Guess the sum

Nobody can add up the sum for a dense fluid. Van der Waals had two ideas. *Room*: each molecule moves in $V-Nb$ instead of $V$. *Pull*: each one feels the average attraction of all others, so the energy is $-aN^2/V$. Write $Z$ and find the pressure for one mole.

### Hint: Start from the ideal gas

$Z=\dfrac{1}{N!}\left(\dfrac{V}{\Lambda^3}\right)^N$. Change the volume, and add one weight for the energy.

### Solution

$$
Z=\frac{1}{N!}\left(\frac{V-Nb}{\Lambda^3}\right)^Ne^{aN^2/Vk_BT},\qquad P=\frac{RT}{v-b}-\frac{a}{v^2}.
$$

In the second equation $a$ and $b$ are counted for a mole.

## [connect] Connect it with pairs

Expand the pressure for large $v$ and read off $B$. Where does this equation place the Boyle temperature?

### Solution

$\dfrac{Pv}{RT}=1+\left(b-\dfrac{a}{RT}\right)\dfrac1v+\dots$, so $B=b-\dfrac{a}{RT}$: crowding minus lingering, as before. It is zero at $T_B=\dfrac{a}{Rb}$.

## [critical] Cool the fluid

At high temperature the pressure falls steadily as the volume grows. Below some temperature it does not: there is a range where more room gives *more* pressure. The border case has $dP/dv=0$ and $d^2P/dv^2=0$ at one point. Solve for $v$, $T$, and $P$. Express $T_c$ through $T_B$ and predict it for argon from the measured $T_B=409\,\mathrm K$. What is $Pv/RT$ at this point?

### Hint: Divide the two conditions

$\dfrac{RT}{(v-b)^2}=\dfrac{2a}{v^3}$ and $\dfrac{2RT}{(v-b)^3}=\dfrac{6a}{v^4}$. Divide the first by the second.

### Solution

$v-b=\tfrac23v$, so $v_c=3b$. Then $T_c=\dfrac{8a}{27Rb}=\dfrac{8}{27}T_B$ and $P_c=\dfrac{a}{27b^2}$.

For argon $T_c=121\,\mathrm K$. And $P_cv_c/RT_c=\tfrac38=0.375$ for every fluid.

## [split] Why it splits

In the strange range, dense regions pull in more molecules and thin regions lose them. Draw $F$ against $v$ for a temperature below $T_c$. It has a hump. Show with a ruler that a fluid on the hump can lower its free energy by dividing into two parts.

### Solution

Lay the ruler under the curve so that it touches it at two points. A mixture of the two touching states has a free energy on the ruler, below the hump. So the fluid divides into these two, a liquid and a vapor.

On the ruler both parts have the same slope, which is the pressure, and the same intercept, which is $\mu$. This is the balance of the crystal and its vapor again. Move the volume yourself in [Splitting a fluid](../lab/phase-equilibrium.html#splitting-a-fluid).

## [test] Test it

Argon has $T_c=150.7\,\mathrm K$ and $P_cv_c/RT_c=0.290$. What do you conclude about the sum? Which of the two ideas would you repair first?

### Solution

A gas at $136\,^\circ\mathrm C$ told you, through $T_B$, that argon can be liquefied and roughly where. That is remarkable. The error of $20$ percent and the wrong $0.375$ say that the guess for the sum is crude.

Another look brings a surprise. The true ratio $T_c/T_B$ is $0.37$ and not $0.30$. But it is $0.37$ for argon, krypton, xenon, and methane alike. The guess is wrong in the number and right in the claim that one number serves all simple fluids.

Repair the room. The volume $b$ is right for a pair, but in a crowd the forbidden regions of neighbors overlap, and more room is left than $V-Nb$. With better room the critical temperature rises. This repair leads to the [modern equations of liquids](../concepts/hard-spheres-the-skeleton-of-liquids.html).

## [close] Say it with everything closed

Write down $Z$ and tell the story of boiling from it. Then say which part of the exponent and which part of the bracket wins when you cool the fluid.

### Solution

The bracket counts room and does not depend on temperature. The exponent grows as $1/T$. In the cold the exponent wins, and the fluid gives up room for company. But it cannot do so partly, because the hump forbids the middle.

**What is still missing.** All molecules were alike. Next, strangers enter the crowd.
