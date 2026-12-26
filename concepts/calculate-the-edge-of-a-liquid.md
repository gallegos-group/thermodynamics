<!-- Calculate the edge of a liquid | One small rule, applied layer by layer, gives a surface tension, a contact angle, and your first density functional calculation. -->
**Play first.** A liquid ends, and its vapor begins. Is the change sudden, or does it take a few layers? Guess a width. Then [build your own edge](../lab/edges-and-pores.html#guess-the-edge) and try to make it as cheap as possible. The lowest price that you can find is the surface tension.

## In plain words

Take a wooden cube made of many small cubes, all glued together. Every small cube is glued to six neighbors. Now cut the block in two. How many glue joints did you break?

One for every small cube along the cut. But the cut made *two* new surfaces, one on each half. So each new surface costs **half a joint for every small cube that sits in it**.

Molecules in a cold liquid are held in a similar way. Their glue is attraction. If a bond between two neighbors is worth $\varepsilon$, a new surface costs $\varepsilon/2$ per molecule in it. That is a surface tension, and you found it by counting.

Now warm the liquid. Molecules move about. A few places in the liquid are empty, and a few molecules float in the vapor. Near the edge, molecules can spread out a little. They lose some bonds, but they gain freedom.

**The edge of a liquid is a bargain between holding on and spreading out.** The rest of this article strikes the bargain, one layer at a time. You can do it with a calculator, a spreadsheet, or the experiments below.

You need two ideas from before: [the price of one more molecule](matter-crossing-a-boundary.html), called the chemical potential $\mu$, and [the reason why a fluid splits in two](why-a-fluid-splits-in-two.html). The [previous article](interfaces-and-nucleation.html) explained what a surface tension does. Here we calculate one.

## Molecules in layers

Let us make the simplest liquid that still has an edge. It is a relative of our earlier [liquids on a lattice](liquids-on-a-lattice.html). Three choices are enough.

1. **Places.** Molecules sit on the places of a cubic grid. Each place, also called a site, holds one molecule or none.
2. **Neighbors.** Two molecules on neighboring places attract each other with an energy $-\varepsilon$. We call this *one bond*. Each place has six neighbors: four in its own layer, one above, and one below.
3. **Averages.** Within a layer all places are alike. So one number describes a layer: its **filled share** $x$. In a layer with $x=0.9$, nine of ten places are taken.

A liquid is a stack of layers with a large $x$. A vapor is a stack with a small $x$. An edge is a list of numbers that leads from one to the other, for example

$$
0.91,\quad0.91,\quad0.83,\quad0.17,\quad0.09,\quad0.09 .
$$

We want to know which list nature chooses.

## What does a list of layers cost?

A system at fixed temperature that can exchange molecules with its surroundings makes one quantity as small as it can: energy, minus temperature times entropy, minus $\mu$ for every molecule. This is the [grand potential](matter-crossing-a-boundary.html). Here we simply call it the **cost**, and count it per place of the surface. Each layer $i$ contributes three things.

**Freedom.** A half-filled layer can be arranged in many ways, and a full or an empty one in only one way. From [counting arrangements](logarithmic-multiplicity-and-entropy.html), the contribution to the cost is

$$
k_BT\,\bigl[x_i\ln x_i+(1-x_i)\ln(1-x_i)\bigr].
$$

It is never positive, because freedom lowers the cost.

**Bonds.** A molecule finds a neighbor on a place next to it with a chance equal to the filled share there. A place in layer $i$ has four neighbors in its own layer. Each of these bonds belongs to two molecules, so count half of them: $-2\varepsilon x_i^2$. The bond to the next layer gives $-\varepsilon x_ix_{i+1}$.

**Price.** Each molecule is taken from the surroundings at the price $\mu$: $-\mu x_i$.

Add everything:

$$
\boxed{\Omega=\sum_i\Bigl\{k_BT\bigl[x_i\ln x_i+(1-x_i)\ln(1-x_i)\bigr]-2\varepsilon x_i^2-\varepsilon x_ix_{i+1}-\mu x_i\Bigr\}} .
$$

The approximation is hidden in the word *chance*. We used the average share for the neighbors. Real molecules know where their neighbors are and avoid or seek company. This is the same step that [van der Waals took](from-crowding-and-attraction-to-an-equation-of-state.html), and it is called a mean field.

## One rule for every layer

Which list has the lowest cost? Change the share of one layer a little. If the cost can still go down, the list was not the best. At the best list, a small change does nothing. This gives one simple rule:

$$
\boxed{x_i=\frac{1}{1+e^{-u_i/k_BT}},\qquad u_i=\mu+\varepsilon\,(4x_i+x_{i-1}+x_{i+1})} .
$$

Read it aloud. The number $u_i$ says how attractive a place in layer $i$ is: the price that the surroundings offer, plus the bonds that wait there. If $u_i$ is large, the layer fills. If it is very negative, the layer stays empty. The curve in between is the same one that filled [a site on a surface](sites-that-fill.html).

<details class="scientific-extension"><summary>Mathematics: find the rule</summary>

Take the derivative of $\Omega$ with respect to $x_i$. The bond term appears twice, once with the layer above and once with the layer below:

$$
\frac{\partial\Omega}{\partial x_i}=k_BT\ln\frac{x_i}{1-x_i}-4\varepsilon x_i-\varepsilon x_{i-1}-\varepsilon x_{i+1}-\mu=0 .
$$

So $\ln\dfrac{x_i}{1-x_i}=\dfrac{u_i}{k_BT}$. Solve for $x_i$ to obtain the rule.

</details>

There is a difficulty. To find $x_i$ you must know its neighbors, and they are asking the same question about you. The way out is simple: **guess, apply the rule to every layer, and repeat** until nothing changes. One round is called a *sweep*. For this rule each sweep makes the cost lower, so you cannot get lost.

**Far from the edge** all layers are alike, and $u=\mu+6\varepsilon x$. When do a liquid and a vapor have equal cost? The model has a hidden mirror. Call filled places empty and empty places filled, and it looks the same. So the two shares add up to one, and the price at coexistence is $\mu=-3\varepsilon$, exactly half of the six bonds. The two phases become one at the critical temperature $k_BT_c=1.5\,\varepsilon$.

## Your first sweep by hand

Choose $T=0.7\,T_c$, so $k_BT=1.05\,\varepsilon$. Repeating the rule for a uniform fluid gives $x=0.914$ for the liquid and $0.086$ for the vapor.

**Start with a sharp cut.** All layers on the left have $0.914$ and all on the right have $0.086$.

1. **The last liquid layer.** Its neighbors have $0.914$ on one side and $0.086$ on the other. In units of $\varepsilon$, $u=-3+4(0.914)+0.914+0.086=1.657$.
2. **Apply the rule.** $x=1/(1+e^{-1.657/1.05})=0.829$. The layer has lost some molecules.
3. **The first vapor layer.** By the mirror, it gets $1-0.829=0.171$. It has gained some.
4. **The other layers.** Their neighbors have not changed yet. They wait for the next sweep.

After about fifty sweeps nothing changes any more:

| Layer | Sharp cut | After 1 sweep | Final |
|---|---:|---:|---:|
| Third from the edge | $0.914$ | $0.914$ | $0.912$ |
| Second | $0.914$ | $0.914$ | $0.893$ |
| Last liquid layer | $0.914$ | $0.829$ | $0.746$ |
| First vapor layer | $0.086$ | $0.171$ | $0.254$ |
| Second | $0.086$ | $0.086$ | $0.107$ |

**Read off the surface tension.** Put the list in the formula for $\Omega$. Subtract the cost of the same number of layers of uniform vapor. What is left belongs to the edge:

$$
\gamma\,a^2=\Omega_{\text{with edge}}-\Omega_{\text{uniform}},
$$

where $a^2$ is the area of one place. The sharp cut costs $0.343\,\varepsilon$. The final list costs $0.237\,\varepsilon$. By spreading over a few layers, nature saves almost a third.

{{experiment:guess-the-edge}}

Try to beat the dashed line. You cannot, and that is useful: **any guess gives a cost that is too high**. The best guess is the closest one.

## You have just used density functional theory

The cost depends on a whole list of densities. If the layers are made thinner and thinner, the list becomes a function $\rho(z)$. Something that turns a function into a number is called a *functional*. To write down the cost as a functional of the density, and then to find the density with the lowest cost, is **density functional theory**.

The name may sound like quantum chemistry. There the same idea is applied to electrons. Here it is applied to whole molecules, and no quantum mechanics is needed.

The recipe always has the same four steps:

1. Write the cost of any density: freedom, crowding, attraction, and walls.
2. Guess a density.
3. Improve it until the cost stops falling.
4. Read off what you want to know.

Research programs differ from your spreadsheet only in step 1. They let molecules sit anywhere and describe their crowding with more care.

## Does argon agree?

Argon atoms are round and have no preferred direction, so they are a fair test. We must translate bonds and places into real units. We use two facts, and neither of them is a surface tension.

- **The bond.** Argon has its critical point at $150.7\,\mathrm K$. With $k_BT_c=1.5\,\varepsilon$ we get $\varepsilon=1.39\times10^{-21}\,\mathrm J$.
- **The place.** The density of the liquid at $0.7\,T_c$ gives $a=0.362\,\mathrm{nm}$.

At $0.7\,T_c=105\,\mathrm K$ the prediction is

$$
\gamma=\frac{0.237\times1.39\times10^{-21}\,\mathrm J}{(0.362\times10^{-9}\,\mathrm m)^2}=2.5\,\mathrm{mN/m}.
$$

**Measured: $8.2$.** Look at the whole curve before you judge.

{{experiment:argon-at-its-edge}}

| $T$ (K) | Measured (mN/m) | Molecules in layers | Free molecules |
|---:|---:|---:|---:|
| $90$ | $11.8$ | $3.5$ | $11.9$ |
| $105$ | $8.2$ | $2.5$ | $7.7$ |
| $121$ | $5.0$ | $1.5$ | $4.2$ |
| $136$ | $2.1$ | $0.6$ | $1.5$ |

The measured values come from a [reference correlation for argon](https://coolprop.org/fluid_properties/fluids/Argon.html).

**What is right?** The tension falls on heating and vanishes at the critical point. There the two phases become alike, and an edge between equals costs nothing.

**What is wrong?** The size, by a factor of three. Can you find out why? Ask the model for something else that we know. To evaporate argon at $90\,\mathrm K$ takes $6.3\,\mathrm{kJ/mol}$, which is $5.1$ times $RT_c$. The model gives $2.4$. **Its liquid holds together only half as strongly as real argon.** A molecule on a grid cannot use the small free spaces between its neighbors, and it has only six neighbors instead of about twelve. If such a liquid is to boil away at the right temperature, its bonds must be weak.

**Repair the right part.** The last column uses the same four steps, but the molecules are round balls that may sit anywhere. Their crowding is described as in [a crowd against a wall](crowds-against-a-wall.html), and their attraction reaches a little further. It uses the same two facts about argon. Now the tension is close. The idea was good, and the grid was too crude.

Close to the critical point even this version is too low. Averages fail there, for a [reason of its own](near-the-critical-point.html).

## Bring a wall

Now let the liquid touch a solid. In the model a wall is simple. The first layer has a wall in place of one neighbor layer, and the wall pulls each molecule there with an energy of $w$ bonds:

$$
u_1=\mu+\varepsilon\,(4x_1+x_2+w).
$$

For $w=0$ the wall offers nothing. For $w=1$ it is as good as a full layer of the liquid itself.

Run the calculation twice: once with liquid beyond the wall layers, and once with vapor. Each run gives the cost of one surface, $\gamma_{sl}$ for solid and liquid and $\gamma_{sv}$ for solid and vapor. With the tension $\gamma$ of the liquid against its vapor, we have all three surfaces that meet at the rim of a drop.

**Can these tensions be negative?** Yes, and it is no mistake. We compare with a bare wall without any fluid. If a wall loves the liquid, touching it is a gain. Only $\gamma$ between liquid and vapor must be positive. If it were negative, the two phases would mix by themselves.

## Will a drop spread?

Let the rim of a drop creep forward and cover one more square of the wall. The square changes from solid–vapor to solid–liquid. The upper surface of the drop, which meets the wall at an angle $\theta$, grows by $\cos\theta$ times the square.

At equilibrium a small step costs nothing: $\gamma_{sl}-\gamma_{sv}+\gamma\cos\theta=0$, so

$$
\boxed{\cos\theta=\frac{\gamma_{sv}-\gamma_{sl}}{\gamma}} .
$$

This is **Young's equation**. Thomas Young described the balance of the three tensions [in his essay on the cohesion of fluids in 1805](https://zenodo.org/record/1432314). He used [only words and gave no formula](https://sites.uwm.edu/nosonovs/?p=257).

**Predict it by counting.** Take a very cold liquid: all places filled, and an empty vapor. Count the cost per place.

- Liquid against vapor: half a bond is missing. $\gamma=\tfrac12$.
- Wall against vapor: nothing is there. $\gamma_{sv}=0$.
- Wall against liquid: half a bond is missing, but the wall gives $w$. $\gamma_{sl}=\tfrac12-w$.

So

$$
\boxed{\cos\theta=2w-1} .
$$

That is worth remembering. A wall that pulls with **half a bond** gives $90^\circ$. A drop spreads flat when the wall pulls as strongly as **one full bond**, because then a molecule loses nothing by leaving its friends. Water on a waxy leaf stays round because the wax offers too little, not because it pushes the water away.

{{experiment:will-it-spread}}

Half a bond gives $90^\circ$ at every temperature. The mirror between filled and empty places demands it.

## Worked example: a drop at $0.6\,T_c$

A wall pulls with $w=0.7$ bonds. What is the contact angle?

1. **Guess.** The wall offers more than half a bond, so the drop should lean toward the wall. The angle is below $90^\circ$.
2. **Estimate by counting.** $\cos\theta=2(0.7)-1=0.4$, so $\theta=66^\circ$.
3. **Calculate.** The experiment gives $\gamma_{sv}=-0.052$, $\gamma_{sl}=-0.215$, and $\gamma=0.331$ bonds per place.
4. **Combine.** $\cos\theta=(-0.052+0.215)/0.331=0.495$ and $\theta=60^\circ$.
5. **Compare.** Counting was off by six degrees. Warmth makes $\gamma$ smaller, and it is the denominator. The drop becomes flatter.
6. **Push it further.** Take $w=0.75$. At $0.6\,T_c$ the angle is $52^\circ$, and at $0.9\,T_c$ only $5^\circ$. A little warmer, the liquid covers the wall completely, although it is still well below its critical point.

Near the critical point the price $\gamma$ falls faster than the difference between the walls. So *every* wall with a preference is finally covered by one of the two phases.

## What to watch for

- **You can measure only one of the three.** The tension of a liquid against its vapor can be pulled and weighed. For a rigid wall, only the *difference* $\gamma_{sv}-\gamma_{sl}$ shows itself, in the contact angle. A calculation can give both.
- **Real liquids are layered at a wall.** Round molecules line up against a smooth wall like balls in a box, and the density [goes up and down](crowds-against-a-wall.html). Our grid cannot show this, because its layers are fixed from the beginning.
- **Real walls are rough and dirty.** A drop often has one angle when it advances and a smaller one when it retreats.
- **A crystal in its own melt** also has a surface tension. It decides how ice begins to form. Our model has no crystal, so it cannot say anything about it.

## Right for the wrong reason?

**You see:** a classmate chooses the bond differently. The heat of vaporization of argon at $90\,\mathrm K$ gives $\varepsilon=3.1\times10^{-21}\,\mathrm J$. With this value the model predicts $\gamma=11.6\,\mathrm{mN/m}$, and the measurement says $11.8$. "The simple grid was right all along," they say.

**A rival:** one constant was chosen to match how strongly the liquid holds together. A cold surface tension is mostly missing bonds, so it had to come out about right, for this property and at this temperature.

**A test that decides:** ask the same model for something else. With this bond the critical temperature is $1.5\,\varepsilon/k_B=336\,\mathrm K$. Argon has $151$. At room temperature the model would show a pool of liquid argon. A model with one adjustable number can match one measurement. It earns trust with the second.

## Work with an AI

Ask an AI to write a program that applies the rule of this article to thirty layers and prints the surface tension. Before you run it, write down what it must give for a very cold liquid. You can do that by counting glue joints. The [spreadsheet workbook](../workbooks/an-edge-in-a-spreadsheet.html) leads you through this and supplies a finished program.

## Test your intuition

Answer each question in words before opening the reply.

**The final list has a layer with $x=0.75$ and one with $0.25$. Is there a real layer in which a quarter of the places are always filled?**

<details><summary>Compare your reasoning</summary>

No. The share is an average over time and over the whole layer. At any moment the surface is rough: here a small hill of molecules, there a hole. The list tells you how often a place at this height is taken.

</details>

**Soap molecules like to sit at the surface of water. What happens to $\gamma$ and to a drop on a waxy leaf?**

<details><summary>Compare your reasoning</summary>

If molecules go to the edge by themselves, the edge has become cheaper, so $\gamma$ falls. In Young's equation the numerator changes too, because soap also covers the wax and makes it a better partner for water. The cosine rises from a negative value, and the drop spreads. This is how a soapy spray wets a leaf.

</details>

**You start the calculation with a sharp cut, and a friend starts with a slow ramp. Will you find the same surface tension?**

<details><summary>Compare your reasoning</summary>

Yes. Both of you walk downhill on the same landscape, and here there is one valley. The number of sweeps can differ. In a [crack between two walls](when-a-crack-fills-and-empties.html) the landscape can have two valleys, and then the starting point matters.

</details>
