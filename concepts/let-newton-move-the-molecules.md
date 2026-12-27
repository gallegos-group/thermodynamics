<!-- Let Newton move the molecules | Follow every push and pull, watch a gas become a drop, and ask where temperature and the direction of time come from. -->
**Play first.** Here are 120 flat molecules that know nothing but how to push and pull. [Cool them and watch](../lab/simulate-a-liquid.html#molecules-in-motion). Nobody has told them the words gas, drop, or crystal.

## In plain words

You want to know where a ball will be in one second. You know where it is and how fast it moves. If the second is short enough, you can pretend that the push on it stays the same. Move it a little, look at the push again, and move it a little more.

That is all. With many molecules you do the same for each of them, millions of times. A film consists of still pictures, and so does a simulation.

How short must a step be? An argon atom at $94\,\mathrm K$ moves at about $240\,\mathrm{m/s}$. Its diameter is $3.4\times10^{-10}\,\mathrm m$. So it crosses its own width in $1.4\times10^{-12}\,\mathrm s$. A step must be a small part of this, say a hundredth: about $10^{-14}\,\mathrm s$. **A film of one nanosecond then has a hundred thousand pictures.** This is why simulated times are so short.

## From forces to a film

Let $\mathbf r$ be the position of a molecule, $\mathbf v$ its velocity, and $\mathbf f$ the force from all its neighbors. One step of length $\Delta t$ goes like this:

1. Give the velocity half a push: $\mathbf v\leftarrow\mathbf v+\dfrac{\mathbf f}{2m}\Delta t$.
2. Move: $\mathbf r\leftarrow\mathbf r+\mathbf v\,\Delta t$.
3. Calculate the new forces.
4. Give the velocity the second half of the push.

Why two halves? The recipe then looks the same forward and backward, as Newton's laws do. It is named after Loup Verlet, who used it for liquid argon in 1967. A simpler recipe with one full push at the beginning lets the energy grow, step after step, until the liquid boils by itself.

**A test that costs nothing.** Nobody heats our molecules, so the sum of motion and attraction must stay the same. If it drifts, the step is too long or the force is wrong. Watch the gold line in the experiment.

{{experiment:molecules-in-motion}}

## Where is the temperature?

There is no temperature in Newton's laws. We gave the molecules positions and velocities, and nothing else. Yet the experiment shows a number called temperature. Where does it come from?

It is a *summary* of the motion. In a warm bath [each direction of motion holds](gas-of-particles.html) $\tfrac12k_BT$ on average. So add up the kinetic energy and turn it around. In two dimensions

$$
k_BT=\Big\langle\frac{\text{kinetic energy}}{\text{number of molecules}}\Big\rangle ,
$$

and in three dimensions the same with a factor $\tfrac23$.

**It trembles.** With 120 molecules the value changes from moment to moment by about ten percent. In a glass of water the same trembling is there, one part in $10^{12}$.

**The speeds sort themselves.** Start all molecules in a neat grid. After a few picoseconds the speeds follow Maxwell's curve, and nobody put the curve in. Collisions do what [blind exchange](stochastic-energy-exchange.html) did with coins: they lead to the most common way to share the energy.

## Two roads, one liquid

Monte Carlo throws dice at a fixed temperature. Newton's laws keep the energy fixed and contain no chance at all. Do they agree?

Here is a flat fluid of 100 molecules at $k_BT=1.008\,\varepsilon$ and a density of $0.5$, simulated both ways for this book.

| | Pair energy per molecule | Pressure |
|---|---:|---:|
| Newton | $-1.104\pm0.003$ | $0.684\pm0.006$ |
| Dice | $-1.109\pm0.003$ | $0.693\pm0.006$ |

They agree within their error bars. This is what the [first assumption of the book](energy-and-statistical-equilibrium.html) promised: a system that follows its own motion visits its arrangements as often as counting says. It has not been proved for our box. We have tested it.

Newton gives one thing that dice cannot give. **He knows what time it is.**

## Worked example: how fast does argon wander?

In 1964 Aneesur Rahman followed [864 argon atoms](https://hunterheidenreich.pages.dev/notes/chemistry/molecular-simulation/classical-methods/correlations-motion-atoms-liquid-argon/) at $94.4\,\mathrm K$, one of the first films of a real liquid. We repeat it with 256 atoms.

1. **Reason.** An atom in a liquid sits in a cage of neighbors. It rattles, and now and then it slips out. After many slips its path is a random walk. So the *square* of its distance from the start should grow [in proportion to time](diffusion-and-chemical-potential.html): $\langle r^2\rangle=6Dt$ in three dimensions.
2. **Estimate.** Suppose that it moves one diameter, $3.4\,\text{Å}$, in the time in which it would fly ten diameters, about $14\,\mathrm{ps}$. Then $D\approx(3.4\times10^{-8}\,\mathrm{cm})^2/(6\times1.4\times10^{-11}\,\mathrm s)\approx1.4\times10^{-5}\,\mathrm{cm^2/s}$.
3. **Simulate.**

| Time (ps) | $2.15$ | $4.30$ | $8.61$ | $12.9$ | $17.2$ | $21.5$ |
|---|---:|---:|---:|---:|---:|---:|
| $\langle r^2\rangle$ (Å²) | $3.20$ | $6.33$ | $12.7$ | $19.1$ | $25.3$ | $31.8$ |

4. **Calculate.** Between the first and the last column the square grows by $28.6\,\text{Å}^2$ in $19.35\,\mathrm{ps}$. That is $1.48\,\text{Å}^2/\mathrm{ps}$, and $D=1.48/6=0.247\,\text{Å}^2/\mathrm{ps}=2.47\times10^{-5}\,\mathrm{cm^2/s}$.
5. **Compare.** Rahman found $2.43\times10^{-5}$. He compared it with a measurement at the same density and $90\,\mathrm K$, and they matched.
6. **Judge.** In $21\,\mathrm{ps}$ an atom has wandered about $5.6\,\text{Å}$, less than two diameters. A liquid flows because its molecules change places. They do it slowly compared with how fast they rush about.

## Can you run the film backward?

Newton's laws look the same in both directions. So put all molecules in the left third of the box, let them go, and wait until they have spread. Then reverse every velocity.

Press the button in the experiment and watch. **They all go home.** Every collision happens again in the opposite order, and for a moment the box is as orderly as at the start. Then they spread again.

So entropy can fall. Nothing forbids it. But look at what it took: the exact reversal of $120$ velocities.

Now wait longer before you reverse, about $40\,\mathrm{ps}$ or more. This time only some of the molecules find their way. What went wrong? The computer keeps about sixteen digits. Two molecules that meet like billiard balls turn a tiny error into a larger one, and each collision multiplies it again. After enough collisions the last digit has become a whole molecule.

**The way back exists, but it is too narrow to hit.** Josef Loschmidt raised the question against Boltzmann in 1876, and [their argument](../people/running-backward.html) is still worth having. You have just done his thought experiment.

## What to watch for

- **Cooling needs somebody who takes the energy.** Our walls change all speeds a little every few steps. That is a trick. It gives the right averages here, but a careful study uses a better one.
- **A flat world is different.** In two dimensions there are fewer neighbors, so the gas condenses at a lower temperature. Do not compare these numbers with argon.
- **Rare events.** In a film of a nanosecond nothing happens that needs a microsecond. A salt crystal does not dissolve, and a protein does not fold.
- **Where do forces come from?** We used one simple curve. For water, metals, or a reaction, finding the force is the hard part. Today it is often learned from quantum calculations.

## What we have, and what is missing

A few lines of Newton turn into a gas, a drop, and a crystal, and temperature turns out to be a summary. In the experiment a drop and its vapor shared the box, and the edge between them was always in the way. Can we find the boiling line without ever making an edge? For that we need a quantity that neither road has given us yet, the price of one more molecule.

## Right for the wrong reason?

**You see:** the simulated liquid stays at its temperature for the whole film.

**Your explanation:** the program conserves energy, so it is correct.

**A rival:** the walls repair the temperature every few steps and hide a leak.

**What would decide?** Take the walls away. Leave the molecules alone and watch the sum of the energies. A program with a mistake in its forces heats up or cools down as soon as nobody corrects it.

## Test your intuition

**In the experiment you leave the molecules alone, and a cluster forms in a cool gas. The temperature rises. Who heated it?**

<details><summary>Compare your reasoning</summary>

The attraction. When a molecule joins the cluster, its pair energy falls, and the sum must stay the same. So the motion speeds up. This is the heat of condensation, seen one molecule at a time.

</details>

**You double the mass of every molecule and keep the forces and the temperature. Does the pressure of the liquid change? Does the film?**

<details><summary>Compare your reasoning</summary>

The pressure stays the same, because the chance of an arrangement contains only its energy. The film runs slower by $\sqrt2$, because heavy molecules move more slowly at the same temperature. Equilibrium does not know about mass, and motion does.

</details>

**Would the molecules in the reversed film also return home if you reversed all but one of them?**

<details><summary>Compare your reasoning</summary>

For a short film nearly all would. The one stranger disturbs its neighbors, and those disturb theirs. The error spreads through the box. The longer the film, the fewer come home.

</details>
