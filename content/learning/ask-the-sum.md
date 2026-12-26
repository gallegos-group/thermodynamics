---
{
  "title": "Ask the sum",
  "description": "Get energy, entropy, free energy, the first law, and a heat capacity from one sum of two terms.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Obtain U, S, F, and C from Z.",
    "Read heat and work in the first law as changes of chances and of levels."
  ],
  "prerequisites": [
    "The Boltzmann weight.",
    "Derivatives of a logarithm."
  ],
  "concepts": [
    "partition-function-and-thermal-response",
    "gibbs-entropy-and-helmholtz-identity"
  ],
  "labs": [
    "build-a-ladder"
  ],
  "checks": {
    "list": [
      {
        "id": "z-value",
        "label": "Z at kT = ε · Absolute tolerance 0.002",
        "target": 1.368,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Add the weights of both states."
      }
    ],
    "ask": [
      {
        "id": "u-value",
        "label": "U/ε at kT = ε · Absolute tolerance 0.002",
        "target": 0.269,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "U is the chance of the upper state times ε."
      },
      {
        "id": "s-value",
        "label": "S/k at kT = ε · Absolute tolerance 0.003",
        "target": 0.582,
        "abs_tol": 0.003,
        "rel_tol": 0,
        "feedback": "S/k = U/kT + ln Z."
      },
      {
        "id": "f-value",
        "label": "F/ε at kT = ε · Absolute tolerance 0.002",
        "target": -0.313,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "F = −kT ln Z."
      }
    ],
    "tremble": [
      {
        "id": "c-value",
        "label": "Heat capacity C/k at kT = ε · Absolute tolerance 0.002",
        "target": 0.197,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Divide the variance of the energy by (kT)²."
      }
    ]
  }
}
---

**A textbook gives you:** $dU=T\,dS-P\,dV$, the definition $F=U-TS$, and tables of heat capacities. Each comes with its own chapter.

They all sit in one sum. You will take them out of the smallest sum that is not trivial: one unit with two states, at energies $0$ and $\varepsilon$. Every later stop only puts something else into the sum. The questions to it stay the same, so learn them well here.

## [guess] Guess first

You heat this unit from very cold to very hot. Its average energy rises from $0$ to what? And is there a temperature at which it takes up energy most eagerly?

### Solution

It rises to $\varepsilon/2$ only, because even great heat makes the two states equally likely and no more. Where is it most eager? Keep your guess. You will measure it below.

## [list] Add up the weights

Write $Z$ for the unit. Evaluate it at $k_BT=\varepsilon$, and also for very low and very high temperature. What does $Z$ count?

### Solution

$Z=1+e^{-\varepsilon/k_BT}$. It is $1$ in the cold, $1.368$ at $k_BT=\varepsilon$, and $2$ in great heat. It counts the states that the unit can afford.

## [ask] Three questions to the sum

With $\beta=1/k_BT$, show that

$$
U=-\frac{\partial\ln Z}{\partial\beta},\qquad S=\frac UT+k_B\ln Z,\qquad F=U-TS=-k_BT\ln Z .
$$

For the entropy start from $S=-k_B\sum_iP_i\ln P_i$. Then evaluate all three at $k_BT=\varepsilon$.

### Hint: The entropy

$\ln P_i=-E_i/k_BT-\ln Z$. Multiply by $P_i$ and add.

### Solution

Each term $e^{-\beta E_i}$ changes with $\beta$ at the rate $-E_ie^{-\beta E_i}$. Dividing the sum by $Z$ gives the average energy with a minus sign.

For the entropy, $-\sum P_i\ln P_i=\sum P_iE_i/k_BT+\ln Z\sum P_i=U/k_BT+\ln Z$.

The numbers: $U=0.269\,\varepsilon$, $S=0.582\,k_B$, and $F=-0.313\,\varepsilon$. Check: $0.269-0.582=-0.313$.

## [law] Find the first law inside

The average energy is $U=\sum_iP_iE_i$. Change everything a little. The product rule gives two terms. Say in words what happens to the unit in each, and name them. Which of the two changes the entropy?

### Hint: Think of a ladder with people on it

You can move people to other rungs. Or you can lift the rungs with the people on them.

### Solution

$$
dU=\underbrace{\sum_iE_i\,dP_i}_{\text{heat}}+\underbrace{\sum_iP_i\,dE_i}_{\text{work}} .
$$

In the first term the chances change and the levels stay. Energy arrives through random contact. This is heat, and it equals $T\,dS$ when it is done slowly. In the second term somebody moves the levels, for example by moving a wall or changing a field. This is work, and the chances and the entropy stay as they are.

So $dU=T\,dS-P\,dV$ is the product rule, where $-P\,dV$ is the work of a moving wall. Heat positive means into the system, and the same holds for work.

## [tremble] Turn the crank once more

Show that $k_BT^2C=\langle E^2\rangle-\langle E\rangle^2$ with $C=dU/dT$. Evaluate $C$ at $k_BT=\varepsilon$.

### Solution

The second derivative of $\ln Z$ with respect to $\beta$ is the variance, and $dU/dT=-\dfrac{1}{k_BT^2}\dfrac{dU}{d\beta}$.

For two states the variance is $\varepsilon^2P(1-P)=0.269\times0.731\,\varepsilon^2=0.197\,\varepsilon^2$. So $C=0.197\,k_B$.

A thermometer and a heater measure how restless a system is when nobody touches it.

## [test] Read a real molecule

Open [Build a ladder](../lab/build-a-ladder.html). Choose the target *Nitric oxide*. Its lowest electron levels are two pairs of states. Move your levels until your curve runs through the points. Which gap do you find? Then try the sealed ladders.

### Solution

The curve has a hump with its top near $73\,\mathrm K$. A gap of about $174\,k_B\mathrm K$ and equal numbers of states in both levels fit it. Spectroscopists see the same gap in the light that the molecule absorbs.

This also answers the question from the start. The unit is most eager near $k_BT=0.42\,\varepsilon$. Colder, it cannot afford the step. Hotter, both states are already in use.

If the last sealed ladder let you win with very different levels, you found something important. Warm data know only the *spread* of the levels. To see the steps you must go where $k_BT$ is as small as they are.

## [close] Say it with everything closed

Write the four moves of this pathway on a card: **list the states, weigh them, add up, ask.** Behind the last word write the questions you know: slope in $\beta$, second slope, $-k_BT\ln Z$. Then explain why adding the same constant to all levels changes $U$ and $F$, but not $S$ or $C$.

### Solution

A constant $E_0$ multiplies every weight by the same factor. The chances do not notice. $\ln Z$ gains $-\beta E_0$, so $U$ and $F$ each gain $E_0$, and their difference $TS$ stays. The second derivative of a straight line is zero.

**What is still missing.** The two states came from nowhere. Real matter gets its levels from the room it lives in. Next, one atom in a box.
