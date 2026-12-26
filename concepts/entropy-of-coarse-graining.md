<!-- Entropy under coarse-graining | Split what you do not know into questions, and find out which entropy grows when nothing is forgotten. -->
**Play first.** In the [entropy decomposition experiment](../lab/entropy-decomposition.html), compare a system that is spread over everything with one that is held in a single arrangement. Which part of the entropy changes?

## In plain words

I throw a die and hide it. You have six possibilities. I tell you: "It is even." Now you have three. I tell you the number, and you have one.

You can add up what you learned. The first answer cut six possibilities in half and was worth $\ln2$. The second picked one of three and was worth $\ln3$. Together they give $\ln2+\ln3=\ln6$, which is everything you did not know at the start. **What you do not know can be split into questions, and the pieces add up, in whatever order you ask.**

A thermometer or a pressure gauge asks only the first, coarse question. It never learns the fine details. The entropy of thermodynamics is mostly made of details that nobody asks for.

This raises a puzzle. The molecules themselves follow exact rules, and exact rules forget nothing. If you know the state now, you know it later. So how can entropy grow? Put a drop of ink in water and stir. After a while the water is evenly gray. Under a microscope there are still thin threads of ink and clear water between them. The *amount* of ink has not spread into the clear parts. It has only been drawn into threads finer than your eye can see. Entropy grew when you stopped looking closely.

## Split the entropy into two questions {#conditioning-on-a-macrostate}

Sort the microstates into groups $M$, such as "all states with three excitations on the left". Two questions describe any state: *in which group is it*, with probability $P_M$, and *which member of the group is it*? As with the die, the entropies add:

$$
\boxed{S=\underbrace{-k_B\sum_MP_M\ln P_M}_{\text{which group?}}+\underbrace{\sum_MP_M\,S_M}_{\text{which member, on average?}}}.
$$

$S_M$ is the entropy that remains when you already know the group. If all $\Omega_M$ members of a group are equally likely, then $S_M=k_B\ln\Omega_M$, the entropy we first met in Part I. This is an assumption about the preparation, and it can be wrong. If somebody has placed the system in one definite microstate, $S_M$ is zero, however large the group is.

<details class="scientific-extension"><summary>Derivation</summary>

Partition the microstates into disjoint macrostates $M$. Define $P_M=\sum_{i\in M}p_i$ and $p_{i|M}=p_i/P_M$ for each $P_M>0$. Thus $p_i=P_Mp_{i|M}$ and $\sum_{i\in M}p_{i|M}=1$. Expanding the logarithm of the product and summing first within each macrostate yields

$$
\begin{aligned}
S_{\mathrm{Gibbs}}
&=-k_B\sum_M\sum_{i\in M}P_Mp_{i|M}
       (\ln P_M+\ln p_{i|M})\\
&=-k_B\sum_M P_M\ln P_M+
       \sum_M P_M S_{\mathrm{conditional},M},\\
S_{\mathrm{conditional},M}
&=-k_B\sum_{i\in M}p_{i|M}\ln p_{i|M}.
\end{aligned}
$$

Terms of zero probability contribute zero. The first term measures uncertainty about the macrostate label. The second measures the average uncertainty remaining after that label is known. An observer who records only the macrostate has a distribution described by the first term.

Uniform conditional probabilities give $S_{\mathrm{conditional},M}=k_B\ln\Omega_M$, so

$$
S_{\mathrm{Gibbs}}=-k_B\sum_M P_M\ln P_M+
\sum_M P_M k_B\ln\Omega_M.
$$

Uniformity within each macrostate is an additional assumption. At fixed $P_M$, any nonuniform conditional distribution has conditional entropy no larger than the logarithmic count. One specified microstate can have zero conditional entropy even inside a macrostate whose multiplicity is large.

</details>

## Worked example: which entropy changed? {#allocation-entropy-and-full-shell-entropy}

Two bodies have six units each and share six excitations. Energy moves back and forth between them. The group is the number $k$ on the left side.

