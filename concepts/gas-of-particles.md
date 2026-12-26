<!-- From two-state units to a gas of particles | Count the states of moving atoms to derive the ideal-gas law, heat capacity, absolute entropy, and chemical potential. -->
## What changes when the units can move?

Part I built entropy, temperature, and free energy from units with two states. A gas atom seems far from that model. It can be anywhere in its container and move at any speed. Can the same method still work when the list of states looks endless?

It can. We need three steps. First list the energy states of one atom in a box. Then sum their Boltzmann weights. Finally count many atoms without counting the same state twice. The result gives the ideal-gas law, its heat capacity, and an absolute entropy that can be compared with measurements.

The model makes these assumptions:

- The atoms do not interact, so the total energy is the sum of single-atom energies.
- Each atom has only translational energy. Its electrons stay in a single nondegenerate ground state, which is accurate for noble gases at ordinary temperatures.
- The gas is in equilibrium with a reservoir at temperature $T$, in a rigid box of volume $V$.
- The box is large and the gas is dilute, in a sense made precise below.

## The states of one atom in a box

An atom confined to a line of length $L$ behaves as a standing wave that vanishes at both walls. Only a whole number of half wavelengths fits, so its momentum has magnitude $hn/(2L)$ and its energy is

$$
\varepsilon_n=\frac{h^2n^2}{8mL^2},\qquad n=1,2,3,\ldots
$$

Here $h$ is Planck's constant and $m$ is the mass of the atom. We take this result from quantum mechanics. Everything after it is the statistical method of Part I.

The [canonical distribution](finite-reservoir-and-canonical-ensemble.html) gives each state a weight $e^{-\beta\varepsilon_n}$ with $\beta=1/(k_BT)$. The partition function for motion along the line is

$$
q_1=\sum_{n=1}^{\infty}e^{-\beta h^2n^2/(8mL^2)}.
$$

In a laboratory container the levels are extremely close together, so neighboring terms are almost equal and the sum becomes an integral:

$$
q_1\approx\int_0^\infty e^{-\beta h^2n^2/(8mL^2)}\,dn=\frac{L}{\Lambda},\qquad
\boxed{\Lambda=\frac{h}{\sqrt{2\pi mk_BT}}}.
$$

The length $\Lambda$ is the thermal wavelength. It is comparable to the quantum wavelength of an atom moving at a typical thermal speed. The integral slightly overcounts. When $L$ is several times $\Lambda$ or more, the sum is $L/\Lambda-\tfrac12$ with an exponentially small error. For argon at $298.15\,\mathrm K$, $\Lambda=16.0\,\mathrm{pm}$, so a $1\,\mathrm{cm}$ line has $L/\Lambda\approx6\times10^8$ and the correction is negligible.

Motion in three directions is independent, so the weights multiply:

$$
\boxed{q=\frac{V}{\Lambda^3}}.
$$

Read $q$ as the approximate number of translational states that are thermally accessible to one atom. A larger box, a heavier atom, or a higher temperature makes more states accessible.

### The same count from position and momentum

A classical description specifies position $\mathbf r$ and momentum $\mathbf p$. Integrating the Boltzmann weight over both gives

$$
\int d^3r\int d^3p\;e^{-\beta p^2/(2m)}=V(2\pi mk_BT)^{3/2}=h^3\,\frac{V}{\Lambda^3}.
$$

Comparison with $q$ shows that one quantum state occupies a volume $h^3$ of position and momentum space. Classical mechanics alone cannot supply that number. It sets the absolute scale of entropy, while pressure and energy do not depend on it.

## Many atoms: counting without labels

For distinguishable, independent units, such as spins fixed at different sites of a crystal, the partition functions multiply and $Z=q^N$. Atoms of one gas are different. Nothing identifies which atom is which, and exchanging two of them leaves the same microscopic state.

The product $q^N$ assigns a state to atom 1, atom 2, and so on. If every atom occupies a different state, the product counts each physical arrangement $N!$ times, once for each way of attaching labels. Therefore

$$
\boxed{Z=\frac{q^N}{N!}=\frac{1}{N!}\left(\frac{V}{\Lambda^3}\right)^N}.
$$

This correction is an approximation. It is accurate when two atoms rarely share a state, which requires many more accessible states than atoms:

$$
\frac{q}{N}=\frac{V}{N\Lambda^3}\gg1.
$$

