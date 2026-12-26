<!-- Statistical equilibrium and the microcanonical ensemble | Ask why we may call all microstates equally likely, and find out when we may not. -->
**Play first.** In the [restricted exchange experiment](../lab/restricted-energy-exchange.html), close the wall between the two sides and let the system run. It obeys the same energy conservation as before. Does it reach the same equilibrium?

## In plain words

A new deck of cards is in perfect order. Nobody would bet that the top card is random. Now shuffle it. After one shuffle, a clever player can still guess a lot. After [about seven good ones](https://www.stat.berkeley.edu/~aldous/157/Papers/bayer_diaconis.pdf), all orders are practically equally likely, and it no longer matters how the deck began.

Notice what made this true. It was not our ignorance. A deck does not become random because we have not looked at it. It was the **shuffling**.

Now shuffle differently. Divide the deck into red and black, and shuffle each half alone, for as long as you like. You will never find a red card in the black half. The shuffling is perfect, but it cannot *reach* most of the orders.

This is all we need to know about the great assumption of statistical mechanics, that all allowed microstates are equally likely. It contains two questions:

- Which states can the motion reach?
- Has it had the time to shuffle?

The laws of conservation answer neither of them.

## Allowed is not the same as reachable {#three-sets-of-microscopic-states}

Take eight units that are up or down. There are three sets of states, each inside the one before.

1. **All that can be written down:** $2^8=256$.
2. **All with the right energy.** With three excitations: $\binom83=56$.
3. **All that can be reached** from where the system began, by the motion it really has.

If excitations cannot pass from the left four units to the right four, and all three began on the left, then only $\binom43=4$ of the 56 states are reachable. The energy is right in all 56, but 52 of them will never occur.

There is also a case in between. A path may exist and be so narrow that nobody finds it. Diamond is such a case. The path to graphite is open, but at room temperature it takes far longer than the age of the Earth. For our predictions, a very slow path is a closed one until we wait long enough.

An **ensemble** is a way to talk about this. Imagine that you prepare the system a million times, always by the same recipe. The ensemble tells you what fraction is in each microstate. "Put three excitations at random" and "always put them in the first three places" are two recipes with the same energy and different ensembles.

## The assumption, stated carefully {#the-equilibrium-postulate-and-normalization}

For an isolated system in equilibrium, let $\Omega$ be the number of states it can reach. We assume

$$
\boxed{p_i=\frac1\Omega\ \text{ for each reachable state},\qquad p_i=0\ \text{ otherwise}}.
$$

This is called the **microcanonical ensemble**. The average of any quantity is then a plain average over the reachable states.

Conservation tells us which states to put on the list. The equal weights are an extra statement about equilibrium. They are supported by the mechanics of shuffling below, and by a century and a half of correct predictions.

### Worked example: a wall changes the answer

Eight units, four on each side, three excitations, all on the left at the start.

1. **Wall open.** All 56 states are equally likely. The chance that one given unit is up is $3/8$, on either side.
2. **Wall closed.** Only 4 states are reachable. A left unit is up with probability $3/4$, and a right unit never.
3. **Compare the entropies.** They are $k_B\ln56=4.03\,k_B$ and $k_B\ln4=1.39\,k_B$. Opening the wall is worth $k_B\ln14$.
4. **Judge.** The energy is the same in both cases. The equilibrium depends on what the walls allow. To use the formula you must know your walls.

Remember also that $3/8$ is a probability. No unit is ever three eighths excited.

<details class="scientific-extension"><summary>Normalization, and preparations that mix separate classes</summary>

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

</details>

## Why does shuffling make things equal? {#stationarity-mixing-and-averages}

Look at two states $i$ and $j$ and the traffic between them. Suppose that the step from $i$ to $j$ is as likely as the step back. This is true for our [exchange of energy](stochastic-energy-exchange.html), where a swap and its reverse are the same action.

If more members of the ensemble are in $i$ than in $j$, more will leave $i$ than arrive. The difference shrinks. If both hold equal numbers, the traffic is balanced, and nothing changes any more. **Equal weights are the point where the traffic stops having a net effect.**

Three conditions are hidden in this argument.

- **Balance.** The equal distribution must stay as it is under the motion. Symmetric steps guarantee this.
- **A connected network.** You must be able to go from every state to every other one. A closed wall breaks this. Then each island becomes equal inside, but the islands never compare.
- **No marching in step.** Imagine two states and a rule that always switches. A crowd that starts in one state is all here, then all there, then all here again. It never spreads. A little irregularity, such as a chance to stay, removes this.

With all three, a finite system forgets its beginning. The mathematics calls them stationarity, irreducibility, and aperiodicity.

### One long film, or many photographs?

We have imagined a million copies at one moment. In the laboratory you usually have one sample and watch it for a while. Do the two averages agree? They do if the one sample visits everything in proportion. It need not visit *every* state. A gas has far too many, and it would never finish. It is enough that the quantity you measure has gone through its typical values many times.

This is where patience matters. If one excitation is trapped for an hour, a film of one minute shows you a different "equilibrium".

<details class="scientific-extension"><summary>The three conditions for a Markov chain, and what ergodicity means</summary>

A configuration $X_t=i$ identifies the particular state at time $t$. An ensemble $\mu_t$ describes the distribution of states at that time across repeated preparations evolved under the same dynamics. A time average follows one realization over successive observations, whereas an ensemble average combines different possible realizations at a specified time. Their agreement requires conditions on the dynamics, not merely a large number of observations. For a Markov transition matrix $P$, the ensemble evolves by $\mu_{t+1}=\mu_tP$. A stationary distribution satisfies $\pi P=\pi$.

The [lazy full-pair swap](stochastic-energy-exchange.html) illustrates three distinct conditions. Symmetric transitions give **detailed balance** under the uniform measure, so it is stationary. Swaps connect every pair of fixed-count strings by moving occupied positions to empty positions, giving **irreducibility** within the shell. The lazy step gives a self-transition and hence **aperiodicity**. A finite irreducible aperiodic chain converges in distribution to its stationary measure.

Rejecting cross-boundary proposals preserves transition symmetry. The full-shell uniform measure remains stationary, but a sharply prepared trajectory stays in its own class. Thus stationarity of the full-shell measure does not guarantee that it is approached. In a different example, a deterministic two-state flip has a stationary uniform distribution and is irreducible, but from a definite initial state its distribution alternates. Its long-run time average still agrees with the stationary average:

$$
\overline{A}_L=\frac{1}{L}\sum_{t=1}^L A(X_t),\qquad
\langle A\rangle_\pi=\sum_i\pi_iA_i.
$$

Aperiodicity is needed for convergence in distribution in the finite-chain example. Finite irreducibility suffices for the long-run time average within the relevant class. A finite trajectory can be a poor estimator because observations are correlated. For deterministic dynamics, ergodicity is relative to an invariant measure and relates time and ensemble averages for typical initial conditions and integrable observables. Mixing is stronger: appropriate distant-time correlations tend to their equilibrium product. Neither property follows from energy conservation alone. [Levin, Peres, and Wilmer, *Markov Chains and Mixing Times*](https://darkwing.uoregon.edu/~dlevin/MARKOV/)

</details>

{{experiment:restricted-energy-exchange}}

## How do you count when energy is continuous? {#discrete-levels-and-continuous-shells}

Units with separate levels are easy to count. For atoms that move freely, the energy can have any value. Asking for *exactly* one energy is like asking how many people are exactly 1.700000… m tall. Nobody is. You ask how many are between 1.70 and 1.71 m.

So we count the states in a thin band, from $E$ to $E+\Delta E$. If the band is narrow, the count is

$$
\Omega\simeq g(E)\,\Delta E,
$$

and $g(E)$ is called the **density of states**, the number of states per unit of energy.

Does the entropy then depend on the width that we chose? Yes, but not in a way that matters. A band ten times wider adds $k_B\ln10$ to an entropy of the order of $10^{23}k_B$, and it adds the same amount for every energy. The temperature, which is a slope, does not notice.

<details class="scientific-extension"><summary>Shells in phase space</summary>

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

</details>

## From fixed energy to fixed temperature {#how-the-canonical-description-emerges}

Few things in the laboratory are isolated. Most sit in a bath. We do not need a new assumption for them. Take the small system and its bath *together* as one isolated system, with all joint states equally likely. If the small system is in the state $i$, the bath has the remaining energy, and a certain number of states with it. More states of the bath mean a more likely $i$. This is the whole origin of the [canonical weights](finite-reservoir-and-canonical-ensemble.html#10-counting-the-environment-for-a-specified-microstate) $e^{-E_i/k_BT}$.

So unequal probabilities for the part follow from equal probabilities for the whole.

## What we have, and what is missing

The assumption of equal weights has become a statement about motion: reach everything, and shuffle long enough. For a few systems this has been proved. For most real matter it is a very well tested assumption. The interesting systems are those that break it: glasses, diamonds, folded proteins that are stuck. There, the question is no longer *what is equilibrium?* but *how long must I wait?*

## Right for the wrong reason?

**You see:** a sample gives the same value today, tomorrow, and next week.

**Your explanation:** it is in equilibrium, and all its states are equally likely.

**A rival:** it has settled in one island of states and cannot leave.

**What would decide?** Prepare it in a different way and see whether the memory survives. Cool one glass quickly and one slowly. If their densities differ and stay different, the material remembers its history. Equilibrium has no memory.

## Test your intuition

**A coin lies on the table under a cup. You have not looked. Is it "equally likely" to be heads or tails because of thermodynamics?**

<details><summary>Compare your reasoning</summary>

No. That is a statement about your knowledge. The coin is not shuffled by anything. In statistical mechanics the equal weights describe a system that really moves among its states.

</details>

**The walls let through energy but not particles. Which states belong on the list?**

<details><summary>Compare your reasoning</summary>

All states with the right total energy and the original number of particles on each side. Every conserved quantity shortens the list.

</details>

**Can a system be in one definite microstate and in equilibrium at the same time?**

<details><summary>Compare your reasoning</summary>

At each moment it *is* in one definite microstate. Equilibrium describes how such moments are distributed over a long time, or over many copies. A single photograph cannot tell you.

</details>
