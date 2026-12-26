<!-- Finite reservoirs and the canonical ensemble | Count the environment, derive canonical weights, and compare exact predictions with Metropolis sampling. -->
**Play first.** One small unit touches a huge bath. Every arrangement of the whole is equally likely. So is the unit equally likely to have low and high energy? Guess the shape of the answer, then let the bath grow in the [first experiment](../lab/finite-environment.html). You may recognize the shape from [Playing with probability](playing-with-probability.html#why-an-exponential).

## In plain words

A small unit sits in a huge warm bath. To rise by one step it must take one portion from the bath. The unit does not care. The *bath* does.

Take a bath of 1000 units with 100 portions of energy. If it gives away one portion, its number of arrangements shrinks by the factor $100/901=0.111$. If it gives away a second one, the factor is $99/902=0.110$. The bath is so large that it hardly notices the difference. Each portion costs *the same factor* again.

A fixed factor for each step is a geometric series: $1,\ 0.11,\ 0.11^2,\ 0.11^3\dots$ Written with energy it is $e^{-E/k_BT}$. That is the Boltzmann factor, and you have just derived it.

**So why are high states rare?** The small unit is not lazy, and it does not prefer to be low. A high state is rare because the energy would have to come from the bath, and the bath has far more ways to use it.

**Learn one number by heart.** At room temperature $k_BT$ is about $0.026$ eV, or $2.5$ kJ/mol. A state that lies one $k_BT$ higher is 37% as likely. At ten $k_BT$ it is one in 22,000. Compare any energy with $k_BT$ first, and you know whether molecules can afford it.

## Let the neighbor grow {#9-making-one-system-progressively-larger}

An experiment in the laboratory is rarely isolated. A flask stands in a water bath, and the bath is much larger than the flask. We care about the flask. Can we forget the bath?

Take our two crowds, keep A small, and let B grow at a fixed fraction $x$ of excited units. We know the exact result for the scatter in A:

$$
\operatorname{Var}(n_A)=N_Ax(1-x)\,\frac{N_B}{N_A+N_B-1}.
$$

As B grows, the last factor goes to one. What remains is the scatter of independent coins with the bias $x$. The whole distribution does the same. **When the neighbor is huge, all that A notices of it is one number.** We call such a neighbor a **reservoir**, or a bath, and the number is its temperature.

A bath does not need to be infinite. It must be so large that giving away the energy which A may ask for does not change its temperature noticeably.

<details class="scientific-extension">
<summary>Optional: how good is the Gaussian estimate?</summary>

For identical independent two-state units at a common interior fraction $x$, the smooth branch gives $k_BT^2C_j=N_j\epsilon^2x(1-x)$ at finite nonzero $T$. Applying the [thermal stability and fluctuation argument](thermal-equilibrium-and-temperature.html#8-what-does-hotter-mean-thermal-equilibrium-and-stability) gives

$$
\operatorname{Var}(E_A)\simeq \epsilon^2N_Ax(1-x)\frac{N_B}{N_A+N_B}.
$$

The same result at $\beta=0$ follows directly from the smooth entropy curvature. The Gaussian variance divided by the exact hypergeometric variance is $(N_A+N_B-1)/(N_A+N_B)$ for interior populations. This ratio measures the finite-size correction to the variance. Gaussian accuracy for the whole distribution still requires concentration, fine energy spacing relative to the width, and separation from the endpoints. For positive heat capacities the Gaussian variance relative to the canonical variance is $r/(1+r)$, where $r=C_B/C_A$. The experiment compares all three variances at the actual rounded fraction.

</details>

{{experiment:finite-environment}}

## Ask the bath {#10-counting-the-environment-for-a-specified-microstate}

Now let A be *anything*: one atom, a protein, a crystal. Pick one particular microstate $i$ of A, with the energy $E_i$. How likely is it?

The whole, A with its bath, is isolated, so all its microstates are equally likely. We have fixed the state of A completely. What remains open is the state of the bath, which now has the energy $E-E_i$. So the probability is the share of bath states:

$$
P_i\propto\Omega_B(E-E_i)=e^{S_B(E-E_i)/k_B}.
$$

**A state of A is likely if it leaves the bath many ways.** The inner life of A does not appear at all, only the energy that it takes.

Now use that the bath is large. On the scale of $E_i$, its entropy curve is a straight line, and we know its slope. It is $1/T$:

$$
S_B(E-E_i)\approx S_B(E)-\frac{E_i}{T}.
$$

The first term is the same for all states. The second one gives

$$
\boxed{P_i\propto e^{-E_i/(k_BT)}}.
$$

This is the **Boltzmann factor**, now for any system with any energy levels. Notice what the exponent means. $E_i/T$ is the entropy that the bath loses when it pays for the state $i$. The factor is a price in freedom.

It is not a law about laziness. Molecules do not strive downward. High states are rare because the energy is worth more in the bath.

<details class="scientific-extension">
<summary>Optional: how large must a reservoir be?</summary>

At a regular reference state with finite nonzero temperature $T_*$, the quadratic coefficient before the Taylor factor of one half is $\partial\beta_B/\partial E_B=-1/(k_BT_*^2C_B)$. Keeping the quadratic term gives the approximate per-microstate weight

$$
P_i\propto\exp\left[-\beta_B^*\Delta E_i-\frac{(\Delta E_i)^2}{2k_BT_*^2C_B}\right].
$$

Normalize these weights over accessible microstates. Energy-level probabilities also include degeneracy. For positive $C_B$ the correction suppresses excursions from $E_A^*$ relative to the linearized weight. To neglect it, require $(\Delta E_i)^2/(2k_BT_*^2C_B)\ll1$ across the appreciably occupied range, with higher-order terms small and negligible probability on levels excluded by the finite bath. For a reference energy $E_A^*$ near the canonical mean, a typical canonical fluctuation has $(\Delta E_i)^2$ of order $k_BT_*^2C_A$. This estimates the correction at order $C_A/(2C_B)$ without establishing a uniform error bound. Reservoir quality depends on the bath's thermal response over the exchange range. At $\beta=0$, use the entropy curvature directly.

</details>

{{experiment:reservoir-approximation}}

## The partition function {#11-the-canonical-distribution-and-partition-function}

Probabilities must add up to one. So divide each factor by the sum of all:

$$
\boxed{P_i=\frac{e^{-\beta E_i}}{Z},\qquad Z=\sum_ie^{-\beta E_i}},\qquad\beta=\frac{1}{k_BT}.
$$

This is the **canonical distribution**, and the sum $Z$ is the **partition function**. At the moment $Z$ is only a divisor. The next article shows that almost everything we want to know is hidden in it.

**States and levels.** Often several states have the same energy. Suppose that $g_j$ states share the level $E_j$. Each of them has the same probability, so the level as a whole has

$$
P(E_j)=\frac{g_j\,e^{-\beta E_j}}{Z}.
$$

Here is the bent coin again: how many ways, times how likely each. A level can be expensive and still be popular, if it has enough states. Always ask whether a question is about *one state* or about *one energy*.

{{experiment:canonical-degeneracy}}

## Back to the coins {#12-one-unit-many-units-and-the-return-to-biased-coins}

For one two-state unit, $z=1+e^{-\beta\epsilon}$, and the unit is excited with the probability

$$
p=\frac{e^{-\beta\epsilon}}{1+e^{-\beta\epsilon}}=\frac{1}{1+e^{\beta\epsilon}}.
$$

This agrees with the crowd in the last article. There we knew the energy and found the temperature. Here we know the temperature and find the energy.

What about two units? The states $00$, $10$, $01$, $11$ give $1+2e^{-\beta\epsilon}+e^{-2\beta\epsilon}$. This is $z^2$. And in general, for units that do not influence each other,

$$
\boxed{Z_N=z^N}.
$$

**Independent parts multiply.** The reason is simple: the energy is a sum, the exponential of a sum is a product, and each unit can be summed by itself. This is the greatest relief in statistical mechanics. We solve one unit and have solved them all. It ends as soon as molecules feel each other, and that is why liquids are difficult.

Collect the terms with $n$ excited units, and you find the biased coins:

$$
P(n)=\binom Nn\,p^n(1-p)^{N-n}.
$$

The bias that we once chose is now an answer. It follows from a gap and a temperature.

<figure class="theory-sequence">
<ol><li><a href="counting-and-fluctuations.html#6-multiplicity-and-statistical-preference-biased-coins">Prescribed coin bias</a></li><li><a href="energy-and-statistical-equilibrium.html">Energy constraints</a></li><li><a href="logarithmic-multiplicity-and-entropy.html">Entropy</a></li><li><a href="thermal-equilibrium-and-temperature.html">Temperature</a></li><li><a href="#10-counting-the-environment-for-a-specified-microstate">Reservoir counting</a></li><li><a href="#12-one-unit-many-units-and-the-return-to-biased-coins">Physically derived bias</a></li></ol>
<figcaption>The binomial population count is unchanged. Reservoir counting determines the probability assigned to each unit.</figcaption>
</figure>

## Let the computer play the bath {#13-canonical-monte-carlo-replacing-the-explicit-reservoir}

Suppose that a system has too many states to list. We can still *visit* them with the right frequencies. We use the recipe from the [swapping rule](stochastic-energy-exchange.html#why-does-it-end-in-the-right-place): make sure that the wanted distribution balances the traffic between any two states.

1. Propose a random change, for example, flip one unit.
2. If the energy falls, accept.
3. If it rises by $\Delta E$, accept only with the probability $e^{-\beta\Delta E}$. Otherwise stay, and count the old state once more.

Check the traffic between a low state and a high one. Going down is always accepted. Going up is accepted with $e^{-\beta\Delta E}$. For balance, the low state must be $e^{\beta\Delta E}$ times more populated, and this is just Boltzmann's ratio. The unknown sum $Z$ cancels, and that is why the method is so powerful.

Nicholas Metropolis, Marshall and Arianna Rosenbluth, and Augusta and Edward Teller published this rule in 1953. The random number that decides about step 3 plays the role of the bath.

{{experiment:canonical-monte-carlo}}

## Worked example: how is butane folded

The carbon chain of butane can be stretched (called *anti*) or bent (called *gauche*). The bent shape costs [about $3.8\,\mathrm{kJ/mol}$](https://en.wikipedia.org/wiki/Rotamer). It exists in a left and a right version. What share of the molecules is bent at room temperature?

1. **Reason.** Compare the cost with $RT=2.48\,\mathrm{kJ/mol}$. It is about one and a half times larger, so a single bent state is noticeably less likely than the stretched one. But there are two of them.
2. **Weights.** Stretched: $1$. Bent: $2\,e^{-3.8/2.48}=2\times0.216=0.43$.
3. **Calculate.** $Z=1.43$, and the bent share is $0.43/1.43=30$ percent.
4. **Test.** The same source gives $31$ percent.
5. **Use.** At $400\,\mathrm K$ the share is $39$ percent, and at $200\,\mathrm K$ it is $17$. A long chain has such a choice at every bond. That is why warm polymers are soft coils and not stiff rods, and why oil flows more easily when it is hot.

You have just predicted the shape of a molecule from one energy and one count.

## What we have, and what is missing

A bath turns energies into probabilities, by $e^{-\beta E}$. The whole system is described by one sum. What does this sum know?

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
