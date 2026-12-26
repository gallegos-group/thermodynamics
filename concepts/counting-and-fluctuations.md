<!-- Microscopic configurations and macroscopic predictability | Use coin populations to distinguish configurations, multiplicity, and probability, then examine how fluctuations scale. -->
**Play first.** Imagine a hundred coins, all thrown at once. Write down how many heads you expect, and how far from that number you would still not be surprised. Now do the same for a million coins. Then open the [experiment on predictability](../lab/macroscopic-predictability.html) and compare. The article explains why your second guess should be so much narrower, in percent, than the first.

## In plain words

Toss four coins. All of them show heads about once in sixteen throws, and nobody is surprised. Toss a hundred, and the number of heads typically misses 50 by about 5. Toss a million, and it typically misses half a million by about 500.

So the miss *grew*, from 5 to 500. Why does the result feel more certain? Because we compare it with the whole. Five in a hundred is 5%. Five hundred in a million is 0.05%.

**Why does the miss grow so slowly?** Each coin pushes the count a little up or a little down. Most pushes cancel. What survives is like the distance of a walker who turns at random. After four times as many steps, the walker is typically only twice as far from home. The miss grows as $\sqrt N$, while the whole grows as $N$.

**Now take a glass of water.** It holds about $7\times10^{24}$ molecules. If each one chooses the left or right half by a coin toss, the fraction on the left typically misses one half by $1/(2\sqrt N)\approx2\times10^{-13}$. That is like measuring the distance to the Moon and being wrong by less than a tenth of a millimeter. Nobody holds the water in place. It is steady because its molecules do *not* cooperate.

The rest of this article turns these sentences into counting. If a formula looks heavy, come back to the coins.

## Why is a glass of water so calm? {#1-why-is-the-macroscopic-world-predictable}

Look at a glass of water on a table. Inside, every molecule turns, vibrates, and collides about a trillion times per second. A list of all positions and speeds would fill more books than have ever been printed. Yet you describe the water with a few numbers, such as its volume and temperature, and tomorrow a friend in another city gets the same results.

How can so few numbers be enough? This question is the reason for the whole of Part I. We begin with something simpler than water, so that only the effect of *large numbers* remains. We throw coins.

First, three words that we will use all the time.

- The **system** is the part of the world that we choose to study. Everything else is the **surroundings**, and the **boundary** separates the two. The choice is ours. For the glass we may take the liquid alone, or the liquid with the vapor above it. Water that evaporates leaves the first system but not the second.
- An **observable** is something we can read from the system, such as its energy or the number of molecules in its left half.

## Two ways to describe the same coins {#2-a-world-of-two-possibilities}

Take four coins and paint a number on each, so that we can tell them apart. Write $1$ for heads and $0$ for tails. A complete description lists every coin:

$$
\boldsymbol s=(s_1,s_2,\ldots,s_N),\qquad s_i\in\{0,1\}.
$$

For four coins, $0110$ is one description and $1010$ is another. Each coin doubles the possibilities, so $N$ coins have $2^N$ of them. Four coins have $16$.

Now suppose that you only want to know *how many* heads there are,

$$
n=\sum_{i=1}^N s_i .
$$

This can take only $N+1$ values. For four coins, $0110$ and $1010$ both give $n=2$. You can go from the list to the number, but not back.

These two levels of description run through all of statistical mechanics.

- A **microstate** is the full list. Nothing is left out that the model knows about.
- A **macrostate** is a summary, such as $n$. Many microstates share it.

Passing from the first to the second is called **coarse-graining**. We do it because we must, and also because it is useful. Nobody needs to know which coin shows heads.

{{experiment:microstate-explorer}}

## How many microstates share a macrostate? {#3-multiplicity-counting-configurations}

Count for two heads among four coins. Choose the first coin that shows heads: four ways. Choose the second: three ways. That makes twelve, but we have counted each pair twice, once in each order. So there are six.

The same reasoning works for any numbers. There are $N(N-1)\cdots(N-n+1)$ ways to pick $n$ coins one after another, and each group was counted $n!$ times:

$$
\boxed{\Omega_N(n)=\binom Nn=\frac{N!}{n!\,(N-n)!}}.
$$

This number is the **multiplicity** of the macrostate. For four coins:

| Heads $n$ | 0 | 1 | 2 | 3 | 4 | Sum |
|---|---:|---:|---:|---:|---:|---:|
| Multiplicity | 1 | 4 | 6 | 4 | 1 | 16 |

The sum is $2^4$, as it must be, because every microstate belongs to exactly one macrostate.

**Why is the middle so rich?** Compare neighbors in the table. To go from $n$ to $n+1$ heads, turn over one of the $N-n$ tails. To come back, turn over one of the $n+1$ heads. The multiplicity therefore changes by the factor

$$
\frac{\Omega_N(n+1)}{\Omega_N(n)}=\frac{N-n}{n+1}.
$$

With few heads there are many tails to turn, so the factor is large. It drops below one just after the middle. Remember this ratio. In a few articles it will become temperature.

## Counting is not yet probability {#4-counting-is-not-probability}

So far nobody has thrown a coin. The table lists what *can* happen, and it says nothing about how often. For that we need one more piece of information, the probability $P(\boldsymbol s)$ of each microstate. The probability of a macrostate is then the sum over its members:

$$
P(n)=\sum_{\boldsymbol s\text{ with }n\text{ heads}}P(\boldsymbol s).
$$

If the coins are fair and do not influence each other, every list has the same probability $1/2^N$, and

$$
P(n)=\frac{\Omega_N(n)}{2^N}.
$$

