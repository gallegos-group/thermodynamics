<!-- Gibbs entropy and the Helmholtz identity | Generalize entropy to unequal probabilities and derive the canonical free-energy identity. -->
**Play first.** Four states are open to a system. In one case it visits all of them equally. In another it spends nearly all of its time in one of them. Are both "four states"? Invent a number that says how many states are really in use, then compare it with the [experiment](../lab/gibbs-entropy.html).

## In plain words

A system has four states. In case one it spends a quarter of its time in each. In case two it spends 97% of its time in the first and 1% in each of the others. Both have four states. But in case two you would hardly notice three of them.

We want a number that says how many states are *really in use*. For case one it should be 4. For case two it should be a little more than 1. The Gibbs entropy delivers it: $e^{S/k_B}$ is exactly 4 in the first case and $1.18$ in the second.

**How does the formula do that?** Think of surprise. Something that happens all the time does not surprise you. Something with probability $p$ surprises you by $-\ln p$. The entropy is the *average surprise* when you look at the system. If you can predict every look, the entropy is zero.

**Then a second quantity appears.** A system in a bath wants low energy, because the bath has a better use for it. It also wants many states. Put both wishes on one scale, in joules, and you get

$$
F=U-TS.
$$

The temperature is the exchange rate. It says how much energy one unit of freedom is worth. Here the combination falls out of the mathematics. The next articles show that it decides what happens.

## How much do you learn from a look? {#17-generalizing-entropy-beyond-equal-probabilities}

In a bath some states are common and others rare. If we count all of them alike, a two-state unit has the entropy $k_B\ln2$ at every temperature. That cannot be right. A very cold unit sits at the bottom practically all the time, and it has no freedom to speak of. We need a count that gives rare states less weight.

Use a trick. Do not look at one system, but at a very large number $M$ of copies, each in its own bath. If state $i$ has the probability $p_i$, about $m_i=Mp_i$ copies are in that state. And now we are back to counting. In how many ways can the states be handed out to the copies? It is the coin formula with more than two faces:

$$
W=\frac{M!}{m_1!\,m_2!\cdots}.
$$

Take the logarithm and use Stirling's approximation, $\ln m!\approx m\ln m-m$. The single terms cancel as before, and $\ln M$ drops out too:

$$
\ln W\approx-M\sum_ip_i\ln p_i .
$$

This is the entropy of $M$ copies, in units of $k_B$. One copy has its share:

$$
\boxed{S=-k_B\sum_ip_i\ln p_i}.
$$

This is the **Gibbs entropy**. Test it at its two ends. If all $\Omega$ states are equally likely, each term is $\tfrac1\Omega\ln\Omega$, and the sum is $k_B\ln\Omega$. Boltzmann's formula is included. If one state is certain, $S=0$.

**An effective number of states.** Turn the logarithm around: $\Omega_{\rm eff}=e^{S/k_B}$. It tells how many equally likely states would leave you as uncertain as the real distribution does. It need not be a whole number.

You may know this formula from another place. In 1948 Claude Shannon used it to measure information. The average number of yes-or-no questions that you must ask to find out the state is $S/(k_B\ln2)$. Entropy is what you do *not* know when you only know the macrostate.

<details class="scientific-extension">
<summary>Optional: how this entropy joins the earlier ones</summary>

