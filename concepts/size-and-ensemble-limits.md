<!-- System size and ensemble limits | See when it matters whether energy or temperature is held fixed, from card counting to finite-size corrections. -->
**Play first.** Open the [finite-size experiment](../lab/finite-size-scaling.html). Start with 10 units and go up. At which size would you stop correcting for size?

## In plain words

You draw a card from one deck, and it is an ace. Is the next card less likely to be an ace? Yes. One ace is gone. The deck remembers.

Now mix a thousand decks and draw again. The next card hardly notices. The deck has become so large that it has no useful memory. Card counters live from this memory, and casinos shorten it by playing with several decks at once.

This is exactly the difference between two ways of describing a system in equilibrium.

- **Energy is fixed** (microcanonical). The excitations are like aces in a deck. If you find one here, there is one less for everybody else.
- **Temperature is fixed** (canonical). Each unit throws its own biased coin. What you find here tells you nothing about the rest.

For a handful of units, the two descriptions disagree. For a large system, a small part cannot tell them apart. But somebody who looks at the *whole* can always tell: in one case the total never changes, and in the other it trembles. **So the question "are the two descriptions the same?" has no answer until you say what you are going to look at.**

## What adds up, and what scales? {#additivity-and-extensivity}

Two words are often mixed up.

**Additive** speaks about parts. If two systems can be combined freely, their counts multiply and their entropies add. This holds when the energy of each part is specified. If only the total is fixed, you must first sum over all ways to share it, and then take the logarithm.

**Extensive** speaks about size. Double the amount of matter at the same density, composition, and energy per particle. A quantity that doubles is extensive. One that stays, such as temperature, is intensive.

For large pieces of ordinary matter both are true. They can fail in two ways. In a small system, the corrections for size are not small. And if every particle feels every other one over any distance, as with gravity, the energy of two halves is not the sum of the parts. The entropy of a cluster of stars is not twice the entropy of half the cluster.

## How large is the correction? {#the-leading-finite-size-correction}

Take $N$ two-state units with a fraction $x=n/N$ excited. We know the leading result, $S\approx Nk_Bh(x)$ with $h(x)=-x\ln x-(1-x)\ln(1-x)$. We also know that it came from Stirling's approximation, in its rough form. Keep one more term, $\ln m!\approx m\ln m-m+\tfrac12\ln(2\pi m)$, and you find

$$
\boxed{\frac{S_N}{k_B}\approx Nh(x)-\tfrac12\ln[2\pi Nx(1-x)]}.
$$

The main term grows like $N$. The correction grows only like $\ln N$. It never vanishes, but per unit it becomes invisible. Here it is for $x=0.3$, where $h=0.6109$:

| $N$ | Exact $S/(Nk_B)$ | Error of the simple formula |
|---:|---:|---:|
| 10 | 0.4787 | 28% |
| 100 | 0.5864 | 4% |
| 1000 | 0.6073 | 0.6% |
| $10^6$ | 0.610857 | 0.001% |

The correction has a meaning. The number inside the logarithm, $Nx(1-x)$, is the variance of the count when each unit is free. The square root of $2\pi$ times the variance is the effective number of different totals that a free system visits. If you insist on one single total, you lose the logarithm of that number.

<details class="scientific-extension"><summary>The next term, and where the formula fails</summary>

For $N$ two-state units with $x=n/N$, start from $S_N/k_B=\ln N!-\ln n!-\ln(N-n)!$. Insert the expansion $\ln m!=m\ln m-m+\tfrac12\ln(2\pi m)+1/(12m)+O(m^{-3})$. The terms proportional to $N\ln N$ cancel. The half-logarithms combine as

$$
\tfrac12[\ln(2\pi N)-\ln(2\pi Nx)-\ln(2\pi N(1-x))]
=-\tfrac12\ln[2\pi Nx(1-x)].
$$

At the actual integer population, with $x$ bounded away from 0 and 1 as $N$ increases,

$$
\frac{S_N}{k_B}
=Nh(x)-\frac12\ln[2\pi Nx(1-x)]
+\frac{1}{12N}\left(1-\frac1x-\frac1{1-x}\right)+O(N^{-3}).
$$

