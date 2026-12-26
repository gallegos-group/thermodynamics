<!-- Statistical information and correlated fluctuations | Use relative entropy to distinguish statistical preparations and connect correlations to energy fluctuations. -->
**Play first.** Two coins lie in two closed boxes. Whenever you open one box, it shows heads half of the time. Does that tell you that the coins are independent? Guess how you could find out. Then try [correlated pairs](../lab/joint-correlations-and-entropy.html) and look at which quantity gives the secret away.

## In plain words

Think of twins who always vote alike. Ask one of them, and you are uncertain: yes or no, one full choice. Ask the other alone, and it is the same. But ask both together, and there is still only *one* choice. The pair has less freedom than two strangers, although each twin looks perfectly free.

This is the message of the article: **you cannot see correlation by looking at one member. You must look at the pair.** The missing freedom, two choices minus one, measures how much the two know about each other.

**Why should an engineer care?** Averaging works only because errors cancel. A hundred independent coins give a fraction that scatters by 5 percentage points. Now let every two coins share a correlation of only $0.1$. The scatter becomes 17 points. And it hardly improves with more coins, because the shared part never cancels. The same thing happens in a fluid near its critical point, where molecules begin to move in concert.

To measure this we need a way to compare two distributions. It is called relative entropy. Read it as the *extra surprise* that you suffer when you believe one distribution and the world follows another.

## The cost of a wrong belief {#3-information-and-relative-entropy-a-focused-supporting-development}

An event with the probability $p$ surprises you by $-\ln p$. A sure event does not surprise at all, and a one-in-a-million event surprises a lot. The entropy is the average surprise.

Now suppose that you *believe* in the probabilities $q_i$, but the world follows $p_i$. How surprised will you be on average? You feel $-\ln q_i$, and it happens with the frequency $p_i$. Subtract the surprise that is unavoidable even with the right belief:

$$
\boxed{D(p\Vert q)=\sum_ip_i\ln\frac{p_i}{q_i}}.
$$

This is the **relative entropy**. It is the extra surprise that you suffer for a wrong belief.

**Example.** You believe that a component fails $5$ percent of the time. In truth it fails half of the time. Then $D=0.5\ln\frac{0.5}{0.05}+0.5\ln\frac{0.5}{0.95}=0.83$. In the opposite case, you expect $50$ percent and the truth is $5$. Now $D=0.49$. The careless optimist suffers more than the pessimist. So $D$ is not a distance, because the two directions differ.

**It is never negative.** Nobody can be less surprised on average than the person with the right belief. The proof takes one line. The curve $\ln y$ always lies below the line $y-1$. Set $y=q_i/p_i$, multiply by $p_i$, and sum:

$$
-D=\sum_ip_i\ln\frac{q_i}{p_i}\le\sum_i(q_i-p_i)=0 .
$$

Only $p=q$ gives zero. This modest inequality, named after Gibbs, will carry a heavy load. In the next article it proves that the free energy has a minimum. Later it measures lost work.

A first use: let $q$ be uniform over $m$ states. Then $D=\ln m-S/k_B$. It cannot be negative, so no distribution over $m$ states has more entropy than the uniform one.

<details class="scientific-extension">
<summary>Optional: nonuniform reference and degeneracy</summary>

For a strictly positive reference $q_i$, minimizing $D(p\Vert q)$ subject to normalization and a feasible interior mean energy gives

$$
\partial_{p_i}\mathcal L=\ln(p_i/q_i)+1+\alpha+\lambda E_i=0,
$$
$$
p_i=\frac{q_i e^{-\lambda E_i}}{\sum_j q_j e^{-\lambda E_j}}.
$$

If a reference has zero weights, restrict the admissible support for finite divergence. This is useful physically when grouping equiprobable microstates into energy levels with degeneracies $g_j$: the reference on levels is proportional to $g_j$, not uniform. The resulting weights are $g_j e^{-\beta E_j}/\sum_k g_k e^{-\beta E_k}$. [Compare state and level weights in the degeneracy experiment](../lab/canonical-degeneracy.html).

</details>

## Parts that know about each other {#4-correlations-entropy-and-collective-fluctuations}

Look at two units, A and B. You can describe each one by itself, with $p_A(i)$ and $p_B(j)$. Or you can describe the pair, with $p_{AB}(i,j)$. If the units are independent, the pair adds nothing new: $p_{AB}=p_Ap_B$. So measure how wrong the belief in independence is:

$$
\boxed{I(A;B)=D(p_{AB}\Vert p_Ap_B)=\frac{S_A+S_B-S_{AB}}{k_B}\ge0}.
$$

This is the **mutual information**. It says how much you learn about B by looking at A. The entropy of a pair is never more than the sum of the parts, and it is less by exactly what they know about each other.

**Entropy is additive only for strangers.** For large pieces of matter this hardly matters, because only molecules near the common border know about each other. For single molecules it can be the main thing.

### A pair with a dial

Take two units that each show $0$ or $1$ with equal chance. Tie them with a number $c$ between $-1$ and $1$:

