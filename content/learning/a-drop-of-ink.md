---
{
  "title": "A drop of ink",
  "description": "Derive the equation of diffusion from a balance, spread a drop by hand, and find out why real ink is faster.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "undergraduate",
  "topic": "Diffusion, interfaces, and the critical point",
  "objectives": [
    "Derive the diffusion equation from a material balance.",
    "Solve it for a spreading drop and for a steady film.",
    "Recognize when diffusion is not the cause."
  ],
  "prerequisites": [
    "Fick’s law and the random walk.",
    "Slopes and curvature of a graph."
  ],
  "concepts": [
    "random-walk-diffusion"
  ],
  "labs": [
    "a-crowd-of-walkers"
  ],
  "checks": {
    "hand": [
      {
        "id": "middle",
        "label": "Ink in the middle box after two steps · Absolute tolerance 0.1",
        "target": 37.5,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "The middle keeps half of its 50 and receives a quarter of 25 from each side."
      }
    ],
    "drop": [
      {
        "id": "hours",
        "label": "Time to spread by one centimeter (hours) · Absolute tolerance 2",
        "target": 34.7,
        "abs_tol": 2,
        "rel_tol": 0,
        "feedback": "Use t = x²/(2D) and convert seconds to hours."
      }
    ],
    "film": [
      {
        "id": "flux",
        "label": "Oxygen flux (10⁻⁶ mol per m² and s) · Absolute tolerance 0.2",
        "target": 5.2,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "The slope is the concentration difference divided by the thickness."
      }
    ]
  }
}
---

Let a drop of ink fall into still water. It spreads and never gathers again. You know two things: each molecule wanders blindly, and a flow runs from crowded to empty places, $J=-D\,dc/dx$. Is that enough to say where the ink will be tomorrow?

## [guess] Guess first

You can look at the water after one hour and after four hours. How much wider is the cloud the second time: twice, four times, or something else? And how long does ink need to cross a glass, seconds, minutes, or days?

### Solution

Write both guesses down. The first tests the picture of the walk. The second will cause trouble.

## [hand] Spread it with a pencil

Draw five boxes in a row and put $100$ units of ink in the middle one. In each step, a quarter of every box goes left, a quarter goes right, and half stays. Do two steps. Then look at a box and its neighbors: when does its content grow, and when does it fall?

### Solution

| Step | | | | | |
|---|---|---|---|---|---|
| 0 | $0$ | $0$ | $100$ | $0$ | $0$ |
| 1 | $0$ | $25$ | $50$ | $25$ | $0$ |
| 2 | $6.25$ | $25$ | $37.5$ | $25$ | $6.25$ |

A box grows when it holds less than the *average of its two neighbors*, and falls when it holds more. Look at the second filled place, one box left of the middle. After step 1 it holds $25$. Its neighbors hold $0$ and $50$, so their average is also $25$, and in step 2 it does not change.

## [balance] From boxes to an equation

Now make the boxes thin, with thickness $\Delta x$. Write a balance for one of them: what comes in at $x$, what goes out at $x+\Delta x$, and what stays. Use $J=-D\,dc/dx$ and let the box shrink.

### Hint: In minus out

The amount in a box of area $A$ is $cA\,\Delta x$. The flow in is $J(x)A$ and the flow out is $J(x+\Delta x)A$.

### Solution

$$
A\,\Delta x\,\frac{\partial c}{\partial t}=A\,\bigl[J(x)-J(x+\Delta x)\bigr]
\quad\Rightarrow\quad
\frac{\partial c}{\partial t}=-\frac{\partial J}{\partial x}.
$$

Insert Fick's law with a constant $D$:

$$
\boxed{\frac{\partial c}{\partial t}=D\,\frac{\partial^2c}{\partial x^2}}.
$$

The right side is a curvature. In a valley of the graph the curve bends upward, the neighbors hold more, and the valley fills. On a hilltop the opposite happens. **The equation says what your pencil said: everything moves toward the average of its neighbors.** Nothing in it knows about the whole glass.

## [drop] Solve it for a drop

You already know the shape of the answer. A walk of many blind steps ends in a bell curve whose average squared distance is $2Dt$. So try

$$
c(x,t)=\frac{N}{\sqrt{4\pi Dt}}\;e^{-x^2/(4Dt)}.
$$

Check two things without heavy algebra. Is the total amount constant? At $x=0$, does the height fall as the equation demands? Then calculate how long a dye with $D=4\times10^{-10}\,\mathrm{m^2/s}$ needs to spread by $1\,\mathrm{cm}$.

### Hint: At the top of the hill

For $x=0$ the time derivative of $c$ is $-c/(2t)$. The curvature of a bell curve at its top is $-c$ divided by its average squared width.

### Solution

The width grows like $\sqrt t$ and the height falls like $1/\sqrt t$, so the area under the curve stays $N$. At the top the curvature is $-c/(2Dt)$. Times $D$ this is $-c/(2t)$, exactly the rate at which the height falls. It works at every other $x$ too.

The time is $x^2/(2D)=10^{-4}/(8\times10^{-10})=1.25\times10^5\,\mathrm s$, or about $35$ hours. After four hours the cloud is twice as wide as after one. Watch it here:

{{experiment:a-crowd-of-walkers}}

## [rival] But real ink is faster

You have seen ink cross a glass in a minute or two. The equation says days. Which of the two is wrong? Suggest a cause and a test.

### Hint: Is the water still?

Ink falls into the glass, and it is a little heavier than water. One side of the glass may be warmer than the other.

### Solution

Neither is wrong. In the glass the *water moves*, and it carries the ink along. Diffusion only blurs the threads.

A test: put the ink into a gel, or into a very thin tube, where the water cannot stream. Then the cloud follows the equation. Another test is the clock. Diffusion needs four times as long for twice the distance, and a steady stream needs only twice as long.

The equation fits a slow blur very well. That is no proof that diffusion moved the ink across the glass.

## [film] When nothing changes any more

A cell layer lies under $0.1\,\mathrm{mm}$ of water and uses oxygen as fast as it arrives. At the surface the water holds $0.26\,\mathrm{mol/m^3}$, and at the cells almost none. For oxygen $D=2.0\times10^{-9}\,\mathrm{m^2/s}$. What does the concentration look like after a long time? How much oxygen arrives?

### Hint: Steady state

If nothing changes in time, the curvature must be zero. Which curves have no curvature?

### Solution

A straight line. Every slice receives as much as it passes on. The flux is

$$
J=D\,\frac{\Delta c}{L}=2.0\times10^{-9}\cdot\frac{0.26}{10^{-4}}=5.2\times10^{-6}\,\mathrm{mol/(m^2\,s)} .
$$

"A long time" is about $L^2/(2D)=2.5\,\mathrm s$. Twice the depth halves the supply and takes four times as long to settle. A designer who wants more oxygen should make the film thinner before doing anything else.

## [close] Close everything

Explain in five sentences how blind molecules produce a law without chance in it. Then predict: a wall is painted with a perfume on one side, and you wait on the other. You double the thickness of the wall. What happens to the time until you smell it, and to the strength of the smell after a very long time?

### Solution

A complete explanation says that each molecule moves without a goal, that more leave a crowded place than return, that a balance turns this difference into an equation, and that the fluctuations vanish because so many molecules take part.

The first perfume arrives after about four times as long. In the end the flow through the wall is half as strong.