1. **Count.** The groups with $k=0,1,\dots,6$ contain $1, 36, 225, 400, 225, 36, 1$ states. Together there are 924.
2. **Everything known about equilibrium.** All 924 states are equally likely, so $S/k_B=\ln924=6.83$.
3. **Split it.** "Which $k$?" contributes $1.32$. "Which arrangement, given $k$?" contributes $5.51$ on average. The sum is $6.83$, as promised.
4. **Follow one history.** It begins with all six excitations on the left, a group with one member and entropy $\ln1=0$. Later it visits $k=3$, with $\ln400=5.99$. This number has grown, and it will fall and rise again. The $6.83$ has never moved.
5. **Judge.** Nobody has made a mistake. The two numbers answer different questions. One describes the group where the system is *now*. The other describes everything that can happen. When someone tells you that entropy increased, ask: the entropy of what?

{{experiment:entropy-decomposition}}

<details class="scientific-extension"><summary>The balance for any two bodies</summary>

For $k=n_A$, define $\Omega_k=\binom{N_A}{k}\binom{N_B}{n-k}$ and $\Omega_{\mathrm{shell}}=\binom{N_A+N_B}{n}$. Under uniform full-shell weights, $P_k=\Omega_k/\Omega_{\mathrm{shell}}$. Hence

$$
-k_B\sum_k P_k\ln P_k
=k_B\ln\Omega_{\mathrm{shell}}-\sum_k P_k k_B\ln\Omega_k.
$$

The uncertainty in the allocation exactly fills the difference between the shell entropy and the mean allocation entropy. With $N_A=N_B=n=6$, the shell count is 924. The balanced allocation has count 400 and either extreme has count 1. A trajectory that moves from $k=6$ to $k=3$ changes its instantaneous allocation entropy from zero to $k_B\ln400$. The fixed shell entropy is still $k_B\ln924$.

An ensemble uniform within one allocation has zero allocation uncertainty and Gibbs entropy $k_B\ln\Omega_k$. A preparation specifying one microstate of that same allocation has zero Gibbs entropy. All three preparations can give the same observed population. The population alone does not determine the ensemble.

{{experiment:entropy-decomposition}}

</details>

## If nothing is forgotten, why does entropy grow? {#deterministic-motion-stochastic-motion-and-coarse-graining}

