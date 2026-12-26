<!-- Microscopic configurations and macroscopic predictability | Use coin populations to distinguish configurations, multiplicity, and probability, then examine how fluctuations scale. -->
**Play first.** Imagine a hundred coins, all thrown at once. Write down how many heads you expect, and how far from that number you would still not be surprised. Now do the same for a million coins. Then open the [experiment on predictability](../lab/macroscopic-predictability.html) and compare. The article explains why your second guess should be so much narrower, in percent, than the first.

## In plain words

Toss four coins. All of them show heads about once in sixteen throws, and nobody is surprised. Toss a hundred, and the number of heads typically misses 50 by about 5. Toss a million, and it typically misses half a million by about 500.

So the miss *grew*, from 5 to 500. Why does the result feel more certain? Because we compare it with the whole. Five in a hundred is 5%. Five hundred in a million is 0.05%.

**Why does the miss grow so slowly?** Each coin pushes the count a little up or a little down. Most pushes cancel. What survives is like the distance of a walker who turns at random. After four times as many steps, the walker is typically only twice as far from home. The miss grows as $\sqrt N$, while the whole grows as $N$.

**Now take a glass of water.** It holds about $7\times10^{24}$ molecules. If each one chooses the left or right half by a coin toss, the fraction on the left typically misses one half by $1/(2\sqrt N)\approx2\times10^{-13}$. That is like measuring the distance to the Moon and being wrong by less than a tenth of a millimeter. Nobody holds the water in place. It is steady because its molecules do *not* cooperate.

The rest of this article turns these sentences into counting. If a formula looks heavy, come back to the coins.

## 1. Why is the macroscopic world predictable?

Consider a glass of water. Its molecules are continually moving, rotating, and interacting. A microscopic description would require an enormous amount of information. Yet a handful of macroscopic measurements can characterize many of its observable properties with remarkable reproducibility.

How can we understand a system without knowing the detailed behavior of its constituents? Why can a description that discards so much information remain useful? Why do large systems often behave more predictably than small systems?

Before addressing these questions, we must specify what we are describing. A **system** is the portion of the physical world selected for study; everything outside it is called the **surroundings**. The **boundary** separates the two. It may be a material surface, such as the wall of a vessel, or an imaginary surface drawn through a fluid. The choice depends on the question being asked.

For the glass of water, we might select the liquid alone, the liquid and its vapor, or the entire sealed container. These choices describe different systems. Water molecules can leave the liquid by evaporation even when no water leaves the sealed container. Whether the number of molecules is conserved therefore depends on where we draw the boundary.

An **observable** is a quantity associated with a microscopic state, such as the number of molecules in a region or the total energy. A macroscopic description retains selected observables rather than the detailed molecular configuration. The values of these observables can be measured or inferred without identifying every molecule. We will distinguish the value in one realization from its statistical average.

These questions motivate statistical thermodynamics. Rather than beginning with thermodynamic laws, we will first investigate the mathematical origins of collective predictability. We will gradually introduce physical constraints and discover what additional assumptions are needed to make statistical predictions about matter.

Our first model is deliberately not a model of thermodynamic matter. It is a collection of coins. By removing the complexities of molecular motion, interactions, and energy, we can isolate the consequences of counting and probability.

## 2. A world of two possibilities

Consider four distinguishable coins, labeled 1 through 4. We represent tails by zero and heads by one. A complete description of the configuration is

$$
\boldsymbol{s}=(s_1,s_2,\ldots,s_N),\qquad s_i\in\{0,1\}.
$$

For four coins, the sixteen configurations are 0000, 0001, 0010, 0011, 0100, 0101, 0110, 0111, 1000, 1001, 1010, 1011, 1100, 1101, 1110, 1111. Each configuration is distinct because the coins are labeled. For N coins there are $2^N$ possible configurations, by the multiplication principle.

Suppose we are interested only in the number of heads:

$$
n=\sum_{i=1}^N s_i.
$$

There are only $N+1$ possible values of n, from zero to N. For four coins, configurations 0011 and 1010 are different but both have two heads. Knowing n does not generally allow us to reconstruct the complete configuration.

A **microstate** is a complete state within the resolution of the model. A **macrostate** is a description in terms of selected collective variables. The map from a microstate to a macrostate is an example of **coarse-graining**: many distinct microscopic descriptions can yield the same macroscopic description. The choice of macrostate depends on the physical question. In the coin model n is sufficient to report the head population, but not to identify which coins are heads.

