<!-- Mathematics for many particles | Build the few mathematical tools used from one atom to equations of state, each with a picture of what it means. -->
**Play first.** In the [experiment on sums and integrals](../lab/gas-of-particles.html#from-a-sum-to-an-integral), make the curve wider and wider, until the tops of the bars look smooth. When would you be willing to forget that there are steps at all?

## In plain words

There are only four ideas on this page. You already use all of them.

- **Change one thing at a time.** You ask how the taste of a soup depends on salt while the pepper stays the same. That is a partial derivative.
- **Count zeros instead of numbers.** From 10 to 100 is one step, and from 100 to 1000 is one more. That is a logarithm.
- **A small thing done often is not small.** One percent interest seems like nothing. After a hundred years at one percent you have not twice your money but $1.01^{100}=2.7$ times. That is an exponential.
- **From far away, stairs look like a ramp.** That is an integral.

Each section below turns one such idea into a tool, and shows you when it fails.

## Mathematics as a way of asking questions

The next articles use these tools again and again. You do not have to master the page now. Read it once, and return when a step elsewhere goes by too quickly.

## What does a partial derivative ask?

The pressure of a gas depends on its temperature and its volume. If you want to know how pressure changes, you must say what you are doing. Are you heating a rigid tank, or moving a piston at constant temperature? These are different experiments with different answers.

A partial derivative names the experiment. The symbol

$$
\left(\frac{\partial P}{\partial T}\right)_V
$$

asks how fast the pressure rises with temperature while the volume is held fixed. The subscript is not decoration. It says which knob stays still.

When both knobs turn a little, add the two effects:

$$
dP=\left(\frac{\partial P}{\partial T}\right)_VdT+\left(\frac{\partial P}{\partial V}\right)_TdV .
$$

Think of walking on a hillside. Your change in height is the eastward slope times the distance east, plus the northward slope times the distance north. For small steps the corner between them does not matter.

**Try it.** One mole of gas fills 24.8 L at 298 K and 1 bar. Warm it by 3 K and squeeze it by 0.25 L. For $P=RT/V$ the first effect is $P\,dT/T=+1.0\%$, and the second is $-P\,dV/V=+1.0\%$. Together they give $2.0\%$. The exact answer is $2.03\%$. The missing $0.03\%$ is the corner.

This also works in reverse. Part I found that the free energy of a fluid at fixed composition obeys $dF=-S\,dT-P\,dV$. Compare this with the hillside formula. The number multiplying $dV$ must be the slope in the $V$ direction, so $P=-(\partial F/\partial V)_T$. Reading properties from the coefficients of a differential is one of the most common steps in thermodynamics.

## Why do logarithms keep appearing?

Independent choices multiply. Ten coins have $2^{10}$ arrangements. Logarithms turn that product into a sum, and sums are easy to think about, because each part adds its own share. That is why entropy is a logarithm.

A logarithm also measures relative change:

$$
d\ln x=\frac{dx}{x}.
$$

A change of $0.01$ in $\ln x$ means one percent, whether $x$ is ten or $10^{23}$. If $\ln Z$ contains $N\ln V$, then a one percent increase in volume raises $\ln Z$ by $0.01N$. Constants that multiply $x$ become constants added to $\ln x$, and they vanish when you differentiate. This is why Planck's constant can disappear from the pressure of a gas and still appear in its entropy.

## What happens when something is small?

Many results come from noticing that a quantity is small and keeping only its first effect. For small $x$,

$$
e^x\approx1+x,\qquad \ln(1+x)\approx x,\qquad \frac{1}{1-x}\approx1+x .
$$

Each replaces a curve by its tangent line near $x=0$. Test the first with $x=0.05$. The exact value is $1.0513$ and the estimate is $1.05$. The error is about $x^2/2$, so it shrinks much faster than $x$. With $x=0.5$ the estimate is $1.5$ and the exact value is $1.65$, which is too far off to trust. Whenever an article drops a term, ask what is small and how small it is.

A tiny effect repeated many times need not be small. If each of $n$ steps multiplies a quantity by $1+x/n$, then

$$
\left(1+\frac xn\right)^n\to e^x\qquad\text{as }n\to\infty .
$$

Compound interest works this way, and so does a gas. Each pair of molecules changes the partition function by an unnoticeable factor, but there are so many pairs that the combined effect is an exponential.

## When can a sum become an integral?

A box holds an atom in discrete levels, and its partition function is a sum over them. Draw each term as a bar of width one. The sum is the total area of the bars. If neighboring bars have nearly the same height, their tops form an almost smooth curve, and the area under the curve is nearly the same.

So the condition is simple. **A sum may be replaced by an integral when the terms change little from one to the next.** Physically, the spacing between levels must be small compared with $k_BT$.

{{experiment:from-a-sum-to-an-integral}}

In the experiment the difference between the two areas settles at one half. The level numbers begin at one, so the smooth curve includes half a bar that the sum does not have. When the total is $10^8$, nobody misses half a bar.

## The bell curve

The integral that appears most often is the area under a bell curve,

$$
\boxed{\int_{-\infty}^{\infty}e^{-ax^2}\,dx=\sqrt{\frac{\pi}{a}}}.
$$

The form can be guessed. The curve has height one and falls off when $ax^2\approx1$, so its width is about $1/\sqrt a$. The area must be a number times $1/\sqrt a$. The number, $\sqrt\pi$, comes from a trick.

Multiply two copies of the integral, one in $x$ and one in $y$. The product is the volume under a round hill, $e^{-a(x^2+y^2)}$. Slice the hill into rings of radius $r$, circumference $2\pi r$, and width $dr$:

$$
\left(\int_{-\infty}^{\infty}e^{-ax^2}dx\right)^2=\int_0^\infty e^{-ar^2}\,2\pi r\,dr=\frac\pi a .
$$

The ring integral is easy because $2r\,dr$ is the derivative of $r^2$. The square root gives the result. Half of the curve, from zero to infinity, has half the area.

### Energy per bell curve

Suppose an energy depends on the square of some coordinate, $\varepsilon=cx^2$. Its Boltzmann factor is a bell curve with $a=c/(k_BT)$, so the partition function is proportional to $\sqrt T$. The mean energy is $k_BT^2\,d\ln q/dT$, and therefore

$$
\boxed{\langle\varepsilon\rangle=\tfrac12k_BT}.
$$

The stiffness $c$ has disappeared. A stiff spring moves a little and a soft spring moves a lot, and on average they store the same energy. Every coordinate that enters the energy as a square receives $\tfrac12k_BT$. This is the equipartition theorem. It needs the sum over levels to be well approximated by an integral, and it fails when the levels are far apart.

## Adding up an endless ladder

A ladder of equally spaced levels gives a geometric series, $S=1+r+r^2+r^3+\cdots$, with $0<r<1$. Everything after the first term is the whole series again, multiplied by $r$. So $S=1+rS$, and

$$
S=\frac{1}{1-r}.
$$

If each step up the ladder is half as likely as the last, the total is two. A ladder with no top can have a finite sum, because the upper rungs are so rarely used.

## How much space lies at distance r?

To ask how many neighbors a molecule has at distance $r$, picture a thin spherical shell around it. Its area is $4\pi r^2$ and its thickness is $dr$, so its volume is

$$
4\pi r^2\,dr .
$$

A shell twice as far away has four times the volume. Two effects then compete in many results. A single distant place may be unattractive, but there are many of them. The same counting applies to velocities. There are many more ways to have a large speed than a small one, because the velocity can point in any direction on a larger sphere.

## Where each tool is used

| Tool | First used for |
|---|---|
| Sum to integral, bell curve | [States of an atom in a box](particle-in-a-box.html) |
| Logarithms and relative change | [Pressure and entropy of a gas](gas-of-particles.html) |
| Shells | [Speeds of atoms](gas-of-particles.html#how-fast-do-the-atoms-move) and [pairs of molecules](pairs-and-the-virial-expansion.html) |
| Geometric series, equipartition | [Vibration and rotation](molecular-rotation-and-vibration.html) |
| Many small effects | [Exchange of matter](matter-crossing-a-boundary.html) and [pairs of molecules](pairs-and-the-virial-expansion.html) |
| Partial derivatives and differentials | Every article, and especially [real fluids](energy-entropy-and-fugacity-of-real-fluids.html) |

## Test your intuition

Answer each question in words before opening the reply.

**The pressure in a sealed rigid can and in a cylinder with a free piston both respond to heating. Which derivative describes the can, and what is the corresponding statement for the cylinder?**

<details><summary>Compare your reasoning</summary>

The can has fixed volume, so $(\partial P/\partial T)_V$ applies. In the cylinder the pressure stays equal to the outside pressure and the volume changes, so the natural question is $(\partial V/\partial T)_P$.

</details>

**A stiff spring and a soft spring are in contact with the same reservoir. Which one stores more energy on average? Which one moves more?**

<details><summary>Compare your reasoning</summary>

They store the same energy, $\tfrac12k_BT$ for the stretch of each, as long as many levels are open. The soft spring moves more.

</details>

**A sum has terms $1$, $0.99$, $0.98$, and so on slowly downward. Another has terms $1$, $0.1$, $0.01$, and so on. Which may be replaced by an integral?**

<details><summary>Compare your reasoning</summary>

The first. Its bars form a nearly smooth curve. In the second almost everything is in the first bar, and a smooth curve would misrepresent it.

</details>
