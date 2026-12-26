<!-- Assembling a molecular equation of state | Add spheres, attraction, chains, and bonds into SAFT, and compare a molecular model with a cubic equation. -->
**Play first.** You now have balls, attraction, strings, and glue. Can they describe real propane and real ethanol? Say what you expect: right within a factor of two, ten percent, or one percent? [Test them against measurements](../lab/liquid-state.html#test-a-molecular-equation-of-state).

## In plain words

A builder can tell you the price of a house without having built it before. He adds up the walls, the roof, the pipes, and the windows. The sum is not perfect, but you know what every part of it means.

We have the parts of a liquid. Here is the bill for liquid propane at 259 K, in units of $k_BT$ per molecule:

- crowding of the spheres: $+5.1$
- attraction: $-7.5$
- joining the beads to a chain: $-1.1$
- sticky spots: none

The sum is about $-3.6$ (the parts are rounded). This is how much better off a molecule is in the liquid than it would be if nobody noticed anybody.

Ethanol gets one more line, $-4.7$ for its hydrogen bonds. You do not need a new theory for it. **You add a line to the bill.** This is what makes the method so useful in chemical engineering. A new molecule is often a new combination of old parts.

## Four ideas, one sum

Every article in this part added one feature to the previous fluid. Write the result in one line:

$$
\boxed{\frac{A^{\rm res}}{Nk_BT}=
\underbrace{m\,a_{\rm spheres}}_{\text{crowding}}+
\underbrace{a_{\rm attraction}}_{\text{neighbors}}+
\underbrace{a_{\rm chain}}_{\text{connection}}+
\underbrace{a_{\rm assoc}}_{\text{sticky spots}}}.
$$

This is the **statistical associating fluid theory**, or SAFT. Walter Chapman, Keith Gubbins, George Jackson, and Maciej Radosz published it as an engineering equation of state [in 1990](https://www.imperial.ac.uk/news/19654/one-most-cited-pieces-research-gets/). You have now derived or motivated each of its terms. Pressure, energy, entropy, and fugacity follow by differentiation, as they did for the [cubic equations](energy-entropy-and-fugacity-of-real-fluids.html).

## One important version

Many versions exist. They share the sum and differ in the attraction term. **PC-SAFT**, by Joachim Gross and Gabriele Sadowski in 2001, asks a good question: what attracts what? In a real fluid the attraction acts between whole chains and not between loose beads. They therefore built the chain of hard spheres first and applied the perturbation to it.

$$
\text{hard spheres}\ \rightarrow\ \text{hard chains}\ \rightarrow\ \text{attraction between chains}\ \rightarrow\ \text{bonds}
$$

The averages over the structure of the chains were written as two power series in $\eta$. Their constants were adjusted once, to the behavior of the alkanes, and are the same for every substance. PC-SAFT is therefore not a pure derivation. Its form comes from theory, and some of its numbers come from data.

## What do the parameters mean?

A substance without sticky spots needs three numbers.

| Substance | Beads $m$ | Diameter $\sigma$ (Å) | Attraction $\varepsilon/k_B$ (K) | Bond energy (K) |
|---|---:|---:|---:|---:|
| Methane | $1$ | $3.70$ | $150$ | — |
| Propane | $2.00$ | $3.62$ | $208$ | — |
| Hexane | $3.06$ | $3.80$ | $237$ | — |
| Methanol | $1.53$ | $3.23$ | $189$ | $2900$ |
| Ethanol | $2.38$ | $3.18$ | $198$ | $2653$ |

They are found by fitting vapor pressures and liquid densities of the pure substance. Because they have a molecular meaning, you can check them with common sense. The diameter of a methane molecule is reasonable. The number of beads grows steadily with the length of an alkane. You can therefore estimate the numbers for a longer alkane that nobody has measured. The parameters of a cubic equation do not allow this so easily, since they come from a critical point that a long molecule may never reach before it decomposes.

### How large is each part?

A sum is easier to trust when you know the size of its terms. Here they are for three liquids, in units of $k_BT$ per molecule. Zero is an ideal gas at the same temperature and volume.

| Part | Methane, $133\,\mathrm K$ | Propane, $259\,\mathrm K$ | Ethanol, $298\,\mathrm K$ |
|---|---:|---:|---:|
| Spheres | $+3.0$ | $+5.1$ | $+7.1$ |
| Attraction | $-6.2$ | $-7.5$ | $-8.2$ |
| Chain | $0$ | $-1.1$ | $-1.8$ |
| Bonds | $0$ | $0$ | $-4.7$ |
| Sum | $-3.2$ | $-3.6$ | $-7.6$ |

Read it like a household budget. Crowding is the big expense, and attraction is the big income. What is left is only a few $k_BT$, the small difference between two large numbers. This is why a small error in one term can spoil a vapor pressure. And look at ethanol: its sticky spots contribute more than half of the final sum.

{{experiment:test-a-molecular-equation-of-state}}

## Worked example: compare the liquid volumes

Peng–Robinson gave liquid argon $12$ percent too small a volume. Test both kinds of equation on propane at $T/T_c=0.7$.

1. **Reason.** The cubic equation has two parameters set by the critical point. Nothing told it about packing. SAFT contains the packing of spheres, and it was told the liquid density.
2. **Predict.** SAFT should be much better for the liquid. The vapor pressure should be good in both.
3. **Calculate.** At $259\,\mathrm K$ PC-SAFT gives $80.7\,\mathrm{cm^3/mol}$. The reference is $80.6$.
4. **Judge.** The fit used data of this kind, so this agreement is not a prediction. The real test comes with properties that were not fitted, and above all with mixtures.

**Where it fails.** Close to the critical point PC-SAFT gives a critical temperature that is slightly too high, for the reason we met before: averages miss the large fluctuations. A cubic equation is exact there by construction and pays for it elsewhere.

## Cubic or molecular?

| Question | Cubic equation | SAFT |
|---|---|---|
| Vapor pressure of a simple fluid | Good | Good |
| Liquid density | Poor without a correction | Good |
| Long chains and polymers | Poor | Good |
| Hydrogen bonds | Not represented | Represented |
| Speed and simplicity | A cubic polynomial | A longer calculation |
| Data needed | Critical point and $\omega$ | Fitted molecular parameters |

A refinery uses cubic equations for good reasons. Its molecules are simple, the equations are fast, and a century of experience stands behind them. For a polymer, an alcohol, or a new solvent for capturing carbon dioxide, the molecular picture earns its cost.

**A warning from a specialist.** Ivo Nezbeda [points out](https://www.frontiersin.org/articles/10.3389/fphy.2020.00287/full) that the molecular picture in SAFT is partly intuitive, and that its predictions outside the fitted data can be doubtful. Water is the hardest case. A parameter with a molecular name is still a fitted parameter.

## What we have built

We began this part with a fluid that could not stay uniform. We now have a model that says how its liquid is packed, held together, connected, and bonded. All of this was for one kind of molecule. Chemical engineers separate and react mixtures. The next part asks what changes when different molecules share the same liquid.

## Right for the wrong reason?

**You see:** SAFT with three constants fits a vapor-pressure curve very well.

**A rival:** three constants fit almost any smooth curve.

This rival is serious. So do not judge the fit. Judge what follows without a new constant. Plot the constants for a family of molecules. In a true picture the number of segments grows evenly with the number of carbon atoms, and the energy per segment levels off. Then predict the next member of the family before you look at its data.

## Test your intuition

Answer each question in words before opening the reply.

**Which SAFT term would you expect to be most important for the difference between ethanol and dimethyl ether, which have the same atoms?**

<details><summary>Compare your reasoning</summary>

The bonding term. Dimethyl ether has no OH group, so it cannot donate a hydrogen bond. It boils about $100\,\mathrm K$ lower than ethanol.

</details>

**A fit gives a new molecule $m=3.1$ beads although it looks like a chain of six carbon atoms. Is the fit wrong?**

<details><summary>Compare your reasoning</summary>

Not necessarily. Neighboring carbon atoms overlap, so one bead covers about two of them. Hexane has nearly the same value.

</details>

**You have two models for a new solvent. One fits the available data slightly better. The other has fewer parameters with physical meaning. Which do you trust at a temperature outside the data?**

<details><summary>Compare your reasoning</summary>

The second is usually safer. A physical form limits how the model can behave where there is no data. Test it on something that was not used in the fit before relying on it.

</details>