For four coins, two heads come up in $6/16=37.5$ percent of all throws. Two heads are the most likely *number*. But the particular list $0110$ is exactly as likely as $1111$. **A macrostate is common because it has many members, and not because its members are special.**

## Why the summary becomes sharp {#5-averages-fluctuations-and-the-emergence-of-predictability}

Now make the number of coins large. We need two quantities: where the results lie, and how far they scatter. The average of an observable $A$ is $\langle A\rangle=\sum_jP_jA_j$. For the scatter, take the distance from the average, square it so that both sides count, and average again:

$$
\operatorname{Var}(A)=\langle(A-\langle A\rangle)^2\rangle=\langle A^2\rangle-\langle A\rangle^2,\qquad\sigma_A=\sqrt{\operatorname{Var}(A)} .
$$

The **standard deviation** $\sigma_A$ is the typical miss.

**One coin.** It gives $0$ or $1$ with equal chance. The average is $\tfrac12$. It always misses by $\tfrac12$, so the variance is $\tfrac14$.

**Many coins.** Averages add. For the variance, multiply out the square of a sum. We get the variance of each coin, and for each *pair* a term that asks whether the two miss in the same direction. That term is the **covariance**:

$$
\operatorname{Var}(n)=\sum_i\operatorname{Var}(s_i)+2\sum_{i<j}\operatorname{Cov}(s_i,s_j).
$$

Coins that ignore each other agree as often as they disagree, so the pair terms are zero. Only $N$ quarters remain:

$$
\langle n\rangle=\frac N2,\qquad \sigma_n=\frac{\sqrt N}{2}.
$$

The miss grows, but slowly. Divide by $N$ to get the *fraction* of heads $x=n/N$:

$$
\boxed{\langle x\rangle=\frac12,\qquad\sigma_x=\frac{1}{2\sqrt N}}.
$$

| Coins | Typical miss in the count | Typical miss in the fraction |
|---:|---:|---:|
| $100$ | $5$ | $5$ percent |
| $10^4$ | $50$ | $0.5$ percent |
| $10^6$ | $500$ | $0.05$ percent |

Here is the answer to our question. A hundred times more coins make the fraction ten times sharper. **Nothing became simpler inside. The summary became better.**

The count and the fraction also show two kinds of quantities. Put two equal crowds together, and the count doubles. Such a quantity is called **extensive**, like mass or volume. The fraction stays the same. It is **intensive**, like density or temperature.

{{experiment:macroscopic-predictability}}

### A guarantee, and a surprise {#mathematical-excursions}

How sure can we be that $x$ lies close to one half? Large misses count heavily in the variance. So a small variance leaves little room for them. This is Chebyshev's inequality: for any tolerance $\delta$,

$$
P\left(\left|x-\tfrac12\right|\ge\delta\right)\le\frac{1}{4N\delta^2}.
$$

Choose any $\delta$ you like. With enough coins the chance of a larger miss becomes as small as you want. Mathematicians call this the **law of large numbers**. The histogram also takes a fixed shape, the bell curve, whatever the coins look like. That is the **central limit theorem**.

The surprise is that *exactly* half heads becomes *less* likely as $N$ grows. With a million coins it happens once in $1250$ throws. There is no contradiction. The narrow range around one half contains thousands of different counts, and each gets only a small share.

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

## Coins that prefer one side {#6-multiplicity-and-statistical-preference-biased-coins}

Bend the coins so that each shows heads with probability $p$. A list with $n$ heads now has the probability $p^n(1-p)^{N-n}$. The multiplicity has not changed, because counting does not know about the bend. So

$$
\boxed{P(n)=\binom Nn\,p^n(1-p)^{N-n}}.
$$

The average is $Np$ and the variance is $Np(1-p)$.

Look at the two factors. The first says how many ways there are. The second says how likely each way is. Take $100$ coins with $p=0.9$. The single most likely list is all heads. But it is only one list, and its probability is $0.9^{100}=0.00003$. A list with ten tails is less likely by itself, yet there are $1.7\times10^{13}$ of them. So you almost always see about $90$ heads.

**The world shows you the product: how many, times how likely each.** Molecules will do the same. Low-energy states are the likely lists, and high-energy states are the numerous ones. Boiling, dissolving, and reacting are decided by this product.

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

## Worked example: how small is too small?

Air pressure feels perfectly steady. How small must a box be before the number of molecules in it visibly flickers, say by one percent?

1. **Reason.** Each molecule of the room is either in the small box or not. That is a coin with a very small $p$. For small $p$ the variance $Np(1-p)$ is nearly equal to the average $Np$. So if the box holds $n$ molecules on average, the typical miss is $\sqrt n$.
2. **Calculate.** A relative miss of $\sqrt n/n=0.01$ needs $n=10^4$ molecules. Air at room conditions has $2.4\times10^{25}$ molecules per cubic meter. The box has a volume of $4\times10^{-22}\,\mathrm{m^3}$, a cube with an edge of $75$ nanometers.
3. **Judge.** This is about the size of a virus. An ordinary pressure gauge touches so many molecules that it never sees the flicker. But light can. A box of this size is not much smaller than a wavelength of light, and the flicker of the air scatters sunlight. It is the reason why the sky is bright.

## What we have, and what is missing

A large crowd of independent members has sharp averages, even though every member behaves at random. The most common macrostates win because they have more members.

One thing should bother you. We *chose* the bias $p$. A molecule in a hot gas is more often excited than one in a cold gas, and nobody bent it. Can physics tell us what $p$ must be? The next article takes the first step and gives the coins an energy.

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
