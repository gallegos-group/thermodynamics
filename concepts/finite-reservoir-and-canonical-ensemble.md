<!-- Finite reservoirs and the canonical ensemble | Count the environment, derive canonical weights, and compare exact predictions with Metropolis sampling. -->
**Play first.** One small unit touches a huge bath. Every arrangement of the whole is equally likely. So is the unit equally likely to have low and high energy? Guess the shape of the answer, then let the bath grow in the [first experiment](../lab/finite-environment.html). You may recognize the shape from [Playing with probability](playing-with-probability.html#why-an-exponential).

## In plain words

A small unit sits in a huge warm bath. To rise by one step it must take one portion from the bath. The unit does not care. The *bath* does.

Take a bath of 1000 units with 100 portions of energy. If it gives away one portion, its number of arrangements shrinks by the factor $100/901=0.111$. If it gives away a second one, the factor is $99/902=0.110$. The bath is so large that it hardly notices the difference. Each portion costs *the same factor* again.

A fixed factor for each step is a geometric series: $1,\ 0.11,\ 0.11^2,\ 0.11^3\dots$ Written with energy it is $e^{-E/k_BT}$. That is the Boltzmann factor, and you have just derived it.

**So why are high states rare?** The small unit is not lazy, and it does not prefer to be low. A high state is rare because the energy would have to come from the bath, and the bath has far more ways to use it.

**Learn one number by heart.** At room temperature $k_BT$ is about $0.026$ eV, or $2.5$ kJ/mol. A state that lies one $k_BT$ higher is 37% as likely. At ten $k_BT$ it is one in 22,000. Compare any energy with $k_BT$ first, and you know whether molecules can afford it.

## 9. Making one system progressively larger

Return to a system A exchanging energy with B. We may wish to study A without describing all of B. If A stays fixed and B grows, an energy exchange substantial for A can be negligible relative to B. A thermal reservoir is an environment whose inverse temperature changes negligibly over the relevant system energy exchanges. Weak coupling is essential to treating energy as additive. Merely being large is not enough near singular points or if the system's exchange range grows too rapidly.

For identical two-state gaps the finite-system answer is exact:

$$
P(n_A)=\frac{\binom{N_A}{n_A}\binom{N_B}{n-n_A}}{\binom{N_A+N_B}{n}}.
$$

Let $x=n/(N_A+N_B)$, hold $N_A$ fixed and increase $N_B$ with x approaching a fixed interior value. The mean and variance are

$$
\langle E_A\rangle=N_A\epsilon x,
$$

$$
\operatorname{Var}(E_A)=\epsilon^2N_Ax(1-x)\frac{N_B}{N_A+N_B-1}.
$$

In the limit the finite population correction tends to one, giving the independent binomial variance. Indeed, any specified pattern in A with k excitations has probability $(n)_k(N-n)_{N_A-k}/(N)_{N_A}$, where $N=N_A+N_B$ and $(m)_j=m(m-1)\cdots(m-j+1)$. With fixed $N_A$ this tends to $x^k(1-x)^{N_A-k}$. Summing over patterns gives the binomial distribution. This provides an exact finite-to-infinite bridge, independent of a Taylor expansion. The [finite-environment lab](../lab/finite-environment.html) compares the hypergeometric and binomial distributions at the actual rounded total fraction. The mean at fixed x is unchanged; fluctuations increase as the environment's finite energy constraint weakens (for $N_A>1$ and interior x). There is no contradiction between greater fluctuations in A and a more nearly constant environment.

<details class="scientific-extension">
<summary>Optional: how good is the Gaussian estimate?</summary>

For identical independent two-state units at a common interior fraction $x$, the smooth branch gives $k_BT^2C_j=N_j\epsilon^2x(1-x)$ at finite nonzero $T$. Applying the [thermal stability and fluctuation argument](thermal-equilibrium-and-temperature.html#8-what-does-hotter-mean-thermal-equilibrium-and-stability) gives

$$
\operatorname{Var}(E_A)\simeq \epsilon^2N_Ax(1-x)\frac{N_B}{N_A+N_B}.
$$

The same result at $\beta=0$ follows directly from the smooth entropy curvature. The Gaussian variance divided by the exact hypergeometric variance is $(N_A+N_B-1)/(N_A+N_B)$ for interior populations. This ratio measures the finite-size correction to the variance. Gaussian accuracy for the whole distribution still requires concentration, fine energy spacing relative to the width, and separation from the endpoints. For positive heat capacities the Gaussian variance relative to the canonical variance is $r/(1+r)$, where $r=C_B/C_A$. The experiment compares all three variances at the actual rounded fraction.

</details>

{{experiment:finite-environment}}

## 10. Counting the environment for a specified microstate

We shift perspective from an energy allocation to one specified microstate i of A, with energy $E_i$. There is no multiplicity factor for A because we have already selected its precise microscopic configuration. All remaining possibilities lie in B:

$$
\boxed{P_i=\frac{\Omega_B(E_{\mathrm{total}}-E_i)}{\Omega_{AB}(E_{\mathrm{total}})}}.
$$

This is exact under the weak-coupling, common shell and equal-a-priori-weight assumptions. If the remaining energy is not accessible in B, the probability is zero. The statistical preference of a microstate of A is determined by the multiplicity of its surroundings. Thus

$$
P_i\propto \exp[S_B(E_{\mathrm{total}}-E_i)/k_B].
$$

Choose a reference energy $E_B^*$ and corresponding $E_A^*$ with $E_B^*+E_A^*=E_{\mathrm{total}}$, and define $\Delta E_i=E_i-E_A^*$. Expand the smooth reservoir entropy:

$$
\begin{aligned}
S_B(E_B^*-\Delta E_i)/k_B={}&S_B(E_B^*)/k_B-\beta_B^*\Delta E_i\\
&+\frac12\left(\frac{\partial\beta_B}{\partial E_B}\right)_*(\Delta E_i)^2+\cdots.
\end{aligned}
$$

For the two-state bath,

$$
\frac{\partial\beta_B}{\partial E_B}=-\frac{1}{N_B\epsilon^2 x_B(1-x_B)}.
$$

At fixed interior $x_B$, this curvature is of order $1/N_B$. Over a fixed exchange range the nonlinear correction vanishes as the environment grows. The [reservoir approximation lab](../lab/reservoir-approximation.html) compares the smooth entropy difference with its tangent over a fixed exchange window. The smooth curve approximates the discrete bath shell count.

<details class="scientific-extension">
<summary>Optional: how large must a reservoir be?</summary>

At a regular reference state with finite nonzero temperature $T_*$, the quadratic coefficient before the Taylor factor of one half is $\partial\beta_B/\partial E_B=-1/(k_BT_*^2C_B)$. Keeping the quadratic term gives the approximate per-microstate weight

$$
P_i\propto\exp\left[-\beta_B^*\Delta E_i-\frac{(\Delta E_i)^2}{2k_BT_*^2C_B}\right].
$$

Normalize these weights over accessible microstates. Energy-level probabilities also include degeneracy. For positive $C_B$ the correction suppresses excursions from $E_A^*$ relative to the linearized weight. To neglect it, require $(\Delta E_i)^2/(2k_BT_*^2C_B)\ll1$ across the appreciably occupied range, with higher-order terms small and negligible probability on levels excluded by the finite bath. For a reference energy $E_A^*$ near the canonical mean, a typical canonical fluctuation has $(\Delta E_i)^2$ of order $k_BT_*^2C_A$. This estimates the correction at order $C_A/(2C_B)$ without establishing a uniform error bound. Reservoir quality depends on the bath's thermal response over the exchange range. At $\beta=0$, use the entropy curvature directly.

</details>

In the reservoir limit,

$$
P_i\propto e^{-\beta_B^*(E_i-E_A^*)}\propto e^{-\beta E_i}.
$$

The reference term is independent of i and disappears upon normalization. The exponential weight originates from counting the environment; it is not an arbitrary preference for low energy. Negative beta reverses the preference for individual microstates if a normalizable equilibrium exists.

{{experiment:reservoir-approximation}}

## 11. The canonical distribution and partition function

Normalize $P_i=C e^{-\beta E_i}$ by requiring $\sum_iP_i=1$. Then $C^{-1}=\sum_j e^{-\beta E_j}$. Define

$$
\boxed{Z=\sum_i e^{-\beta E_i}},\qquad
\boxed{P_i=\frac{e^{-\beta E_i}}{Z}}.
$$

This is the canonical distribution for a system with fixed particle number and external constraints in weak thermal contact with a reservoir. It describes an ensemble of possible microscopic states, not a prescribed time evolution. Z must be finite. At this stage Z is simply the total statistical weight and normalizing factor. Its deeper significance will emerge through derivatives.

If distinct energy levels $E_j$ have degeneracies $g_j$,

$$
Z=\sum_j g_j e^{-\beta E_j},\qquad P(E_j)=\frac{g_j e^{-\beta E_j}}{Z}.
$$

Each particular microstate within level j has probability $e^{-\beta E_j}/Z$. An energy-level probability is multiplicity times individual statistical weight divided by Z. This returns us to [biased coins](counting-and-fluctuations.html#6-multiplicity-and-statistical-preference-biased-coins). The [canonical degeneracy lab](../lab/canonical-degeneracy.html) uses a five-level spectrum with variable degeneracies to illustrate the competition between multiplicity and weight; at beta zero all individual states are equiprobable, but energy levels are not generally equiprobable. For negative beta, high energies have greater per-state weight, provided the spectrum permits normalization. Shifting every energy by a constant changes Z by a common factor but leaves the normalized probabilities unchanged.

{{experiment:canonical-degeneracy}}

## 12. One unit, many units, and the return to biased coins

For one two-state unit,

$$
z=1+e^{-\beta\epsilon},\quad P_0=1/z,\quad P_1=e^{-\beta\epsilon}/z=\frac{1}{1+e^{\beta\epsilon}}.
$$

The result matches the entropy slope derivation. The isolated description specifies energy and infers inverse temperature; the reservoir description specifies beta and infers mean energy, with fluctuations. Finite systems need not have identical distributions in different ensembles. Their agreement in suitable limits is a deeper subject for later.

For two independent units the four states 00, 10, 01, 11 have energies $0,\epsilon,\epsilon,2\epsilon$. Therefore

$$
Z_2=1+2e^{-\beta\epsilon}+e^{-2\beta\epsilon}=(1+e^{-\beta\epsilon})^2.
$$

For independent distinguishable units with additive energies and a product state space,

$$
\begin{aligned}
Z_N&=\sum_{s_1}\cdots\sum_{s_N} e^{-\beta\sum_i E_i(s_i)}\\
&=\prod_i\sum_{s_i}e^{-\beta E_i(s_i)}.
\end{aligned}
$$

For identical units, $Z_N=z^N=(1+e^{-\beta\epsilon})^N$. The factorization fails in general for interacting units or nonproduct state spaces. The logarithm is additive just as logarithmic multiplicity was for independent collections.

Alternatively, grouping by n,

$$
Z_N=\sum_{n=0}^N\binom{N}{n}e^{-\beta n\epsilon},
$$

which by the binomial theorem gives the same result. The population probability is

$$
P(n)=\binom{N}{n}\frac{e^{-\beta n\epsilon}}{(1+e^{-\beta\epsilon})^N}=\binom{N}{n}p^n(1-p)^{N-n},
$$

$$
p=\frac{1}{1+e^{\beta\epsilon}},\qquad 1-p=\frac{1}{1+e^{-\beta\epsilon}}.
$$

We have closed a loop: originally p was prescribed for biased coins; now it is predicted from a microscopic energy difference and the thermal environment. <figure class="theory-sequence">
<ol><li><a href="counting-and-fluctuations.html#6-multiplicity-and-statistical-preference-biased-coins">Prescribed coin bias</a></li><li><a href="energy-and-statistical-equilibrium.html">Energy constraints</a></li><li><a href="logarithmic-multiplicity-and-entropy.html">Entropy</a></li><li><a href="thermal-equilibrium-and-temperature.html">Temperature</a></li><li><a href="#10-counting-the-environment-for-a-specified-microstate">Reservoir counting</a></li><li><a href="#12-one-unit-many-units-and-the-return-to-biased-coins">Physically derived bias</a></li></ol>
<figcaption>The binomial population count is unchanged. Reservoir counting determines the probability assigned to each unit.</figcaption>
</figure>

## 13. Canonical Monte Carlo: replacing the explicit reservoir

Previously we simulated two systems and conserved energy by exchanging excitations. Now simulate only A, with an implicit environment at fixed beta. Randomly select a unit and propose $s_i\to1-s_i$. The proposed energy change is $+\epsilon$ for excitation and $-\epsilon$ for de-excitation. The target probability ratio of the new and old microscopic states is $e^{-\beta\Delta E}$.

For symmetric proposals choose the Metropolis acceptance probability

$$
A(i\to j)=\min(1,e^{-\beta(E_j-E_i)}).
$$

For a symmetric proposal probability $q_{ij}=q_{ji}$, the stationary probability flux is

$$
p_i q_{ij} A(i\to j)=\frac{q_{ij}}{Z}\min(e^{-\beta E_i},e^{-\beta E_j}),
$$

which is symmetric under exchanging i and j. This proves detailed balance for the canonical distribution. For finite beta, single flips connect the binary state space. Introduce an independent probability 1/2 of doing nothing to ensure aperiodicity even at beta zero. Rejected proposals and lazy updates must be sampled as unchanged states. The algorithm thereby samples the target distribution in the long-run limit. It is a constructed sampling procedure, not physical kinetics. Other transition rules can have the same equilibrium distribution. The [canonical Monte Carlo lab](../lab/canonical-monte-carlo.html) displays microscopic states, energy trajectory, empirical distribution and exact canonical prediction. Energy of A fluctuates; the implicit bath accounts for the exchange. MC time is fictitious. Compare this experiment with [isolated energy exchange](../lab/monte-carlo-exchange.html).

{{experiment:canonical-monte-carlo}}

## Right for the wrong reason?

**You see:** a histogram of the unit's energy falls exponentially.

**Your explanation:** a force pulls the unit down toward low energy.

**A rival:** nothing pulls. The bath simply has more arrangements when it keeps the energy.

**What would decide?** Change the bath and leave the unit alone. With a small bath the histogram is no longer exponential. With a bath in which more than half of the units are excited, it even turns around, and *high* states become more likely. A force inside the unit would not know about any of this.

## Test your intuition

**Is the lowest energy always the most likely energy?**

<details><summary>Compare your reasoning</summary>

The lowest *state* is the most likely single state at any positive temperature. But an energy can have many states. If ten states lie one $k_BT$ up and only one lies at the bottom, you find the upper energy $10\times0.37=3.7$ times as often.

</details>

**At some temperature an upper state has the weight 0.01 relative to the lower one. You double the absolute temperature. What is the weight now?**

<details><summary>Compare your reasoning</summary>

It is $0.1$, the square root. The exponent $-\epsilon/k_BT$ is cut in half. This is why reactions wake up so suddenly when you heat them.

</details>

**You replace a bath of water with a bath of copper at the same temperature. What does the unit notice?**

<details><summary>Compare your reasoning</summary>

Nothing, on average. The only property of the bath that enters is the price of a portion, and that is the temperature.

</details>