A useful bridge back to the [entropies of energy exchange](entropy-and-statistical-irreversibility.html#4-three-entropy-descriptions-during-energy-exchange): if the microstates within each allocation are uniform and allocation probabilities are $P(k)$, then the ensemble Gibbs entropy obeys

$$
S_{\mathrm{Gibbs}}=-k_B\sum_k P(k)\ln P(k)+\sum_k P(k)S_{AB}(k).
$$

To see this, insert $p_i=P(k)/\Omega(k)$ for each microstate in allocation k and group the sum. At uniform equilibrium over the full shell this equals $S_{\mathrm{shell}}$. The average instantaneous allocation entropy alone is not the full ensemble entropy. If conditional distributions are not uniform the conditional Gibbs entropies replace $S_{AB}(k)$. This compact clarification connects the earlier discussion of irreversibility to our generalized entropy.

</details>

{{experiment:gibbs-entropy}}

## A new quantity falls out {#18-canonical-entropy-and-the-emergence-of-a-new-thermodynamic-quantity}

Now insert the probabilities of a system in a bath, $p_i=e^{-\beta E_i}/Z$. Their logarithm is short: $\ln p_i=-\beta E_i-\ln Z$. So

$$
S=-k_B\sum_ip_i(-\beta E_i-\ln Z)=\frac UT+k_B\ln Z .
$$

Multiply by $T$ and sort the terms:

$$
\boxed{U-TS=-k_BT\ln Z}.
$$

Look at what has happened. On the left stand energy and entropy, the two quantities that we have tracked since the first article. On the right stands the sum over states. They are joined by a single line, and nobody had to assume anything new.

The combination on the left is called the **Helmholtz free energy**,

$$
\boxed{F=U-TS=-k_BT\ln Z}.
$$

This is the bridge of statistical mechanics. *Below* it are molecules with their levels. *Above* it is thermodynamics. For the rest of the book the work always goes in the same order: find the energy levels, sum them to $Z$, cross the bridge to $F$, and differentiate.

Feel what $F$ says. If only one state is within reach, $F$ is its energy. Every further state that becomes affordable makes $Z$ larger and $F$ lower. **$F$ is an energy with a discount for freedom.**

## Worked example: what is the freedom of a bond worth?

In [the example of butane](finite-reservoir-and-canonical-ensemble.html#worked-example-how-is-butane-folded) we found that $70$ percent of butane molecules are stretched, and $15$ percent are in each of the two bent shapes. How much entropy does this choice contribute, and how much does it lower the free energy?

1. **Reason.** With three equally likely shapes it would be $R\ln3=9.1\ \mathrm{J/(mol\,K)}$. One shape dominates, so it must be less.
2. **Calculate.** $-\sum p\ln p=0.70\times0.36+2\times0.15\times1.89=0.82$. This gives $S=6.8\ \mathrm{J/(mol\,K)}$ and $\Omega_{\rm eff}=2.3$ shapes.
3. **Free energy.** Relative to a molecule that is always stretched, $F=-RT\ln Z=-2.48\times\ln1.43=-0.89\ \mathrm{kJ/mol}$.
4. **Test the bridge.** The average energy is $0.30\times3.8=1.15$, and $TS=0.298\times6.8=2.04$, both in kJ/mol. The difference is $-0.89$. The two sides agree.
5. **Judge.** The molecule *pays* $1.15$ for its bends and gets $2.04$ worth of freedom. The bargain is good, and so chains fold. Polyethylene has thousands of such bonds. To pull it straight, you must buy back all of this freedom. That is the force of a rubber band.

## What we have, and what is missing

Entropy now works for any distribution, and it is tied to $Z$ through $F=U-TS$. But why should nature care about this combination? First we look at the canonical distribution from a completely different side.

## Right for the wrong reason?

**You see:** you cool a crowd of two-state units, and its entropy falls together with its energy.

**Your explanation:** entropy falls because energy leaves.

**A rival:** entropy falls because the probability gathers on fewer states. Energy is only the usual companion.

**What would decide?** Change one without the other. Isolate the units and shrink the gap between their levels. The energy drops, but every unit stays where it is, so the probabilities do not change and neither does the entropy. Energy and entropy can be separated. [The next articles on heat and work](microscopic-energy-transfer.html) are built on this experiment.

## Test your intuition

**You rename all states of a system. Does its entropy change?**

<details><summary>Compare your reasoning</summary>

No. The formula contains only the probabilities. Entropy does not know what the states are, only how evenly they are used.

</details>

**One system effectively uses 3 states, and an independent one uses 4. How many do they use together?**

<details><summary>Compare your reasoning</summary>

Twelve. Effective numbers multiply, and entropies add. These are the dials and codes again.

</details>

**A system at positive temperature has $F$ equal to $U$. What do you know about it?**

<details><summary>Compare your reasoning</summary>

Its entropy is zero, so it sits in one single state. For every other distribution $F$ lies below $U$.

</details>
