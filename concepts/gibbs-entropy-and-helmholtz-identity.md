<!-- Gibbs entropy and the Helmholtz identity | Generalize entropy to unequal probabilities and derive the canonical free-energy identity. -->
**Play first.** Four states are open to a system. In one case it visits all of them equally. In another it spends nearly all of its time in one of them. Are both "four states"? Invent a number that says how many states are really in use, then compare it with the [experiment](../lab/gibbs-entropy.html).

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

A useful bridge back to Section 4: if the microstates within each allocation are uniform and allocation probabilities are $P(k)$, then the ensemble Gibbs entropy obeys

$$
S_{\mathrm{Gibbs}}=-k_B\sum_k P(k)\ln P(k)+\sum_k P(k)S_{AB}(k).
$$

To see this, insert $p_i=P(k)/\Omega(k)$ for each microstate in allocation k and group the sum. At uniform equilibrium over the full shell this equals $S_{\mathrm{shell}}$. The average instantaneous allocation entropy alone is not the full ensemble entropy. If conditional distributions are not uniform the conditional Gibbs entropies replace $S_{AB}(k)$. This compact clarification connects the earlier discussion of irreversibility to our generalized entropy.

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

For our two-state model it also gives $S/Nk_B=h(x)$ exactly in the canonical ensemble: insert $\ln z=\ln(1+e^{-b})$ and $U/N\epsilon=x$, or use independent binary probabilities. Compare this with the *leading large-N* shell entropy per unit derived in Section 3, not an exact finite-N equality of ensemble entropies.

The combination $U-TS$ has emerged without introducing classical work or Legendre transformations. It will become the Helmholtz free energy. A variational interpretation requires care about the sign of temperature. The next question is why this combination governs equilibrium when a system can exchange energy with a reservoir. We will investigate arbitrary trial probability distributions and the entropy of the surroundings, then establish the appropriate variational principle and its temperature-sign qualifications. See [Helmholtz free energy and variational equilibrium](helmholtz-variational-equilibrium.html#5-why-helmholtz-free-energy-governs-equilibrium) for the derivation.

[Previous: Partition functions and thermal response](partition-function-and-thermal-response.html)

[Continue: Maximum entropy and conjugate variables](maximum-entropy-and-conjugate-variables.html)
