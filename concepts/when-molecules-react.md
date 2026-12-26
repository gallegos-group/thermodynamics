<!-- When molecules react | Let atoms change partners, find where a reaction stops, and calculate an equilibrium constant from molecules alone. -->
**Play first.** Nitrogen and hydrogen release heat when they form ammonia. So does the reaction run until everything has reacted? Choose a temperature, write down your guess for the yield, and [look](../lab/reactions.html#balance-of-a-reaction). Then find two ways to raise it.

## In plain words

Two atoms hold on to each other. Will they stay together?

Ask what each side offers. Suppose the bond is worth $10\,k_BT$. Its Boltzmann factor is $e^{10}\approx22{,}000$ in favor of staying. But a free atom can be anywhere. Suppose that for each place it has in the molecule, there are 22,000 places in the box. Then the two sides offer the same, and you will find about as many pairs apart as together.

Now squeeze the box to a tenth of its volume. The bond is as good as before, but a free atom has only 2,200 places. Staying together wins by ten to one. **Pressure helps the side with fewer movers.**

Or heat it. At twice the temperature the same bond is worth only $5\,k_BT$, and the factor falls from 22,000 to 150. The atoms fly apart. **Heat helps the side with more freedom.**

These two sentences are the principle of Le Chatelier, and they explain the ammonia factory. The rest is careful counting of places. That is what the famous constant $K$ does.

## Why does a reaction stop halfway?

Nitrogen and hydrogen form ammonia and release energy. If energy were everything, the reaction would run until one of them is gone. At $450\,^\circ\mathrm C$ and one atmosphere it stops after less than one percent. Something resists. What?

Count movers. Two molecules (half a nitrogen and one and a half hydrogen) become one. The atoms lose room when they join. We have seen this balance before. An atom choosing between [two boxes](matter-crossing-a-boundary.html) weighs energy against room. A [sticky spot](sticky-spots-and-association.html) weighs a bond against freedom. A chemical reaction is the same choice made by atoms that change partners.

## The condition for balance

Suppose the reaction moves forward by a tiny amount. Each species $i$ changes by its coefficient $\nu_i$, which is negative for what is consumed. At fixed $T$ and $P$ the Gibbs energy changes by $\sum_i\nu_i\mu_i$ for each unit of reaction. At the minimum this change is zero:

$$
\boxed{\sum_i\nu_i\mu_i=0}.
$$

For ammonia this reads $\mu_{\rm NH_3}=\tfrac12\mu_{\rm N_2}+\tfrac32\mu_{\rm H_2}$. **The atoms are equally comfortable in both arrangements.** The door between two boxes gave $\mu_1=\mu_2$. The reaction gives the same rule for a door through which atoms pass in groups.

## The equilibrium constant

In a gas of independent molecules $\mu_i=\mu_i^\circ(T)+RT\ln(P_i/P^\circ)$, with $P^\circ=1\,\mathrm{bar}$. Insert this in the balance and collect the pressures on one side:

$$
\boxed{\prod_i\left(\frac{P_i}{P^\circ}\right)^{\nu_i}=K(T),\qquad RT\ln K=-\Delta G^\circ=-\sum_i\nu_i\mu_i^\circ}.
$$

The left side describes the mixture. The right side depends only on the molecules and the temperature. Whatever you start with, and whatever path the reaction takes, the pressures arrange themselves so that the product equals $K$.

**A catalyst does not appear.** It changes the speed of both directions by the same factor. It helps the mixture to reach the balance and does not move it.

## An equilibrium constant without a chemical experiment

We [calculated chemical potentials](gas-of-particles.html#chemical-potential-the-cost-of-adding-an-atom) from mass, rotation, and vibration. So we can calculate $K$. Two things are needed for each molecule: the energy of its lowest state, and the number of states it can reach.

$$
K=\frac{\text{accessible states of the products}}{\text{accessible states of the reactants}}\;e^{-\Delta E_0/(RT)} .
$$

The first factor is entropy, and the second is energy. Look at three examples.

- **Swapping identical partners.** In ${\rm H_2+D_2\rightleftharpoons2HD}$ the bonds are almost the same. At high temperature $K\to4$. The number has nothing to do with bond strength. HD is not symmetric, so it has more distinct orientations than H₂ and D₂.
- **One molecule becomes two.** The products have far more room. At high temperature they always win, however strong the bond.
- **Two become one.** Low temperature is needed.

**Toss coins for the first one.** Let heads be H and tails be D. Pair the coins at random. A quarter of the pairs are two heads, a quarter two tails, and half are mixed. So $K=(\tfrac12)^2/(\tfrac14\times\tfrac14)=4$. You have calculated an equilibrium constant with coins. It works because no arrangement has an advantage in energy.

For ammonia the energy at absolute zero is $-38.9\,\mathrm{kJ}$ per mole. Everything else follows from the masses, shapes, and vibrations of three molecules. Compare the result with the [JANAF tables](https://janaf.nist.gov/tables/H-083.txt), which rest on calorimetry and spectroscopy.

| Temperature (K) | $\log_{10}K$ from molecules | $\log_{10}K$ tabulated |
|---|---:|---:|
| $298$ | $2.93$ | $2.87$ |
| $500$ | $-0.46$ | $-0.50$ |
| $700$ | $-2.00$ | $-2.03$ |

No reactor was needed. The small differences come from the simple rotor and spring in our molecules.

{{experiment:balance-of-a-reaction}}

## Pressure is a tool

$K$ does not depend on pressure. The composition does. Double the pressure of a mixture at equilibrium. The product of the partial pressures then no longer equals $K$. For ammonia the reactants have more movers, so their side grows more. The reaction proceeds until the balance returns, with more ammonia.

The general rule has the name of Henry Le Chatelier: a disturbed equilibrium shifts in the direction that weakens the disturbance. Use it to remember the direction, and use $K$ to know the amount.

**What if inert gas is added?** At constant total pressure it dilutes everybody, just like a larger volume. The side with more movers gains. At constant volume it changes nothing in an ideal gas, because the partial pressures stay the same.

## Worked example: the problem Haber faced

A mixture of one part nitrogen and three parts hydrogen should give ammonia. The best catalysts of the time needed about $500\,^\circ\mathrm C$. What pressure is needed?

1. **Reason.** The reaction releases energy, so heating hurts the yield. The catalyst demands heat. Pressure is the only remaining tool.
2. **At one bar and $450\,^\circ\mathrm C$** the equilibrium mixture contains $0.24$ percent ammonia.
3. **At $200$ bar** and the same temperature it contains $26$ percent.
4. **Judge.** At $200$ bar the gases are no longer ideal. Fugacity coefficients shift the result by a few percent toward ammonia. It is good enough to choose the process.
5. **Use.** A quarter of the gas reacts in one pass. Cool the mixture, and ammonia condenses because it is [sticky](sticky-spots-and-association.html). Send the rest around again.

Fritz Haber showed that this works. The award speech for his Nobel Prize mentions [$150$ to $200$ atmospheres, about $500\,^\circ\mathrm C$, and osmium as the best catalyst](https://nobelprize.org/prizes/chemistry/1918/ceremony-speech). He and Walther Nernst had argued for years about a few thousandths of a percent of ammonia at one atmosphere and high temperature. That small number decided whether a pressure of $200$ bar would be enough. The process feeds a large part of the world today. It also supplied explosives in the First World War, in which Haber led the German use of poison gas. A true equation does not decide how it is used.

## What the model leaves out

- **Speed.** Diamond should turn into graphite at room temperature. Nobody needs to worry about a ring.
- **Other reactions.** Atoms may have more choices than we wrote down. Every possible reaction adds its own balance.
- **Liquids and real gases.** Replace the pressures with fugacities, or with the activities $\gamma_ix_i$ of a [liquid mixture](mixtures-and-the-phase-rule.html). The balance itself does not change.

## Right for the wrong reason?

**You see:** no more product forms.

**A rival to "it is at equilibrium":** the reaction is only very slow, or the catalyst has died.

Come from the other side. Start with pure product. If both runs end at the same composition, it is equilibrium. If they stop at different compositions, they were stuck. You can also add fresh catalyst. It may change the time but never the balance.

## Test your intuition

Answer each question in words before opening the reply.

**In interstellar space hydrogen is often found as single atoms, although the bond in H₂ is very strong. Why?**

<details><summary>Compare your reasoning</summary>

The density is extremely low. Separate atoms gain an enormous amount of room, and this can outweigh the bond energy even at moderate temperatures. In addition, atoms rarely meet to form a bond.

</details>

**A reaction has $K=10^{-6}$. Is it useless for making the product?**

<details><summary>Compare your reasoning</summary>

Not if the product is removed. The balance fixes a ratio. Take the product away as it forms, by condensation or a membrane, and the reaction continues.

</details>

**A colleague reports that a new catalyst raises the equilibrium yield. What should you check?**

<details><summary>Compare your reasoning</summary>

Equilibrium does not depend on the catalyst. Perhaps the old experiment had not reached equilibrium, or the new catalyst produces a different product, or the temperature differs.

</details>
