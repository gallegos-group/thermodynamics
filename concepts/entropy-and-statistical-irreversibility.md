<!-- Entropy fluctuations and statistical irreversibility | Separate subsystem, allocation, and shell entropies and examine the statistical rarity of macroscopic reversals. -->
**Play first.** If you film ten gas molecules, could you tell whether the film runs backward? And with a million? Write down the number at which you think you would begin to be sure. The experiment on [macroscopic reversals](../lab/macroscopic-reversal.html) lets you test it.

## 4. Three entropy descriptions during energy exchange

Return to two subsystems, with $n_A+n_B=n$, identical gaps and fixed total energy. For a particular energy allocation k in A,

$$
S_A(k)=k_B\ln\binom{N_A}{k},\qquad S_B(n-k)=k_B\ln\binom{N_B}{n-k},
$$

$$
S_{AB}(k)=S_A(k)+S_B(n-k)=k_B\ln\left[\binom{N_A}{k}\binom{N_B}{n-k}\right].
$$

The full shell has entropy

$$
S_{\mathrm{shell}}=k_B\ln\binom{N_A+N_B}{n}.
$$

Subsystem entropies and the instantaneous allocation entropy can fluctuate. The complete shell entropy stays fixed during the exchange. Since the initial macrostate may have exceptionally few compatible configurations, the system can evolve toward far more probable macrostates without changing the underlying shell. We are not manufacturing extra microstates. For each allowed k,

$$
P(k)=\exp[(S_{AB}(k)-S_{\mathrm{shell}})/k_B].
$$

Thus the shell entropy is greater than or equal to the largest allocation entropy, and their difference is the log-normalization correction. The largest allocation is not an absorbing state; it is simply the most probable allocation (possibly tied). The [isolated entropy trajectory](../lab/isolated-entropy-trajectory.html) extends the energy-exchange Monte Carlo simulation to plot both energy and entropy and count increasing, decreasing and unchanged steps. Start far from equilibrium, then examine fluctuations after equilibration. The entropy of the instantaneous allocation can decrease during individual steps.

{{experiment:isolated-entropy-trajectory}}

## 5. Statistical irreversibility and the magnitude of fluctuations

For two equal subsystems of N units each and n=N excitations, all excitations initially in A is a single compatible configuration, $S_{\mathrm{initial}}=0$. For even N the most probable allocation is equal sharing,

$$
\Omega_{\mathrm{mode}}=\binom{N}{N/2}^2,
\qquad \Delta S/k_B=2\ln\binom{N}{N/2}.
$$

The equilibrium probability ratio of the initial allocation to the modal allocation is

$$
\frac{P_{\mathrm{initial}}}{P_{\mathrm{mode}}}=\binom{N}{N/2}^{-2}=e^{-\Delta S/k_B}.
$$

| Units per subsystem N | Probability ratio |
|---:|---:|
| 4 | 2.78e-2 |
| 10 | 1.57e-5 |
| 20 | 2.93e-11 |
| 100 | 9.82e-59 |
| 1000 | 1.37e-599 |

The absolute stationary probability of the initial allocation is instead $1/\binom{2N}{N}$. These are equilibrium probabilities, not times to recur or probabilities of a specific time-dependent trajectory. A few hundred constituents already produce overwhelming statistical preferences. The [macroscopic reversal lab](../lab/macroscopic-reversal.html) plots the ratio on a logarithmic scale.

What about microscopic information? A complete microscopic description retains more information than the population alone. Coarse-graining discards distinctions, not necessarily physical information. For reversible Hamiltonian dynamics, fine-grained ensemble entropy is conserved (with an invariant phase-space measure); coarse-grained entropy may increase. In the stochastic exchange simulation an initially concentrated ensemble can spread across the shell and its Gibbs entropy can increase as well. These are different descriptions and different dynamics. Do not identify the shell entropy, instantaneous allocation entropy and time-dependent probability-distribution entropy. Later connections include information theory, Liouville's theorem, Loschmidt's paradox, recurrence and the arrow of time; these remain open questions for the present development.

The ensemble entropy deficit measures departure from uniform equilibrium on the same shell. [Entropy under coarse-graining](entropy-of-coarse-graining.html#deterministic-motion-stochastic-motion-and-coarse-graining) shows why this deficit is nonincreasing under the doubly stochastic update. The result applies to the ensemble distribution. Recurrence times and fluctuations along individual trajectories require separate analysis.

A preliminary statistical interpretation of the second law is that the overwhelmingly dominant macroscopic equilibrium states maximize the relevant entropy for the given constraints. The exact relation between probability and entropy establishes equilibrium preference, not monotonicity of every trajectory and not a kinetic theorem. The initially constrained preparation matters. Large systems concentrate near the maximum under the usual stability and concentration conditions. Our model illustrates the emergence of effectively irreversible behavior from reversible-in-distribution stochastic rules. It does not constitute a general dynamical proof of the second law.

{{experiment:macroscopic-reversal}}

[Previous: Logarithmic multiplicity and entropy](logarithmic-multiplicity-and-entropy.html)

[Continue: Thermal equilibrium and temperature](thermal-equilibrium-and-temperature.html)
