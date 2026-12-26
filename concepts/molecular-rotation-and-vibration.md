<!-- Molecules that rotate and vibrate | Derive heat capacities, enthalpies, and entropies of real gases from the internal motion of their molecules. -->
**Play first.** In the [experiment on energy ladders](../lab/molecular-motion.html#level-ladders-and-heat-capacity), raise the temperature from very low to very high. The ladder of a vibration and a unit with two states begin alike. Watch where they part.

## In plain words

You give energy to a gas in small coins. A coin is worth about $k_BT$. The molecule would like to spend it in several shops, and every shop has a smallest price.

- **Moving** through the box is almost free. Any coin is accepted.
- **Tumbling** costs little. For nitrogen the smallest price is 6 K, and at room temperature your coin is worth 298 K.
- **Vibrating** is expensive. The nitrogen bond is one of the stiffest there is, and the smallest price is 3350 K. You hold 298. The shop is closed for you.

Closed does not mean *never*. Sometimes a molecule collects eleven coins by luck. The chance is $e^{-3350/298}$, or about one in 76,000. For the soft bending motion of carbon dioxide the price is only 960 K. There the same estimate gives $e^{-3.2}$, or one in 25.

**A gas takes up more heat when more shops are open.** Argon has only the first. Nitrogen has two. In carbon dioxide the door of the third is already partly open. You now know the order of their heat capacities before you have seen a formula, and it is right.

## Why does nitrogen store more energy than argon?

The [gas of identical atoms](gas-of-particles.html) has a heat capacity of $\tfrac32R$, whatever the atom and whatever the temperature. A nitrogen molecule moves through the box in the same way, but it can also tumble and its bond can stretch. Heating nitrogen must feed those motions too, so it should take more energy than heating argon. How much more? We can answer before measuring anything.

An atom in a box had one ladder of levels, set by the walls. A molecule carries further ladders of its own. Its mass distribution sets the rotational levels, and the stiffness of its bonds sets the vibrational levels. Each ladder opens at its own temperature, as the box did. 

### Which ladders are open?

Compare the first step of each ladder with the thermal energy $k_BT$. If the step is much smaller, many levels are open and the motion takes its full share of energy. If the step is much larger, the motion is stuck in its ground level and takes almost none. At $T=298\,\mathrm K$:

| Motion | First step divided by $k_B$ | Expected state at $298\,\mathrm K$ |
|---|---:|---|
| Translation in a visible box | far below $1\,\mathrm K$ | open |
| Rotation of nitrogen | $6\,\mathrm K$ | open |
| Bending of carbon dioxide | $960\,\mathrm K$ | partly open |
| Stretching of nitrogen | $3350\,\mathrm K$ | closed |

This table already predicts the ranking. Argon has translation alone. Nitrogen adds rotation. Carbon dioxide adds rotation and part of its bending. The rest of this article turns the ranking into numbers and then into the property data used in energy balances.

## Internal states multiply the partition function

Write the energy of a molecule as the sum of the motion of its center of mass and an internal energy. Neglect any coupling between rotation, vibration, and the electrons. The Boltzmann weight of a sum of energies is a product of weights, so

$$
q=\frac{V}{\Lambda^3}\,q_{\rm int}(T),\qquad
q_{\rm int}=q_{\rm rot}\,q_{\rm vib}\,q_{\rm el}.
$$

The counting argument for identical molecules is unchanged, so $Z=q^N/N!$ and

$$
F=-Nk_BT\left[\ln\frac{V}{N\Lambda^3}+1\right]-Nk_BT\ln q_{\rm int}(T).
$$

The internal factor does not depend on volume. Two results follow at once:

- **The ideal-gas law is unchanged.** The derivative $P=-(\partial F/\partial V)_{T,N}$ does not see $q_{\rm int}$. Independent molecules of any shape obey $PV=Nk_BT$.
- **Energies and entropies add.** Each factor contributes its own term to $U$, $C_V$, and $S$, and none of those internal terms depends on pressure.

The internal energy of any ideal gas therefore depends on temperature alone.

## Vibration: a ladder that never ends

Near its equilibrium length a chemical bond acts like a spring. For small vibrations the levels are equally spaced by $h\nu$, where $\nu$ is the vibrational frequency. The frequency follows from everyday experience with springs. A stiff spring with light weights vibrates quickly. For bond stiffness $k$ and two atoms of masses $m_1$ and $m_2$,

$$
\nu=\frac1{2\pi}\sqrt{\frac k\mu},\qquad \mu=\frac{m_1m_2}{m_1+m_2}.
$$

The reduced mass $\mu$ appears because both atoms move. Replace the hydrogen in a molecule by deuterium. The bond is just as stiff, the moving mass is nearly doubled, and the step on the ladder shrinks by a factor of about $\sqrt2$. A heavier isotope opens its vibration at a lower temperature.

Measure energy from the lowest vibrational level and define the vibrational temperature $\theta_v=h\nu/k_B$. The sum over levels is a [geometric series](mathematics-for-many-particles.html#adding-up-an-endless-ladder), in which each rung is $e^{-\theta_v/T}$ times as likely as the one below:

$$
q_{\rm vib}=\sum_{n=0}^{\infty}e^{-n\theta_v/T}=\frac{1}{1-e^{-\theta_v/T}}.
$$

The methods of [Part I](partition-function-and-thermal-response.html) give the mean energy and heat capacity of one vibrational mode. With $x=\theta_v/T$,

$$
\langle n\rangle=\frac{1}{e^x-1},\qquad
\langle\varepsilon\rangle=k_B\theta_v\langle n\rangle,\qquad
\boxed{\frac{c_{\rm vib}}{k_B}=\frac{x^2e^x}{(e^x-1)^2}}.
$$

Compare this with the [two-state unit](partition-function-and-thermal-response.html#16-a-first-encounter-with-the-schottky-anomaly), whose heat capacity is $x^2e^x/(e^x+1)^2$. Only a sign differs. At low temperature the two agree, because only the first step of either ladder is ever used. At high temperature they part. The two-state unit runs out of levels and its heat capacity falls to zero. The oscillator always has a higher level available, and its heat capacity rises to $k_B$.

The nitrogen bond is stiff. Its first vibrational step is $2330\,\mathrm{cm^{-1}}$ in spectroscopic units, which corresponds to $\theta_v=3352\,\mathrm K$. At $298\,\mathrm K$ only about one molecule in $76{,}000$ is vibrationally excited, and vibration contributes almost nothing to the heat capacity. We say the mode is *frozen*. It opens gradually as the temperature approaches $\theta_v$.

### What an open vibration is worth

At high temperature the exact formula gives $\langle\varepsilon\rangle\to k_BT$. We could have known this. A spring stores energy in two ways, in its stretch and in its motion, and each enters the energy as a square. [Each square is worth](mathematics-for-many-particles.html#energy-per-bell-curve) $\tfrac12k_BT$ when many levels are open. Two squares give $k_BT$.

This counting rule, equipartition, predicts every fully open motion. Translation has three squares, rotation of a linear molecule has two, and each vibration has two.

### The difficulty that troubled Maxwell

Apply the rule to nitrogen without knowing about levels. Three squares for translation, two for rotation, and two for the vibration give $C_V=\tfrac72R$. Measurements near room temperature gave about $\tfrac52R$. In 1875 James Clerk Maxwell called the heat capacities of gases ["the greatest difficulty which the molecular theory has yet encountered"](https://web.lemoyne.edu/GIUNTA/maxwell1.html). Classical mechanics has no way to switch a motion off. Its spring always accepts a little energy.

You now know what was missing. Energy comes in steps, and at room temperature the thermal energy is less than a tenth of nitrogen's first step. The heat capacity of ordinary air was evidence for quantum mechanics decades before quantum mechanics existed.

### The same ladder absorbs light

A molecule can also climb its vibrational ladder by absorbing light whose energy matches a step. For the bending of carbon dioxide the step of $667\,\mathrm{cm^{-1}}$ corresponds to infrared light with a wavelength of $15\,\mathrm{\mu m}$. A body near $288\,\mathrm K$, such as the surface of the Earth, radiates most strongly near $10\,\mathrm{\mu m}$ and strongly at $15\,\mathrm{\mu m}$ too. Bending makes the molecule lopsided in its charge, which lets light push it. Stretching nitrogen or oxygen leaves the molecule symmetric, so these gases hardly absorb such light. The step that stores heat in carbon dioxide at room temperature also makes it [a greenhouse gas](https://gml.noaa.gov/outreach/info_activities/pdfs/LA_whats_so_special_about_co2.pdf).

## Rotation: closely spaced levels

A linear molecule rotates about two axes. Turning it about its own long axis moves almost no mass, so that rotation has an enormous first step and stays frozen.

In classical mechanics a rotating body has energy $L^2/(2I)$, where $L$ is its angular momentum and $I$ its moment of inertia. Quantum mechanics allows only $L^2=J(J+1)(h/2\pi)^2$ and gives each $J$ a set of $2J+1$ orientations. Faster rotation can point its axis in more ways, just as faster atoms can point their velocity in more ways. A rigid rotor therefore has levels labeled by $J=0,1,2,\ldots$ with energy and degeneracy

$$
\varepsilon_J=k_B\theta_rJ(J+1),\qquad g_J=2J+1.
$$

The rotational temperature $\theta_r$ is small because molecules are heavy on the scale of quantum rotation. It is $2.86\,\mathrm K$ for nitrogen and $0.56\,\mathrm K$ for carbon dioxide. The size of the molecule explains these values. A rotor with moment of inertia $I$ has $\theta_r=h^2/(8\pi^2Ik_B)$, so a longer or heavier molecule has closer levels. For nitrogen, two atoms of $14\,\mathrm u$ held $0.110\,\mathrm{nm}$ apart give $I=1.41\times10^{-46}\,\mathrm{kg\,m^2}$ and $\theta_r=2.9\,\mathrm K$.

How many states are open? Rotating at thermal speed reaches levels up to $J$ of order $\sqrt{T/\theta_r}$. A tumbling molecule can point its axis in two independent directions, so the number of states grows as $J^2$, or as $T/\theta_r$. The rule found for the box, $\langle\varepsilon\rangle=ak_BT$ when $q\propto T^a$, then predicts a rotational energy of $k_BT$ per linear molecule.

The sum confirms the estimate. At ordinary temperatures many levels are occupied and the sum becomes an integral. Let $u=J(J+1)$, so that $du=(2J+1)\,dJ$:

$$
\sum_J(2J+1)e^{-J(J+1)\theta_r/T}\approx\int_0^\infty e^{-u\theta_r/T}\,du=\frac{T}{\theta_r}.
$$

### Symmetry and counting

Turn a nitrogen molecule by half a turn and its two identical atoms exchange places. The result is the same physical state, yet the sum above counts it separately. This is the $1/N!$ problem again, now inside one molecule. In the high-temperature limit the correction divides by the symmetry number $\sigma$, the number of rotations that leave the molecule looking the same:

$$
\boxed{q_{\rm rot}=\frac{T}{\sigma\theta_r}}\quad\text{(linear molecule)}.
$$

Nitrogen, oxygen, and carbon dioxide have $\sigma=2$. Carbon monoxide has $\sigma=1$ because its ends differ.

A nonlinear molecule such as water rotates about three axes with rotational temperatures $\theta_A$, $\theta_B$, and $\theta_C$. The corresponding result is

$$
q_{\rm rot}=\frac{\sqrt\pi}{\sigma}\left(\frac{T^3}{\theta_A\theta_B\theta_C}\right)^{1/2}.
$$

Since $U=Nk_BT^2\,d\ln q/dT$, rotation contributes $Nk_BT$ to the energy of a linear gas and $\tfrac32Nk_BT$ to that of a nonlinear gas. The contributions to $C_V$ are $Nk_B$ and $\tfrac32Nk_B$. Neither the moment of inertia nor the symmetry number appears in them. Both do appear in the entropy.

Hydrogen is the important exception. Its rotational temperature is about $85\,\mathrm K$, so the integral is a poor approximation well below room temperature. Its nuclear spins also restrict which levels each molecule can occupy.

{{experiment:level-ladders-and-heat-capacity}}

## Heat capacity of a real gas

Add the contributions. A molecule with $n_v$ vibrational modes has the molar heat capacity

$$
\boxed{\frac{C_V}{R}=\frac32+\begin{cases}1&\text{linear}\\[2pt]\tfrac32&\text{nonlinear}\end{cases}
+\sum_{i=1}^{n_v}\frac{x_i^2e^{x_i}}{(e^{x_i}-1)^2}},\qquad x_i=\frac{\theta_{v,i}}{T}.
$$

A molecule of $M$ atoms needs $3M$ coordinates. Translation takes three. Rotation takes two for a linear molecule and three for a nonlinear one. The rest are vibrations. Nitrogen has one mode, carbon dioxide four, and water three.

Carbon dioxide shows why frequencies matter. Its bending motion has $\theta_v=960\,\mathrm K$ and occurs twice, once in each of two perpendicular planes. Each bending mode already contributes $0.45R$ at $298\,\mathrm K$. That is why carbon dioxide stores more energy than nitrogen at room temperature.

Now compare the predictions at $298.15\,\mathrm K$ with the [JANAF tables](https://janaf.nist.gov/). The tables list $C_P$, and an ideal gas has $C_V=C_P-R$, as shown below. The tabulated values come from more detailed models of the same molecules, so the comparison tests our approximations. No heat measurement entered the predictions.

| Gas | Reasoning | Predicted $C_V$, J/(mol K) | Tabulated $C_P-R$ |
|---|---|---:|---:|
| Argon | $\tfrac32R$ | $12.47$ | $12.47$ |
| Nitrogen | $\tfrac32R+R$ | $20.79$ | $20.81$ |
| Carbon dioxide | $\tfrac32R+R+$ vibration | $28.83$ | $28.81$ |

### Heating at constant pressure

Process streams are usually heated at constant pressure, not constant volume. A gas that expands reversibly at constant pressure sends out work $P\Delta V$. With heat and work positive into the gas, $\Delta U=Q-P\Delta V$, so

$$
Q=\Delta U+P\Delta V=\Delta H,\qquad H=U+PV.
$$

The enthalpy $H$ is defined so that its change equals the heat added at constant pressure when expansion is the only work. For an ideal gas the molar enthalpy is $H=U+RT$. It depends only on temperature, and

$$
\boxed{C_P=\left(\frac{\partial H}{\partial T}\right)_P=C_V+R}.
$$

The extra $R$ is the expansion work per mole and per kelvin.

### Worked example: heating nitrogen

Find the enthalpy change of nitrogen between $298.15$ and $1000\,\mathrm K$. Use $\theta_v=3352.2\,\mathrm K$.

1. Translation, rotation, and expansion contribute a constant $\tfrac72R$. Over $701.85\,\mathrm K$ this gives $20.42\,\mathrm{kJ/mol}$.
2. At $1000\,\mathrm K$ the vibrational energy is $R\theta_v/(e^{3.3522}-1)=1.01\,\mathrm{kJ/mol}$. At $298.15\,\mathrm K$ it is negligible.
3. The total is $\Delta H=21.43\,\mathrm{kJ/mol}$.

The [JANAF tables](https://janaf.nist.gov/tables/N-023.html) give $21.463\,\mathrm{kJ/mol}$. The model is low by $0.13$ percent. It used one measured frequency and no thermal data. Treating $C_P$ as constant would miss the vibrational term and give a result nearly five percent low.

Polynomial heat-capacity correlations in engineering handbooks describe the same curves. They are convenient fits. The partition function explains their shape, and it shows why extrapolating a polynomial beyond its fitted range is unsafe while the molecular formula levels off correctly.

{{experiment:molecular-heat-capacity}}

## Entropy of a real gas

Entropy adds in the same way. For a linear molecule,

$$
\frac{S}{R}=\left[\ln\frac{V}{N\Lambda^3}+\frac52\right]+\left[\ln\frac{T}{\sigma\theta_r}+1\right]
+\sum_i\left[\frac{x_i}{e^{x_i}-1}-\ln(1-e^{-x_i})\right]+\ln g_{\rm el}.
$$

Here $g_{\rm el}$ is the degeneracy of the electronic ground state. It is one for most stable molecules. Oxygen is the familiar exception with $g_{\rm el}=3$, which adds $R\ln3=9.13\,\mathrm{J/(mol\,K)}$.

For nitrogen at $298.15\,\mathrm K$ and $1\,\mathrm{bar}$, translation gives $150.42$ and rotation gives $41.18\,\mathrm{J/(mol\,K)}$. The sum is $191.60\,\mathrm{J/(mol\,K)}$, compared with the [CODATA value](https://www.codata.info/resources/databases/key1.html) of $191.609\pm0.004$.

As with argon, reference entropies of simple gases are calculated from spectroscopic levels, using more detailed models than this one. The small differences measure what the rigid-rotor and harmonic approximations leave out. By convention these entropies also omit contributions from nuclear spin and isotope mixing, which cancel in ordinary chemical processes.

### When heat and spectroscopy disagree

The [calorimetric entropy](third-law-and-absolute-entropy.html) of Part I is an independent measurement. For most gases it agrees with the spectroscopic value. For carbon monoxide it falls short.

The two ends of the molecule are nearly alike. As the crystal forms, molecules settle in either of two directions, and [the disorder is frozen in](https://www.nature.com/articles/130775a0) on further cooling. A calorimeter records only the entropy gained on heating from that state. If each molecule pointed at random, the missing entropy would be $R\ln2=5.76\,\mathrm{J/(mol\,K)}$. Any partial ordering makes it smaller. The two-state coin of Part I is now a molecule trapped in a crystal.

## Where the model needs help

- **High temperature.** Real bonds are not perfect springs. Their levels crowd together as the energy rises, and rotation stretches the molecule. The model gives $C_P=36.6\,\mathrm{J/(mol\,K)}$ for nitrogen at $3000\,\mathrm K$, while the tables give $37.0$. For oxygen the gap is larger because low-lying electronic states also become occupied.
- **Low temperature.** Rotation must be summed level by level when $T$ is not much larger than $\theta_r$.
- **Flexible molecules.** Groups that turn about a single bond are neither free rotors nor harmonic vibrations.
- **Interactions.** The model describes independent molecules. Heat capacities of dense gases and liquids also contain the energy of attraction and repulsion.

Within these limits, a few spectroscopic numbers supply the ideal-gas heat capacity, enthalpy, and entropy of a molecule at any temperature.

The glass of water that opened Part I held molecules that were moving, rotating, and interacting. We have now counted the first two motions. Interactions remain, and so does a question that comes first: what happens when molecules can leave the box? Letting energy cross a boundary led to temperature. Letting molecules cross will give the [chemical potential](gas-of-particles.html#chemical-potential-the-cost-of-adding-an-atom) its full meaning.

## Right for the wrong reason?

**You see:** the heat capacity of a gas rises slowly with temperature.

**Your explanation:** a vibration is opening.

**A rival:** the molecules begin to break apart. Another rival is that they attract each other.

**What would decide?** Three different causes give a rising curve. They respond differently to pressure. A vibration belongs to one molecule, so it does not care about its neighbors. Attraction disappears when the gas is diluted. Breaking apart becomes *more* important when the gas is diluted, because separate pieces have more room. Measure at three pressures, and extend to zero.

## Test your intuition

Answer each question in words before opening the reply.

**Iodine molecules have heavy atoms and a weak bond. Would you expect their vibration to be open or closed at room temperature?**

<details><summary>Compare your reasoning</summary>

Largely open. Heavy atoms on a soft spring vibrate slowly, so the first step on the ladder is small. It is about $310\,\mathrm K$ in temperature units, compared with $3350\,\mathrm K$ for nitrogen.

</details>

**You heat equal amounts of argon and carbon dioxide with the same amount of energy at constant volume. Which one gets hotter?**

<details><summary>Compare your reasoning</summary>

Argon. All of its energy goes into moving through the box, and that motion is what temperature measures. Carbon dioxide also has to feed rotation and part of its bending.

</details>

**A student fits a polynomial to heat capacities between $300$ and $1000\,\mathrm K$ and uses it at $3000\,\mathrm K$. What should you ask?**

<details><summary>Compare your reasoning</summary>

Ask how many ladders the molecule has and whether they are all open. Once they are, the heat capacity levels off, apart from smaller corrections. A polynomial does not know this and may rise or fall without limit.

</details>
