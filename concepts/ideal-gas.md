<!-- The ideal-gas model | Learn why one law serves every dilute gas, and how to tell when you should stop trusting it. -->
**Play first.** Open the [pressure–volume curve](../lab/ideal-gas.html). Set 300 K and read the pressure at 10 L and at 20 L. Then guess, before you move anything, what happens if you double the temperature at 10 L.

## In plain words

One mole of helium at room temperature in a 24.8 L box pushes with 1 bar. Now use nitrogen, whose molecules are seven times heavier. The pressure is 1 bar. Use carbon dioxide, and you find 1 bar again, to within half a percent. The box seems not to care what you put into it. **It only counts how many.**

Why? At 1 bar and room temperature, a molecule has a share of space about 3.4 nm wide, while the molecule itself measures about 0.4 nm. If a molecule were a person, the next one would stand about nine body widths away. Such molecules rarely meet, and it does not matter what they would do to each other if they did.

So the ideal gas is a gas of strangers. The model leaves out two things:

- Molecules take up room.
- Molecules attract each other.

Both become important when the strangers come close. This article asks how close is too close.

## Why does one law fit every dilute gas? {#why-use-the-ideal-gas-model}

Let one molecule wander through a box of volume $V$. The number of places where it can be is proportional to $V$. If the molecules ignore each other, $N$ of them have a number of arrangements proportional to $V^N$. The entropy therefore contains $Nk_B\ln V$.

Now remember what pressure is: the gain in entropy when a system gets more volume, multiplied by the temperature. The derivative of $\ln V$ is $1/V$, so

$$
P=T\left(\frac{\partial S}{\partial V}\right)_{U,N}=\frac{Nk_BT}{V}.
$$

Nothing about the molecule survived. Its mass, its shape, and its inner motion change the entropy, but they do not change how the entropy depends on $V$. This is the reason for the strange indifference of the box. The full count is in [a gas of identical atoms](gas-of-particles.html), and you can find the same pressure from [collisions with a wall](molecular-pressure.html).

## The law and its units {#from-molecules-to-a-macroscopic-state}

Chemists count in moles, and physicists count in molecules. It is the same law:

$$
\boxed{PV=Nk_BT=nRT},\qquad R=N_Ak_B=8.314\ \mathrm{J/(mol\,K)}.
$$

Here $N$ is the number of molecules, $n$ the amount in moles, and $T$ the absolute temperature. Three old laws are hidden inside. Hold $n$ and $T$, and you have Boyle's law: half the volume gives twice the pressure. Hold $n$ and $P$, and the volume grows in proportion to $T$. Hold $P$ and $T$, and equal volumes contain equal numbers of molecules, as Avogadro proposed.

A number worth remembering: at 25 °C and 1 bar, one mole fills 24.8 L.

## Where does the model break down? {#where-the-model-breaks-down}

Define the ratio $\mathcal Z=PV/(nRT)$. For an ideal gas it is 1. If attraction wins, the gas pushes less than it should, and $\mathcal Z<1$. If crowding wins, it pushes more, and $\mathcal Z>1$. Here are values from accurate reference equations.

| Gas | Conditions | Share of space per molecule | $\mathcal Z$ |
|---|---|---:|---:|
| Nitrogen | 25 °C, 1 bar | 3.4 nm | 1.000 |
| Steam | 100 °C, 1 atm | 3.7 nm | 0.985 |
| Propane | 25 °C, 9 bar | 1.6 nm | 0.83 |
| Nitrogen | 25 °C, 100 bar | 0.74 nm | 1.004 |
| Carbon dioxide | 25 °C, 60 bar | 0.73 nm | 0.56 |
| Nitrogen | 25 °C, 500 bar | 0.48 nm | 1.36 |

Look at propane and nitrogen. Propane at 9 bar is much further from ideal than nitrogen at 100 bar. So high pressure alone does not tell you when to worry. Propane at 25 °C condenses at about 9.5 bar, and its molecules are already gathering. **Ask how close the gas is to becoming a liquid.**

A practical habit: use the ideal-gas law for a first estimate always, and for a final answer only when the gas is dilute and far from condensing. You can explore the ratio for other gases in the [compressibility experiment](../lab/real-fluids.html#compressibility-of-real-gases).

## Worked example: how much hydrogen is in the tank?

A car stores hydrogen in a tank of 125 L at 700 bar and 25 °C. How much is in it?

1. **Reason.** The pressure is enormous, but hydrogen is far above the temperature where it can condense. Attraction should be weak. If the ideal law fails, it fails through crowding, and the tank will hold *less* than we calculate.
2. **Calculate.** The ideal density is $PM/(RT)=56.9$ g/L. The tank would hold 7.1 kg.
3. **Compare.** The reference equation gives 39.2 g/L, or 4.9 kg. The ratio is $\mathcal Z=1.45$. The direction was right, and the size of the error is a third of the fuel.
4. **Learn from the error.** The real molar volume is $51.4\ \mathrm{cm^3/mol}$, and the ideal one is $35.4\ \mathrm{cm^3/mol}$. The molecules seem to block about $16\ \mathrm{cm^3/mol}$. In a dilute gas of hard spheres the blocked volume is four times the volume of the spheres. This rule is only rough at such a density, but it gives a sphere about 0.23 nm wide, which is a sensible size for a hydrogen molecule. A pressure gauge and a scale have measured a molecule.

## What we have, and what is missing

The ideal gas is the point of zero in the science of fluids. It is simple because nobody meets anybody. To describe the hydrogen tank, or the propane bottle, we have to let molecules [feel each other](when-molecules-feel-each-other.html).

## Right for the wrong reason?

**You see:** nitrogen at 25 °C and 100 bar has $\mathcal Z=1.004$.

**Your explanation:** its molecules still ignore each other, so it is an ideal gas.

**A rival:** both effects are large by now, and they happen to cancel. Attraction lowers the pressure by about as much as crowding raises it.

**What would decide?** Test a property in which they do not cancel. Let the gas expand slowly through an insulated valve, from 100 bar to 1 bar. An ideal gas would keep its temperature. Nitrogen cools by about 19 K. The rival was right: the molecules had to climb out of their mutual attraction, and they paid with their motion.

## Test your intuition

**Two equal balloons at the same temperature and pressure hold helium and argon. Which contains more atoms?**

<details><summary>Compare your reasoning</summary>

Neither. $N=PV/(k_BT)$, and nothing in it depends on the gas. The argon balloon is ten times heavier, because each of its atoms is.

</details>

**Moist air or dry air: which is lighter, at the same temperature and pressure?**

<details><summary>Compare your reasoning</summary>

Moist air. The number of molecules in a cubic meter is fixed. Each water molecule (18 g/mol) takes the place of a nitrogen or oxygen molecule (28 or 32 g/mol). Moist air rises, and this helps to make clouds.

</details>

**You heat a rigid tank from 20 °C to 40 °C. Does the pressure double?**

<details><summary>Compare your reasoning</summary>

No. The law needs the absolute temperature, which grows from 293 K to 313 K. The pressure grows by 7%.

</details>
