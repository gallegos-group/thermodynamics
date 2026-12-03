<!-- Statistical equilibrium and the microcanonical ensemble | Separate constraints, accessibility, dynamics, and the postulate behind uniform shell weights. -->
## Three sets of microscopic states

An ensemble is a probability description of microscopic states for a specified physical preparation. It can be imagined as many independent repetitions of the same preparation, each with the same prescribed constraints but potentially a different microscopic configuration. It is not a collection of subsystems that must physically coexist or interact.

For example, prepare eight labeled two-state units with exactly three excitations. One preparation might choose the three occupied positions uniformly at random. Another might always place them in the same three positions. Both preparations have the same total energy, but their initial probability distributions differ. The first is uniform over the fixed-count shell; the second is concentrated on one configuration. Knowing the energy does not determine which preparation was used, and neither conservation nor the definition of an ensemble establishes that the second preparation will evolve toward the first distribution.

What does knowing the energy of an isolated system tell us about its state? Eight labeled binary units admit $2^8$ configurations. At $E=3\epsilon$, only $\binom83=56$ satisfy the energy constraint. A third set consists of the states reachable from the preparation under the specified law of motion.

If excitations cannot cross the boundary between A and B, then $n_A$ and $n_B$ are separately conserved. An allocation with two excitations in A and one in B may satisfy total energy yet be unreachable from an allocation with all three in A. A further invariant or symmetry may split state space exactly. Alternatively, there may be a route with an exceedingly small transition probability. An exactly forbidden transition and a slow connection have different long-time consequences.

## The equilibrium postulate and normalization

The **microcanonical ensemble** describes an isolated system at specified energy and other constraints, such as particle number, volume, external fields, and any relevant invariant sector. Let $\Gamma$ be the accessible set in a discrete model and $\Omega=|\Gamma|$. The equal-a-priori-probability postulate assigns

$$
p_i=\begin{cases}1/\Omega,&i\in\Gamma,\\0,&i\notin\Gamma,\end{cases}
\qquad
\sum_i p_i=1,\qquad
\langle A\rangle_{\mathrm{mc}}=\frac1\Omega\sum_{i\in\Gamma}A_i.
$$

The microcanonical average predicts the mean value of an observable across the equilibrium ensemble. It need not be the value in any one realization. In the eight-unit example, if the full three-excitation shell is uniformly weighted, symmetry gives an excitation probability of $3/8$ for each labeled unit. An individual unit is nevertheless either excited or unexcited, never fractionally excited in this model. The fraction $3/8$ describes a probability, not an intermediate microscopic state.

The normalization follows once the weights are chosen. Conservation specifies which states can be included, while equal weighting is an equilibrium assumption. If a preparation distributes probability across invariant sectors, their weights inherit that preparation and generally must be specified separately.

For coupled two-state systems with total count $n$, full accessibility gives $\binom{N_A+N_B}{n}$ shell states. If the dynamics restricts the count in A to $k_0$, only $\binom{N_A}{k_0}\binom{N_B}{n-k_0}$ states are accessible. The first ensemble has a hypergeometric allocation distribution. The second is concentrated on one allocation, even though the microscopic states within it can still fluctuate.

## Stationarity, mixing, and averages

A configuration $X_t=i$ identifies the particular state at time $t$. An ensemble $\mu_t$ describes the distribution of states at that time across repeated preparations evolved under the same dynamics. A time average follows one realization over successive observations, whereas an ensemble average combines different possible realizations at a specified time. Their agreement requires conditions on the dynamics, not merely a large number of observations. For a Markov transition matrix $P$, the ensemble evolves by $\mu_{t+1}=\mu_tP$. A stationary distribution satisfies $\pi P=\pi$.

The [lazy full-pair swap](stochastic-energy-exchange.html) illustrates three distinct conditions. Symmetric transitions give **detailed balance** under the uniform measure, so it is stationary. Swaps connect every pair of fixed-count strings by moving occupied positions to empty positions, giving **irreducibility** within the shell. The lazy step gives a self-transition and hence **aperiodicity**. A finite irreducible aperiodic chain converges in distribution to its stationary measure.

Rejecting cross-boundary proposals preserves transition symmetry. The full-shell uniform measure remains stationary, but a sharply prepared trajectory stays in its own class. Thus stationarity of the full-shell measure does not guarantee that it is approached. In a different example, a deterministic two-state flip has a stationary uniform distribution and is irreducible, but from a definite initial state its distribution alternates. Its long-run time average still agrees with the stationary average:

$$
\overline{A}_L=\frac{1}{L}\sum_{t=1}^L A(X_t),\qquad
\langle A\rangle_\pi=\sum_i\pi_iA_i.
$$

Aperiodicity is needed for convergence in distribution in the finite-chain example. Finite irreducibility suffices for the long-run time average within the relevant class. A finite trajectory can be a poor estimator because observations are correlated. For deterministic dynamics, ergodicity is relative to an invariant measure and relates time and ensemble averages for typical initial conditions and integrable observables. Mixing is stronger: appropriate distant-time correlations tend to their equilibrium product. Neither property follows from energy conservation alone. [Levin, Peres, and Wilmer, *Markov Chains and Mixing Times*](https://darkwing.uoregon.edu/~dlevin/MARKOV/)

{{experiment:restricted-energy-exchange}}

## Discrete levels and continuous shells

For exact discrete energies, $\Omega(E)$ counts states at one specified energy. For a continuous classical model an exact level typically has zero volume under the full Liouville measure. One can instead normalize the invariant measure on a thin band $[E,E+\Delta E)$:

$$
\Omega_{\Delta E}(E)=\int_{E\le H(z)<E+\Delta E}d\mu(z),\qquad
\langle A\rangle_{E,\Delta E}=
\frac{\int_{E\le H(z)<E+\Delta E}A(z)d\mu(z)}
{\Omega_{\Delta E}(E)}.
$$

Use a consistent reference phase-space cell if dimensionless counts are needed. The interval should resolve macroscopic changes and still contain enough states for the approximation. At regular energies the sharply constrained formulation uses the normalized measure proportional to $\delta(E-H)d\mu$. In canonical coordinates this induces a surface measure weighted by the reciprocal magnitude of the Hamiltonian gradient.

Define $G(E)=\int_{H\le E}d\mu$. Where it is differentiable the density of states is $g(E)=G'(E)$, with units of count per energy. The band count is $G(E+\Delta E)-G(E)\simeq g(E)\Delta E$ when the density varies little across the band. For discrete levels, $G$ is a step function and its distributional derivative consists of delta peaks weighted by the level degeneracies.

The entropy convention used here takes the logarithm of a dimensionless shell count, or of the density multiplied by a specified resolution. Use the same resolution when comparing neighboring shells. Cumulative counting includes all states below the threshold and cannot decrease with energy. A bounded spectrum can have a decreasing shell count above its maximum, which is important for this site's [shell-based treatment of negative temperature](thermal-equilibrium-and-temperature.html#7-temperature-emerges-from-the-two-state-entropy).

## How the canonical description emerges

A specified microstate $i$ of A can be paired with $\Omega_B(E_{\mathrm{tot}}-E_i)$ states of B. With weak coupling, additive energy and uniform weights on the accessible composite shell, its reduced probability is proportional to that bath count. A bath whose entropy slope remains nearly constant over the relevant transfers yields the [canonical weights](finite-reservoir-and-canonical-ensemble.html#10-counting-the-environment-for-a-specified-microstate). A is then described at prescribed inverse temperature because it can exchange energy with B, while their composite remains isolated.
