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

## 1. From incomplete information to maximum entropy

We previously [derived the canonical distribution](finite-reservoir-and-canonical-ensemble.html#11-the-canonical-distribution-and-partition-function) by embedding a system in a much larger isolated composite system. Can we recover the same distribution from a different question: given a specified mean energy, which statistical description is consistent with our knowledge without assigning additional unsupported constraints?

Take four distinguishable microscopic states with energies $E_i=i\epsilon$, $i=0,1,2,3$, and prescribe $U=\epsilon$. Normalization and mean energy give

$$
p_0+p_1+p_2+p_3=1,\qquad p_1+2p_2+3p_3=1.
$$

These equations do not uniquely determine the distribution. Examples are $(0,1,0,0)$, $(1/2,0,1/2,0)$, $(2/3,0,0,1/3)$, and $(0.4,0.3,0.2,0.1)$. All have the same mean energy but different uncertainties and fluctuations. In particular, specifying a mean energy does not mean every realization has that energy.

Eliminate two probabilities:

$$
p_0=p_2+2p_3,\qquad p_1=1-2p_2-3p_3.
$$

The admissible region is the triangle $p_2\ge0$, $p_3\ge0$, $2p_2+3p_3\le1$. Every point corresponds to an entire probability distribution, not a microscopic configuration. This makes the optimization physically and geometrically interpretable (see the [constrained probability landscape](../lab/constrained-probability-landscape.html)).

{{experiment:constrained-probability-landscape}}

Recall our [replica-counting argument](gibbs-entropy-and-helmholtz-identity.html#17-generalizing-entropy-beyond-equal-probabilities): for $M$ distinguishable realizations with occupancies $m_i$, $W=M!/\prod_i m_i!$. With $p_i=m_i/M$, Stirling's approximation gives $\ln W=M H[p]+o(M)$ at fixed finite number of states, where

$$
H[p]=-\sum_i p_i\ln p_i,\qquad S[p]=k_B H[p].
$$

If replica arrangements are assigned equal reference weight and restricted to the prescribed mean energy, the empirical distribution with maximum entropy dominates in the large-replica limit. The logarithmic statement is preferable to writing $W\approx e^{MH}$ as an ordinary relative-error approximation, because subexponential factors can remain important at finite size.

This motivates maximum entropy as an inference principle relative to a specified reference measure. It does not prove that an arbitrary real physical system equilibrates or follows the inferred distribution. The physical reservoir derivation remains the justification for the canonical ensemble in the appropriate physical setting. Keep inference and actual dynamics distinct.

## 2. Constrained maximization and conjugate variables

Maximize $H[p]$ subject to normalization and $\sum_i p_i E_i=U$. Define

$$
\mathcal L=-\sum_i p_i\ln p_i-\alpha(\sum_i p_i-1)-\lambda(\sum_i p_i E_i-U).
$$

A Lagrange multiplier allows the constrained stationary point to be found through an unconstrained derivative of the auxiliary function. At an interior solution,

$$
0=-\ln p_i-1-\alpha-\lambda E_i.
$$

Thus $p_i=e^{-1-\alpha}e^{-\lambda E_i}$. Normalizing gives

$$
p_i=\frac{e^{-\lambda E_i}}{Z(\lambda)},\qquad Z(\lambda)=\sum_i e^{-\lambda E_i}.
$$

The multiplier has units of inverse energy. We have recovered the form of the canonical distribution, but the physical meaning of the multiplier still requires interpretation.

Stationarity alone is insufficient. The Hessian of $S$ has elements $-k_B\delta_{ij}/p_i$. For an admissible nonzero direction $v$ satisfying $\sum_i v_i=\sum_i E_i v_i=0$,

$$
\left.\frac{d^2S[p+t v]}{dt^2}\right|_{t=0}=-k_B\sum_i\frac{v_i^2}{p_i}<0.
$$

Entropy is strictly concave on the probability simplex; the linear constraints define a convex feasible set. The interior stationary solution is therefore the unique global maximum. For a finite nonconstant spectrum and a mean strictly between its extreme energies, a finite multiplier exists and the distribution has positive weights. At extreme means only the corresponding extremal energy states can be populated; the maximum is uniform within that degenerate level. If every energy is identical, the energy constraint supplies no independent information and the multiplier is not identifiable.

Along the family of optimized distributions,

$$
U=-\partial_\lambda\ln Z,\qquad S_{\max}/k_B=\ln Z+\lambda U.
$$

Differentiate with respect to $U$ (with the spectrum fixed):

$$
\frac{1}{k_B}\frac{dS_{\max}}{dU}=(-U+U)\frac{d\lambda}{dU}+\lambda=\lambda.
$$

Comparing to the physical canonical distribution for a reservoir at inverse temperature $\beta=1/(k_BT)$ identifies $\lambda=\beta$. The mean-energy constraint multiplier is conjugate to energy, and the entropy slope of the optimized distribution is that multiplier. This optimized entropy slope can differ from the finite microcanonical slope. See the discussion of [local and global ensemble predictions](size-and-ensemble-limits.html#local-equivalence-and-global-differences).

Since $dU/d\lambda=-\operatorname{Var}(E)<0$ for a nonconstant finite spectrum at finite multiplier, the inverse problem of finding the multiplier given $U$ is well behaved in the interior. At $\lambda=0$, $U$ is the arithmetic mean of the microscopic state energies, counting degenerate states separately. It need not be halfway between the lowest and highest energies. Above this mean the multiplier is negative; below it positive. The [mean-energy and inverse-temperature lab](../lab/mean-energy-and-inverse-temperature.html) demonstrates this inverse problem.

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

If additional observables have specified means $a_r=\sum_i p_i A_r(i)$, the same derivation with one multiplier per independent constraint yields

$$
p_i=Z^{-1}\exp[-\sum_r\lambda_r A_r(i)],\qquad Z=\sum_i\exp[-\sum_r\lambda_r A_r(i)].
$$

For fixed microscopic observables and reference measure, differentiation gives

$$
\partial_{\lambda_r}\ln Z=-\langle A_r\rangle,
$$
$$
\partial_{\lambda_s}\partial_{\lambda_r}\ln Z=\langle A_r A_s\rangle-\langle A_r\rangle\langle A_s\rangle.
$$

The Hessian is a covariance matrix, hence positive semidefinite: the quadratic form for any vector $v$ equals the variance of $\sum_r v_r A_r$. Redundant constraints can produce nonunique multipliers even if the maximizing probability distribution is unique. This result anticipates particle exchange and coupled response properties. The mathematical constraints need physical justification before being interpreted as thermodynamic control variables.

<details class="scientific-extension">
<summary>Optional: gaps and curvatures with several constraints</summary>

The exact gap extends to several matched mean constraints because the average of each multiplier term cancels in the comparison. For minimization relative to a positive reference $r$ on the allowed support, the analogous gap is $D(p\Vert r)-D(q\Vert r)=D(p\Vert q)$, with $q$ the interior constrained minimizer. If the covariance matrix $C$ of the constrained observables is nonsingular, the response $\partial a_r/\partial\lambda_s=-C_{rs}$ can be inverted. The Hessian of $S_{\max}$ in mean coordinates is then $-k_BC^{-1}$. Affine dependencies or redundant observables can make $C$ singular, so this inverse requires independent mean coordinates.

</details>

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
