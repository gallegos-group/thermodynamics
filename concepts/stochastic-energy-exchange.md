<!-- Stochastic energy exchange | Connect the exact equilibrium distribution to the dynamics of a lazy energy-conserving swap model. -->
## 13. Probability versus dynamics: watching energy redistribute

Our equilibrium distribution says nothing by itself about how the system evolves. An initially atypical configuration does not become typical merely because we calculated a multiplicity.

Introduce a deliberately simplified stochastic dynamics. Select two distinct units uniformly from the combined system, and swap their binary states. If their states agree, nothing changes. If their states differ, an excitation moves from one position to another. The total excitation count remains exactly conserved.

For any distinct connected pair of configurations the transition probability is symmetric. Thus the uniform measure on the fixed-excitation sector satisfies detailed balance. Any two configurations with the same count are connected by a finite sequence of swaps. Use an explicitly lazy update (with probability 1/2, do nothing; otherwise propose the swap) so the chain is aperiodic even for small edge cases. For n=0 or n=M the state space has a single configuration.

This defines a Monte Carlo model sampling the equilibrium distribution. The simulation clock counts attempted updates, not seconds. It is **fictitious time**, not a prediction of molecular relaxation rates. The choice of transition mechanism affects how quickly the distribution is approached, although the specified symmetric ergodic mechanism preserves the same equilibrium distribution.

For intuition, when an unordered cross-system pair is selected, the numbers of eligible excitation transfers from A to B and B to A are

$$
n_A(N_B-n_B),\qquad (N_A-n_A)n_B.
$$

Their difference in the direction B to A is $N_A n_B-N_B n_A=N_A n-Mn_A$. The expected one-step change is therefore

$$
\mathbb E[\Delta n_A\mid n_A]=\frac{N_A n-Mn_A}{2\binom M2},
$$

for the lazy full-pair proposal defined above. The expected drift points toward $N_A n/M$. Individual updates fluctuate in either direction. This drift describes the chosen algorithm, not a universal physical law.

At equilibrium there is still microscopic motion under this stochastic model. The subsystem energy fluctuates even though the total energy remains exactly constant. The long-run histogram of allocations should converge toward the analytical hypergeometric distribution, subject to finite sampling and correlations. The instantaneous energy need not equal the mean or the mode; neither the energy of an individual subsystem nor the multiplicity of its allocation must vary monotonically.

{{experiment:monte-carlo-exchange}}

What general physical meaning should we assign to the additive logarithmic measure and its energy derivative? The next theoretical development will address this question.

[Continue: Logarithmic multiplicity and entropy](logarithmic-multiplicity-and-entropy.html)

[Previous: Energy constraints and statistical equilibrium](energy-and-statistical-equilibrium.html)
