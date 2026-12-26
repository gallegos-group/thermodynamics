<!-- A gas in a field | Replace the parking lot by a landscape, predict adsorption from a force law, and meet the functional that contains all of it. -->
**What to bring.** The [Boltzmann factor](finite-reservoir-and-canonical-ensemble.html), [chemical potential](matter-crossing-a-boundary.html), and the [forces between molecules](when-molecules-feel-each-other.html).

## In plain words

People on a slope settle mostly in the valley, because climbing is tiring. How many live higher up? For molecules there is an exact answer. **Each $k_BT$ of height costs a factor of 2.7 in number.**

For air above the sea, one $k_BT$ is about eight kilometers. So on a high mountain there is still about a third of the air.

Near a solid wall the landscape goes the other way. The atoms of the wall attract, and beside the wall there is a deep and very narrow valley. Its depth for a simple gas on carbon is easily $5\,k_BT$. Now count: $e^5\approx150$. The gas in the room is at 1 bar. In this valley, less than a nanometer wide, it is as dense as if it were at 150 bar.

Nobody has compressed it. The wall did it, and it asks for no electricity. This is how a gas mask works, and why a tank filled with carbon can hold more gas than an empty one.

The rule has a limit. At 150 bar the molecules begin to feel each other, and the simple count fails. In the second half of the article we look for a rule that still holds in the crowd.

## Why is the air thinner on a mountain?

The air in a valley and on a peak are in contact, and nothing flows between them when the air is still. So the chemical potential must be equal. The densities are not. Gravity takes the difference.

This holds for any field. Let $V(\mathbf r)$ be the energy of a molecule at position $\mathbf r$. At equilibrium the density arranges itself until

$$
\boxed{\mu=\mu_{\rm local}\big(\rho(\mathbf r)\big)+V(\mathbf r)=\text{the same everywhere}}.
$$

For an ideal gas $\mu_{\rm local}=k_BT\ln(\rho\Lambda^3)$, and the density follows at once:

$$
\boxed{\rho(\mathbf r)=\rho_{\rm gas}\,e^{-V(\mathbf r)/(k_BT)}}.
$$

For gravity, $V=mgz$, and air thins by a factor $e$ in about eight kilometers. Now replace the mountain by a wall of carbon. The heights shrink from kilometers to fractions of a nanometer, and the energy grows from nothing to several $k_BT$.

## The landscape near a wall

**Where does $V$ come from?** A molecule feels each atom of the solid: a push when they touch and a pull that falls as $1/r^6$. Add up all the atoms. For a flat plane of atoms the sum becomes an integral, and the pull falls only as $1/z^4$. For a thick solid it falls as $1/z^3$. Many weak hands reach farther than one.

Graphite consists of planes, $0.335\,\mathrm{nm}$ apart. William Steele added them up and obtained a formula that contains only the size and strength of the carbon–guest attraction:

$$
V(z)=2\pi\rho_s\varepsilon_{sf}\sigma_{sf}^2\Delta\left[\frac25\left(\frac{\sigma_{sf}}{z}\right)^{10}-\left(\frac{\sigma_{sf}}{z}\right)^4-\frac{\sigma_{sf}^4}{3\Delta\,(z+0.61\Delta)^3}\right].
$$

Here $\rho_s$ is the number of carbon atoms per volume and $\Delta$ the distance of the planes. The first term keeps the molecule out. The second is the pull of the first plane, and the third the pull of all the planes behind it.

<details class="scientific-extension">
<summary>Mathematics: from atoms to a plane</summary>

One atom at distance $r$ gives $4\varepsilon[(\sigma/r)^{12}-(\sigma/r)^6]$. A plane has $\rho_s\Delta$ atoms per area. A ring of radius $s$ in the plane lies at $r^2=z^2+s^2$, so $s\,ds=r\,dr$ and

$$
2\pi\rho_s\Delta\int_z^\infty4\varepsilon\left[\frac{\sigma^{12}}{r^{12}}-\frac{\sigma^6}{r^6}\right]r\,dr
=2\pi\rho_s\Delta\,\varepsilon\sigma^2\left[\frac25\left(\frac\sigma z\right)^{10}-\left(\frac\sigma z\right)^4\right].
$$

For the planes behind the first one, the pull is summed with an integral over depth. The number $0.61$ corrects for the difference between a sum and an integral.

</details>

**Two walls.** Bring a second wall close. The two landscapes add. At a distance where both valleys coincide, a molecule sits between two surfaces and gains twice the energy. The energy stands in an exponent, so twice the energy means the *square* of the crowding.

{{experiment:a-gas-in-a-field}}

## Henry's law from a force

At low pressure the molecules are alone with the wall. The extra amount per area is an integral over the landscape:

$$
\boxed{\frac{N_{\rm extra}}{A}=\rho_{\rm gas}\int\left(e^{-V(z)/(k_BT)}-1\right)dz}.
$$

Look at the integrand. It is the same expression that gave us the [second virial coefficient](pairs-and-the-virial-expansion.html), with the wall in the place of the second molecule. The result has the unit of a length: the thickness of a gas layer that would hold the extra molecules.