**Exact rules keep the fine entropy.** Think of a deck of cards and a machine that always performs the same shuffle. Each order goes to exactly one new order. If you knew the order before, you know it after. The probabilities have been moved around, but their list of values is the same, and so is $-\sum p\ln p$. The exact laws of motion do the same with the states of a gas. This is the theorem of [Liouville](https://en.wikipedia.org/wiki/Liouville%27s_theorem_(Hamiltonian)).

There are two honest ways to see an increase.

**Look coarsely.** Put a grid over the states and record only the box. The threads of ink inside one box are averaged. This throws away information, and the entropy of the averaged description is larger or equal.

**Let chance act.** Real systems are pushed by surroundings that we do not follow. If each step contains a random choice, and the steps leave the uniform distribution unchanged, then each new probability is an average of old ones. Averaging makes a list of numbers more even, and it never makes it less even. So the entropy of the *probabilities* cannot fall.

It is convenient to measure how far the system still has to go. For $\Omega$ allowed states this distance is the [relative entropy](information-and-correlated-fluctuations.html#3-information-and-relative-entropy-a-focused-supporting-development) from the uniform distribution:

$$
\boxed{k_B\ln\Omega-S=k_B\,D(p\Vert q)\ge0}.
$$

With eight states and complete knowledge, you begin $k_B\ln8=2.08\,k_B$ below the top. Every random step can only bring you closer.

<details class="scientific-extension"><summary>Why averaging can only raise the entropy</summary>

An invertible deterministic evolution that preserves phase-space measure conserves fine-grained Gibbs entropy relative to that measure. A finite permutation illustrates why: it rearranges the same probabilities. Replacing the microscopic description with probabilities on cells is a different operation. Making the probabilities uniform inside each cell discards conditional structure.

On a finite accessible shell of $\Omega$ microstates, the equilibrium probabilities are $q_i=1/\Omega$. For a preparation with probabilities $p_i$ supported on that shell, the [relative entropy](information-and-correlated-fluctuations.html#3-information-and-relative-entropy-a-focused-supporting-development) gives the deficit from the shell entropy:

$$
D(p\Vert q)=\sum_i p_i\ln\frac{p_i}{q_i}=\ln\Omega+\sum_i p_i\ln p_i,\qquad
\boxed{S_{\mathrm{shell}}-S_{\mathrm{Gibbs}}=k_BD(p\Vert q)}.
$$

Terms with $p_i=0$ contribute zero. Applying $\ln y\le y-1$ to $y=q_i/p_i$ on the positive support of $p$ gives $D(p\Vert q)\ge 1-\sum_{i:p_i>0}q_i\ge0$, with equality only for $p=q$. The preparation changes the distribution of statistical weight while the shell count stays fixed. With eight accessible states, one specified microstate has zero Gibbs entropy and deficit $k_B\ln8$. Uniform equilibrium has zero deficit.

In a stochastic update, $p'_i=\sum_j K_{ij}p_j$, where $K_{ij}$ is the probability of moving from $j$ to $i$. The columns sum to one by probability conservation. In the lazy swap model, the uniform distribution is stationary, so the rows also sum to one. Concavity of $f(u)=-u\ln u$ then gives

$$
f(p'_i)\ge\sum_j K_{ij}f(p_j).
$$

Summing over $i$ and using the column sums gives $S_{\mathrm{Gibbs}}(p')\ge S_{\mathrm{Gibbs}}(p)$. Equivalently, the entropy deficit cannot increase. This is a special case of relative entropy contraction under stochastic maps. Equality can hold away from equilibrium, as with a permutation of the microstates. Convergence of the lazy swap model follows separately from irreducibility and aperiodicity on the finite accessible shell. The instantaneous allocation entropy can rise or fall along a single trajectory. The [shell entropy comparison](entropy-and-statistical-irreversibility.html#4-three-entropy-descriptions-during-energy-exchange) and the [Gibbs entropy construction](gibbs-entropy-and-helmholtz-identity.html#17-generalizing-entropy-beyond-equal-probabilities) concern different descriptions of the same model.

</details>

## What we have, and what is missing

Entropy belongs to a system *together with a description*. This does not make it a matter of taste. Once you say which quantities you control and measure, the number is fixed, and calorimeters agree on it. The next question is a dangerous one: what if somebody could see the fine threads and use them? That is [the demon](the-demon-and-the-price-of-forgetting.html).

## Right for the wrong reason?

**You see:** a dye spreads in a thick, slow liquid until the color is uniform.

**Your explanation:** it has mixed, down to the molecules.

**A rival:** it has only been stretched into threads that are too fine to see. The information is still there.

**What would decide?** Turn the stirrer backward. If the dye has truly mixed, nothing returns. If it was only stretched, the drop comes back. In thick syrup [it really does](https://sciencedemonstrations.fas.harvard.edu/presentations/mixing-and-unmixing), and the demonstration looks like a film running backward. Wait longer before you reverse, and diffusion blurs the threads. The returning drop is then less sharp.

## Test your intuition

**I tell you the result of a die in two steps: first "high" or "low", then the number. Did you learn more than if I had told you at once?**

<details><summary>Compare your reasoning</summary>

No. It is $\ln2+\ln3$, and $\ln6$ at once. The order of the questions does not change the sum.

</details>

**Two systems have the same number of excitations on the left. Must they have the same entropy?**

<details><summary>Compare your reasoning</summary>

No. One may be spread over all the arrangements with that number, and the other may have been placed in a single one. The population is the same, but the preparations are different.

</details>

**A computer simulates a gas with exact, reversible rules. The gas fills the box, and a plot shows that the entropy grows. Is the program wrong?**

<details><summary>Compare your reasoning</summary>

No. The plot shows a coarse entropy, calculated from the numbers of molecules in cells. The fine entropy of the exact motion is constant. If you reverse all velocities, and the computer makes no rounding errors, the gas returns to its corner.

</details>