Equivalently, the mean spacing $(V/N)^{1/3}$ must be much larger than $\Lambda$. Argon at $298.15\,\mathrm K$ and $1\,\mathrm{bar}$ has about $1.0\times10^7$ accessible states per atom. Helium at its normal boiling point of $4.22\,\mathrm K$ has only about $7.5$, so the approximation is poor there. A full treatment must then distinguish bosons from fermions, which is outside this model.

### Why the factor matters

Suppose a wall divides a box into two equal volumes, each holding $N$ atoms of the same gas at the same temperature and pressure. Remove the wall. Nothing observable happens, and thermodynamics requires no extensive entropy change.

Temperature and energy are unchanged, so the entropy change is $k_B$ times the change in $\ln Z$. Without the factorials, each of the $2N$ atoms has twice as many states and the predicted change is $2Nk_B\ln2$. With them,

$$
\frac{\Delta S}{k_B}=\ln\frac{(2q)^{2N}/(2N)!}{\left(q^N/N!\right)^2}
=2N\ln2-\ln\binom{2N}{N}=-\ln P_{2N}(N).
$$

Here $P_{2N}(N)$ is the probability that a [binomial count](counting-and-fluctuations.html) of $2N$ fair coins gives exactly $N$ heads. This is the coin problem that opened Part I. Removing the wall allows unequal splits, and the small entropy gain counts them. For large $N$ it approaches $\tfrac12\ln(\pi N)$. That is about $28$ for a mole on each side, compared with a total entropy $S/k_B$ of order $10^{25}$.

If the two sides hold different gases, each gas expands into twice its volume and the change is $2Nk_B\ln2$. This entropy of mixing is real and extensive. It will reappear in every mixture calculation.

{{experiment:partition-and-indistinguishability}}

## Pressure, energy, and heat capacity

The [Helmholtz identity](gibbs-entropy-and-helmholtz-identity.html) $F=-k_BT\ln Z$ now contains the equilibrium properties of the gas. For large $N$ use Stirling's approximation, $\ln N!\approx N\ln N-N$:

$$
\boxed{F=-Nk_BT\left[\ln\frac{V}{N\Lambda^3}+1\right]}.
$$

The pressure follows from $P=-(\partial F/\partial V)_{T,N}$. Only the term $\ln V$ depends on volume, so

$$
\boxed{P=\frac{Nk_BT}{V}}.
$$

The [ideal-gas law](ideal-gas.html) follows from the fact that the number of accessible states is proportional to $V^N$. The mass of the atom and Planck's constant cancel.

For the energy, write $q\propto V\beta^{-3/2}$ and differentiate:

$$
U=-\left(\frac{\partial\ln Z}{\partial\beta}\right)_{V,N}=\frac32Nk_BT,\qquad
C_V=\frac32Nk_B.
$$

The energy of this gas depends on temperature alone. Per mole the heat capacity is $\tfrac32R=12.47\,\mathrm{J/(mol\,K)}$, and it is the same for every monatomic gas in this limit.