Here $h(x)=-x\ln x-(1-x)\ln(1-x)$. The leading term is extensive and the logarithmic correction is subextensive. The correction per unit vanishes. At the endpoints the exact entropy is zero and Stirling expansion of both populations is inapplicable. Fixed small $n$ as $N$ increases is a different limit from fixed interior $x$.

</details>

{{experiment:finite-size-scaling}}

## Why do large systems look steady? {#absolute-and-relative-fluctuations}

Let each unit be excited with probability $p$, independently. The total count has mean $Np$ and standard deviation $\sqrt{Np(1-p)}$. Both statements below are true at the same time:

- The total trembles **more** in a larger system. For $p=0.3$, the count varies by about 5 in a hundred units and by about 460 in a million.
- The fraction trembles **less**. It varies by 0.046 in a hundred units and by 0.0005 in a million.

The first statement surprises people. The second is the one you feel with your hand. Relative to a mean energy that is not zero, the trembling is

$$
\frac{\sigma_E}{\langle E\rangle}=\sqrt{\frac{1-p}{Np}}.
$$

This assumed that the units are independent. If neighbors influence each other over a short distance, the variance still grows like $N$, with another factor. The whole argument is in danger only when the influence reaches across the entire system. This happens near a [critical point](near-the-critical-point.html), and there you can see the trembling with your eyes.

## Two different ways to be infinite {#thermodynamic-and-reservoir-limits}

People say "in the limit of a large system" and mean two different things.

- **The system itself grows.** Add matter at fixed density and fixed energy per particle. This is the thermodynamic limit. Fluctuations per particle vanish.
- **Only the surroundings grow.** The system stays as it is, perhaps two units, and its bath becomes so large that it does not notice them. This is the reservoir limit. The temperature becomes fixed, but the small system still trembles as much as it likes.

A single protein in a glass of water has an infinite reservoir and is not a large system. It has a sharp temperature and a very uncertain energy.

<details class="scientific-extension"><summary>Mean, most probable value, and the shell</summary>

In the microcanonical description total energy is fixed and an inverse temperature can be derived from a smooth entropy slope. In the canonical description inverse temperature is prescribed and energy fluctuates. For the independent units with $p=1/(1+e^{\beta\epsilon})$, the mean count is $Np$. The adjacent mass ratio

$$
\frac{P(n+1)}{P(n)}=\frac{N-n}{n+1}\frac{p}{1-p}
$$

crosses unity at the mode boundary. The mode is $\lfloor(N+1)p\rfloor$, with a tie between that integer and its predecessor if $(N+1)p$ is an integer in the interior. The mean can be noninteger. Mean and modal energy per unit differ by order $1/N$, whereas typical fluctuations per unit scale as $N^{-1/2}$. A shell with $n/N\to p$ shares the limiting energy per unit despite having zero total-energy variance.

</details>

## Can a small part tell the difference? {#local-equivalence-and-global-differences}

Fix the total: $n$ of $N$ units are excited. Look at two of them. The first is excited with probability $n/N$. If it is, only $n-1$ excitations remain for the other $N-1$ units. So both are excited with probability

$$
\frac nN\cdot\frac{n-1}{N-1}.
$$

Free units would give $p^2$. This is drawing without and with replacement.

### Worked example: when does the deck forget?

1. **Reason.** The memory is one card in $N$. The difference should shrink like $1/N$.
2. **Calculate** for $n/N=0.3$. Free units give $0.0900$. With a fixed total, $N=10$ gives $\tfrac3{10}\cdot\tfrac29=0.0667$. $N=100$ gives $0.0879$, and $N=10{,}000$ gives $0.08998$.
3. **Judge.** At ten units the error is 26%, and at a hundred it is 2%. For a block of two units, a hundred companions are already a fair bath.

<details class="scientific-extension"><summary>The same for any small block</summary>

For a specified ordered pattern of $m$ labeled sites containing $k$ excitations, there are $\binom{N-m}{n-k}$ compatible completions. Thus