A macrostate is not necessarily a complete thermodynamic state specification. For example, knowing the number of molecules in a vessel does not generally determine its energy or pressure. A useful macroscopic description must retain the variables relevant to the physical question. Later we will examine how equilibrium relations restrict which macroscopic variables can be specified independently.

The word complete is relative to the model: the orientation, motion, and material of a real coin are not included in this binary representation.

{{experiment:microstate-explorer}}

## 3. Multiplicity: counting configurations

How many configurations contain exactly n heads? Choose n of the N distinguishable positions to be heads. The other positions must be tails. There are $N!$ orderings of all positions, but permuting the n selected positions or the N−n remaining positions does not change the choice. Thus

$$
\Omega_N(n)=\binom{N}{n}=\frac{N!}{n!(N-n)!}.
$$

Here $0!=1$. For four coins:

| Heads | Multiplicity |
|---:|---:|
| 0 | 1 |
| 1 | 4 |
| 2 | 6 |
| 3 | 4 |
| 4 | 1 |

Every microstate belongs to exactly one of these macrostates, so

$$
\sum_{n=0}^N\Omega_N(n)=2^N.
$$

This identity is also the binomial theorem evaluated at unit arguments. It is a statement about counting, not probability.

The ratio of neighboring multiplicities is

$$
\frac{\Omega_N(n+1)}{\Omega_N(n)}=\frac{N-n}{n+1}.
$$

It is greater than one on the increasing side of the distribution and less than one on the decreasing side. For even N the unique maximum is at N/2; for odd N there are two equal maxima at the nearest integers on either side of N/2. Even without probability we can identify the macrostates that contain the largest number of configurations.

## 4. Counting is not probability

Assigning probabilities requires additional information. Let $P(\boldsymbol{s})$ denote a normalized probability distribution over configurations. For any macrostate n,

$$
P(n)=\sum_{\boldsymbol{s}:\,\sum_i s_i=n} P(\boldsymbol{s}).
$$

This is the general relationship: a macrostate probability is the sum of the probabilities of its constituent microstates. Multiplicity alone is not a probability distribution.

If the coins are independent and fair, each configuration has probability

$$
P(\boldsymbol{s})=2^{-N},
$$

so

$$
P(n)=2^{-N}\Omega_N(n).
$$

For four independent fair coins the five probabilities are 1/16, 4/16, 6/16, 4/16, 1/16. The most probable population is two heads, although its probability is only 37.5%. Most probable does not mean certain, and a particular microstate with two heads is no more probable than the all-heads microstate.

This distinction will remain essential when we introduce energy and statistical equilibrium.

## 5. Averages, fluctuations, and the emergence of predictability

For an observable A with possible values A_j and probabilities P_j, define its expectation and variance by

$$
\langle A\rangle=\sum_j P_j A_j,
\qquad
\operatorname{Var}(A)=\langle(A-\langle A\rangle)^2\rangle
=\langle A^2\rangle-\langle A\rangle^2.
$$

The standard deviation is $\sigma_A=\sqrt{\operatorname{Var}(A)}$. The expectation is an ensemble average, not necessarily the value observed in an individual realization.

For independent fair binary variables, $\langle s_i\rangle=1/2$. Because $s_i^2=s_i$, their variance is 1/4. Linearity of expectation gives

$$
\langle n\rangle=\sum_i\langle s_i\rangle=\frac N2.
$$

In general the variance of a sum contains covariance terms:

$$
\operatorname{Var}(n)=\sum_i\operatorname{Var}(s_i)+2\sum_{i<j}\operatorname{Cov}(s_i,s_j).
$$

Independence makes the covariances vanish. Therefore

$$
\operatorname{Var}(n)=\frac N4,\qquad \sigma_n=\frac{\sqrt N}{2}.
$$

The absolute fluctuations actually grow with system size. But for the fraction of heads $x=n/N$,

$$
\langle x\rangle=\frac12,\qquad
\operatorname{Var}(x)=\frac{1}{4N},\qquad
\sigma_x=\frac{1}{2\sqrt N}.
$$

