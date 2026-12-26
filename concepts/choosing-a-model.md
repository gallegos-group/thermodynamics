<!-- Choosing a model | Compare every model of this part on real design questions, and learn to defend a choice. -->
**Play first.** You must describe ethanol, and a menu offers five models. Which question would you ask first: how accurate is it, or what does it know about ethanol? Look once more at [a model that knows its molecules](../lab/liquid-state.html#test-a-molecular-equation-of-state), and change the fluid. Where does it slip?

## In plain words

You would not use a map of the world to find a bakery, and you would not cross an ocean with a town plan. Neither map is wrong. Each leaves out what its user does not need.

Models of fluids are maps. Try the simplest one, the ideal gas, on two gases at 100 bar and 300 K. For nitrogen its error is about half a percent. For methane it is about 15%. It is the same model at the same pressure. **The question is never whether a model is good. The question is what it is good for.**

How could you have known this without the measured values? Look at what the model leaves out, which is attraction. Then ask whether attraction matters for your substance. Nitrogen at 300 K is far above its critical temperature of 126 K. Methane, with 191 K, is much closer to condensing.

This is all there is to the art of choosing. Know what each model has left out. Know what your molecules do. See whether the two collide. The rest of this article practices it on real designs.

## Which one should I use?

A process simulator offers dozens of property models in a menu. It will calculate with any of them and will not complain. The choice changes the number of trays in a column, the power of a compressor, and sometimes whether a separation is possible at all. How do you decide?

You now know what each model contains. So ask four questions in order:

1. **What are the molecules like?** Round, long, sticky, or charged?
2. **What are the conditions?** Low pressure, high pressure, or near a critical point?
3. **What do I need?** Vapor pressure, liquid density, phase split, or heat?
4. **What data exist?** For the pure substances, for the pair, or for neither?

## The family tree

All models answer the same two questions, crowding and attraction, with different amounts of detail.

| Model | What it keeps | What it ignores | Where its numbers come from |
|---|---|---|---|
| Ideal gas and Raoult's law | Counting | All interactions beyond the pure liquid | Vapor pressures |
| Virial equation | Pairs | Larger groups | Pair energies or gas data |
| Cubic equations | Average crowding and attraction | Packing, bonds | Critical points and $\omega$ |
| Perturbation theory | Packing, attraction on real structure | Shape, bonds | Pair energies |
| SAFT | Packing, chains, bonds | Critical fluctuations, exact geometry | Fits to pure substances |
| Regular solution, Flory–Huggins | Arrangement, average contacts | Density, preference in seating | Pure liquids or one fit |
| Wilson, NRTL, UNIQUAC | Local preference | Density, gases | Fits to mixtures |
| UNIFAC | Groups and local preference | Position of groups in the molecule | Fits to many other mixtures |
| Debye–Hückel | Long-range charge | Size and short-range forces | Dielectric constant |

## Two ways to describe a liquid mixture

**Activity models with an ideal or simple gas.** Use one description for the liquid and another for the vapor. This works well at low pressure, even for very unlike molecules. It needs a pure liquid of every component as a starting point. A dissolved gas above its critical temperature has none, so Henry's constant must take its place. The two descriptions can never merge into one, so no critical point of a mixture can appear.

**One equation of state for both phases.** Use the same free energy for liquid and vapor. This works at high pressure and through critical points, and it gives densities and heats as well. Simple mixing rules describe similar molecules. Unlike or sticky molecules need better rules or a model with bonds.

## Five design problems

Decide for yourself before opening each reply.

**A natural-gas pipeline** at $80\,\mathrm{bar}$: methane, ethane, and some carbon dioxide. Will liquid drop out in winter?

<details><summary>Compare your reasoning</summary>

A cubic equation such as Peng–Robinson. The molecules are simple, the pressure is high, and one model must describe both phases. Decades of data support the pair corrections. An activity model fails, because methane is far above its critical temperature.

</details>

**Purifying ethanol** from fermentation at $1\,\mathrm{bar}$.

<details><summary>Compare your reasoning</summary>

NRTL, Wilson, or UNIQUAC with parameters fitted to ethanol–water data near one atmosphere, with an ideal vapor. The liquid is strongly nonideal, the pressure is low, and excellent data exist. Check that the model reproduces the azeotrope. Raoult's law would claim that pure ethanol can be distilled.

</details>

**A new solvent** for extracting a natural product, for which nobody has measured mixtures.

<details><summary>Compare your reasoning</summary>

UNIFAC for screening many candidates. Solubility parameters give a first sorting. Then measure a few points for the best two or three, and fit NRTL or UNIQUAC to them. Never build a plant on a prediction from groups alone.

</details>

**Removing the solvent from a polymer** at high temperature and moderate pressure.

<details><summary>Compare your reasoning</summary>

SAFT, or Flory–Huggins for a first estimate. The chain has no critical point that a cubic equation could use. The densities of polymer and solvent change with pressure, which the lattice does not contain.

</details>

**Capturing carbon dioxide** with an amine dissolved in water.

<details><summary>Compare your reasoning</summary>

No single model of this part is enough. The carbon dioxide reacts and produces ions. You need reaction equilibrium, an electrolyte model such as electrolyte NRTL, and a gas model. This problem leads to the next part of the book.

</details>

## Worked example: how much does the choice matter?

Suppose you want to distill ethanol from water and use Raoult's law by mistake.

1. **Raoult.** For a liquid with a mole fraction of $0.89$ of ethanol, both activity coefficients are set to one. The ratio of volatilities is the ratio of vapor pressures, $2.3$. A few more trays seem to give pure ethanol.
2. **Measured.** The ratio is exactly one at the azeotrope. No number of trays is enough.
3. **At the other end.** For traces of ethanol in water Raoult predicts a ratio of $2.3$, and the activity model predicts about $11$. The real separation is much easier there than the ideal one.

The same mistake is too optimistic at one end and too pessimistic at the other. **An error in a model is not a safety factor. It has no fixed direction.**

## Habits that protect you

- **Test the model against something you know**, such as the boiling points of the pure substances, one azeotrope, or one solubility.
- **Look at the limits.** Does it become ideal at low density? Does each component behave well at infinite dilution?
- **Try a second model with different assumptions.** If the design changes, the property that causes the change deserves a measurement.
- **Ask where the parameters come from**, and over which range they were fitted.
- **Write down why you chose it.** "It was the default" is not a reason.

Two models that agree may share the same mistake. A measurement does not.

## Right for the wrong reason?

**You see:** the simulation agrees with the measured purity of an operating column.

**Your explanation:** the property model is right.

**A rival:** the model gives the wrong ratio of volatilities, and somebody adjusted the efficiency of the trays until the purity fitted. Two errors cancel.

**What would decide?** Change something and predict again *without* a new adjustment. Use another feed composition, another pressure, or a sample from the middle of the column. Two errors that cancel at one point rarely cancel at the next. A single agreement tests the adjustment. A second one tests the model.

## Test your intuition

Answer each question in words before opening the reply.

**Two models give the same vapor pressures, but their heats of vaporization differ by ten percent. Which property should you check next?**

<details><summary>Compare your reasoning</summary>

The slope of the vapor pressure with temperature. By the Clapeyron equation it is tied to the heat of vaporization and the volume change. One of the models must have a different slope or poor volumes.

</details>

**A colleague says that SAFT is always better than Peng–Robinson because it is more fundamental. Reply in two sentences.**

<details><summary>Compare your reasoning</summary>

A more complete picture helps when chains and bonds matter and when its parameters are well fitted. For natural gas, a cubic equation with well tested parameters is simpler, faster, and just as good.

</details>

**What would convince you that a property calculation is wrong, without any data?**

<details><summary>Compare your reasoning</summary>

A violation of thermodynamics or of a limit: a negative heat capacity, a negative compressibility, activity coefficients that break the Gibbs–Duhem equation, or a gas that does not become ideal at low pressure.

</details>
