---
{
  "title": "What the average hides",
  "description": "Turn the crank a second time and find out how much a gas trembles, why the sky is blue, and when a fluid turns to milk.",
  "format": "workbook",
  "level": "advanced",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Derive number fluctuations from a sum with a door for particles.",
    "Connect fluctuations with compressibility and scattered light."
  ],
  "prerequisites": [
    "The sum for an open system.",
    "Variance as a second derivative."
  ],
  "concepts": [
    "number-fluctuations",
    "critical-fluctuations"
  ],
  "labs": [
    "a-window-in-a-gas"
  ],
  "checks": {
    "sky": [
      {
        "id": "count-cube",
        "label": "Molecules of air in the cube, in millions · Absolute tolerance 0.05",
        "target": 3.19,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "PV/kT with 101325 Pa and 288 K."
      },
      {
        "id": "ripple",
        "label": "Typical relative fluctuation (percent) · Absolute tolerance 0.002",
        "target": 0.056,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "One divided by the root of N."
      }
    ]
  }
}
---

**A textbook gives you:** averages. The density of air is one number, the pressure is another, and equilibrium means that nothing happens.

The sum knows better. Its first slope is the average. Its second slope is the trembling around it, and you can see this trembling with your own eyes every clear day.

## [guess] Guess first

Imagine a cube in the air around you, as small as a wavelength of light, $500\,\mathrm{nm}$. It has no walls. Is the number of molecules in it nearly always the same?

### Solution

It depends on what "nearly" means, and light is a sharp-eyed judge. Write down your guess in percent.

## [list] A window in the gas

The cube can exchange molecules with the air around it. As at the lone site, a state with $N$ molecules gets the factor $e^{\mu N/k_BT}$:

$$
\Xi=\sum_NZ_N\,e^{\mu N/k_BT}.
$$

Find $\langle N\rangle$ and the variance of $N$ from slopes with respect to $\mu$.

### Hint: It is the same crank

Compare with $U$ and the variance of $E$ from slopes with respect to $\beta$.

### Solution

$$
\langle N\rangle=k_BT\,\frac{\partial\ln\Xi}{\partial\mu},\qquad
\langle N^2\rangle-\langle N\rangle^2=k_BT\,\frac{\partial\langle N\rangle}{\partial\mu}.
$$

A system that takes in many particles for a small rise in $\mu$ is one whose number wanders widely.

## [ask] An ideal gas, and a real one

For an ideal gas $\langle N\rangle$ is proportional to $e^{\mu/k_BT}$. Find the variance. Then use $d\mu=v\,dP$ to express the variance of any fluid through its compressibility $\kappa=-\dfrac1V\dfrac{\partial V}{\partial P}$.

### Solution

For the ideal gas the variance is $\langle N\rangle$ itself. The typical fluctuation is $\sqrt N$, as for coins.

In general

$$
\frac{\langle N^2\rangle-\langle N\rangle^2}{\langle N\rangle}=\rho k_BT\,\kappa ,
$$

with the number density $\rho$. A soft fluid trembles, and a stiff one is calm.

## [sky] Look at the sky

Find the number of molecules in the cube at $288\,\mathrm K$ and $101325\,\mathrm{Pa}$, and the typical fluctuation in percent.

### Solution

$N=\dfrac{PV}{k_BT}=3.19\times10^6$, and $1/\sqrt N=0.056$ percent.

It is tiny, but every cube has its own deviation. In perfectly even air the light scattered to the side by different cubes would cancel, and the sky would be black. The unevenness leaves a remainder. Short waves scatter more strongly, so the remainder is blue. **The sky is blue because equilibrium is not still.**

## [test] Water and milk

Water at $25\,^\circ\mathrm C$ has $\rho=3.33\times10^{28}\,\mathrm{m^{-3}}$ and $\kappa=4.52\times10^{-10}\,\mathrm{Pa^{-1}}$. How strongly does its number tremble compared with an ideal gas of the same density? What happens to a fluid at its critical point, where $dP/dv=0$?

### Solution

$\rho k_BT\kappa=0.062$. Water has only a sixteenth of the variance of an ideal gas. Its molecules are in each other's way, and a crowd cannot bunch up freely. That is why a glass of water looks clear although it is a thousand times denser than air.

At the critical point $\kappa$ grows without limit. The fluctuations become as large as a wavelength of light, and the clear fluid turns milky. You derived this point two stops ago, in the place where pressure stops caring about volume. Our simple sum assumed that every molecule feels the *average* crowd. Here the crowd is far from average, and the guess for the sum fails. [Near the critical point](../concepts/near-the-critical-point.html) goes on from there.

## [close] Say it with everything closed

Two sentences: why is the sky blue, and why is a glass of water calm? Then a riddle. A heat capacity measures how energy trembles, and a compressibility measures how density trembles. What does the wandering of a protein's shape measure?

### Solution

How easily the shape is deformed. Whatever can wander freely can also be pushed easily. The second slope of the logarithm of a sum always says both.

**What is still missing.** Nothing that you could not add. At the last stop the sum is yours.
