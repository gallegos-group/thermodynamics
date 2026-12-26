<!-- What stays the same when you step back | Remove details from a lattice fluid step by step, find where three different fluids become one, and calculate a critical exponent yourself. -->
**What to bring.** [Where averages fail](near-the-critical-point.html), [Boltzmann factors](finite-reservoir-and-canonical-ensemble.html), and logarithms. No quantum field theory is needed.

## Play first: which fluid is this?

Here are three lattice fluids. In the first, each site attracts its four neighbors. In the second it attracts eight. In the third there is another kind of site that ignores everyone. Each is at its own critical temperature. Step back three times and watch the curves.

{{experiment:three-fluids-from-far-away}}

Close by, the fluids are easy to tell apart. Neighbors agree with a likeness of $0.71$, $0.60$, and $0.58$. After three steps the averages are $0.764$, $0.763$, and $0.762$. Nobody adjusted anything. Where did the differences go, and why did *this* number stay?

The [previous article](near-the-critical-point.html#why-do-different-substances-agree) told you that details disappear when you look from far away. Now we turn the sentence into a calculation.

## In plain words

Take a photograph of a field and make it smaller, again and again. The blades of grass go first, then the flowers. In the end you see only what was large to begin with.

Let us do it with numbers. People stand in a line, and each wears black or white. A neighbor agrees with you with a probability of 80%. Now send away every other person. How often do the new neighbors agree? Either both steps kept the color, $0.8\times0.8=0.64$, or both changed it, $0.2\times0.2=0.04$. Together 68%. Do it again: $0.68^2+0.32^2=56\%$. And again: 51%. **From far away, the line looks like pure chance.** Whatever the neighbors had in common is gone.

If you had begun with 100%, you would have kept 100% forever. So there are two endings, perfect order and perfect chance, and each step takes you toward one of them.

In a plane something new is possible. Between the two endings there is a balance that no step disturbs. A fluid that sits on this balance looks the same from near and from far. That is the critical point, and we can calculate its properties by asking what a single step does.

## A chain that we can do exactly

Begin with a line. Each site is filled, $s=+1$, or empty, $s=-1$. Neighbors that agree gain the energy $J$, and those that differ lose it. With $K=J/k_BT$ the weight of a pair is $e^{Kss'}$.

**A first intuition.** How alike are two neighbors? Average $ss'$ over the two cases:

$$
\frac{e^{K}-e^{-K}}{e^{K}+e^{-K}}=\tanh K .
$$

Now take away every other site. The remaining neighbors, call them $a$ and $b$, used to speak through the site $s$ between them. A message that passes two unreliable messengers is weakened twice. So we *expect* a likeness of $\tanh K\times\tanh K$.

**The calculation.** Sum the weight over both values of the middle site:

$$
\sum_{s=\pm1}e^{Ks(a+b)}=2\cosh\!\big[K(a+b)\big].
$$

This depends only on whether $a$ and $b$ agree. If they do it is $2\cosh 2K$, and if not it is $2$. A new pair with a coupling $K'$ and a constant $C$ gives $Ce^{K'}$ and $Ce^{-K'}$. Two numbers fit two numbers:

$$
\boxed{K'=\tfrac12\ln\cosh 2K},\qquad C=2\sqrt{\cosh 2K}.
$$

This is the same as $\tanh K'=\tanh^2K$. The intuition was exact.

Look at what happened. We removed half of the sites, and what remains is *the same kind of chain* at a weaker coupling. The new chain knows everything about the old one that concerns the remaining sites. Such a step is called a **renormalization** step.

{{experiment:remove-every-other-site}}

## Why a line never has a critical point

Follow the staircase for the chain. Start at $K=1$. The likeness goes $0.76,\ 0.58,\ 0.34,\ 0.11,\dots$ However cold you start, each step weakens the coupling. From far enough away the chain is always disordered.

Can you see this without the calculation? One wrong neighbor costs $2J$. In a chain of $N$ sites it can sit in about $N$ places, which is an entropy of $k_B\ln N$. The cost is fixed, and the reward grows with $N$. In a long chain the mistakes always win.

On a square lattice an island of $n$ sites has an edge that grows with its size. Now the cost grows too. Order has a chance.

**The reach.** Likeness after $r$ links is $(\tanh K)^r=e^{-r/\xi}$, so $\xi=-1/\ln\tanh K$. A step doubles the distance between remaining sites. The same reach is therefore *half as many* of the new sites. For $K=1$ it falls from $3.67$ to $1.84$ sites. Nothing physical changed. We only use a longer ruler.

This gives a definition of the critical point that needs no fluid at all:

> At a critical point the reach is infinite, and half of infinity is still infinite. The system does not change when you step back.

<details class="scientific-extension">
<summary>Mathematics: the constants are the free energy</summary>

Each removed site leaves a factor $C$. For $N$ sites the first step gives $(N/2)\ln C(K)$, the next $(N/4)\ln C(K')$, and so on:

$$
\frac{\ln Z}{N}=\frac12\ln C(K)+\frac14\ln C(K')+\frac18\ln C(K'')+\dots
$$

For $K=1$ the terms are $0.678,\ 0.261,\ 0.101,\ 0.044,\dots$ Their sum is $1.127$. The exact answer is $\ln(2\cosh K)=1.127$. So a step back loses no information about the free energy, if you keep the constants. We calculated a partition function by never doing more than one small sum at a time.

</details>

## The square refuses

Try the same on a square lattice. Remove every other site, as on a chessboard. Each removed site had *four* neighbors, and the sum is $2\cosh[K(a+b+c+d)]$. It cannot be written with a coupling between nearest neighbors. New couplings appear, between diagonal neighbors and among all four sites together. The next step creates still more.

This is not a failure of skill. It says that "nearest neighbors only" was a convenient choice, and not a property that survives a change of distance. A fluid is a point in a space of *many* couplings, and each step moves it.

We have two ways to go on: guess, or let a computer keep all couplings for us.

**The guess.** Move half of the bonds sideways until each remaining line has double strength. Then remove sites along a line as before:

$$
K'=\tfrac12\ln\cosh 4K .
$$

Alexander Migdal and Leo Kadanoff used this recipe. Set the experiment to the square lattice. Now there is a coupling that does not change, $K^*=0.305$. Start a little below it, and the system forgets its order. Start a little above, and order becomes perfect. A phase transition has appeared from a one-line formula. The exact value, found by Lars Onsager's theory, is $0.441$. So the guess has the right story and a poor number.

## The number that all of them share

Look at the staircase close to the fixed point. A small distance $K-K^*$ grows at each step by the slope of the curve, here $\lambda=1.68$. After $n$ steps it is $\lambda^n$ times as large.

Use this for the reach. Let $t$ be the distance from the critical temperature. Step back until the distance has grown to about one. This takes $n=\ln(1/t)/\ln\lambda$ steps. At that point the system is ordinary, with a reach of about one site. Each step was a factor $b$ in length. So the reach in the original system is

$$
\xi\approx b^{\,n}=t^{-\nu},\qquad \boxed{\nu=\frac{\ln b}{\ln\lambda}} .
$$

A power law came out, although we never put one in. The exponent depends only on the slope at the fixed point. It does not matter where the journey began. **This is why different fluids share an exponent: they pass by the same fixed point.** The critical temperature depends on the starting place, so it is different for each.

For the guess, $\nu=\ln2/\ln1.68=1.34$. The exact value for the flat lattice is $1$.

## Calculate a critical exponent yourself

Now let the computer keep all couplings. We never need to know them. Replace each block of $3\times3$ sites by its majority, as [you did by eye](near-the-critical-point.html#why-do-different-substances-agree), and measure how strongly the picture after a step responds to a small change at the start. This is Kenneth Wilson's and Robert Swendsen's idea of a renormalization by simulation. We made such simulations for this book, with $243\times243$ sites.

We need two growth factors. One is for a small change of temperature, $\lambda_t$. The other is for a small push that favors filled sites, $\lambda_h$. In a fluid that is a change in chemical potential.

**What do you expect for $\lambda_h$?** The push acts on each of the nine sites. If all nine always agreed, the block would feel nine times the push. Some disagree, so it should be a little less than $9$.

| Two-dimensional fluid | $\lambda_t$ | $\lambda_h$ | $\beta$ from both |
|---|---:|---:|---:|
| Four neighbors | $3.03\pm0.05$ | $7.90\pm0.04$ | $0.117\pm0.004$ |
| Eight neighbors | $3.00\pm0.09$ | $7.81\pm0.06$ | $0.129\pm0.007$ |
| A third kind of site | $2.85\pm0.07$ | $7.89\pm0.05$ | $0.126\pm0.006$ |
| Exact | $3$ | $7.845$ | $0.125$ |

The last column is the exponent of the density gap. It follows from one more thought. In each step the average site keeps only the share $\lambda_h/9$ of its preference, because blocks contain some disagreement. After $n$ steps near the critical point the gap at the start is $(\lambda_h/9)^n$ times an ordinary number. Insert $n$ from above:

$$
\frac{\rho_{\rm liq}-\rho_{\rm vap}}{2\rho_c}\propto t^{\,\beta},\qquad\boxed{\beta=\frac{\ln(b^d/\lambda_h)}{\ln\lambda_t}} .
$$

Here $d$ is the number of dimensions of space, and $b^d$ is the number of sites in a block.

**And a real fluid?** It lives in three dimensions. We repeated the simulation with cubes of $27$ sites, $81$ on each side.

| Steps back | $\lambda_t$ | $\lambda_h$ | $\beta$ |
|---:|---:|---:|---:|
| $1$ | $6.81$ | $16.6$ | $0.253$ |
| $2$ | $5.87$ | $15.7$ | $0.305$ |
| $3$ | $5.73\pm0.07$ | $15.5\pm0.1$ | $0.319\pm0.005$ |

The first step still carries the memory of the lattice. The values settle as it fades. The uncertainty in the table is only that of the sampling, and a fourth step on a larger lattice might move the number a little more.

The square root of the average theories, $\beta=\tfrac12$, is far away. The best simulations give [$0.3263$](https://arxiv.org/pdf/1806.03558), and [measurements on fluids](https://aip.brightspotcdn.com/PTO.v30.i12.42_1.online.pdf) give $0.32$ to $0.33$. Nothing about xenon or carbon dioxide went into this number, except that they live in three dimensions and that their density can be high or low.

## Who had the idea?

In 1966 [Leo Kadanoff](https://ar5iv.labs.arxiv.org/html/1609.02719) replaced the sites within a block by one block variable and explained why exponents are related to each other. He could not calculate them, because he had no way to find the new couplings. Kenneth Wilson built on this picture in 1971. He accepted that all couplings appear, and he followed the flow in their whole space. He received the [Nobel Prize in 1982](https://nobelprize.org/prizes/physics/1982/press-release).

Notice what the obstacle was. Everybody tried to *solve* the problem of many scales. The step forward was to ask only how the problem *changes* from one scale to the next.

## Worked example: how close is close?

You measure a density gap in a fluid at $1$ percent below $T_c$. Its molecules have a size of $0.4\,\mathrm{nm}$. How large are the regions that agree? How close must you come before they scatter visible light strongly?

1. **Reason.** The reach grows as $\xi\approx\xi_0t^{-\nu}$, and far from the critical point it is about one molecule.
2. **Number.** In three dimensions $\nu=0.63$. At $t=0.01$ the factor is $0.01^{-0.63}=18$. The regions are roughly $7\,\mathrm{nm}$ wide.
3. **Light.** Its wavelength is about $500\,\mathrm{nm}$, a factor of $1250$. Then $t=1250^{-1/0.63}=1.2\times10^{-5}$.
4. **Judge.** At $304\,\mathrm K$ this is $4\,\mathrm{mK}$. Scattering is noticeable much earlier, since regions much smaller than the wavelength already scatter. The size $\xi_0$ is only an estimate, but an error of a factor of two would not change the picture.

## Work with an AI

**Hand over.** Ask for a short program that simulates a flat lattice fluid, replaces blocks of $3\times3$ sites by their majority, and prints the likeness of neighbors after each step.

**A known case first.** At infinite temperature, $K=0$, the likeness must be zero before and after each step. At very low temperature it must be one. Write down a third case that you trust: at the critical temperature the starting likeness of the square lattice is $1/\sqrt2=0.707$.

**What can these tests not notice?** Near the critical point a program that changes one site at a time needs an enormous number of steps to forget its start. All three tests can pass while the pictures are still not typical. Ask the AI how it would show you that the start is forgotten.

**Close everything.** Then explain: what would the likeness after three steps be if you had set the temperature $2$ percent too high? Compare with the experiment above.

## Right for the wrong reason?

**You see:** three different fluids look the same after a few steps.

**A rival:** any averaging makes pictures look alike. Majority voting washes out all differences, and the agreement means nothing.

This rival is partly right. Far from the critical point all fluids do become alike, because the picture becomes completely uniform or completely random. So agreement alone is not evidence. Look for something that washing-out cannot do. First, at the critical temperature the likeness settles at a value between the two trivial ones. Second, it no longer changes: start with $81$ sites on a side and take two steps, or start with $243$ and take three. Both leave a picture of $9\times9$ sites, and the likeness is $0.762$ and $0.764$. Third, the growth factors agree with exact results that came from elsewhere.

## What this picture leaves out

- **The rule is a choice.** Majority of nine is one of many ways to step back. The fixed point depends on the rule, and the exponents do not. With a poor rule they are only reached slowly. In three dimensions the majority rule is known to [converge slowly](https://ar5iv.arxiv.org/html/1703.02430), which is why our values still drift from step to step.
- **What it cannot tell.** The critical temperature, the pressure, and the density of a fluid need the molecules. Use [SAFT](assembling-saft.html) for them, and correct it near the critical point.
- **Other classes.** The number of dimensions and the nature of the ordered quantity decide the class. A direction in space instead of a high or low density gives other exponents.

## Where to go from here

The idea reaches far beyond critical points. A long polymer chain looks like itself from many distances, and its size follows a power of its length for the same reason. In turbulence, in the masses of particles, and in the growth of surfaces people ask the same question: *what happens to my description when I change the scale?*

A narrow pore gives the opposite situation. There the walls stop the regions from growing. That is one way to understand why [a fluid in a pore](condensation-in-a-pore.html#a-pore-that-remembers) loses its critical point, or finds it at a lower temperature.

## Test your intuition

Answer each question in words before opening the reply.

**You step back from a fluid at $1.02\,T_c$, and later from the same fluid at $1.0002\,T_c$. How do the two journeys differ?**

<details><summary>Compare your reasoning</summary>

Both end in disorder. The second stays near the fixed point much longer. With a growth of $3$ per step in two dimensions, the factor of $100$ in distance costs about four more steps.

</details>

**Why is $K^*$ different for four and for eight neighbors, while $\lambda_t$ is the same?**

<details><summary>Compare your reasoning</summary>

$K^*$ tells where in the space of couplings a particular fluid must start in order to flow to the fixed point. $\lambda_t$ is a property of the fixed point itself, which both share.

</details>

**In the chain, which coupling is a fixed point, and is it a critical point?**

<details><summary>Compare your reasoning</summary>

$K=0$ stays zero, and $K=\infty$ stays infinite. The second corresponds to zero temperature. There the reach is infinite, so the chain behaves as if its critical point were at absolute zero.

</details>

**A friend says that universality makes molecular models unnecessary. What do you answer?**

<details><summary>Compare your reasoning</summary>

It says which *few* numbers do not need the molecules. Everything an engineer usually asks for, such as a boiling pressure or a liquid density, is among the details that stepping back erases.

</details>