$$
P_{\mathrm{mc}}(\text{pattern})
=\frac{\binom{N-m}{n-k}}{\binom Nn}
=\frac{(n)_k(N-n)_{m-k}}{(N)_m}
\longrightarrow p^k(1-p)^{m-k}
$$

for fixed $m$ and $n/N\to p$, with $(n)_k=n(n-1)\cdots(n-k+1)$. Divide each factor by $N$ to obtain the limit. The right side is the canonical probability of the same ordered pattern. With finitely many patterns in a fixed block, this gives agreement of limiting averages for every bounded observable of that block. Multiplying by $\binom mk$ gives the count convergence explored in the [finite environment lab](../lab/finite-environment.html). Two distinct microcanonical sites have covariance $-p(1-p)/(N-1)$ at $p=n/N$, whereas canonical sites are independent. A block growing with the full system can retain a substantial finite-population variance correction.

</details>

{{experiment:local-ensemble-equivalence}}

### The whole always knows

Now look at everything at once and ask: is the total exactly $n$? With fixed energy the answer is always yes. With fixed temperature it is yes with a probability of 27% for ten units, 8.7% for a hundred, and 0.9% for ten thousand. So the larger the system, the *easier* it is to tell the two descriptions apart, if you can count everything. Parts become equal while wholes become different.

No one measures a total of $10^{23}$ to the last unit. This is the practical reason why you may choose the description that is easier to calculate, and it is nearly always the one with fixed temperature.

<details class="scientific-extension"><summary>How different are the full distributions, and when does equivalence fail?</summary>

Even with $p=n/N$, the canonical probability of the single shell $n$ is the binomial mass $q_n$, which tends to zero at fixed interior $p$. Conditional on that shell, the canonical distribution is uniformly microcanonical. Thus the total variation distance between the full microscopic distributions is exactly $1-q_n$. It tends to one while local marginals converge, since the global event “the count is exactly $n$” distinguishes the ensembles. Canonical concentration refers to a narrow range of energy densities.

Equivalence concerns specified observables and limits. For additive systems with appropriate regularity and concavity, ensembles can agree at matching controls. If the limiting entropy at an isolated energy lies strictly below its concave envelope, there is no supporting line there to select it as an equilibrium energy at any canonical slope. A linear entropy segment can also make one slope compatible with multiple energies. Nonadditive interactions and unusual entropy curvature call for separate analysis. [Touchette, “Equivalence and nonequivalence of ensembles”](https://arxiv.org/abs/1403.6608)

</details>

## What we have, and what is missing

For ordinary matter in bulk, fixing the energy and fixing the temperature are two roads to the same place. The road matters for small systems, for forces that reach far, and where two phases can coexist. The last case is the most interesting for an engineer. There, one temperature belongs to many energies, and the substance can [split in two](why-a-fluid-splits-in-two.html).

## Right for the wrong reason?

**You see:** in a simulation of 50 units, two distant units are slightly anticorrelated. When one is up, the other tends to be down.

**Your explanation:** they repel each other.

**A rival:** the program keeps the total fixed. Each excitation here is missing there, although no force acts at all.

**What would decide?** Repeat it with 500 units. The effect of a fixed total shrinks like $1/N$ and is equal for all pairs, near or far. A real force does not care about the size of the box, and it is strongest for neighbors.

## Test your intuition

**Is the energy of a cup of coffee more certain than the energy of one drop of it?**

<details><summary>Compare your reasoning</summary>

Per gram, yes. In total, no. The cup's energy varies by more joules than the drop's, but by a smaller fraction.

</details>

**A bath must be "large". Large compared with what?**

<details><summary>Compare your reasoning</summary>

Compared with the energy it exchanges, not with some fixed number of particles. A bath is good if giving away that energy leaves its temperature nearly unchanged. For two spins, a grain of dust will do.

</details>

**Why does the entropy with a fixed total come out smaller than $Nk_Bh(x)$, and never larger?**

<details><summary>Compare your reasoning</summary>

Because fixing the total forbids something. The free system may visit neighboring totals too. It has more possibilities, and so more entropy, by the logarithm of the number of totals it really uses.

</details>
