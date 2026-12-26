<!-- One atom in a box | Find the two-state unit inside a confined atom, open its full ladder of levels, and recover pressure as the response of energy to volume. -->
**Play first.** In the [experiment on a moving atom](../lab/gas-of-particles.html#from-two-levels-to-a-moving-atom), begin with a very cold atom and warm it slowly. At what point does it stop behaving like a coin with two faces?

## In plain words

Press a finger on a guitar string and pluck it. The shorter the string, the higher the note. The string can sound this note, or twice this frequency, or three times, but nothing between, because the wave has to fit between its two ends.

An atom is also a wave. Lock it in a box, and it can have only certain notes. For an atom, a higher note means more energy. So the box gives the atom a ladder of energies, and **a smaller box has wider steps.**

Two things follow, and you can feel both without any formula.

- **Squeezing costs energy.** Push the walls together, and every rung goes up, with the atom standing on it. You did work. The atom pushes back, and this push is pressure.
- **Size decides whether you see the steps.** Put a helium atom on a line of one nanometer. Its first step is worth 1.8 K of temperature, so at 1 K it is a two-state unit, like our coins. Now make the line a centimeter long. That is ten million times longer, and the step is $10^{14}$ times smaller. No thermometer in the world could find it. The staircase has become a ramp.

The coin of Part I and the gas in your room are the same thing, seen at two sizes.

## Where do energy levels come from?

Part I described matter with units that have two energy levels separated by a gap $\epsilon$. We chose the gap, and an external agent could change it. We never asked what sets its size.

For an atom in a container, the walls set it. This article follows one atom and changes one thing at a time. First we find the familiar two-state unit inside the box. Then we move a wall, which is the gap change of Part I in physical form. Finally we warm the atom until many levels open. The result is a gas law for a single atom.

The mathematics needed here and later is collected in [Mathematics for many particles](mathematics-for-many-particles.html). Each tool there comes with a picture.

## A two-state unit made of walls

What should the levels depend on? A smaller space forces the wave to bend more sharply, and that costs energy. The mass matters too. The same wavelength carries less kinetic energy when the atom is heavy. So we expect the levels to rise when $L$ or $m$ decreases.

An atom confined to a line of length $L$ behaves as a standing wave that vanishes at both walls. Only a whole number of half wavelengths fits, so the allowed wavelengths are $\lambda=2L/n$. Quantum mechanics links wavelength to momentum by $p=h/\lambda$. A short wave means a large momentum. The momentum therefore has magnitude $hn/(2L)$, and the kinetic energy $p^2/(2m)$ is

$$
\varepsilon_n=n^2\varepsilon_1,\qquad \varepsilon_1=\frac{h^2}{8mL^2},\qquad n=1,2,3,\ldots
$$

Here $h$ is Planck's constant and $m$ is the mass of the atom. We take the link $p=h/\lambda$ from quantum mechanics. Everything after it is the statistical method of Part I.

Notice that the lowest level is not zero. A wave that fits in a box must bend, so a confined atom can never be completely at rest. The energy also grows as $n^2$, so the rungs of this ladder get farther apart as you climb.

The lowest two levels are separated by the gap $\epsilon=\varepsilon_2-\varepsilon_1=3\varepsilon_1$. The third level lies much higher, $8\varepsilon_1$ above the first. When the atom is cold enough, the third level is almost never occupied. The atom is then, in effect, the two-state unit of Part I, with excitation probability

$$
x=\frac{1}{1+e^{\epsilon/(k_BT)}},\qquad \boxed{\epsilon=\frac{3h^2}{8mL^2}}.
$$

The gap is no longer a free parameter. A lighter atom or a tighter box has a larger gap. For a helium atom on a line of $1\,\mathrm{nm}$, $\varepsilon_1/k_B=0.60\,\mathrm K$. At $0.6\,\mathrm K$, where $k_BT\approx\varepsilon_1$, the two lowest levels hold $99.97$ percent of the probability.

### You can see this gap

Electrons are thousands of times lighter than atoms, so their gaps in a small box are thousands of times larger. In a crystal a few nanometers across, this confinement adds noticeably to the gap that the crystal already has, and the total can fall in the range of visible light. The rule is the one above. A smaller box has a larger gap and absorbs light of higher frequency. These crystals are called quantum dots. A chemist can [tune their color by changing only their size](https://physics.aps.org/articles/v16/174), and they are used in displays and in imaging of living cells. The discovery earned the 2023 Nobel Prize in Chemistry. Real dots need corrections for the crystal and for the attraction between charges, but the size of the box sets the trend.

## Moving a wall is work

Part I defined work as energy transferred by [moving the levels at fixed populations](microscopic-energy-transfer.html). The controlled parameter was the gap. Now the parameter is the length $L$, and the agent that changes it is a piston.

Every level is proportional to $L^{-2}$. The force that the atom exerts on the movable wall is the [generalized force](microscopic-energy-transfer.html#4-generalized-forces-and-the-meaning-of-free-energy-derivatives) conjugate to $L$:

$$
f=-\left\langle\frac{\partial\varepsilon}{\partial L}\right\rangle=\frac{2\langle\varepsilon\rangle}{L}.
$$

Shortening the box raises every level, so the piston does positive work on the atom. This also settles a point that Part I left open. Volume can be treated as an ordinary parameter with fixed state labels, because the labels $n$ stay the same while the energies move.

All levels scale by the same factor. If the wall moves slowly and the atom is isolated from heat, the populations stay fixed and the distribution remains canonical at a new temperature. The two-state result $T_2/T_1=\epsilon_2/\epsilon_1$ from Part I becomes

$$
\frac{T_2}{T_1}=\left(\frac{L_1}{L_2}\right)^2.
$$

The same result follows from a bouncing ball, with no quantum mechanics. A ball that hits a wall moving away from it at speed $u$ returns slower by $2u$. It makes $v/(2L)$ such hits per second, so its speed falls at the rate $uv/L$. Since $u=dL/dt$, the product $vL$ stays constant, and the kinetic energy falls as $1/L^2$. Levels sliding down and a ball losing speed at a retreating wall are two descriptions of the same work.

If the wall is pulled away suddenly, the ball has no time to hit it. No work is done, and the energy stays the same. In the language of levels, a sudden change scrambles the populations. The word *slowly* in this section means slowly enough that the atom strikes the wall many times during the move.

Expansion cools the atom because its levels move down together. Magnetic cooling in Part I worked the same way, with a field in place of a wall.

## Opening the ladder

Now warm the atom at fixed $L$. A two-state unit fills both levels equally and then stops absorbing energy, which produces the [Schottky peak](partition-function-and-thermal-response.html#16-a-first-encounter-with-the-schottky-anomaly). The atom begins along the same curve. Near $k_BT=\varepsilon_1$ the third level starts to fill and the curves separate. There is always another level above, so the heat capacity does not return to zero.

An unlimited ladder has another consequence. The sum of $e^{-\beta\varepsilon_n}$ converges only for $\beta>0$. The [negative temperatures](thermal-equilibrium-and-temperature.html#7-temperature-emerges-from-the-two-state-entropy) possible for two-state units are impossible for a moving atom.

{{experiment:from-two-levels-to-a-moving-atom}}

### Estimate the number of open levels

How many levels are open at high temperature? Reason before calculating. An atom with thermal energy of order $k_BT$ has momentum of order $\sqrt{mk_BT}$ and therefore a wavelength of order $h/\sqrt{mk_BT}$. Each new level fits one more half wave into the box. The number of open levels should then be roughly the number of thermal wavelengths that fit into $L$.

The calculation confirms this and supplies the numerical factor. At high temperature the partition function

$$
q_1=\sum_{n=1}^{\infty}e^{-\varepsilon_n/(k_BT)}
$$

contains so many terms, with neighbors so nearly equal, that it becomes an integral:

$$
q_1\approx\int_0^\infty e^{-h^2n^2/(8mL^2k_BT)}\,dn=\frac{L}{\Lambda},\qquad
\boxed{\Lambda=\frac{h}{\sqrt{2\pi mk_BT}}}.
$$

The length $\Lambda$ is the thermal wavelength. It is comparable to the quantum wavelength of an atom moving at a typical thermal speed. When $L$ is several times $\Lambda$ or more, the exact sum is $L/\Lambda-\tfrac12$ with an exponentially small error.

<details class="scientific-extension">
<summary>Mathematics: from the sum to the thermal wavelength</summary>

Replacing the sum by an integral requires neighboring terms to be nearly equal. The gap between levels near a typical $n$ must be much smaller than $k_BT$. This holds when $L\gg\Lambda$.

The integral is half of a [bell curve](mathematics-for-many-particles.html#the-bell-curve) with $a=h^2/(8mL^2k_BT)$:

$$
\int_0^\infty e^{-an^2}dn=\frac12\sqrt{\frac\pi a}=\frac12\sqrt{\frac{8\pi mL^2k_BT}{h^2}}=\frac{L\sqrt{2\pi mk_BT}}{h}.
$$

Everything except $L$ is collected into one length, $\Lambda$.

</details>


At ordinary conditions the ladder is wide open. For argon at $298.15\,\mathrm K$, $\Lambda=16.0\,\mathrm{pm}$. On a line of $1\,\mathrm{cm}$, $L/\Lambda\approx6\times10^8$ levels are accessible. We can no longer list the states, but we can still count them.

## Pressure from a single atom

Motion in three directions is independent. A state is a choice of three numbers, one for each direction, and its energy is the sum of three energies. The Boltzmann factor of a sum is a product, so the total over all states factors into three equal sums. In a cubic box of volume $V=L^3$,

$$
\boxed{q=\frac{V}{\Lambda^3}}.
$$

Read $q$ as the approximate number of translational states that are thermally accessible to one atom. A larger box, a heavier atom, or a higher temperature makes more states accessible.

### Energy follows from how fast states open

Warming the atom opens states. In one direction the number grows as $T^{1/2}$, because the thermal momentum grows as $\sqrt T$. Three directions together give $q\propto T^{3/2}$. There is a simple rule for any such growth. If $q\propto T^a$, then

$$
\langle\varepsilon\rangle=k_BT^2\frac{d\ln q}{dT}=a\,k_BT.
$$

The mean energy in units of $k_BT$ is the power with which states open. This rule will also give the rotational energy of a molecule without a new calculation. For the moving atom $a=\tfrac32$, so

$$
\langle\varepsilon\rangle=\frac32k_BT.
$$

### Pressure follows from how levels move

The pressure can be guessed up to a number. Pressure is energy per volume. When many levels are open, the only energy scale left is $k_BT$ and the only volume is $V$, so $P$ must be a number times $k_BT/V$. The levels fix the number. Each level scales as $L^{-2}$, which is $V^{-2/3}$. Its slope is $\partial\varepsilon/\partial V=-2\varepsilon/(3V)$, so the mean pressure on the walls is

$$
\boxed{P=-\left\langle\frac{\partial\varepsilon}{\partial V}\right\rangle=\frac{2\langle\varepsilon\rangle}{3V}=\frac{k_BT}{V}}.
$$

This is the ideal-gas law for one atom. It is an average over the canonical ensemble. The instantaneous force on a wall fluctuates enormously, just as the energy of one two-state unit does. The derivation used no collisions and no equation of motion. It needed only levels that respond to volume.

### Worked example: how hard can one atom push?

Put a single helium atom into a cube with sides of $1\,\mathrm{nm}$ at $298\,\mathrm K$. What is the average pressure on the walls?

1. **Reason.** One atom sounds like nothing. But the room is tiny, so the atom hits each wall very often.
2. **May we use the formula?** The thermal wavelength of helium is $50\,\mathrm{pm}$, so $L/\Lambda\approx20$. Many levels are open, and the sum is nearly an integral.
3. **Calculate.** $P=k_BT/V=(4.12\times10^{-21}\,\mathrm J)/(10^{-27}\,\mathrm{m^3})=4.1\times10^6\,\mathrm{Pa}$, about $41\,\mathrm{bar}$.
4. **Judge.** A single atom pushes like the gas in a pressurized bottle, and this makes sense. A gas at $41\,\mathrm{bar}$ has just about one atom in each cubic nanometer. Pressure asks how much room each atom has, not how many there are.

Slow compression without heat keeps the populations fixed, so $TV^{2/3}$ is constant. Combined with the gas law this gives $PV^{5/3}=\text{constant}$, the reversible adiabat of a monatomic gas.

## The same count from position and momentum

Classical mechanics describes the atom by its position $\mathbf r$ and momentum $\mathbf p$. Part I noted that counting such continuous states requires a [reference cell](statistical-equilibrium-foundations.html#discrete-levels-and-continuous-shells) but did not say how large it is. Integrating the Boltzmann weight over position and momentum gives

$$
\int d^3r\int d^3p\;e^{-\beta p^2/(2m)}=V(2\pi mk_BT)^{3/2}=h^3\,\frac{V}{\Lambda^3}.
$$

Comparison with $q$ gives the answer. One quantum state occupies a volume $h^3$ of position and momentum space. The cell sets the absolute scale of entropy, while pressure and energy do not depend on it.

## What one atom cannot tell us

Part I built large systems by multiplying independent units. For $N$ units on fixed sites, $Z=z^N$. It is tempting to write $q^N$ for $N$ atoms sharing one box. The pressure would come out right, but the entropy would not. Atoms in a gas have no sites to identify them, and that changes the count.

## Right for the wrong reason?

**You see:** an atom pushes harder on the walls when the box is smaller.

**Your explanation:** a small box has higher levels, and squeezing lifts them further.

**A rival:** the atom is a small ball that hits the walls more often in a small box.

**What would decide?** At room temperature nothing does, because both give the same pressure. They disagree about zero temperature. An atom that merely bounces could stop, and the push would vanish. An atom with a lowest state cannot stop. Cool the box and see what is left. Liquid helium gives a hint. It does not freeze at normal pressure, however cold it gets.

## Test your intuition

Answer each question in words before opening the reply.

**You squeeze the box to half its length while the atom stays in its ground state. Did you do work? Did you add heat?**

<details><summary>Compare your reasoning</summary>

You did work. The ground energy rises by a factor of four because the wave must bend more sharply. The populations did not change, so no heat was involved.

</details>

**Two boxes at the same temperature each hold one atom, one helium and one xenon. Which atom has more accessible states? Which has more mean energy?**

<details><summary>Compare your reasoning</summary>

Xenon has more states, because its thermal wavelength is shorter and more waves fit in the box. The mean energies are equal at $\tfrac32k_BT$. Mean energy depends on how fast states open with temperature, not on how many are open.

</details>
