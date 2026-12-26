<!-- Attraction as a perturbation | Place attraction on the hard-sphere skeleton, one careful correction at a time, and predict a critical point from a pair energy. -->
**Play first.** Hard balls are packed in a box. Now switch on a weak attraction. In which box will the balls move more to enjoy it: one that is nearly empty, or one that is nearly full? Guess, then compare the second correction [in a thin gas and in a liquid](../lab/liquid-state.html#attraction-on-a-skeleton).

## In plain words

What is the square root of 101? You do not need a calculator. The square root of 100 is 10, and 101 is only a little more. Correct a little: $10+\frac{1}{2\times10}=10.05$. The exact value is $10.0499$.

You have used one of the most successful ideas in physics. **Find a simple problem close to yours, solve it, and then correct the difference.** It works only if the simple problem is really close. Start from $\sqrt{81}=9$ instead, and the same correction gives $10.11$. That is worse, because you began too far away.

For a liquid, the simple neighbor is a fluid of hard spheres. Is it close enough? The last article says yes. Packing decides where the molecules stand, and attraction hardly moves them. So the first correction is easy: leave everybody in place and add up the attraction. The second asks how much the molecules gain if they may shift a little.

In a dense liquid they can hardly shift at all. So the first correction is already good, exactly where the older theories were worst.

## Put the attraction back gently

We know the free energy of hard spheres. We want the free energy of spheres that also attract. Since the attraction hardly changes where the molecules are, treat it as a small disturbance and ask what it does on average.

This is a method worth remembering: **solve a simple problem that has the right structure, and then correct it.**

## Try it on two arrangements

Suppose the balls had only two arrangements, and without attraction both were equally likely. The attraction lowers the energy of the first by $0.5\,k_BT$ and of the second by $1.5\,k_BT$. How much does the free energy fall?

**The exact answer.** Average the Boltzmann factors. $e^{0.5}=1.65$ and $e^{1.5}=4.48$, so the average is $3.07$. Its logarithm is $1.12$. The free energy falls by $1.12\,k_BT$.

**A lazy guess.** Just average the energies: $1.00\,k_BT$. This is already close, but a little too small. The guess forgets that the fluid now visits the better arrangement more often.

**A better guess.** The two energies lie $0.5$ above and below their average. Square this: $0.25$. Take half: $0.125$. Add it to the lazy guess, and you get $1.125$. The exact number is $1.120$.

That is the entire method: *the average, plus half of the squared spread*. Now make the spread larger, with energies of $0$ and $2\,k_BT$. The method gives $1.50$ and the exact answer is $1.43$. It works when the energies do not differ much. Real molecules have countless arrangements instead of two, and the steps are the same.

## The first correction: do not rearrange

Leave the spheres where they were, and add up the attraction $u_1(r)$ between them. The hard-sphere fluid has the pair distribution $g_{\rm HS}(r)$, so

$$
\frac{A_1}{N}=2\pi\rho\int_\sigma^\infty u_1(r)\,g_{\rm HS}(r)\,r^2\,dr .
$$

This is the energy equation of a liquid with the neighborhood of a different one. If we set $g_{\rm HS}=1$ we get $-a\rho$, the van der Waals attraction. The improvement is that attraction now acts on real shells of neighbors.

## The second correction: let them respond

Molecules do respond a little. Arrangements with lower energy become more likely. How much can the fluid gain by this? Only as much as its energy already fluctuates. A fluid whose energy never varies has no better arrangements to choose from.

The expansion says exactly this:

$$
\boxed{A=A_{\rm HS}+\langle U_1\rangle_{\rm HS}-\frac{\langle U_1^2\rangle_{\rm HS}-\langle U_1\rangle_{\rm HS}^2}{2k_BT}+\dots}
$$

The averages are taken in the hard-sphere fluid. The second correction is always negative, since responding can only lower the free energy.

<details class="scientific-extension">
<summary>Mathematics: deriving the expansion</summary>

Split the energy as $U=U_{\rm HS}+U_1$. The ratio of configurational integrals is an average over the hard-sphere fluid:

$$
e^{-(A-A_{\rm HS})/(k_BT)}=\frac{\int e^{-(U_{\rm HS}+U_1)/(k_BT)}}{\int e^{-U_{\rm HS}/(k_BT)}}=\left\langle e^{-U_1/(k_BT)}\right\rangle_{\rm HS}.
$$

This is exact. Robert Zwanzig used it in 1954 to treat gases at high temperature. Now expand the logarithm of the average with $\ln\langle e^{-x}\rangle=-\langle x\rangle+\tfrac12(\langle x^2\rangle-\langle x\rangle^2)-\dots$, where $x=U_1/(k_BT)$. The same expansion connected [energy fluctuations and heat capacity](partition-function-and-thermal-response.html).

Because the exponential curve bends upward, $\langle e^{-x}\rangle\ge e^{-\langle x\rangle}$. The first correction alone is therefore an upper bound on the true free energy.

</details>

**Why does this work so well in liquids?** The dense fluid has little freedom to rearrange. The second correction is only a few percent of the first. In a thin gas the opposite is true. There is room to gather, and the response matters. John Barker and Douglas Henderson turned this idea into a practical theory in 1967 by estimating the fluctuation from the compressibility of the hard-sphere fluid.

{{experiment:attraction-on-a-skeleton}}

## Worked example: a critical point from a pair energy

Take the square-well fluid of the experiment. Its molecules attract with energy $-\varepsilon$ when their centers are closer than $1.5\sigma$. Below which temperature can it form a liquid?

1. **Reason.** The boundary lies where $k_BT$ is comparable to the pair energy.
2. **Van der Waals.** The [earlier averages](from-crowding-and-attraction-to-an-equation-of-state.html) give $a=\tfrac{2\pi}{3}\varepsilon\sigma^3(1.5^3-1)$ and $b=\tfrac{2\pi}{3}\sigma^3$. The critical temperature is $k_BT_c=8a/(27b)=0.70\,\varepsilon$.
3. **Hard-sphere skeleton with the first correction.** $k_BT_c=1.41\,\varepsilon$. Most of the change comes from the room that van der Waals denied to the spheres.
4. **With the second correction.** $1.33\,\varepsilon$.
5. **Test.** Computer simulations of the same molecules give [$1.218\,\varepsilon$](https://ar5iv.labs.arxiv.org/html/1810.09816).

The remaining nine percent comes from large fluctuations near the critical point. No theory built on averages contains them. Away from the critical point the agreement is much better.

## Three ways to cut a molecule

Real molecules do not have hard cores. Somebody has to decide which part of the pair energy is skeleton and which part is correction.

| Choice | Skeleton | Idea |
|---|---|---|
| Barker and Henderson | Positive part of $u(r)$ | Cut where the energy changes sign |
| Weeks, Chandler, and Andersen | Repulsive force | Cut at the minimum, where the force changes sign |
| Square well | Hard sphere | Simple enough to calculate by hand |

The second choice puts all pushes in the skeleton and leaves an attraction that varies slowly. A slowly varying attraction moves molecules very little, so the first correction is almost enough. A soft core can be replaced with a hard one whose diameter shrinks a little when the fluid is hot, because fast molecules press deeper into each other. PC-SAFT uses this idea too.

## What we have built

We now have a free energy with two terms that can be computed from a pair energy:

$$
\frac{A^{\rm res}}{Nk_BT}=\underbrace{a_{\rm repulsion}}_{\text{hard spheres}}+\underbrace{a_{\rm attraction}}_{\text{corrections}} .
$$

It describes argon and methane, which are nearly round. Most chemicals are not round. The next article joins the spheres into chains.

## Right for the wrong reason?

**You see:** hard spheres plus an average attraction reproduce the pressure of a liquid.

**A rival:** the structure does not matter, and any smooth background would do.

Lower the density. At high density all neighborhoods are alike, and the average is good. In a thin gas the few molecules that are close to each other matter most, and the simple average fails there. A theory that is good for a liquid and poor for a gas tells you that it lives from crowding.

## Test your intuition

Answer each question in words before opening the reply.

**The first correction is an upper bound on the free energy. Does the first-order theory predict too much or too little cohesion?**

<details><summary>Compare your reasoning</summary>

At a given density it leaves out the extra lowering that comes from rearranging, so it predicts too little cohesion. This is most noticeable in the gas. The gas is then too eager to condense, and the critical temperature comes out too high.

</details>

**Would you expect perturbation theory to work for a fluid in which $\varepsilon=20\,k_BT$?**

<details><summary>Compare your reasoning</summary>

Not in this form. Such molecules stick together for a long time, and the structure is set by bonds instead of packing. The attraction is no longer a small disturbance. That is the case of sticky spots.

</details>

**What does this method have in common with solving a differential equation around a known solution?**

<details><summary>Compare your reasoning</summary>

Both start from a problem that can be solved and has the main features. The correction is then small, and each further term is smaller than the last.

</details>
