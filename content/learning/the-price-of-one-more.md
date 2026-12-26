---
{
  "title": "The price of one more",
  "description": "Count atoms that nobody can tell apart, and find the entropy of a gas and its chemical potential.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Correct a count for identical particles.",
    "Interpret chemical potential as states per particle."
  ],
  "prerequisites": [
    "The sum Z = V/Λ³ for one atom.",
    "ln N! ≈ N ln N − N."
  ],
  "concepts": [
    "indistinguishable-particles",
    "ideal-gas-chemical-potential"
  ],
  "labs": [
    "partition-and-indistinguishability"
  ],
  "checks": {
    "paradox": [
      {
        "id": "fake-entropy",
        "label": "Entropy created without the correction, for one mole on each side (J/K) · Absolute tolerance 0.1",
        "target": 11.5,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "Each of the two moles gets twice the room."
      }
    ],
    "price": [
      {
        "id": "states-each",
        "label": "States for each atom, in millions · Absolute tolerance 0.2",
        "target": 10.1,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Divide kT/P by the cube of the wavelength."
      },
      {
        "id": "mu-argon",
        "label": "Chemical potential of argon (kJ/mol) · Absolute tolerance 0.2",
        "target": -40.0,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Use −RT times the logarithm of the states for each atom."
      }
    ]
  }
}
---

**A textbook gives you:** a table with $S^\circ=154.8\,\mathrm{J/(mol\,K)}$ for argon, and a quantity $\mu$ that is "the partial derivative of the Gibbs energy". Many students never find out what it is.

It is the logarithm of a simple number: how many states does each atom have to itself?

## [guess] Guess first

A wall divides a box. Argon is on both sides at the same pressure and temperature. You pull out the wall. Every atom now has twice the room. Has the entropy gone up?

### Solution

Two good arguments disagree. "Each atom has more room, so yes." "I put the wall back and nothing has changed, so no." Decide for one before you go on. This puzzle is named after Gibbs.

## [paradox] The wrong count

Give each atom a name. Then $Z=q^N$ with $q=V/\Lambda^3$. Find the entropy change when the wall is pulled out, with one mole on each side.

### Solution

The energy does not change, so $\Delta S=k_B\,\Delta\ln Z$. Each of the $2N$ atoms gets twice the states: $\Delta S=2R\ln2=11.5\,\mathrm{J/K}$.

Then you could gain entropy by pulling out a wall, put the wall back, and gain it again. This cannot be right.

## [list] The right count

List the states of two atoms on four sites, at most one on each: first with names, then without. What do you divide by for $N$ atoms? When is that division exact enough?

### Solution

With names: $4\times3=12$. Without: $6$. The names $1,2$ and $2,1$ describe one and the same state.

For $N$ atoms every state was counted $N!$ times, so

$$
Z=\frac{q^N}{N!}.
$$

This holds when atoms almost never want the same state, so when there are far more states than atoms, $q\gg N$. The next part shows how well this is met.

Now pull out the wall again. $\ln Z=N\ln(q/N)+N$. Twice the room for twice the atoms leaves $q/N$ as it was, and $\Delta S=0$. For *different* gases on the two sides, names are real, and the $11.5\,\mathrm{J/K}$ is real too.

## [price] The price of one more

The free energy is $F=-k_BT\ln Z$. Add one atom at fixed $T$ and $V$. Show that $F$ changes by

$$
\mu=-k_BT\ln\frac qN .
$$

Evaluate $q/N$ and $\mu$ for argon at $298.15\,\mathrm K$ and $1\,\mathrm{bar}$, where $\Lambda=1.60\times10^{-11}\,\mathrm m$.

### Hint: States for each atom

$q/N=\dfrac{V}{N\Lambda^3}=\dfrac{k_BT}{P\Lambda^3}$.

### Solution

$F=-k_BT\,(N\ln q-N\ln N+N)$, and the derivative with respect to $N$ is $-k_BT\,(\ln q-\ln N)$.

$k_BT/P=4.12\times10^{-26}\,\mathrm{m^3}$ and $\Lambda^3=4.09\times10^{-33}\,\mathrm{m^3}$. So each atom has ten million states to itself, and $\mu=-RT\ln(1.01\times10^7)=-40.0\,\mathrm{kJ/mol}$.

The number is negative because an atom that arrives brings many new ways with it. A crowded place has fewer states for each guest, and there $\mu$ is higher. **Matter moves to where a guest gets more states.** That is all of diffusion, evaporation, and dissolving, in one line.

## [test] Test the entropy

Show that $S/N=k_B\left(\ln\dfrac qN+\dfrac52\right)$ and compare argon with the table. What was needed from the laboratory?

### Solution

$S=U/T+k_B\ln Z=\tfrac32Nk_B+Nk_B\ln(q/N)+Nk_B$. With $\ln(q/N)=16.12$ this is $8.314\times18.62=154.8\,\mathrm{J/(mol\,K)}$, the number in the table.

The table was made by warming argon from near absolute zero and adding up $C\,dT/T$ and the heats of melting and boiling. We needed the mass of the atom and Planck's constant. The two roads share nothing, and they meet in the last digit.

## [close] Say it with everything closed

Explain $\mu$ in one sentence without the word *derivative*. Then predict: you compress argon to ten times the pressure at the same temperature. By how much does $\mu$ change?

### Solution

$\mu$ is $-k_BT$ times the logarithm of the number of states that each particle has to itself.

Ten times the pressure leaves a tenth of the states for each atom. $\mu$ rises by $RT\ln10=5.7\,\mathrm{kJ/mol}$. This is also the least work to compress the gas.

**What is still missing.** Our atoms are points. Molecules can turn and shake, and next you will hear them do it.