| | $00$ | $01$ | $10$ | $11$ |
|---|---:|---:|---:|---:|
| Probability | $\frac{1+c}{4}$ | $\frac{1-c}{4}$ | $\frac{1-c}{4}$ | $\frac{1+c}{4}$ |

At $c=0$ they are strangers. At $c=1$ they always agree, and at $c=-1$ they always differ. Whatever $c$ is, each unit alone looks like a fair coin. **Nobody who looks at one unit can find the dial.**

Look at the pair, and it shows in two ways. The shared information is

$$
I=\frac{1+c}{2}\ln(1+c)+\frac{1-c}{2}\ln(1-c),
$$

which is zero for strangers and $\ln2$ for both extremes. And if state $1$ carries the energy $\epsilon$, the energy of the pair scatters by

$$
\operatorname{Var}(E)=\frac{\epsilon^2(1+c)}{2}.
$$

The two measures say different things. The entropy knows *how strongly* the units are tied. The fluctuation also knows *in which direction*. Units that agree swing together, and units that disagree cancel each other's swings.

{{experiment:joint-correlations-and-entropy}}

### Who sets the dial?

In real matter, forces do. Let agreeing neighbors gain the energy $J$ and disagreeing ones lose it. Then the pair has the average energy $-Jc$. Energy wants $c=1$. But being tied costs entropy, $k_BI(c)$. The balance is the bargain that we know, and the minimum of $-Jc+k_BT\,I(c)$ lies at

$$
\boxed{c=\tanh\frac{J}{k_BT}}.
$$

Cold units agree, and hot ones ignore each other. In between, the correlation tells you how strong the force is compared with $k_BT$. This little formula is the seed of the theory of magnets and of liquids near their critical point.

## When averaging stops working {#when-averaging-stops-working}

Our whole trust in macroscopic physics rests on $\sigma\propto1/\sqrt N$. It assumed strangers. Give every pair in a crowd the same correlation $c$, and the variance of the average becomes

$$
\boxed{\operatorname{Var}(\text{average})=\sigma^2\left[\frac1N+\frac{N-1}{N}\,c\right]}.
$$

The first term dies out as the crowd grows. The second does not. It is the part that all members share, and no amount of averaging can remove it. A crowd of a million with $c=0.1$ is as unreliable as ten strangers.

Fortunately, in ordinary matter a molecule only knows about its near neighbors. A crowd of $N$ molecules then acts like a smaller crowd of independent *clusters*, and the average is still sharp. Trouble comes when the clusters grow as large as the system. This happens at a [critical point](near-the-critical-point.html).

{{experiment:collective-fluctuations}}

## Worked example: how many independent sensors do you have?

A reactor has $100$ thermometers. Each one has a random error of $1\,\mathrm K$. The errors of any two have a correlation of $0.1$, because all share the same drafts and the same power supply. How well do you know the average temperature?

1. **Reason.** If they were strangers, the error would be $1/\sqrt{100}=0.1\,\mathrm K$. The shared part puts a floor under it.
2. **Calculate.** $\operatorname{Var}=1/100+0.99\times0.1=0.109$, so the error is $0.33\,\mathrm K$.
3. **Translate.** Independent sensors with this error would number $1/0.109\approx9$. You bought a hundred and got nine.
4. **Judge.** Buying $900$ more brings the error from $0.33$ to $0.32$. Giving the sensors separate power supplies might bring it to $0.1$. Before you collect more data, ask what the data have in common.

## What we have, and what is missing

Relative entropy measures how wrong a description is, and mutual information measures how much two parts know about each other. Now we use the first to answer an old question: why does a system in a warm room seek the lowest $F$?

## Right for the wrong reason?

**You see:** the average of a hundred sensors scatters by 17%, although you expected 5%.

**Your explanation:** each sensor is noisier than the data sheet says.

**A rival:** each sensor is fine, but all of them stand in the same draft of air. Their errors are correlated.

**What would decide?** Look at one sensor alone, which tests its own noise. Then double the number of sensors. Independent noise falls by $\sqrt2$. A shared error stays. More data of the same kind cannot repair a common cause.

## Test your intuition

**Two units always do the same, and two others always do the opposite. Which pair has more entropy?**

<details><summary>Compare your reasoning</summary>

Neither. In both cases one choice settles everything. But their energies differ. The first pair swings between nothing and two portions, and the second always has exactly one. Entropy tells you how much they are tied, not how.

</details>

**Can three coins all be perfectly opposite to each other?**

<details><summary>Compare your reasoning</summary>

No. If A is opposite to B, and B to C, then A equals C. A crowd cannot all disagree. For three fair coins the common correlation cannot go below $-1/2$ from the variance bound, and with two faces only $-1/3$ can really be reached.

</details>

**Why is relative entropy not a distance?**

<details><summary>Compare your reasoning</summary>

Because it depends on who is surprised. If you expect a fair coin and get a biased one, you suffer a different surprise than somebody who expects the biased coin and gets the fair one.

</details>
