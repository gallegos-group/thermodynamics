<!-- Energy constraints and statistical equilibrium | Introduce energy in two-state systems and derive the equilibrium probabilities of energy allocations. -->
**Play first.** Two groups of units share ten portions of energy. One group is three times as large. Guess the most likely split, and guess whether you would ever see all ten portions in the small group. Then try it in [Coupled equilibrium](../lab/coupled-equilibrium.html). If your guess was "in proportion to size", ask yourself which rule told you so. The article finds the rule.

## In plain words

Take two small groups, A and B, with two units each. Together they own two portions of energy, and each unit can hold at most one. How can they share?

- **Both portions in A:** one arrangement.
- **Both in B:** one arrangement.
- **One each:** A can hold its portion in two ways and B in two ways, so $2\times2=4$ arrangements.

There are six arrangements in total. If none of them is special, you find the energy shared evenly in four looks out of six. No force pulls the energy toward fairness. There are just *more ways* to be shared.

With four units this is a mild preference. With $10^{23}$ units it becomes a certainty, for the same reason that a million coins never show all heads. This is the thought behind equilibrium: **the world wanders among its arrangements without a preference, and we find it where most of them are.**

Two things are needed to make this precise. We must say which arrangements are allowed, because energy cannot appear from nothing. And we must state openly the assumption that none of the allowed ones is special.

## 7. From configurations to physical states

Replace the coins with N distinguishable two-state units, such as idealized localized spins with two allowed energy levels in a fixed external field. Take the lower energy to be zero and the upper energy to be a positive constant $\epsilon$. The choice of zero is a reference convention.

$$
E_i(s_i)=\epsilon s_i,\qquad s_i\in\{0,1\}.
$$

For noninteracting units the total energy is additive:

$$
E(\boldsymbol{s})=\sum_i E_i(s_i)=\epsilon\sum_i s_i=n\epsilon.
$$

We have introduced a physical meaning for the same mathematical configurations. The population n now determines the energy. The multiplicity becomes the number of configurations at a specified energy:

$$
\Omega(E)=\binom{N}{E/\epsilon},
$$

when $E/\epsilon$ is an integer between zero and N, and zero otherwise. This is a discrete count at an energy level, not a continuous density of states.

We are not yet assigning a probability to an upper-state unit, and we have not introduced a thermal reservoir or temperature.

## 8. Physical constraints and compatible states

The boundary of a physical system determines which exchanges with its surroundings are permitted. We distinguish three idealized classes:

- An **open system** permits matter to cross its boundary and may also exchange energy.
- A **closed system** does not exchange matter across its boundary, but energy may cross through heat or work.
- An **isolated system** exchanges neither matter nor energy with its surroundings.

A sealed vessel heated from outside is closed, not isolated. A flowing section of pipe is open. A perfectly insulated, rigid, sealed vessel with no other energy transfer is an idealization of an isolated system. Insulation alone does not ensure isolation: a moving insulated piston can still transfer energy through work. We will define heat and work more precisely when we develop the first law.

These classifications concern permitted exchanges, not whether a particular exchange happens to vanish at an instant. They also depend on the chosen boundary. For the fixed-field two-state model, isolation means that the total energy is conserved and no units enter or leave. The energy gap and number of units are fixed model parameters.

Consider an isolated eight-unit system with fixed energy $E=3\epsilon$. There are $2^8=256$ configurations in the full binary model, but only

$$
\Omega(3\epsilon)=\binom83=56
$$

are compatible with the energy constraint. A state with four excitations cannot occur at this energy.

More formally, let $\mathcal X$ denote the full state space and define the constrained subset

$$
\mathcal X_E=\{\boldsymbol{s}\in\mathcal X:E(\boldsymbol{s})=E\},
\qquad \Omega(E)=|\mathcal X_E|.
$$

Knowing energy exactly still leaves many microscopic possibilities. A macroscopic constraint does not generally determine the microscopic state.

Distinguish three ideas:

- Possible states: all states admitted by the model.
- Constraint-compatible states: states satisfying the specified conserved quantities and boundary conditions.
- Dynamically reachable states: states that can actually be reached from a specified initial state under the allowed dynamics.

