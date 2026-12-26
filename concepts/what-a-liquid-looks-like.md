<!-- What a liquid looks like | Stand on a molecule, count its neighbors at every distance, and turn that picture into energy, pressure, and compressibility. -->
**Play first.** Sit on a molecule in a liquid and look around. You will see neighbors in rings. What makes the rings: the attraction between the molecules, or only the lack of room? [Switch the attraction off](../lab/liquid-state.html#looking-around-a-molecule) and find out.

## In plain words

Put a coin on the table and push other coins of the same kind against it. Exactly six fit around it. Now try to put a coin *a little* farther away than these six. You cannot, because the six are in the way. The next coins have to stand behind them, in a second ring.

Nobody pulled the coins together. **The rings appear because there is no room for anything else.** A liquid looks like this in three dimensions, but its rings are blurred, because everything moves.

Why should an engineer care about rings? Because a molecule feels only its nearest neighbors, and the first ring tells you how many there are. In liquid argon it holds about 12. One pair of argon atoms is worth about $1\ \mathrm{kJ/mol}$, and each pair belongs to two atoms. So an atom is held by $12/2=6\ \mathrm{kJ/mol}$. The measured value is $5.7$.

You looked at a picture, counted to twelve, and found the energy that it takes to boil argon.

## The question an average cannot answer

The van der Waals equation gives every molecule the same surroundings: an even fog of neighbors with the average density. We found that this picture describes splitting but gets the liquid wrong. What is missing?

Stand on a molecule in a liquid and look around. Very close to you there is nobody, because two molecules cannot overlap. At a distance of about one diameter you see a crowd, since the attraction is strongest there and the rest of the liquid pushes neighbors against you. Those neighbors occupy space, so just behind them it is less crowded. Then comes a second, more blurred ring. Far away you see the average.

A crystal repeats such rings forever. A gas has almost none. A liquid has a few.

## A function that describes the view

Let the average density be $\rho$. The local density at a distance $r$ from a chosen molecule is

$$
\rho\,g(r).
$$

The function $g(r)$ is the **pair distribution function**. It is one where the surroundings are average, above one where molecules gather, and zero where they cannot be. The number of neighbors in a thin shell is $4\pi r^2\rho\,g(r)\,dr$.

**You already know one case.** In a dilute gas only the pair itself matters. The Boltzmann factor then gives

$$
g(r)=e^{-u(r)/(k_BT)}\qquad(\rho\to0),
$$

which is the factor inside the [second virial coefficient](pairs-and-the-virial-expansion.html#one-pair-at-a-time). In a dense liquid every pair also feels the others. Define

$$
w(r)=-k_BT\ln g(r).
$$

This is the work needed to bring two molecules from far apart to a distance $r$ inside the liquid. It contains the direct energy $u(r)$ and everything the crowd does.

{{experiment:looking-around-a-molecule}}

Remove the attraction in the experiment. The first ring remains. Disks that never attract each other still gather at contact, because the crowd around a touching pair has more room than the crowd around a separated pair. **Structure in a dense liquid comes mostly from packing.** This observation guides the next two articles.

## Worked example: the energy that holds argon together

Neutron scattering measures $g(r)$. For [liquid argon at 85 K](https://research.ibm.com/publications/structure-factor-and-radial-distribution-function-for-liquid-argon-at-85-ak) the result agrees well with simulations that use a simple pair energy. Use the picture to predict argon's energy of vaporization.

1. **Reason.** Leaving the liquid means losing the neighbors. Each pair energy is shared by two molecules.
2. **Count.** Liquid argon has $0.0213$ atoms per cubic ångström. The first shell reaches out to about $5.1\,\text{Å}$. A sphere of that radius would hold about $12$ atoms at average density. That is also the number of spheres that can touch a central one.
3. **Calculate.** With a well depth of $\varepsilon/k_B=120\,\mathrm K$, the energy lost is about $\tfrac12\times12\,\varepsilon=6\varepsilon$, or $6.0\,\mathrm{kJ/mol}$.
4. **Test.** The measured heat of vaporization is $6.44\,\mathrm{kJ/mol}$. It includes $RT=0.73\,\mathrm{kJ/mol}$ of work done by the expanding vapor. The energy is therefore $5.7\,\mathrm{kJ/mol}$.

A count of neighbors and one pair energy explain why argon boils where it does.

## Three roads from structure to properties

Once $g(r)$ is known, thermodynamics follows. Each road is a different question about the same picture.

**Energy: whom do I touch?** Add the pair energy over all neighbors and divide by two:

$$
\frac{U}{N}=\tfrac32k_BT+2\pi\rho\int_0^\infty u(r)\,g(r)\,r^2\,dr .
$$

**Pressure: how hard do neighbors push?** Molecules that repel add to the pressure, and molecules that attract reduce it:

$$
P=\rho k_BT-\frac{2\pi}{3}\rho^2\int_0^\infty \frac{du}{dr}\,g(r)\,r^3\,dr .
$$

**Compressibility: how much does the crowd fluctuate?** A fluid whose molecule numbers fluctuate strongly is easy to squeeze. We met this rule for a [small window in a gas](matter-crossing-a-boundary.html):

$$
k_BT\left(\frac{\partial\rho}{\partial P}\right)_T=\frac{\langle N^2\rangle-\langle N\rangle^2}{\langle N\rangle}
=1+4\pi\rho\int_0^\infty\left[g(r)-1\right]r^2\,dr .
$$

Setting $g(r)=1$ outside the diameter in the first two equations returns the van der Waals attraction term $-a\rho^2$. The old equation is the case of a crowd without structure.

<details class="scientific-extension">
<summary>Mathematics: why the pressure contains the force</summary>

Write each position as $\mathbf r_i=L\,\mathbf s_i$, where $L=V^{1/3}$ and $\mathbf s_i$ runs over a box of unit size. All of the volume dependence of the partition function is then visible:

$$
Q\propto V^N\int e^{-U(L\mathbf s)/(k_BT)}\,d\mathbf s^N .
$$

Use $P=k_BT\,\partial\ln Q/\partial V$. The factor $V^N$ gives $\rho k_BT$. In the energy each pair distance is $r=Ls$, so $dr/dV=r/(3V)$. The second term is $-\langle\sum_{\rm pairs}r\,u'(r)\rangle/(3V)$. There are $N/2$ pairs per shell count of $4\pi r^2\rho g(r)dr$, which gives the stated integral.

</details>
<details class="scientific-extension">
<summary>Mathematics: why fluctuations measure compressibility</summary>

In a window open to its surroundings, $\langle N^2\rangle-\langle N\rangle^2=k_BT\,\partial\langle N\rangle/\partial\mu$. At constant temperature $d\mu=dP/\rho$, so $\partial\langle N\rangle/\partial\mu=V\rho\,\partial\rho/\partial P$. Divide by $\langle N\rangle=\rho V$ to get $k_BT\,\partial\rho/\partial P$.

Count pairs to find the other form. Around each molecule the excess number of neighbors over the average is $\rho\int[g(r)-1]\,4\pi r^2dr$, and the extra $1$ counts the molecule itself.

</details>

## Building a liquid by hand

In the 1960s J. D. Bernal looked for the geometry of liquids with balls and rods. He built one model in his office, where he was [interrupted so often](https://discovery-pp.ucl.ac.uk/1417421/1/10.1080-14786435.2013.770179.pdf) that he could not remember what he had done before, which helped to keep it random. He also squeezed balls of plasticine together and counted the faces pressed into them. The average was about $13.5$, and five-sided faces were the most common. Fivefold faces cannot repeat to fill space. A liquid is crowded almost like a crystal, but with a local pattern that cannot grow into one.

## Water looks around and sees four

A water molecule has about [four nearest neighbors](https://pmc.ncbi.nlm.nih.gov/articles/PMC5639468), far fewer than the twelve of a packed simple liquid. Hydrogen bonds hold the four in particular directions and leave open space between them. Warming ice water from $0$ to $4\,^\circ\mathrm C$ breaks some of this open pattern, and the liquid becomes denser. Two liquids can have a similar boiling point and heat of vaporization for quite different reasons, and $g(r)$ shows which reason applies.

## What we have built

- $g(r)$ replaces the fog of average neighbors with a real neighborhood.
- Energy, pressure, and compressibility are three readings of that neighborhood.
- In a dense liquid the neighborhood is shaped mainly by packing.

We can measure or simulate $g(r)$. We would like to predict it. The last point suggests a plan: first solve the liquid of hard spheres, and then add the attraction to it.

## Right for the wrong reason?

**You see:** the first peak of $g(r)$ is high.

**A rival:** the molecules attract each other strongly.

Hard spheres have no attraction at all, and they show the same peak. In a dense crowd you stand close to somebody because there is no other place. Change the temperature at the *same density*. If the peak hardly changes, it comes from crowding. In a dilute gas it does change, because there it is $e^{-u/k_BT}$ and nothing else.

## Test your intuition

Answer each question in words before opening the reply.

**A colleague shows a $g(r)$ that starts at zero, has one gentle bump near $1.1\,\sigma$, and equals one beyond $2\,\sigma$. Gas, liquid, or crystal?**

<details><summary>Compare your reasoning</summary>

A gas of attracting molecules. The bump is the Boltzmann factor of a single pair, and there are no further rings because there is no crowd.

</details>

**Two disks do not attract each other, yet $w(r)$ is negative at contact in a dense fluid. Where does the apparent attraction come from?**

<details><summary>Compare your reasoning</summary>

From the other disks. When two disks touch, their forbidden regions overlap and the rest of the crowd gains room. More arrangements are possible, so contact is more likely.

</details>

**Near the critical point the compressibility grows without limit. What must $g(r)$ do?**

<details><summary>Compare your reasoning</summary>

The integral of $g(r)-1$ must grow without limit, so the correlation must reach over longer and longer distances. Regions of slightly higher density become large enough to scatter light, and the fluid turns milky.

</details>
