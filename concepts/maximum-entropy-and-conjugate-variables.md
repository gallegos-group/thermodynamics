<!-- Maximum entropy and conjugate variables | Find the probability distribution that maximizes entropy at specified mean energy, and interpret the multiplier. -->
**Play first.** If you have not done it yet, find the answer of this article with your hands first. [Bend a distribution](playing-with-probability.html#bend-it) with a known average and look at the shape on top of the entropy hill. Then come back. Here we prove that the shape is always there, that it is the only one, and what its steepness means.

## In plain words

Somebody throws a die many times and tells you only the average: 4.5 instead of 3.5. How often did a six appear? You cannot know. But some answers would be strange. "Only fours and fives, never anything else" fits the average, but why would you believe it? You would be inventing facts.

The honest answer spreads the probability as widely as the average allows. For this die it is

| Face | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Probability | 0.054 | 0.079 | 0.114 | 0.165 | 0.240 | 0.347 |

Divide each number by the one before it. You always get about $1.45$. A fixed factor for each step is an exponential. It is the Boltzmann distribution again, and this time there was no bath, no energy, and no physics. There was only an average and the wish not to invent anything.

**So two different roads lead to the same formula.** On the first road a real bath exchanges real energy. On the second we describe what we know, honestly. In the example below, with four states and a mean energy of $\epsilon$, the flattest honest answer is about $(0.42,\,0.28,\,0.18,\,0.12)$. Keep it in mind while you move the point in the experiment.

## Too few facts {#1-from-incomplete-information-to-maximum-entropy}

We derived $e^{-\beta E}$ by counting the states of a bath. Now forget the bath. Suppose that a system has four states with the energies $0$, $1$, $2$, and $3$, in units of $\epsilon$, and that you are told one fact: the average energy is $1$. What are the probabilities?

Two equations are available, for four unknowns:

$$
p_0+p_1+p_2+p_3=1,\qquad p_1+2p_2+3p_3=1 .
$$

Many answers fit.

| $p_0$ | $p_1$ | $p_2$ | $p_3$ | What it claims | $S/k_B$ |
|---:|---:|---:|---:|---|---:|
| $0$ | $1$ | $0$ | $0$ | the energy is always exactly $1$ | $0$ |
| $\tfrac23$ | $0$ | $0$ | $\tfrac13$ | states 1 and 2 never occur | $0.64$ |
| $\tfrac12$ | $0$ | $\tfrac12$ | $0$ | states 1 and 3 never occur | $0.69$ |
| $0.4$ | $0.3$ | $0.2$ | $0.1$ | nothing special | $1.28$ |

The first three make strong claims that nobody told us. The entropy exposes them. It measures how much a distribution leaves open. So the honest choice is the one with the **largest entropy that still agrees with the facts**. Whatever you choose beyond that is invented.

All distributions that fit form a triangle, since two numbers are free. Over this triangle stands the entropy like a hill, and we look for the top.

{{experiment:constrained-probability-landscape}}

There is also a counting reason. In the last article we handed out states to many copies. Among all ways of doing this with the right average, the overwhelming majority has nearly the same shares: those with the largest entropy. The honest guess is also the most common outcome.

## Find the top of the hill {#2-constrained-maximization-and-conjugate-variables}

At the top, no small allowed shift improves the entropy. Which shifts are allowed? They must keep the sum and the average. For example, take a little from state 1 and give half of it to state 0 and half to state 2. The average stays the same.

How does the entropy change when a state gets a little more probability $\delta p_i$? The derivative of $-p\ln p$ is $-\ln p-1$. The ones cancel, because what one state gains the others lose. So at the top

$$
\ln p_1=\tfrac12\left(\ln p_0+\ln p_2\right).
$$

**The logarithm of the middle state is the average of its neighbors' logarithms.** The same holds for every three neighbors. This is only possible if the logarithms lie on a straight line:

$$
\boxed{\ln p_i=\text{constant}-\lambda E_i\qquad\Rightarrow\qquad p_i=\frac{e^{-\lambda E_i}}{Z}}.
$$

The exponential is back, and no bath was in sight. For arbitrary energies one uses the method of Lagrange multipliers, which gives the same result.

<details class="scientific-extension">
<summary>Mathematics: the same result with Lagrange multipliers, and why it is the only top</summary>

Maximize $-\sum_ip_i\ln p_i$ with the two conditions. Add each condition with its own multiplier:

$$
\mathcal L=-\sum_ip_i\ln p_i-\alpha\Big(\sum_ip_i-1\Big)-\lambda\Big(\sum_ip_iE_i-U\Big).
$$

Setting the derivative with respect to $p_i$ to zero gives $-\ln p_i-1-\alpha-\lambda E_i=0$, which is the boxed form. The constant follows from normalization.

Is it a maximum, and the only one? Along any allowed direction $v$ the second derivative of the entropy is $-k_B\sum_iv_i^2/p_i$. This is negative everywhere. The hill has a single top and no valleys. The solution exists with a finite $\lambda$ whenever the given average lies strictly between the lowest and the highest energy.

</details>

### What is the steepness? {#what-is-the-steepness}

The number $\lambda$ says how fast the probabilities fall. It must be chosen so that the average comes out right. A small average needs a steep fall.

Compare with the bath. The formula is the same, and so $\lambda=\beta=1/(k_BT)$ if the system touches one. There is also a direct way to see it. Ask how much the top of the hill rises when we allow a little more energy:

$$
\boxed{\frac{1}{k_B}\frac{dS_{\max}}{dU}=\lambda}.
$$

This is the slope of entropy against energy, our definition of temperature. **The multiplier is the price of the constraint.** Energy and $\beta$ belong together like a good and its price. Such pairs are called **conjugate variables**, and we will meet more of them: volume and pressure, number of molecules and chemical potential.

{{experiment:mean-energy-and-inverse-temperature}}

<details class="scientific-extension">
<summary>Optional: how far is a guess from the best one?</summary>

The optimality gap can also be measured exactly. Let $q_i=e^{-\lambda E_i}/Z$ be the interior maximizer and $p$ any normalized trial distribution with the same mean $U$. Then

$$
D(p\Vert q)=-H[p]+\lambda U+\ln Z=H[q]-H[p].
$$

The entropy deficit is $k_BD(p\Vert q)$ for every feasible trial, including trials on the boundary of the feasible set. Its nonnegativity and equality condition give a global proof of optimality. In the constrained probability landscape the gap and relative entropy compare two distributions at the same mean energy.

For a nonconstant finite spectrum and an interior mean, differentiate the optimized entropy slope using $dU/d\lambda=-\operatorname{Var}_q(E)$:

$$
\frac{d^2S_{\max}}{dU^2}=-\frac{k_B}{\operatorname{Var}_q(E)}.
$$

This is the curvature of the optimized canonical entropy as a function of its mean energy. The [thermal stability calculation](thermal-equilibrium-and-temperature.html#8-what-does-hotter-mean-thermal-equilibrium-and-stability) instead starts with smooth shell entropies, whose curvatures can differ from this result for finite systems.

</details>

### Several constraints

What if you know more than one average, say of $A_1$ and $A_2$? Each fact gets its own multiplier:

$$
p_i=\frac{e^{-\lambda_1A_1(i)-\lambda_2A_2(i)}}{Z}.
$$

The machine works as before. The first derivatives of $\ln Z$ give the averages, and the second derivatives give the scatter and the *common* scatter of two quantities:

$$
\frac{\partial\ln Z}{\partial\lambda_r}=-\langle A_r\rangle,\qquad
\frac{\partial^2\ln Z}{\partial\lambda_r\,\partial\lambda_s}=\operatorname{Cov}(A_r,A_s).
$$

When matter can enter and leave a system, energy and the number of molecules both vary. Then we will need exactly this.

<details class="scientific-extension">
<summary>Optional: gaps and curvatures with several constraints</summary>

The exact gap extends to several matched mean constraints because the average of each multiplier term cancels in the comparison. For minimization relative to a positive reference $r$ on the allowed support, the analogous gap is $D(p\Vert r)-D(q\Vert r)=D(p\Vert q)$, with $q$ the interior constrained minimizer. If the covariance matrix $C$ of the constrained observables is nonsingular, the response $\partial a_r/\partial\lambda_s=-C_{rs}$ can be inverted. The Hessian of $S_{\max}$ in mean coordinates is then $-k_BC^{-1}$. Affine dependencies or redundant observables can make $C$ singular, so this inverse requires independent mean coordinates.

</details>

## Worked example: solve it with pencil and paper

Four states with energies $0,1,2,3$ and the average $1$. Find the best distribution.

1. **Reason.** With equal probabilities the average would be $1.5$. We need less, so the probabilities must fall.
2. **One unknown.** Let each state be $r$ times as likely as the one below. The probabilities are proportional to $1,r,r^2,r^3$.
3. **Use the average.** $r+2r^2+3r^3=1\times(1+r+r^2+r^3)$. Most terms cancel, and $r^2+2r^3=1$ remains.
4. **Solve by trying.** $r=0.6$ gives $0.79$. $r=0.7$ gives $1.18$. $r=0.657$ gives $1.00$.
5. **Result.** The weights $1$, $0.657$, $0.432$, $0.284$ add up to $2.37$. The probabilities are $0.42$, $0.28$, $0.18$, $0.12$. The entropy is $1.28\,k_B$, a little higher than for our "nothing special" guess, which was already close.
6. **Interpret.** $\lambda=\ln(1/0.657)=0.42$ in units of $1/\epsilon$. If the system is in a bath, $k_BT=2.4\,\epsilon$. We have found a temperature from an average.

## What the method can and cannot do

Maximum entropy tells you what to *expect* from what you know. It does not force nature to agree. A gas behind a closed valve does not care that a more even distribution exists. If the prediction fails, the most likely reason is a fact that you did not know. In this way Edwin Jaynes, who proposed this view in 1957, turned failure into a tool. The bath argument, in contrast, gives a physical reason. It is good to have both.

## What we have, and what is missing

The exponential is the most honest distribution for a known average, and its steepness is the price of energy. So far we assumed independent parts. What does entropy say when parts know about each other?

## Right for the wrong reason?

**You see:** the measured populations of some molecules fall exponentially with energy.

**Your explanation:** the molecules are in equilibrium with their surroundings.

**A rival:** the molecules have shared energy only among themselves. They have their own exponential, with a multiplier that has nothing to do with the walls. This happens in discharge lamps, where the electrons can be far hotter than the gas.

**What would decide?** Compare the multiplier with another thermometer. If the vibrations, the rotations, and the wall all report the same $\beta$, equilibrium is a good explanation. If each reports its own, you have several crowds that hardly talk to each other.

## Test your intuition

**You know nothing about a system except that it has six states. What should you guess?**

<details><summary>Compare your reasoning</summary>

One sixth for each. Any other choice would claim knowledge that you do not have.

</details>

**Your honest guess fails when you compare it with measurements. Was the method wrong?**

<details><summary>Compare your reasoning</summary>

Rather, something is missing. The system obeys another constraint that you did not know about. A failed maximum-entropy prediction is a discovery, because it tells you that there is more to find.

</details>

**What does a steep exponential say about the mean energy, compared with a flat one?**

<details><summary>Compare your reasoning</summary>

Steep means a large multiplier, a low mean energy, and a cold system. Flat means that the mean is just the average of all levels, which corresponds to an infinite temperature.

</details>
