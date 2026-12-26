---
{
  "title": "One weight for everything",
  "description": "Remove the surroundings from the calculation and keep a single factor. It predicts the air on a mountain.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Derive the Boltzmann weight from the states of a large bath.",
    "Predict the pressure of the air with height."
  ],
  "prerequisites": [
    "Temperature as a slope of ln Ω.",
    "The exponential function."
  ],
  "concepts": [
    "finite-reservoir-and-canonical-ensemble"
  ],
  "labs": [
    "reservoir-approximation"
  ],
  "checks": {
    "list": [
      {
        "id": "one-kt",
        "label": "Factor for the bath when it gives away one kT · Absolute tolerance 0.002",
        "target": 0.368,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "The logarithm falls by one."
      }
    ],
    "mountain": [
      {
        "id": "scale-height",
        "label": "Height for a fall by 1/e (km) · Absolute tolerance 0.05",
        "target": 8.43,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Set mgh = kT, or Mgh = RT with M in kg/mol."
      },
      {
        "id": "everest",
        "label": "Pressure at 8849 m as a fraction of sea level · Absolute tolerance 0.005",
        "target": 0.35,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Use exp(−h/H) with your H."
      }
    ]
  }
}
---

**A textbook gives you:** the barometric formula. The pressure of the air falls exponentially with height.

You will get it from one weight. The same weight will then serve for vibrations, vapor pressure, reactions, and everything else on this route.

## [guess] Guess first

A molecule in the air of your room sometimes jumps up by a meter. Where does it get the energy? And why does it not end up on the floor, where its energy is lowest?

### Solution

It gets the energy from collisions with other molecules, and it pays the energy back when it falls. The second question is the important one. On the floor the molecule itself would be content, but it is not alone. Keep your answer and see what the neighbors have to say.

## [list] Let the bath do the counting

A small system sits in a large bath. In its state $i$ the system has the energy $E_i$, and the bath has the rest, $U-E_i$. All states of *both together* are equally likely. So the chance of state $i$ is proportional to the number of states that the bath has left:

$$
P_i\propto\Omega_{\rm bath}(U-E_i).
$$

The slope of $\ln\Omega_{\rm bath}$ is $1/k_BT$. By which factor does the number of states of the bath change when it gives away exactly $k_BT$?

### Solution

The logarithm falls by $\dfrac{1}{k_BT}\,k_BT=1$. So the number falls to $e^{-1}=0.368$ of its value.

## [weigh] Write the weight

Write the chance for any energy $E_i$. What did you need to know about the bath? What must you divide by so that all chances add up to one?

### Hint: Is the slope constant?

The bath is so large that losing $E_i$ does not change its temperature. Then its slope stays the same all the way.

### Solution

$$
P_i=\frac{e^{-E_i/k_BT}}{Z},\qquad Z=\sum_ie^{-E_i/k_BT}.
$$

Of the whole bath only its temperature is left. Air, water, or steel would give the same weight.

A state with high energy is not forbidden. It is rare because it leaves the bath poor in states. That is the answer to the question about the floor. If all molecules lay on the floor, the bath would gain a little energy, but the air would lose nearly all of its room.

$Z$ looks like a mere divisor. Remember it. It is the one sum of this pathway.

## [mountain] Climb a mountain

A molecule of air can be at any height. Its states at height $h$ are the same as at sea level, but each costs $mgh$ more. So the density at height $h$ is lower by the factor $e^{-mgh/k_BT}$. Air has $M=28.97\,\mathrm{g/mol}$. Take $288\,\mathrm K$ at all heights and $g=9.81\,\mathrm{m/s^2}$. At which height has the pressure fallen to $1/e$? What is the pressure at the top of Mount Everest, $8849\,\mathrm m$, compared with sea level?

### Solution

$H=\dfrac{RT}{Mg}=\dfrac{8.314\times288}{0.02897\times9.81}=8.43\,\mathrm{km}$.

At the top: $e^{-8.849/8.43}=0.35$.

## [test] Test it against the sky

The standard atmosphere, an average of many measurements, has $0.31$ at this height. Your number is a little too high. Did the weight fail? Name the assumption that did, and check that it errs in the right direction.

### Solution

We took one temperature everywhere. Real air is colder higher up, on average about $260\,\mathrm K$ over this distance. A smaller $T$ makes $H$ smaller, and the pressure falls faster: with $260\,\mathrm K$ you get $0.31$.

The weight is innocent. The atmosphere is not in equilibrium. The Sun heats the ground, and the air is stirred.

## [close] Say it with everything closed

Derive the weight on an empty page in four lines. Then predict: helium atoms are seven times lighter than nitrogen molecules. How much higher does an atmosphere of helium alone reach?

### Solution

The four lines: both together are equally likely, so count the bath; its logarithm falls linearly; the slope is $1/k_BT$; divide by the sum.

Helium reaches seven times higher, about $60\,\mathrm{km}$ for a fall by $1/e$. Its fastest atoms get away from Earth altogether, as [a planet's gases](../problems/which-gases-does-a-planet-keep.html) show.

**What is still missing.** We used the weight and threw the sum $Z$ away. The next stop asks what the sum itself knows.
