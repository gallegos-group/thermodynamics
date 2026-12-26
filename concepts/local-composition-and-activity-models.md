<!-- Local composition and activity models | Let molecules choose their neighbors, and see what Wilson, NRTL, UNIQUAC, and UNIFAC really assume. -->
**Play first.** Three models with three different pictures of a liquid are fitted to the same mixture. If all three agree, is at least one of the pictures true? Keep your answer in mind while you [compare them with measurements](../lab/mixtures.html#three-models-one-solution).

## In plain words

In a school yard, 30 of 100 children play chess. If all stood at random, 30% of the neighbors of a chess player would play chess. Look at the yard, and you will find more. They stand together.

This is an old problem in disguise. A neighbor's place can be filled with one kind or the other, so it is a unit with two states. Suppose a chess player prefers another one by an energy of just $k_BT$. The odds were $30:70$. Multiply the first by $e^1=2.7$, and they become $82:70$. So 54% of the neighbors play chess.

The average of the whole yard is still 30%. But nobody lives in the average. **Each molecule lives in its own neighborhood, and its energy depends on that.**

Most models in process simulators for liquid mixtures are built on this small calculation. Wilson, NRTL, and UNIQUAC differ in how they carry it on. They agree on the idea, and all of them need measured data to learn who prefers whom, and how much.

## Do molecules sit at random?

The regular solution fills its seats without looking. Real molecules look. If a neighbor of the right kind lowers the energy by $k_BT$, it is chosen more often. Around a water molecule in ethanol there is not the average mixture but a **local composition**.

We know how to describe a choice between two options. It is the two-state unit again. Around a central molecule of species 1, a neighboring seat is taken by species 2 or by species 1. The odds are the overall odds multiplied by a Boltzmann factor:

$$
\boxed{\frac{x_{21}}{x_{11}}=\frac{x_2}{x_1}\,e^{-(g_{21}-g_{11})/(RT)}}.
$$

Here $x_{21}$ is the fraction of species 2 around a central molecule of species 1. Grant Wilson used this idea in 1964. Almost all activity models in process simulators descend from it.

### Fill one seat by hand

A mixture is half red and half blue. A red molecule likes a red neighbor better, by a factor of two. For each empty seat beside it, the odds are not $1:1$ but $2:1$. So $67$ percent of its neighbors are red, although only $50$ percent of the mixture is. A factor of two sounds like much. It needs an energy of only $RT\ln2=1.7\,\mathrm{kJ/mol}$ at room temperature, a small part of a hydrogen bond.

Now make red rare, with $10$ percent. The odds for a red neighbor are $2\times0.1:0.9$, which is $18$ percent. Red molecules still find each other more often than chance, but most of their neighbors are blue. **Preference changes the odds, and it cannot create partners that are not there.**

## Three models from one idea

**Wilson.** Take the mixing entropy and replace the overall volume fractions with local ones. The result has two parameters:

$$
\frac{G^E}{RT}=-x_1\ln(x_1+\Lambda_{12}x_2)-x_2\ln(x_2+\Lambda_{21}x_1).
$$

It describes strongly nonideal mixtures such as alcohols in hydrocarbons very well. It has one weakness that follows from its mathematics: it can never predict two liquid phases.

**NRTL.** The *non-random two-liquid* model of Henri Renon and John Prausnitz (1968) averages the energies over local compositions. A third parameter $\alpha$, often near $0.3$, controls how strongly the preference shows up in the seating. It can describe liquids that separate.

$$
\frac{G^E}{RT}=x_1x_2\left(\frac{\tau_{21}G_{21}}{x_1+x_2G_{21}}+\frac{\tau_{12}G_{12}}{x_2+x_1G_{12}}\right),\qquad G_{ij}=e^{-\alpha\tau_{ij}} .
$$

**UNIQUAC.** Denis Abrams and Prausnitz (1975) split the problem in two. One part counts arrangements of molecules with different sizes and shapes, as Flory and Huggins did. The other part contains the energies with local compositions. Sizes and surfaces come from molecular structure, so only two parameters are fitted.

**UNIFAC.** Aage Fredenslund, Russell Jones, and Prausnitz (1975) asked what to do when no data exist. A liquid of molecules can be seen as a [liquid of groups](https://scilit.com/publications/6eb9c6971fb73479997eb405c26dfdae): CH₂, OH, COOH, and so on. There are millions of substances and only a few dozen common groups. Fit the interactions between groups once, and predict mixtures that nobody has measured.

{{experiment:three-models-one-solution}}

## Worked example: how unhappy is a lonely ethanol molecule?

A trace of ethanol in water has an activity coefficient of about $5$. What does the number say, and what follows for distillation?

1. **Reason.** $RT\ln5=4.0\,\mathrm{kJ/mol}$. This is the extra free energy of an ethanol molecule surrounded by water, compared with ethanol surrounded by ethanol.
2. **Consequence.** Its tendency to leave the water is five times larger than an ideal mixture predicts. At $95\,^\circ\mathrm C$ pure ethanol has a vapor pressure of about $1.9\,\mathrm{bar}$ and water $0.84\,\mathrm{bar}$. The ratio of volatilities for a trace of ethanol is therefore about $5\times1.9/0.84\approx11$ instead of $2.3$.
3. **Use.** Even a weak beer gives a vapor rich in alcohol. The first drops from a still are strong because water does not like ethanol.
4. **The other end.** A trace of water in ethanol has an activity coefficient of about $2.5$. Water then leaves almost as easily as ethanol, although pure water is less volatile. This is the origin of the azeotrope that we meet in the next article.

## What are these models?

They are not derived in the sense of the previous part. The idea of a local composition is sound. The step from that idea to the free energy is a clever guess, and the parameters are fitted. Consider the assumptions:

- Each molecule sees two kinds of neighborhoods, and they are treated as independent. Yet every 1–2 contact belongs to both.
- The liquid does not know its density. These models give no pressure and no compressibility. They cannot describe a gas or a critical point.
- The parameters depend on temperature in ways that must be fitted too.

**When several sets of parameters fit equally well, the energies in them have no meaning.** In the experiment three different formulas give nearly the same curves from two numbers. The data cannot tell which picture of the molecules is right.

They remain extremely useful. A good correlation with data near your conditions beats an elegant theory without data. Know what you are using: Wilson, NRTL, and UNIQUAC *interpolate* measurements. UNIFAC *transfers* measurements from other molecules. SAFT *models* the fluid and needs fewer mixture data, but must be fitted as well.

## Right for the wrong reason?

**You see:** the Wilson and NRTL models fit the same activity coefficients equally well.

**A rival to "the local compositions are real":** each has two or three flexible constants.

If the constants described real neighborhoods, then both models should give the same neighborhoods. Often they do not. The data for the vapor cannot decide, because many neighborhoods give the same free energy. Scattering experiments and simulations look at neighbors directly. Use the models as good curves with a physical shape, and not as photographs.

## Test your intuition

Answer each question in words before opening the reply.

**Why can a small attraction between unlike molecules change the local composition strongly but the overall composition not at all?**

<details><summary>Compare your reasoning</summary>

The overall composition is fixed by what you poured in. Molecules can only choose their neighbors. The Boltzmann factor acts on that choice.

</details>

**A simulator offers NRTL parameters fitted at $1\,\mathrm{bar}$ between $350$ and $375\,\mathrm K$. You need the mixture at $300\,\mathrm K$. What is the risk?**

<details><summary>Compare your reasoning</summary>

The parameters interpolate data in a certain range. Hydrogen bonding changes with temperature, and the fitted form may not follow it. Look for data near $300\,\mathrm K$, such as heats of mixing or liquid solubilities, and test the model there.

</details>

**Which model would you choose for butanol and water, which form two liquid layers?**

<details><summary>Compare your reasoning</summary>

NRTL or UNIQUAC. The Wilson equation cannot produce two liquid phases for any values of its parameters.

</details>
