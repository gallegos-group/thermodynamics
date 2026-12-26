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

## 17. Generalizing entropy beyond equal probabilities

A canonical system does not have equiprobable microscopic states except in special cases. Simply counting all possible states would assign the same entropy at every temperature to a two-state system, even when almost all weight is concentrated in its ground state. We need a broader definition.

Imagine M independent realizations of the same statistical system with q possible states. Let $m_i$ be the number of realizations in state i, with $\sum_i m_i=M$. The number of assignments of states to labeled realizations consistent with these populations is the multinomial

$$
W=\frac{M!}{\prod_i m_i!}.
$$

For large M at fixed q, using Stirling's approximation for the nonzero extensive populations,

$$
\ln W\simeq M\ln M-\sum_i m_i\ln m_i.
$$

Write $p_i=m_i/M$. Then

$$
\ln W\simeq M\ln M-M\sum_i p_i\ln(Mp_i)
=-M\sum_i p_i\ln p_i,
$$

because $\sum_i p_i=1$. The logarithmic count per realization motivates the discrete Gibbs entropy

$$
\boxed{S=-k_B\sum_i p_i\ln p_i}.
$$

The realizations form a conceptual ensemble, not extra particles in the original physical system. This counting argument motivates the expression; it is not a proof that the microscopic entropy of every arbitrary nonequilibrium system equals a macroscopic thermodynamic entropy without additional assumptions. Use $0\ln0=0$. In the uniform case $p_i=1/\Omega$ on the accessible states, direct substitution gives $S=k_B\ln\Omega$. A certain state has zero discrete entropy. For independent probability distributions, product probabilities imply additive Gibbs entropy by expanding the logarithm and using normalization. The effective number of states

$$
\Omega_{\mathrm{eff}}=e^{S/k_B}
$$

is a useful measure of how broadly probability is distributed. It equals the actual count for a uniform distribution, is generally noninteger, and is not a literal count otherwise. The [Gibbs entropy lab](../lab/gibbs-entropy.html) redistributes probabilities among four states, showing entropy, effective count, and normalized entropy.

<details class="scientific-extension">
<summary>Optional: how this entropy joins the earlier ones</summary>

A useful bridge back to the [entropies of energy exchange](entropy-and-statistical-irreversibility.html#4-three-entropy-descriptions-during-energy-exchange): if the microstates within each allocation are uniform and allocation probabilities are $P(k)$, then the ensemble Gibbs entropy obeys

$$
S_{\mathrm{Gibbs}}=-k_B\sum_k P(k)\ln P(k)+\sum_k P(k)S_{AB}(k).
$$

To see this, insert $p_i=P(k)/\Omega(k)$ for each microstate in allocation k and group the sum. At uniform equilibrium over the full shell this equals $S_{\mathrm{shell}}$. The average instantaneous allocation entropy alone is not the full ensemble entropy. If conditional distributions are not uniform the conditional Gibbs entropies replace $S_{AB}(k)$. This compact clarification connects the earlier discussion of irreversibility to our generalized entropy.

</details>

{{experiment:gibbs-entropy}}

## 18. Canonical entropy and the emergence of a new thermodynamic quantity

Insert the canonical probabilities into Gibbs entropy:

$$
\ln p_i=-\beta E_i-\ln Z,
$$

$$
S=-k_B\sum_i p_i(-\beta E_i-\ln Z)=k_B\beta\sum_i p_iE_i+k_B\ln Z\sum_i p_i.
$$

Hence

$$
\boxed{S=k_B(\ln Z+\beta U)}.
$$

This expression is well behaved at beta zero for finite spectra. For finite nonzero T, $k_B\beta=1/T$, and

$$
S=k_B\ln Z+\frac{U}{T},\qquad
\boxed{U-TS=-k_BT\ln Z}.
$$

For our two-state model it also gives $S/Nk_B=h(x)$ exactly in the canonical ensemble: insert $\ln z=\ln(1+e^{-b})$ and $U/N\epsilon=x$, or use independent binary probabilities. Compare this with the *leading large-N* shell entropy per unit derived in the [article on entropy](logarithmic-multiplicity-and-entropy.html#3-entropy-of-the-two-state-system), not an exact finite-N equality of ensemble entropies.

The combination $U-TS$ has emerged without introducing classical work or Legendre transformations. It will become the Helmholtz free energy. A variational interpretation requires care about the sign of temperature. The next question is why this combination governs equilibrium when a system can exchange energy with a reservoir. We will investigate arbitrary trial probability distributions and the entropy of the surroundings, then establish the appropriate variational principle and its temperature-sign qualifications. See [Helmholtz free energy and variational equilibrium](helmholtz-variational-equilibrium.html#5-why-helmholtz-free-energy-governs-equilibrium) for the derivation.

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