The count n is additive: for two disjoint populations, their combined count is the sum of their individual counts. If we replicate a population, both its count and its size scale with the number of copies. This illustrates an **extensive** quantity. The fraction x is an **intensive** descriptor: replicating the same population leaves its value unchanged. Combining populations with different fractions gives a size-weighted average, not the sum of their fractions. In thermodynamics, total mass is extensive, while mass density is intensive. Additivity and extensivity are related but distinct properties; interactions and boundaries can complicate the scaling of physical quantities such as energy.

The fluctuations of this intensive descriptor decrease as the system grows. For N=100, the standard deviation of x is 0.05 (five percentage points); for N=10,000 it is 0.005; for N=1,000,000 it is 0.0005. The number of possible microscopic configurations grows exponentially at the same time.

A more precise statement follows from Chebyshev's inequality: for any fixed positive tolerance $\delta$,

$$
P(|x-1/2|\geq\delta)\leq\frac{1}{4N\delta^2}.
$$

Thus the fraction becomes concentrated near one-half as N grows. This does not mean that the probability of exactly N/2 heads approaches one. Indeed, the probability of this exact count decreases for large even N; a narrow interval of fractions can contain many possible counts.

<details class="scientific-extension">
<summary>Optional: how likely is exactly one half?</summary>

We can quantify the distinction between an exact count and a reproducible fraction. For even $N$, Stirling's approximation $m!\sim\sqrt{2\pi m}(m/e)^m$ gives

$$
P(n=N/2)=\frac{N!}{[(N/2)!]^2}2^{-N}
\sim\sqrt{\frac{2}{\pi N}}.
$$

Here the symbol $\sim$ means that the ratio of the two expressions tends to one. The probability of the single most probable count decreases toward zero. Nevertheless, for any fixed tolerance $\delta>0$, Chebyshev's inequality shows that the probability of the interval $|x-1/2|<\delta$ tends to one. The interval contains an increasing number of discrete counts as $N$ grows. There is no contradiction: macroscopic reproducibility concerns a range of intensive values, not one exact count.

For example, at $N=10^6$ the probability of exactly half heads is approximately 0.000798, whereas the probability of deviating by at least one percentage point is at most 0.0025 by Chebyshev's inequality. The latter is an upper bound, not an estimate of the actual tail probability.

</details>

For large independent populations, a Gaussian approximation gives mean 1/2 and variance 1/(4N) for x. The exact distribution assigns probability mass to discrete values of $x$. In the Gaussian approximation, the area under a continuous probability density over an interval approximates the probability in that interval.

The important result is that increasing microscopic complexity can coexist with increasing macroscopic predictability. This is a first mathematical illustration, not a universal proof for all physical systems. Correlations and collective behavior can change fluctuation scaling; we will revisit these effects when we study interacting matter.

{{experiment:macroscopic-predictability}}

### Mathematical excursions

