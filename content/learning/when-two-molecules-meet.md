---
{
  "title": "When two molecules meet",
  "description": "Add one pair to the sum of a gas and derive where the ideal-gas law bends, and which way.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Derive the second virial coefficient from the sum over pairs.",
    "Explain the Boyle temperature as a balance."
  ],
  "prerequisites": [
    "The sum of an ideal gas.",
    "Pressure from the slope of ln Z with volume."
  ],
  "concepts": [
    "second-virial-coefficient"
  ],
  "labs": [
    "two-molecules-at-a-distance",
    "crowding-against-lingering"
  ],
  "checks": {
    "well": [
      {
        "id": "b-room",
        "label": "B of argon at 298.15 K (cm³/mol) · Absolute tolerance 0.4",
        "target": -15.9,
        "abs_tol": 0.4,
        "rel_tol": 0,
        "feedback": "36.39 × (1 − 3.913 × (exp(93.3/T) − 1))"
      },
      {
        "id": "boyle",
        "label": "Temperature where B = 0 (K) · Absolute tolerance 2",
        "target": 410,
        "abs_tol": 2,
        "rel_tol": 0,
        "feedback": "Set exp(93.3/T) − 1 equal to 1/3.913."
      }
    ]
  }
}
---

**A textbook gives you:** real gases deviate from $PV=RT$. A series corrects them: $PV/RT=1+B/v+\dots$ You look up $B$.

You will derive $B$ from what two molecules do when they meet. There are only two things they can do: be in each other's way, and linger.

## [guess] Guess first

You compress argon at room temperature to $50\,\mathrm{bar}$. Does it push back a little more or a little less than an ideal gas? And at $1000\,\mathrm K$?

### Solution

Keep both answers. Room between hard cores makes a gas push back more. Attraction makes it push back less. The two do not depend on temperature in the same way.

## [list] Two molecules, all distances

Put two molecules into the volume $V$. Without forces the sum over their positions gives $V^2$. With a pair energy $u(r)$ each arrangement gets the weight $e^{-u/k_BT}$. Write the new sum as $V^2(1+I/V)$ and find $I$. For which distances does the integrand differ from zero?

### Hint: Add and subtract one

$e^{-u/k_BT}=1+(e^{-u/k_BT}-1)$.

### Solution

$$
I=\int\left(e^{-u(r)/k_BT}-1\right)4\pi r^2\,dr .
$$

Far apart $u=0$ and the bracket vanishes. Only the close neighborhood counts, a few molecular diameters. Inside the hard core the bracket is $-1$: these arrangements are missing. In the attractive region it is positive: these arrangements are visited more often than by chance. $I$ is a volume, *gained by lingering minus lost by crowding*.

## [ask] From one pair to the pressure

In a gas of $N$ molecules there are about $N^2/2$ pairs. While meetings are rare, they add up: $\ln Z=\ln Z_{\rm ideal}+\dfrac{N^2}{2V}I$. Find the pressure and identify $B$.

### Solution

From $P=k_BT\,\partial\ln Z/\partial V$,

$$
\frac{P}{k_BT}=\frac NV-\frac{I}{2}\,\frac{N^2}{V^2},\qquad B=-\tfrac12I\ \text{(for each molecule)} .
$$

## [well] A square well

The simplest molecule is a hard ball of diameter $\sigma$ with an attraction $-\varepsilon$ out to the distance $\lambda\sigma$. Show that

$$
B=b_0\left[1-(\lambda^3-1)\left(e^{\varepsilon/k_BT}-1\right)\right],\qquad b_0=\tfrac23\pi N_A\sigma^3 .
$$

For argon take $b_0=36.39\,\mathrm{cm^3/mol}$, $\lambda=1.70$, and $\varepsilon/k_B=93.3\,\mathrm K$. Find $B$ at $298.15\,\mathrm K$. At which temperature is $B=0$?

### Solution

The core contributes $-\tfrac43\pi\sigma^3$ to $I$, and the shell $+\tfrac43\pi\sigma^3(\lambda^3-1)(e^{\varepsilon/k_BT}-1)$.

At $298.15\,\mathrm K$: $e^{0.313}-1=0.367$, so $B=36.39\,(1-3.913\times0.367)=-15.9\,\mathrm{cm^3/mol}$. Argon at room temperature pushes back less than an ideal gas.

$B=0$ needs $e^{\varepsilon/k_BT}-1=0.2556$, so $T=93.3/0.2276=410\,\mathrm K$. Hotter than that, molecules rush past each other and hardly linger, but the cores are always there. So at $1000\,\mathrm K$ the gas pushes back more.

## [test] Right for the wrong reason?

A reference equation for argon gives $-86.3$, $-15.6$, and $+11.9\,\mathrm{cm^3/mol}$ at $150$, $298.15$, and $600\,\mathrm K$. The square well gives $-86.4$, $-15.9$, and $+12.4$. No molecule has a square well. Why does it work so well, and what have you *not* shown?

### Solution

The three constants were fitted to such data, so the agreement is no prediction. What you see is that the *form* is right: one volume lost, one volume gained, and an exponential between them.

$B$ is one number for each temperature, an integral over all distances. Many different shapes of $u(r)$ give the same integral. To learn the shape you need another measurement, for example how two atoms scatter off each other. Compare the last sealed ladder in [Build a ladder](../lab/build-a-ladder.html). It teaches the same lesson.

## [close] Say it with everything closed

Explain what happens at the temperature where $B=0$. Are the molecules without forces there? Then say what goes wrong with our sum when the gas becomes dense.

### Solution

The forces are as strong as ever. What the cores take away, lingering gives back. The balance holds for pairs only.

In a dense fluid three and more molecules meet at once, and pairs are no longer independent. Adding triples and quadruples soon becomes hopeless.

**What is still missing.** A liquid. If you cannot add up the sum, you must guess it well. That is the next stop.