Compare this with the [Schottky peak](partition-function-and-thermal-response.html#16-a-first-encounter-with-the-schottky-anomaly) of the two-state unit. That heat capacity falls at high temperature because the unit runs out of states. A moving atom always has more states at higher energy, so its heat capacity stays constant.

### Pressure as a response of the energy levels

Part I defined work as the energy transferred by [moving the levels](microscopic-energy-transfer.html) at fixed populations. The same picture gives gas pressure. In a cubic box every level scales as $E_i\propto L^{-2}=V^{-2/3}$, so one state contributes the pressure

$$
P_i=-\frac{dE_i}{dV}=\frac{2E_i}{3V},\qquad
\boxed{P=\langle P_i\rangle=\frac{2U}{3V}}.
$$

Compressing the box raises every level. This agrees with the [collision argument](molecular-pressure.html), $P=\tfrac13(N/V)m\langle v^2\rangle$, because $U=\tfrac12Nm\langle v^2\rangle$. Setting the two expressions for $U$ equal gives $\tfrac12m\langle v^2\rangle=\tfrac32k_BT$, the equipartition result that the collision argument had to assume.

The level picture also gives the reversible adiabat. If all levels scale by the same factor and the populations stay fixed, the distribution remains canonical with $T\propto V^{-2/3}$. Therefore

$$
TV^{2/3}=\text{constant},\qquad PV^{5/3}=\text{constant}.
$$

This is the continuous counterpart of the two-state result $T_2/T_1=\epsilon_2/\epsilon_1$ for a [population-preserving gap change](equilibrium-relations-and-process-paths.html#reversible-adiabatic).

## An absolute entropy

From $S=(U-F)/T$,

$$
\boxed{S=Nk_B\left[\ln\frac{V}{N\Lambda^3}+\frac52\right]}.
$$

This is the Sackur–Tetrode equation. The logarithm contains the number of accessible states per atom. Entropy increases with volume, temperature, and atomic mass because each increases that number.

### Worked example: argon

Find the molar entropy of argon at $298.15\,\mathrm K$ and $1\,\mathrm{bar}$. The atomic mass is $39.948\,\mathrm u=6.634\times10^{-26}\,\mathrm{kg}$.

1. The thermal wavelength is $\Lambda=h/\sqrt{2\pi mk_BT}=1.600\times10^{-11}\,\mathrm m$.
2. The volume per atom is $V/N=k_BT/P=4.116\times10^{-26}\,\mathrm{m^3}$.
3. The number of accessible states per atom is $V/(N\Lambda^3)=1.0056\times10^7$, with natural logarithm $16.124$.
4. The molar entropy is $S=R(16.124+2.5)=154.85\,\mathrm{J/(mol\,K)}$.

The [CODATA value](https://www.codata.info/resources/databases/key1.html) is $154.846\pm0.003\,\mathrm{J/(mol\,K)}$. The agreement confirms our arithmetic. It is not an independent test, because reference entropies of simple gases are themselves calculated from molecular states.

### Testing the equation against measurement

An independent test needs entropy measured from heat. Integrate $\delta Q_{\rm rev}/T$ from near absolute zero through heating, melting, and boiling, as in the [calorimetric entropy](third-law-and-absolute-entropy.html) of Part I. The total should equal the entropy counted from states.

Otto Sackur and Hugo Tetrode developed the equation in 1911 and 1912 and tested it with the vapor pressure of mercury, a monatomic gas. The entropy of vaporization connects the counted entropy of the vapor to the measured entropy of the liquid. The comparison can be turned around to find $h$ from thermal data. A [modern analysis](https://arxiv.org/abs/1112.3748) obtains a value within about one percent of Planck's constant. Heat and pressure measurements on a metal vapor therefore reveal a quantum constant.

### Where the equation fails

As $T\to0$ at fixed density, the logarithm tends to negative infinity and the predicted entropy becomes negative. That is impossible for a count of states. The failure signals that $V/(N\Lambda^3)$ is no longer large, so both the integral and the $1/N!$ correction have lost their justification. In practice nearly all substances condense long before this point, because real atoms attract each other.

{{experiment:translational-states-and-entropy}}

## Chemical potential: the cost of adding an atom

The free energy also depends on the number of atoms. Its derivative is the chemical potential,

$$
\mu=\left(\frac{\partial F}{\partial N}\right)_{T,V}
=-k_BT\ln\frac{V}{N\Lambda^3}.
$$

It measures how the free energy changes when one atom is added at fixed temperature and volume. For a dilute gas it is negative on this energy scale. An added atom brings energy, but it also brings access to many states, and the entropy term is larger.

Replace $V/N$ with $k_BT/P$ and separate the pressure from the temperature. With a standard pressure $P^\circ=1\,\mathrm{bar}$,

$$
\boxed{\mu(T,P)=\mu^\circ(T)+k_BT\ln\frac{P}{P^\circ}},\qquad
\mu^\circ(T)=-k_BT\ln\frac{k_BT}{P^\circ\Lambda^3}.
$$

This logarithm is the starting point for much of chemical engineering thermodynamics. Differences in $\mu$ drive diffusion. Equal $\mu$ in two phases determines a vapor pressure. Balanced sums of $\mu$ determine an equilibrium constant. Fugacity is defined by keeping this form when the gas is no longer ideal.

## What the model leaves out

- **Rotation and vibration.** Molecules such as nitrogen and carbon dioxide store energy internally. Their partition function gains extra factors, which raise the heat capacity. The translational factor and the ideal-gas law are unchanged.
- **Interactions.** Real atoms repel at short distances and attract at larger ones. These forces change the pressure and cause condensation.
- **Quantum statistics.** When $V/(N\Lambda^3)$ is not large, atoms compete for states and $1/N!$ is not enough.

Each omission is a separate correction to the same partition function. The ideal gas is the reference from which real behavior is measured.

[Previous: Ideal-gas isotherms and work](../lectures/01-ideal-gas.html)

[Continue: Molecules that rotate and vibrate](molecular-rotation-and-vibration.html)