A strictly noninteracting system may not possess a mechanism for exchanging excitations. Energy compatibility does not guarantee dynamical accessibility or equilibration. We will introduce an idealized energy-exchange mechanism later.

{{experiment:energy-constraints}}

## 9. Two systems exchanging energy

Consider systems A and B with $N_A$ and $N_B$ distinguishable two-state units and the same energy gap $\epsilon$. Initially their energies are $E_A=n_A\epsilon$ and $E_B=n_B\epsilon$. Establish a weak coupling that permits energy exchange without particle exchange. The composite system is isolated, and we neglect the coupling energy in the energy accounting.

$$
E_A+E_B=E,\qquad n_A+n_B=n.
$$

The outer boundary encloses A and B together; the internal boundary separates them. Each subsystem is closed but not isolated from the other. The composite is isolated. The fixed external field does not perform work through a changing field parameter in this model.

Weak coupling serves two different purposes. It permits transitions that redistribute energy, while its contribution to the energy is neglected relative to the subsystem energies. More generally, the composite energy includes an interaction contribution in addition to the two subsystem energies. The additive expression above is exact in our idealized exchange model and is an approximation when a physical interaction energy is neglected. Weak coupling by itself does not establish that every compatible configuration can be reached; the allowed dynamics must also be considered.

A quantity can fluctuate within a subsystem while remaining conserved in the composite system. The allowed range of the excitation count in A is

$$
\max(0,n-N_B)\leq n_A\leq\min(N_A,n).
$$

For each allocation, every compatible configuration of A can be paired with every compatible configuration of B. Thus

$$
\Omega_{AB}(n_A)=\Omega_A(n_A)\Omega_B(n-n_A)
=\binom{N_A}{n_A}\binom{N_B}{n-n_A}.
$$

For $N_A=N_B=6$ and n=6:

| n_A | n_B | Multiplicity A | Multiplicity B | Combined multiplicity |
|---:|---:|---:|---:|---:|
| 0 | 6 | 1 | 1 | 1 |
| 1 | 5 | 6 | 6 | 36 |
| 2 | 4 | 15 | 15 | 225 |
| 3 | 3 | 20 | 20 | 400 |
| 4 | 2 | 15 | 15 | 225 |
| 5 | 1 | 6 | 6 | 36 |
| 6 | 0 | 1 | 1 | 1 |

The sum is 924. Conservation permits all seven allocations. It does not tell us which is most probable. Counting shows that there are 400 times as many configurations for the balanced allocation as for either extreme allocation.

## 10. The statistical equilibrium assumption

A system is in **statistical equilibrium** when its equilibrium probability distribution is unchanged by the allowed dynamics, with the external constraints held fixed. Individual microscopic states can continue to change, and instantaneous subsystem energies can fluctuate. Equilibrium does not require molecular motion to cease or every microscopic transfer to vanish. For the isolated exchange model, the equilibrium distribution will have no net mean energy transfer between the subsystems.

Time-independent macroscopic measurements alone do not establish thermodynamic equilibrium. A fluid flowing through a pipe may have a steady temperature and density profile while matter and energy continually pass through it. A **steady state** is a description whose specified macroscopic quantities do not change with time; a driven steady state can sustain currents and gradients. Equilibrium is more restrictive. Even a stationary microscopic distribution need not be the equilibrium distribution appropriate to a specified preparation and constraints.

We now need a statistical assumption beyond conservation and counting. For an isolated system in microcanonical statistical equilibrium, assign equal probability to the microstates in the specified accessible energy sector, assuming the relevant constraints and invariant sectors have been accounted for. In this idealized model we assume the full fixed-excitation sector is sampled.

This is the postulate of equal a priori probabilities. It is not a theorem of combinatorics. Actual microscopic dynamics can have further conserved quantities, disconnected regions, or very long relaxation times. For classical continuous systems an appropriate phase-space measure and energy shell are needed; our finite discrete model avoids that complication.

Counting all configurations across allocations gives

