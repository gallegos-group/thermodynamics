<!-- Molecules that are chains | Join spheres into chains and find what a permanent bond costs, what it saves, and why long molecules hardly evaporate. -->
**Play first.** You have eight sticky balls. Leave them loose, or tie them into one string. Which fluid needs more heat to boil? [Build the string bead by bead](../lab/liquid-state.html#build-a-molecule) and watch the critical temperature.

## In plain words

Eight children in a playground want to go out through a gate. If they are free, each decides alone. Now let them hold hands. None can leave unless all leave.

A molecule in a liquid is held by its neighbors. Suppose that leaving costs one bead an energy of $6\,k_BT$. The chance to have so much is about $e^{-6}$, or one in 400. For two beads tied together, both must break free at once. The cost is $12\,k_BT$, and the chance is $e^{-12}$, one in 160,000. **You multiplied the size by two, and the chance to escape by one in 400.**

So long molecules hardly evaporate. This orders the products of a refinery: gas for cooking has three or four carbon atoms, gasoline has around eight, and candle wax has more than twenty. All of them contain the same two groups of atoms, with the same weak attraction. Only the length is different.

What did the string itself cost? This is the question of the article, and the answer will be a surprise: in a crowd, joining two neighbors costs very little, because they were close already.

## Beads on a string

Methane is a round blob. Propane is not. Hexane is a short, flexible worm. How should a theory of round molecules treat them?

A simple picture works surprisingly well. Replace the molecule by $m$ spheres joined in a chain. The spheres are the ones we already understand. The only new question is what the joining does.

## What does a chain lose?

Compare $m$ separate beads with one chain of $m$ beads.

- **Room.** Separate beads can each go anywhere. The beads of a chain must stay together. In a gas the chain is one mover and not $m$, so it exerts only the pressure of one molecule.
- **Attraction.** The chain has kept nearly all of it. Every bead still attracts the beads of other molecules.

Now you can predict the behavior of long molecules. To evaporate, a chain must pay the attraction of all its beads and receives the freedom of a single molecule in return. **Evaporation costs $m$ times as much and gives the same reward.** Long molecules should have high boiling temperatures and extremely small vapor pressures. Candle wax does not evaporate for this reason, although it is made of the same units as natural gas.

## The price of a bond in a crowd

We need the free energy of the fluid of chains. Build it by joining neighboring beads one bond at a time.

How hard is it to bring two particular beads together inside a dense fluid of beads? We answered this when we studied the [structure of liquids](what-a-liquid-looks-like.html#a-function-that-describes-the-view). The work is $-k_BT\ln g(r)$, and at contact

$$
w=-k_BT\ln g(\sigma).
$$

In a crowd $g(\sigma)>1$ and the work is negative. The crowd helps to push the beads together. In a dilute gas the crowd is absent and the bond costs the same as in an ideal gas of chains. A chain with $m$ beads has $m-1$ bonds. Therefore

$$
\boxed{\frac{A_{\rm chain}}{Nk_BT}=-(m-1)\ln g(\sigma)}.
$$

**Put a number on it.** In a liquid the beads fill about $40$ percent of the space. For [hard spheres](hard-spheres-the-skeleton-of-liquids.html#an-equation-from-a-pattern) the contact value is $g(\sigma)=(1-\eta/2)/(1-\eta)^3$, here $0.8/0.216=3.7$. A partner is found at contact $3.7$ times as often as in an empty box. The crowd has already done part of the work, and $\ln3.7=1.3$. Each bond costs $1.3\,k_BT$ less than it would in a thin gas. A chain of four beads has three bonds and saves $3.9\,k_BT$. In a gas that fills only $10$ percent, $g(\sigma)=1.3$ and a bond saves only $0.26\,k_BT$.

Michael Wertheim obtained this result in the 1980s from a careful theory of bonding, as the limit in which bonds never break. It uses only the contact value of the unbonded fluid, which we already have. It is approximate because it treats each bond as if it did not know about the others.

The whole free energy is now a sum:

$$
\frac{A^{\rm res}}{Nk_BT}=m\,a_{\rm repulsion}+m\,a_{\rm attraction}-(m-1)\ln g(\sigma).
$$

<details class="scientific-extension">
<summary>Mathematics: the pressure of a chain fluid</summary>

Let $\eta$ be the filled fraction of the beads. With $\mathcal Z=1+\eta\,\partial(A^{\rm res}/Nk_BT)/\partial\eta$ and hard beads,

$$
\mathcal Z=1+m\frac{4\eta-2\eta^2}{(1-\eta)^3}-(m-1)\,\eta\,\frac{\partial\ln g(\sigma)}{\partial\eta},\qquad
\eta\,\frac{\partial\ln g(\sigma)}{\partial\eta}=\frac{3\eta}{1-\eta}-\frac{\eta/2}{1-\eta/2}.
$$

At $\eta=0.4$ separate beads have $\mathcal Z_1=6.9$, so $m=4$ of them have four times $6.9$, or $27.7$, compared with the ideal pressure of one molecule. The chain has $1+4(5.93)-3(1.75)=19.4$. Connected beads push less, since each pair of joined beads shares its forbidden region.

</details>

{{experiment:build-a-molecule}}

## Worked example: how does the boiling point grow?

Predict what happens to the critical temperature along the alkanes, and compare with data.

1. **Reason.** Adding a bead raises the attraction per molecule. The freedom lost does not change much after the first few beads.
2. **Limit.** For a very long chain, adding one more bead changes almost nothing for the others. The critical temperature should approach a finite limit.
3. **Calculate.** The model in the experiment gives $k_BT_c/\varepsilon=1.33,\ 1.74,\ 2.15$, and $2.47$ for $m=1,2,4$, and $8$. Each doubling adds less in proportion.
4. **Test.** The alkanes behave in the same way.

| Molecule | Critical temperature (K) | Critical pressure (bar) |
|---|---:|---:|
| Methane | $190.6$ | $46.0$ |
| Propane | $369.9$ | $42.5$ |
| Hexane | $507.8$ | $30.4$ |

The critical pressure falls, because pressure counts independent molecules and there are fewer of them in the same amount of matter. This also explains the [acentric factor](why-a-fluid-splits-in-two.html#test-the-equations-of-state) of a long molecule. Its vapor pressure drops more steeply below the critical point, because leaving the liquid costs more in units of $k_BT_c$.

## Entropy makes rubber

Between its bonds a chain can fold in many ways. Stretch it, and few ways are left. The chain pulls back because of entropy, not because of energy. A warm rubber band therefore pulls harder than a cold one. Hang a weight from a rubber band and warm it with a hair dryer. The weight rises. The same idea of counting shapes gives the entropy of mixing polymers, which we will need for solutions.

## What this picture leaves out

- **Stiffness and branches.** All chains with $m$ beads look the same to this theory. Real chains differ. Isobutane boils $11\,\mathrm K$ below butane.
- **Overlapping beads.** Neighboring carbon atoms are closer together than one diameter. The number $m$ must therefore not be read as the number of carbon atoms. Propane behaves like a chain of about two beads.
- **Long dilute chains.** Beads of the same chain meet each other even in a very dilute solution. The theory misses this.

## Right for the wrong reason?

**You see:** the critical temperature rises from methane to propane to hexane, as the chain model predicts.

**Your explanation:** a longer chain has more beads that hold on to their neighbors.

**A rival:** longer molecules are heavier, and heavy molecules are harder to lift out of a liquid.

**What would decide?** Find a molecule that is heavy but not long. Sulfur hexafluoride has a molar mass of $146\,\mathrm{g/mol}$ and hexane only $86$. If mass decided, sulfur hexafluoride would have the higher critical temperature. It has $319\,\mathrm K$, and hexane has $508$. The rival fails. You could have known this from the theory: mass appears only in the kinetic part of the partition function, which is the same in the liquid and in the vapor.

Now test your own explanation as hard. Pentane and neopentane contain the same atoms, but neopentane is nearly round. Its critical temperature is $434\,\mathrm K$ instead of $470$. So the number of atoms is not enough either. What counts is how much of each molecule its neighbors can touch.

## Test your intuition

Answer each question in words before opening the reply.

**A tank holds one mole of beads joined in pairs. Another holds one mole of separate beads at the same volume and temperature, and both are very dilute. Compare the pressures.**

<details><summary>Compare your reasoning</summary>

The pairs exert half the pressure. A dilute gas counts independent movers, and joining halves their number.

</details>

**Polyethylene in a plastic bag has no measurable vapor pressure. Explain it in one sentence with energy and entropy.**

<details><summary>Compare your reasoning</summary>

A whole chain would have to give up the attraction of thousands of beads to gain the freedom of a single molecule.

</details>

**Why does the crowd make bonding easier?**

<details><summary>Compare your reasoning</summary>

When two beads touch, their forbidden regions overlap. The other beads gain room, so the surroundings favor contact.

</details>
