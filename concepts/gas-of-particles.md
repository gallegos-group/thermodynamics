<!-- A gas of identical atoms | Count atoms that carry no labels to derive the ideal-gas law, an extensive entropy, and the chemical potential. -->
**Play first.** In the [experiment on indistinguishable atoms](../lab/gas-of-particles.html#partition-and-indistinguishability), take a wall out of a box with the same gas on both sides. Has anything happened? Now put different gases on the two sides.

## In plain words

Two guests arrive at a hotel with four rooms, and they may share a room. How many ways are there to house them?

If the guests are Anna and Ben, there are $4\times4=16$ ways. Anna in room 1 and Ben in room 2 is not the same as the reverse.

Now let the guests be twins that nobody can tell apart, not even their mother. You look through the doors and see only which rooms are taken. Of the 16 ways, 12 put the twins into different rooms, and these form pairs that look the same. So there are 6. In the other 4 the twins share a room. You can see $6+4=10$ different pictures.

**Atoms of one gas are perfect twins.** This changes how we count, and it is the only new idea in this article.

One more look at the hotel makes life easy. If it has a hundred rooms, there are 10,000 ways for Anna and Ben, and only 100 of them share a room. So you may simply divide by 2 and be almost right. A gas at room conditions has about ten million rooms for each guest. Sharing practically never happens, and dividing is excellent.

## From one atom to many

[One atom in a box](particle-in-a-box.html) has about $q=V/\Lambda^3$ accessible states and already obeys $PV=k_BT$ on average. A real container holds something like $10^{23}$ atoms. Part I moved from one two-state unit to many by multiplying partition functions, and large numbers then made the averages predictable. We now take the same step for moving atoms.

One feature of Part I does not carry over. Its coins and spins were labeled by their positions. Gas atoms move through the whole container and have no positions of their own. Counting them correctly gives the entropy of a gas.

The model makes these assumptions:

- The atoms do not interact, so the total energy is the sum of single-atom energies.
- Each atom has only translational energy. Its electrons stay in a single nondegenerate ground state, which is accurate for noble gases at ordinary temperatures.
- The gas is in equilibrium with a reservoir at temperature $T$, in a rigid box of volume $V$.
- The box is large and the gas is dilute, in a sense made precise below.

## Many atoms: counting without labels

For distinguishable, independent units, such as the spins of Part I fixed at different sites of a crystal, the partition functions multiply and $Z=q^N$. Atoms of one gas are different. Nothing identifies which atom is which, and exchanging two of them leaves the same microscopic state.

The rooms of the hotel are the states, and the twins are the atoms. The same reasoning works for $N$ atoms. The product $q^N$ assigns a state to atom 1, atom 2, and so on. If every atom occupies a different state, the product counts each physical arrangement $N!$ times, once for each way of attaching labels. Therefore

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

Before using any formula, ask what happens when the volume doubles at fixed temperature. Every atom has twice as many places to be. The number of arrangements grows by $2^N$, whatever the atoms are made of. The energy does not change, because the atoms do not interact and their temperature is the same. The gas therefore pushes outward only because expansion offers more arrangements. Its entropy contains $Nk_B\ln V$, and Part I related the pressure of a system to this growth. At fixed temperature the energy is constant, so $dF=-T\,dS$ and $P=T\,(\partial S/\partial V)_{T,N}=Nk_BT/V$.

Now confirm this and obtain the other properties. The [Helmholtz identity](gibbs-entropy-and-helmholtz-identity.html) $F=-k_BT\ln Z$ contains the equilibrium properties of the gas. For large $N$ use Stirling's approximation, $\ln N!\approx N\ln N-N$. It says that $N!$ is roughly $(N/e)^N$, so dividing by $N!$ replaces $V$ by the volume per atom, $V/N$, apart from a factor of $e$:

$$
\boxed{F=-Nk_BT\left[\ln\frac{V}{N\Lambda^3}+1\right]}.
$$

The pressure follows from $P=-(\partial F/\partial V)_{T,N}$. Only the term $\ln V$ depends on volume, so

$$
\boxed{P=\frac{Nk_BT}{V}}.
$$

The [ideal-gas law](ideal-gas.html) follows from the fact that the number of accessible states is proportional to $V^N$. The mass of the atom and Planck's constant cancel. So does $N!$, which is why pressure measurements alone cannot reveal the counting error.

For the energy, use $q\propto V\beta^{-3/2}$:

$$
U=-\left(\frac{\partial\ln Z}{\partial\beta}\right)_{V,N}=\frac32Nk_BT,\qquad
C_V=\frac32Nk_B.
$$

The energy of this gas depends on temperature alone. Per mole the heat capacity is $\tfrac32R=12.47\,\mathrm{J/(mol\,K)}$, and it is the same for every monatomic gas in this limit.

The relation $P=2U/(3V)$ found from the levels of one atom still holds. The [collision argument](molecular-pressure.html) reaches the same pressure from the outside, by adding the momentum that atoms deliver to a wall: $P=\tfrac13(N/V)m\langle v^2\rangle$. Setting the two equal gives $\tfrac12m\langle v^2\rangle=\tfrac32k_BT$, the equipartition result that the collision argument had to assume.

### How fast do the atoms move?

The mean energy says how much motion there is in total. The Boltzmann factor says how it is shared. The energy of motion along $x$ is $\tfrac12mv_x^2$, so the chance of a velocity $v_x$ is proportional to $e^{-mv_x^2/(2k_BT)}$. It is a bell curve centered on zero. No direction is preferred, and small velocities are the most common.

Yet almost no atom is nearly at rest. To be nearly at rest an atom must have small velocity in all three directions at once. A larger speed can point in many directions. The number of ways to have speed $v$ grows as the area of a sphere of radius $v$, so

$$
\boxed{f(v)=4\pi v^2\left(\frac{m}{2\pi k_BT}\right)^{3/2}e^{-mv^2/(2k_BT)}}.
$$

This is the Maxwell–Boltzmann distribution. Two factors compete, as in Part I. The $v^2$ counts the ways, and the exponential charges for the energy. Their product peaks at $v=\sqrt{2k_BT/m}$. The typical speed is

$$
\sqrt{\langle v^2\rangle}=\sqrt{\frac{3k_BT}{m}} .
$$

For argon at $298\,\mathrm K$ this is $431\,\mathrm{m/s}$, and for helium $1360\,\mathrm{m/s}$. Predict the ratio before checking. The two gases have the same mean energy, and argon is ten times heavier, so helium must be $\sqrt{10}$ times faster.

{{experiment:speeds-of-gas-molecules}}

### Why Earth keeps its oxygen and loses its hydrogen

About $500\,\mathrm{km}$ above the ground the air is so thin that a fast atom moving upward may never hit another. The temperature there is typically [about $1000\,\mathrm K$, and an atom needs $10.8\,\mathrm{km/s}$ to escape](https://faculty.washington.edu/dcatling/Catling2009_SciAm.pdf). A typical hydrogen atom moves at only $5\,\mathrm{km/s}$. The distribution has a tail, however. About $0.3$ percent of hydrogen atoms are fast enough. For oxygen atoms the fraction is about $10^{-48}$.

Sixteen times the mass appears in an exponent, and the consequence is that hydrogen leaks into space while oxygen stays. Other processes also remove gas from planets, so this is only part of the story. It shows how much can depend on the rare members of a population.

### Why the pressure is steady

Large numbers make this pressure steady. The energy fluctuation formula of Part I, $\operatorname{Var}(E)=k_BT^2C_V$, gives a relative spread $\sigma_E/U=\sqrt{2/(3N)}$. For one atom it is about $82$ percent. For a mole it is about $10^{-12}$. The predictability that began with coins now applies to a gas.

## An absolute entropy

From $S=(U-F)/T$,

$$
\boxed{S=Nk_B\left[\ln\frac{V}{N\Lambda^3}+\frac52\right]}.
$$

This is the Sackur–Tetrode equation. To check the algebra, note that $U/T=\tfrac32Nk_B$ and $-F/T=Nk_B[\ln(V/N\Lambda^3)+1]$. The two constants add to $\tfrac52$. The logarithm contains the number of accessible states per atom. Entropy increases with volume, temperature, and atomic mass because each increases that number.

The result has a direct reading. Write $S=Nk_B\ln w$. The gas then has as many microstates as if each atom chose independently among $w=e^{5/2}V/(N\Lambda^3)$ states. For argon at room conditions $w$ is about $10^8$. Because entropy is a logarithm, changing the gas or the temperature by a factor of two changes $S$ by less than ten percent. Monatomic gases should therefore have standard entropies within a few tens of $R\ln10^8\approx150\,\mathrm{J/(mol\,K)}$. We can say this before looking at any table.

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

As $T\to0$ at fixed density, the logarithm tends to negative infinity and the predicted entropy becomes negative. That is impossible for a count of states. The failure signals that $V/(N\Lambda^3)$ is no longer large, so the $1/N!$ correction has lost its justification. In practice nearly all substances condense long before this point, because real atoms attract each other.

A very dilute gas can be cooled past this limit for a while without condensing in the ordinary way. In 1995 a group in Colorado cooled rubidium atoms to [about $170\,\mathrm{nK}$](https://nobelprize.org/prizes/physics/2001/popular-information). At that temperature $\Lambda$ is about $0.45\,\mathrm{\mu m}$, almost thirty thousand times larger than for argon in a room, and comparable to the distance between the atoms. The waves of neighboring atoms overlapped, and a large fraction of the atoms gathered in a single state. This is Bose–Einstein condensation. It begins where our counting formula ends.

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

- **Rotation and vibration.** Molecules such as nitrogen and carbon dioxide store energy internally. The next article adds these motions.
- **Interactions.** Real atoms repel at short distances and attract at larger ones. These forces change the pressure and cause condensation.
- **Quantum statistics.** When $V/(N\Lambda^3)$ is not large, atoms compete for states and $1/N!$ is not enough.

Each omission is a separate correction to the same partition function. The ideal gas is the reference from which real behavior is measured.

## Right for the wrong reason?

**You see:** the predicted entropy of argon agrees with calorimetry.

**Your explanation:** atoms are identical, and we counted them correctly.

**A rival:** we chose the factor $1/N!$ because it repairs the answer, and it means nothing.

**What would decide?** A repair can always be fitted once. So ask for something that was not used to find it. The same $1/N!$ predicts that mixing argon with argon changes nothing, while mixing argon with neon does. The same formula gives the entropies of neon, krypton, and xenon from their atomic masses, without another constant. One factor that is right in several unrelated places is hard to explain as a repair.

## Test your intuition

Answer each question in words before opening the reply.

**A gas expands into an evacuated space at constant temperature. Its energy does not change. What did the gas gain, and why does it not go back?**

<details><summary>Compare your reasoning</summary>

It gained places to be. Each atom can now be in either part, so nearly all arrangements are spread out. Returning would require every atom to choose the original part at the same time, like a coin that lands heads $10^{23}$ times.

</details>

**Forgetting the factor $N!$ gives the right pressure. How would you convince someone that it is still wrong?**

<details><summary>Compare your reasoning</summary>

Divide a gas with a wall and then remove the wall. Nothing happens to the gas, but without $N!$ the calculated entropy rises by $k_B\ln2$ per atom. The error comes from treating a swap of two identical atoms as a new arrangement.

</details>

**Compress a gas to half its volume at constant temperature. Did you give the gas energy?**

<details><summary>Compare your reasoning</summary>

You did work, but its energy is unchanged. The same amount left as heat. What the compression used up was room, not energy.

</details>