$$
\Omega_{\rm total}(n)=\sum_k\binom{N_A}{k}\binom{N_B}{n-k}
=\binom{N_A+N_B}{n}.
$$

The last equality (Vandermonde's identity) counts the same configurations directly by selecting n excited positions among all units.

Consequently, the exact equilibrium probability is

$$
\boxed{P(n_A)=\frac{\binom{N_A}{n_A}\binom{N_B}{n-n_A}}{\binom{N_A+N_B}{n}}.}
$$

This hypergeometric distribution is zero outside the allowed range. In contrast to the biased coin example, we derive the population probabilities from the physical constraint and the statistical equilibrium assumption.

{{experiment:coupled-equilibrium}}

## 11. What does equilibrium equalize?

Let $M=N_A+N_B$ and $q=n/M$. Symmetry of all M positions gives an excitation probability q for each unit, hence

$$
\langle n_A\rangle=N_Aq,\qquad\langle n_B\rangle=N_Bq.
$$

The exact variance for M greater than one is

$$
\operatorname{Var}(n_A)=N_Aq(1-q)\frac{N_B}{M-1}.
$$

To see the origin of the finite-size correction, two distinct positions have joint excitation probability $n(n-1)/[M(M-1)]$. Their covariance is $-q(1-q)/(M-1)$ because the total excitation count is fixed. Summing the variances and pair covariances over positions in A gives the stated result.

Mean energies follow by multiplying populations by $\epsilon$; energy variance follows by multiplying population variance by $\epsilon^2$.

$$
\frac{\langle E_A\rangle}{N_A}=\frac{\langle E_B\rangle}{N_B}=\epsilon q.
$$

The model equalizes mean energy per unit, not total energy. Mean and most probable integer allocation need not coincide. For example, with $N_A=5$, $N_B=49$, and n=8, the mean population in A is 40/54, while the most probable integer allocation is zero. Small systems can have broad distributions and significant finite-size effects.

This equality of energy per unit is a consequence of the identical independent-unit model, not a universal equilibrium condition. Systems with different energy spectra or interactions need not have the same mean energy per constituent at equilibrium.

## 12. A universal candidate: maximizing multiplicity

For two general weakly coupled systems with multiplicities $\Omega_A(E_A)$ and $\Omega_B(E_B)$, suppose energy is the only exchanged conserved quantity and the combined energy is fixed. The probability of an energy allocation is proportional to

$$
\Omega_{AB}(E_A)=\Omega_A(E_A)\Omega_B(E-E_A).
$$

Before taking a continuous derivative, return to the exact binary model. Write $k=n_A$ and let $k$ and $k+1$ both be allowed allocations. Cancellation of factorials in the hypergeometric probabilities gives

$$
\frac{P(k+1)}{P(k)}=\frac{N_A-k}{k+1}\frac{n-k}{N_B-n+k+1}.
$$

The first factor compares the number of configurations in A after gaining an excitation; the second compares the number in B after losing one. A ratio greater than one means that the neighboring allocation with one more excitation in A is more probable; a ratio less than one means it is less probable. At an interior mode, the ratio from the preceding allocation is at least one and the ratio to the following allocation is at most one. Equality can produce tied modes. At a boundary only the allowed neighbor is compared.

For example, take $N_A=20$, $N_B=40$, and $n=24$. The ratios at $k=7$ and $k=8$ are $221/192$ and $192/225$, respectively. The ratio decreases with $k$ throughout the allowed neighboring pairs, so the unique mode is $k=8$. The two fractions are then both 0.4. This agreement of mode and mean is particular to this example; it is not required in a finite system.

Taking logarithms makes the two subsystem contributions explicit:

$$
\ln\frac{P(k+1)}{P(k)}=
[\ln\Omega_A(k+1)-\ln\Omega_A(k)]
+[\ln\Omega_B(n-k-1)-\ln\Omega_B(n-k)].
$$

Here the multiplicities are written as functions of excitation count. In energy notation, with $E_A=k\epsilon$ and $E_B=(n-k)\epsilon$, a transfer increases $E_A$ by $\epsilon$ and decreases $E_B$ by the same amount. If the logarithmic multiplicities admit smooth interpolations whose slopes vary little over this energy increment, the leading Taylor term is

$$
\ln\frac{P(k+1)}{P(k)}\approx\epsilon\left(\frac{\partial\ln\Omega_A}{\partial E_A}-\frac{\partial\ln\Omega_B}{\partial E_B}\right).
$$

The derivatives are evaluated at the initial allocation, holding the other subsystem constraints fixed. This is an approximation to the finite difference, not an exact equality for a finite discrete spectrum. The sign of the exact ratio compares equilibrium probabilities; it does not by itself specify transition rates or guarantee the direction of an individual transfer.

For discrete systems, compare products at allowed energies. For a smooth large-system description, use multiplicities in consistent narrow energy bins (or an appropriate density-of-states formulation). At a differentiable interior maximum with positive multiplicities,

$$
0=\frac{d\Omega_{AB}}{dE_A}
=\Omega_B\frac{\partial\Omega_A}{\partial E_A}-\Omega_A\frac{\partial\Omega_B}{\partial E_B}.
$$

Dividing by the product gives

$$
\boxed{\frac{\partial\ln\Omega_A}{\partial E_A}=\frac{\partial\ln\Omega_B}{\partial E_B}.}
$$

We have identified a general stationarity condition without prescribing what physical property must equalize. A stationary point is not necessarily a maximum. A strictly negative second derivative of the combined logarithm is sufficient for a local maximum, while global equilibrium requires comparing all allowed allocations, including boundaries. Multiple peaks or broad distributions require additional care.

We have two reasons to examine the logarithm of multiplicity. For fixed subsystem allocations, multiplication of independent configuration counts becomes addition:

$$
\ln\Omega_{AB}=\ln\Omega_A+\ln\Omega_B.
$$

Moreover, its derivative appears naturally in the equilibrium condition. Define the dimensionless mathematical quantity $L(E)=\ln\Omega(E)$ for positive multiplicity. Then the favored allocation maximizes

$$
L_A(E_A)+L_B(E-E_A),
$$

and an interior stationary allocation satisfies

$$
\frac{\partial L_A}{\partial E_A}=\frac{\partial L_B}{\partial E_B}.
$$

The logarithm of the total count after summing over allocations is not exactly the logarithm of the largest product. The latter may dominate in an appropriate large-system limit. Do not conflate them in finite systems.

The additive logarithmic measure and its energy derivative give us a starting point for the next theoretical development. First, we examine how a system can explore the allocations we have counted.

## Right for the wrong reason?

**You see:** two groups in contact share the energy in proportion to their sizes.

**Your explanation:** nature divides fairly, the same amount for everybody.

**A rival:** nature only maximizes the number of arrangements. Fair shares are an accident that happens because all units are identical.

**What would decide?** Give the units in B a gap twice as large. If fairness were the rule, the energy per unit would stay equal. Counting predicts otherwise. When a typical unit of A holds $0.27$ of its gap $\epsilon$, a unit of B holds $0.24\,\epsilon$ on average. Something is still equal, but it is not the energy. The [article on temperature](thermal-equilibrium-and-temperature.html) finds out what.

## Test your intuition

**Could you ever see all the energy in the smaller group?**

<details><summary>Compare your reasoning</summary>

Yes, if it has room for it. That arrangement is as likely as any other single arrangement. It is rare only because it stands alone against a crowd.

</details>

**A has one unit and B has three. They share two portions. How often is the unit in A excited?**

<details><summary>Compare your reasoning</summary>

Half of the time. If A is excited, the other portion has 3 places in B. In total there are $\binom42=6$ arrangements, so the chance is $3/6$. You can also see it without counting: two portions on four equal units fill each one half of the time.

</details>

**At equilibrium, has everything stopped?**

<details><summary>Compare your reasoning</summary>

No. Portions keep moving. Only the *probabilities* have stopped changing. Look at a busy square from a tower: the crowd looks steady, although every person is walking.

</details>