**Worked example: methane between two carbon planes at $298\,\mathrm K$.**

1. **Reason.** One wall offers a valley of about $11\,\mathrm{kJ/mol}$, or $4.6\,k_BT$. In the valley the gas is about $e^{4.6}\approx100$ times denser than outside.
2. **Squeeze.** At a distance of $0.72\,\mathrm{nm}$ the valleys merge. The energy is $22\,\mathrm{kJ/mol}$, about $9\,k_BT$. The square of $100$ is $10^4$.
3. **Calculate.** The full integral gives an average crowding of $600$ over the whole slit, because the valley is narrow.
4. **Test the meaning.** At $1\,\mathrm{bar}$ the gas has $0.04\,\mathrm{mol/L}$. Multiplied by $600$ this would be $24\,\mathrm{mol/L}$, about as dense as liquid methane. The molecules would touch. The assumption that they are alone has failed, even at the pressure of the atmosphere.

So the ideal gas in a field tells us precisely where it breaks down. Real adsorption happens where molecules are crowded *and* the density changes within the size of one molecule.

## One quantity that knows everything

How can we include the neighbors? Go back to the principle that [equilibrium minimizes a free energy](helmholtz-variational-equilibrium.html). For a uniform fluid we varied one number, the density. Now we must vary the whole profile $\rho(\mathbf r)$. For the ideal gas the quantity to minimize is

$$
\Omega[\rho]=\underbrace{k_BT\int\rho\left(\ln\rho\Lambda^3-1\right)d\mathbf r}_{\text{entropy}}+\underbrace{\int\rho\,V\,d\mathbf r}_{\text{field}}-\underbrace{\mu\int\rho\,d\mathbf r}_{\text{reservoir}} .
$$

The square brackets say that $\Omega$ depends on a function. It is called a **functional**. Its minimum is the density above.

<details class="scientific-extension">
<summary>Mathematics: how to differentiate with respect to a function</summary>

Divide space into small cells with volume $v$ and densities $\rho_1,\rho_2,\dots$. The functional becomes an ordinary function of many numbers, $\Omega=\sum_iv\,[k_BT\rho_i(\ln\rho_i\Lambda^3-1)+V_i\rho_i-\mu\rho_i]$. At the minimum every derivative vanishes:

$$
\frac1v\frac{\partial\Omega}{\partial\rho_i}=k_BT\ln\rho_i\Lambda^3+V_i-\mu=0 .
$$

In the limit of small cells, $\frac1v\,\partial\Omega/\partial\rho_i$ is written $\delta\Omega/\delta\rho(\mathbf r)$. A functional derivative answers a simple question: how much does the total change if I add a little density at one place?

</details>

For molecules that interact, add one more term, the excess free energy $F_{\rm ex}[\rho]$. The condition for the minimum becomes

$$
\boxed{\rho(\mathbf r)=\rho_{\rm gas}\exp\left[-\frac{V(\mathbf r)}{k_BT}-\frac{1}{k_BT}\left(\frac{\delta F_{\rm ex}}{\delta\rho(\mathbf r)}-\mu_{\rm ex}\right)\right]}.
$$

Read it slowly. The extra term is the work to insert a molecule at $\mathbf r$, compared with the bulk. It acts like a second field that the molecules make for each other. To know the field you need the density, and to know the density you need the field. We solve this by repetition: guess, calculate, correct.

This is **classical density functional theory**. A theorem, proved for quantum systems at finite temperature by David Mermin and [brought to liquids most influentially by Robert Evans](https://scilit.com/publications/9d1e3e3f99a90ac8a9cd7ad5ed39336f), guarantees that $F_{\rm ex}[\rho]$ exists and does not depend on the wall. The same functional describes a fluid in a pore, around a protein, and at its own surface. Nobody knows it exactly for real molecules. The art is to find good approximations, and that is the subject of the next articles.

## What to watch for

- **A crystal is not smooth.** Near a wall of atoms the landscape also has bumps along the surface. At low temperature molecules lock into them.
- **The electron version.** The density functional theory of quantum chemistry uses the same mathematics for electrons. The word is the same and the particles are different.

## Test your intuition

Answer each question in words before opening the reply.

**A gas centrifuge spins uranium hexafluoride. What is the field, and where are the heavy molecules?**

<details><summary>Compare your reasoning</summary>

In the rotating frame $V=-\tfrac12m\omega^2r^2$. The heavier molecules feel the deeper landscape and collect at the outer wall. The ratio of the two isotopes changes by $e^{\Delta m\,\omega^2R^2/(2k_BT)}$.

</details>

**A field-free cavity is connected to a slit with attractive walls. The densities differ. Why does no gas flow?**

<details><summary>Compare your reasoning</summary>

Density does not decide about flow. The chemical potential does, and it is equal. A molecule in the slit has lost freedom and gained energy, in balance.

</details>

**Does heating make adsorption stronger or weaker?**

<details><summary>Compare your reasoning</summary>

Weaker. The energy is divided by $k_BT$ in the exponent. This is why hot air regenerates a drying agent.

</details>