The [multiplicity calculation](#3-multiplicity-counting-configurations) counts subsets of distinguishable positions. The [probability calculation](#4-counting-is-not-probability) then assigns weights to configurations and sums them over each population.

Covariance measures how variables fluctuate together. Here, all pair covariances vanish because the coins are independent. The concentration of $x$ around one-half illustrates the law of large numbers. The central limit theorem gives a complementary result about shape: after centering $n$ at its mean and dividing by its standard deviation, the distribution approaches a standard normal distribution.

Logarithms turn products into sums. This matters when we [compare multiplicities of energy allocations](energy-and-statistical-equilibrium.html#12-a-universal-candidate-maximizing-multiplicity).

## 6. Multiplicity and statistical preference: biased coins

Why should all configurations have equal probability? Suppose independent coins have head probability p and tail probability 1−p. The multiplicity of a population is unchanged, but the probability of a particular configuration is now

$$
P(\boldsymbol{s})=p^n(1-p)^{N-n}.
$$

All configurations in the same population have this weight because the coins are independent and identically distributed. Consequently,

$$
P(n)=\binom{N}{n}p^n(1-p)^{N-n}.
$$

The distribution is normalized by the binomial theorem. Its mean and variance are

$$
\langle n\rangle=Np,\qquad\operatorname{Var}(n)=Np(1-p).
$$

There are two contributions: the number of configurations and the probability of each configuration. Multiplicity favors a balanced population, but individual weights may favor heads or tails. Neither contribution alone determines the distribution. This is a precursor to a central idea in thermodynamics: statistical populations reflect both the availability of states and their physical weighting.

{{experiment:statistical-preference}}

<details class="scientific-extension">
<summary>Optional: how rare are populations far from the mean?</summary>

For the biased population, the fraction has mean $p$ and variance $p(1-p)/N$. We can also examine fluctuations far from the mean, where a Gaussian approximation need not be accurate.

For $0<p<1$ and a fixed interior fraction $x=n/N$, Stirling's approximation applied to the three factorials gives

$$
\binom Nn\sim\frac{\exp\{N[-x\ln x-(1-x)\ln(1-x)]\}}{\sqrt{2\pi Nx(1-x)}}.
$$

Multiplying by the microscopic weight $p^{Nx}(1-p)^{N(1-x)}$ and collecting logarithms yields

$$
P(n)\sim\frac{e^{-ND(x\Vert p)}}{\sqrt{2\pi Nx(1-x)}},
\qquad D(x\Vert p)=x\ln\frac{x}{p}+(1-x)\ln\frac{1-x}{1-p}.
$$

This asymptotic expression applies along allowed integer counts with fractions bounded away from zero and one as $N$ increases. The exact endpoint probabilities are $(1-p)^N$ and $p^N$. The exponent combines the logarithmic multiplicity and the logarithmic microscopic weight; neither alone determines the preferred fraction.

To locate its minimum, differentiate with respect to $x$:

$$
\frac{\partial D}{\partial x}=\ln\frac{x(1-p)}{p(1-x)},\qquad
\frac{\partial^2 D}{\partial x^2}=\frac{1}{x(1-x)}>0.
$$

Thus $D$ has its unique minimum at $x=p$, where it is zero. Any fixed interior fraction different from $p$ has a positive exponent cost and an exponentially suppressed probability. For example, with fair coins, $D(0.6\Vert0.5)\simeq0.02014$. At $N=1000$, the exponential factor for exactly 600 heads is about $1.80\times10^{-9}$; the prefactor reduces the probability further. This is a point probability, not the probability of all counts at or above 600.

Near $p$, Taylor expansion gives $D(x\Vert p)=(x-p)^2/[2p(1-p)]+O((x-p)^3)$ for fixed interior $p$. In the central fluctuation regime $x-p=O(N^{-1/2})$, the leading exponential is the Gaussian factor with variance $p(1-p)/N$. Farther from the mean, the full exponent describes the binomial probability more faithfully. This connects the familiar fluctuation scale to the suppression of atypical populations. The same logarithmic expression will reappear as [relative entropy](information-and-correlated-fluctuations.html#3-information-and-relative-entropy-a-focused-supporting-development).

</details>

There remains a crucial limitation. We assigned p arbitrarily. In a physical system, can we derive statistical weights from physical information rather than prescribe them?

## Right for the wrong reason?

**You see:** the fraction of heads scatters less and less as you use more coins. The width falls as $1/\sqrt N$, as predicted.

**Your explanation:** every coin decides for itself.

**A rival:** the coins are glued together in pairs, and each pair always shows the same face. The width still falls as $1/\sqrt N$. You simply have half as many deciders.

**What would decide?** The slope cannot, but the size of the scatter can. Glued pairs scatter $\sqrt2$ times more than single coins. So compare the *number*, and not only the trend. In a liquid the same test reveals how far molecules influence each other.

## Test your intuition

Answer each question in words before opening the reply.

**A fair coin has shown ten heads in a row. Is tails now more likely?**

<details><summary>Compare your reasoning</summary>

No. The coin has no memory. The fraction returns toward one half because later throws outnumber the first ten, and not because they repair them.

</details>

**Which is more likely for six fair coins: HHHHHH or HTHHTT?**

<details><summary>Compare your reasoning</summary>

They are equally likely, one in 64 each. The second looks more ordinary because it belongs to a crowd of 20 arrangements with three heads. The first is alone in its group. You are comparing groups without noticing.

</details>

**A small hospital has 15 births a day and a large one has 45. Which one records more days on which over 60% of the babies are boys?**

<details><summary>Compare your reasoning</summary>

The small one. Its daily fraction typically scatters by $0.5/\sqrt{15}\approx13$ percentage points, against 7 in the large one. Small systems surprise you more often.

</details>
