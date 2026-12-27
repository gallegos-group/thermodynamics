<!-- How crystals dissolve | Predict how much of a solid dissolves without knowing the solvent, find the coldest mixture, and learn why salt fails on a very cold road. -->
**Play first.** Mothballs are made of naphthalene. You know that it melts at $80\,^\circ\mathrm C$ and that melting takes $19\,\mathrm{kJ/mol}$. How much of it dissolves in benzene at room temperature? You are not told anything about benzene. [Guess, and then look](../lab/freezing-and-dissolving.html#how-much-dissolves).

## In plain words

Imagine a molecule that sits in a crystal of naphthalene next to a liquid. Two things pull at it. In the crystal the bonds are strong. In the liquid there is freedom, and there is more of it when the liquid holds few others of its kind.

We already know the first number. [The price of the crystal](why-crystals-melt.html) at 25 °C is about 3 kilojoules per mole below the price of liquid naphthalene. The second number we know too. Being one among many strangers makes a molecule cheaper, by $RT$ times the logarithm of its share.

Let the molecules leave until the two are equal. We get a share of 0.30. Out of every ten molecules in the saturated liquid, three are naphthalene. In real benzene it is 0.29.

**We never asked who the solvent is.** That is worth being surprised about. The solvent matters only when it treats the guest differently from one of its own.

## An old formula in new clothes

The crystal is pure. No solvent enters it, because a foreign molecule does not fit into the pattern. So its chemical potential does not depend on the solvent at all. The molecule in the liquid has the price of a mixture. At equilibrium

$$
\mu_{\rm crystal}=\mu_{\rm liquid}^{\rm pure}+RT\ln(\gamma x).
$$

Move the pure liquid to the other side and use the boxed formula of the last part, $\mu_{\rm liquid}-\mu_{\rm crystal}=\Delta h\,(1-T/T_m)$:

$$
\boxed{\ln(\gamma x)=-\frac{\Delta h}{R}\left(\frac1T-\frac1{T_m}\right)}
$$

Look at the right side. It holds only properties of the solid. Everything about the solvent hides in $\gamma$, the [activity coefficient](mixtures-and-the-phase-rule.html). If the solvent has no preferences, $\gamma=1$, and we get the **ideal solubility**.

The formula also tells you what kind of solid is hard to dissolve. A high melting point and a large heat of melting make $x$ small. A stubborn crystal is stubborn toward everybody.

{{experiment:how-much-dissolves}}

## Thirteen solvents take the test

The table in the experiment comes from [measurements collected for IUPAC](https://iupac.github.io/SolubilityDataSeries/volumes/SDS-59.pdf). Our prediction is $0.30$ for all of them.

- **Benzene, toluene, chlorobenzene:** $0.29$ to $0.31$. These molecules are flat rings, as naphthalene is. A guest among relatives is not treated as a guest.
- **Hexane, heptane, octane:** $0.12$ to $0.14$. Chains hold the flat plates less firmly than the plates hold each other. We would need a dislike $w$ of about $2.5$ to $2.9\,\mathrm{kJ/mol}$ in our simple model, a bit more than $RT$.
- **Ethanol:** $0.03$. To make room for the plate, ethanol has to give up hydrogen bonds.
- **Trichloromethane:** $0.34$. It dissolves *more* than the ideal amount. So the two like each other, and the logarithm of $\gamma$ is negative.

One number from the crystal gives the first guess. The deviation from it is a measurement of the attraction between two kinds of molecules. You can read molecular forces from a jar with a sediment.

## The coldest mixture

So far the solvent was a liquid that never froze. But every liquid freezes. Let us treat both partners alike and ask for each composition when the first crystal of either kind appears.

Solve the boxed formula for the temperature. With $\gamma=1$ it reads

$$
T(x)=\frac{\Delta h}{\Delta s-R\ln x}.
$$

Each partner has such a curve. Both fall when the partner is diluted. The dilution of the first is the enrichment of the second, so the curves come from opposite sides and must meet. At this point the liquid is in balance with two kinds of crystals at once. It is the lowest temperature at which any liquid is left, and it lies *below both melting points*.

{{experiment:the-coldest-mixture}}

Naphthalene melts at $80\,^\circ\mathrm C$ and cyclohexane at $6\,^\circ\mathrm C$. Without preferences our calculation puts the meeting point at $-15\,^\circ\mathrm C$, with $91\%$ cyclohexane. The [measured points](https://trc.nist.gov/ThermoML/10.1016/j.fluid.2015.11.035.html) show that the liquid freezes earlier than this on the naphthalene side, by up to $27\,\mathrm K$. With one dislike, $w=1.8\,\mathrm{kJ/mol}$, all nine points are met within $7\,\mathrm K$, and the meeting point rises to about $-7\,^\circ\mathrm C$.

The English physicist [Frederick Guthrie](https://mathshistory.st-andrews.ac.uk/DNB/Guthrie.html) studied such mixtures and named the special one **eutectic**, from Greek words for [melting well](https://chestofbooks.com/crafts/scientific-american/sup4/Eutexia.html). Solder uses the same idea, and so does the salt on your road.

**What happens during cooling?** Follow a mixture with 60% cyclohexane. When you reach the curve, pure naphthalene freezes out. The remaining liquid becomes richer in cyclohexane, so it needs a still lower temperature to go on. The mixture does not freeze at one temperature. It freezes over a *range*, and the liquid walks down along the curve until it reaches the meeting point. There the rest freezes at once.

This is why a chemist measures the melting point of a powder. A sharp melting point means one substance. A low and blurred one means that a stranger is present.

## Salt on the road

Salt and water make the same map. In the article on [dilute solutions](dilute-solutions.html) you counted heads and found the freezing point of the sea. Let us now go to strong solutions, and see how long counting works.

{{experiment:keep-the-road-wet}}

Table salt does well. At 10% by mass, counting two ions for each unit gives $-6.8\,^\circ\mathrm C$. The measured value is $-6.5$. Calcium chloride gives three ions. At 20% counting predicts $-11.8\,^\circ\mathrm C$, and the measured value is $-18.3$. This is not a small error.

What might we have missed? In the article on dilute solutions we rejected a rival: *the solute holds the water back*. We said that it would return at high concentration. Here it is. A calcium ion is small and carries two charges. It holds several water molecules so firmly that they no longer count as solvent. Take them out of the count. Then fewer free water molecules remain, and the ions make up a larger share.

If each unit of calcium chloride keeps 10 water molecules, the prediction at 20% is $-19\,^\circ\mathrm C$. At 25% it is $-31$, where $-29$ is measured. One number repairs most of the curve. Is it then the true number of held molecules? Do not say yes too quickly. We come back to this below.

There is a limit. At the eutectic, salt crystals and ice appear together, and more salt does not help. For table salt this happens at 23% and [$-21\,^\circ\mathrm C$](https://www.fhwa.dot.gov/publications/research/safety/95202/005.cfm). On a colder road salt lies next to the ice, and nothing happens. Calcium chloride reaches $-51\,^\circ\mathrm C$.

Daniel Fahrenheit used a mixture of ice, water, and a salt for the zero of his scale. It lies at $-18\,^\circ\mathrm C$, not at $-21$. He may have used [another salt](https://antoine.frostburg.edu/chem/senese/101/solutions/faq/print-zero-fahrenheit.shtml), or he did not wait long enough. A eutectic is a good fixed point, but only for a patient person.

**A frog that knows this.** Wood frogs in Alaska spend the winter partly frozen, at temperatures down to $-18\,^\circ\mathrm C$. They [fill their cells with glucose](https://uaf.edu/news/archives/news-archives-2010-2021/alaska-frogs.php) before that. The sugar does not prevent the ice between the cells. It keeps enough liquid inside them.

## Worked example: two sisters

Anthracene and phenanthrene have the same formula, $\mathrm{C_{14}H_{10}}$. Each consists of three rings. In anthracene the rings lie in a straight row, and in phenanthrene there is a bend. One of them dissolves in 2,2,4-trimethylpentane twenty times better than the other. Which one, and why?

**Reason first.** The molecules have nearly the same size and the same atoms. A solvent should feel nearly the same attraction to both. So $\gamma$ should be similar. But the straight one packs better into a crystal. We expect it to melt later and to dissolve less.

**Calculate.** The [melting data](https://webbook.nist.gov/cgi/cbook.cgi?ID=C120127&Mask=4) are $488.9\,\mathrm K$ and $29.4\,\mathrm{kJ/mol}$ for anthracene, and [$372.4\,\mathrm K$ and $16.5\,\mathrm{kJ/mol}$](https://webbook.nist.gov/cgi/cbook.cgi?ID=C85018&Mask=4) for phenanthrene. At $298.2\,\mathrm K$ the ideal solubilities are $0.0098$ and $0.27$. The ratio is 27.

**Judge.** [Measured](https://trc.nist.gov/ThermoML/10.1021/je101272u.html):

| | Anthracene | Phenanthrene | Ratio |
|---|---:|---:|---:|
| Ideal | $0.0098$ | $0.27$ | $27$ |
| In trimethylpentane | $0.0012$ | $0.025$ | $21$ |
| In ethanol | $0.00051$ | $0.012$ | $24$ |

The single numbers are wrong by a factor of 8 to 22. Neither solvent is a friend of flat rings. But the *ratio* is nearly right in both, because the unknown $\gamma$ cancels. The difference between the sisters is a property of their crystals.

This is a useful habit. When a model misses something that two cases share, ask it for the ratio.

## What to watch for

- **Heat capacity.** We held $\Delta h$ constant between $T_m$ and $T$. For naphthalene at room temperature the collection quoted above gives an ideal value of $0.31$, and we find $0.30$. The further below the melting point, the larger the error.
- **The solid must be the same solid.** Some salts take water into their crystals. Below $0\,^\circ\mathrm C$ table salt crystallizes with two water molecules. Then the melting data belong to another crystal.
- **A second liquid may come first.** If solvent and guest dislike each other strongly, the liquid splits in two before any crystal appears.
- **Mole fractions mislead the eye.** A share of $0.30$ naphthalene in benzene is about 400 grams in a kilogram of solution.

## What we have, and what is missing

We can now predict which solid leaves a cooling liquid, and how much of it. This is how sugar, salt, and most medicines are purified. But we have used two assumptions without testing them. The crystal must find a way to begin, and that needs [a barrier to be crossed](interfaces-and-nucleation.html). And the crystal must be pure, which is nearly true for molecules of different shape and false for many metals.

Next, a guest that does not have to choose between a crystal and a liquid, but [between two liquids](a-guest-between-two-liquids.html).

## Right for the wrong reason?

**You see:** counting ions fails for calcium chloride, and it works better if each unit keeps about 10 water molecules.

**Your explanation:** 10 molecules of water are bound to the ions.

**A rival:** no water is bound. The ions repel each other strongly at short distance, and this makes the crowded solution unhappy. The adjustable number absorbs whatever is missing.

**What would decide?** A true number of bound molecules cannot depend on the question. The same 10 must then explain the vapor pressure of the solution, its freezing point at every concentration, and what [diffraction](what-a-liquid-looks-like.html) shows about the neighbors of an ion. Try the first step in the experiment: look for a value of kept water that fits calcium chloride at 10% *and* at 30%. If the best value drifts, then you have found a useful correction and not a head count.

## Test your intuition

**You double the amount of ice in a saturated salt solution that also holds undissolved salt. What happens to the temperature at equilibrium?**

<details><summary>Compare your reasoning</summary>

Nothing. As long as ice, salt crystals, and solution are together, the temperature is fixed at the eutectic. At constant pressure there is no freedom left. More ice only changes how much of each phase you have.

</details>

**A drug dissolves too poorly to be useful. The company makes a second crystal form that melts at a lower temperature. Why should this help in every solvent, and what is the danger?**

<details><summary>Compare your reasoning</summary>

The right side of the boxed formula belongs to the crystal alone. A less stable crystal offers a higher price, so more dissolves, in water and in everything else, by the same factor. The danger is that the stable form eventually appears. Then the less stable crystal turns into it, and the solubility falls.

</details>

**Is it possible that a warmer solvent dissolves less of a solid?**

<details><summary>Compare your reasoning</summary>

Not with $\gamma=1$, because melting always takes heat. But the full heat of dissolving also contains the heat of mixing. If guest and solvent attract each other strongly enough, that part can win. Some salts in water do behave in this way, with help from the entropy of the water around the ions.

</details>
