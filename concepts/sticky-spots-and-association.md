<!-- Sticky spots and association | Treat a hydrogen bond as a two-state unit, find how many are formed, and explain why alcohols boil so late. -->
**Play first.** Take a round molecule that boils early. You may tie it to a second one, or glue two sticky spots on it. Which change raises the boiling point more? [Try both](../lab/liquid-state.html#build-a-molecule). Then weaken the glue until it no longer matters.

## In plain words

Think of a dance where each person has one free hand. You may hold somebody, or not. Holding is pleasant, but then you have to stay where your partner is.

A hydrogen bond gives a molecule the same choice. For ethanol the two sides are easy to compare.

- **The pleasure.** The bond is worth $8.9\,k_BT$ at room temperature. Its Boltzmann factor is $e^{8.9}\approx7300$.
- **The price.** A bonded partner must sit in a small region of about $1\ \text{Å}^3$, although each molecule in the liquid has about $98\ \text{Å}^3$. That is a loss of room by a factor of 98.

The pleasure wins by $7300/98\approx75$ to one, even before we count that the crowd brings partners close. So nearly all hands should be taken. The full calculation says 94%.

Now let the liquid evaporate. In the vapor a partner is hundreds of times harder to find, and the price of holding hands goes up by the same factor. Most bonds are gone. **To boil ethanol you must break them, and this is why it boils a hundred degrees later than propane,** which has the same size but no hands.

## Two molecules with nearly the same mass

Propane has a molar mass of $44\,\mathrm{g/mol}$ and boils at $231\,\mathrm K$. Ethanol has $46\,\mathrm{g/mol}$ and boils at $351\,\mathrm K$. Both have a chain of similar size. Ethanol carries an OH group, and its hydrogen can bond to the oxygen of a neighbor.

This bond differs from the attraction we have used so far in three ways. It is strong, about ten times $k_BT$ at room temperature. It is short. And it has a direction, so one spot can hold only one partner. A perturbation that averages over many neighbors cannot describe it. We need a theory for **sticky spots**.

## A bond is a two-state unit

Look at one spot. It is either free or bonded. That is the two-state unit with which this book began. The two states differ in energy by the bond energy $\varepsilon_b$. They also differ in room. A free partner can be anywhere. A bonded partner must sit in a small region of volume $\kappa$ and point in the right direction.

So we already know what to expect. Low temperature favors the bonded state, and high temperature the free one. Crowding favors bonding, because partners are close by. Dilution favors freedom.

Let $X$ be the fraction of spots that are free. A partner spot is found at density $\rho X$, where $\rho$ is the density of spots of the other kind. Compare the weights of the two states of one spot:

$$
\frac{\text{bonded}}{\text{free}}=\frac{1-X}{X}=\rho X\,\Delta,\qquad
\Delta=g(\sigma)\,\kappa\left(e^{\varepsilon_b/(k_BT)}-1\right).
$$

Read $\Delta$ as a product of three questions. How often are partners in contact? How small is the bonding region? How strongly does the bond hold? Solving for $X$ gives

$$
\boxed{X=\frac{2}{1+\sqrt{1+4\rho\Delta}}}.
$$

**Solve one by hand.** Let $\rho\Delta=3$. If every partner were free, the bonded state would be three times as likely as the free one, and $75$ percent of the spots would be bonded. But partners can be taken too. So search for the balance $(1-X)/X=3X$:

- Try $X=0.5$. The left side is $1.0$ and the right side $1.5$. There are too many free spots.
- Try $X=0.4$. Now the left side is $1.5$ and the right side $1.2$. There are too few.
- Try $X=0.43$. We get $1.33$ and $1.29$. That is close enough.

About $43$ percent of the spots stay free. The formula gives $0.434$. Everybody looks for a partner, and that makes partners scarce.

This equation has the form of a chemical equilibrium for the reaction free + free ⇌ bond, and $\Delta$ is its equilibrium constant. We will meet it again when molecules react.

## The free energy of bonding

The gain in free energy per molecule for each spot is

$$
\boxed{\frac{A_{\rm assoc}}{Nk_BT}=\sum_{\rm spots}\left(\ln X-\frac X2+\frac12\right)}.
$$

When $X=1$ no bonds exist and the term is zero. When $X$ is small the term is close to $\ln X$, which is large and negative. The first part, $\ln X$, says that the free spot is one of many possible states. The remaining part corrects for counting each bond from both of its ends.

In our example with $X=0.43$ each spot lowers the free energy by $0.55\,k_BT$. The logarithm alone would give $0.84$, because it counts every bond twice.

<details class="scientific-extension">
<summary>Mathematics: where the bonding free energy comes from</summary>

Consider $N$ molecules with one donor and one acceptor spot each. Turn the bonding on gradually by increasing $\Delta$ from zero. At each stage

$$
\frac{\partial}{\partial\Delta}\left(\frac{A}{k_BT}\right)=-\frac{\langle N_{\rm bonds}\rangle}{\Delta},
$$

because every bond contributes one factor of $\Delta$ to the weight of a configuration. The mean number of bonds is $N(1-X)=N\rho X^2\Delta$. Therefore

$$
\frac{A_{\rm assoc}}{Nk_BT}=-\int_0^{\Delta}\rho X^2\,d\Delta'.
$$

From $\Delta=(1-X)/(\rho X^2)$ we get $\rho\,d\Delta=\left(-\dfrac{2}{X^3}+\dfrac1{X^2}\right)dX$. The integral becomes

$$
\int_1^X\left(\frac2{X'}-1\right)dX'=2\ln X-X+1 .
$$

Divide between the two spots and each contributes $\ln X-\tfrac X2+\tfrac12$. The step that is not exact is the use of $g(\sigma)$ of the fluid without bonds. It assumes that a spot holds only one bond and that bonds do not influence each other.

</details>

Michael Wertheim derived this theory in a series of papers in 1984 and 1986. It is the source of the chain term too. If the bonds are made infinitely strong, the molecules become permanent chains.

Return to the [experiment of the previous article](../lab/liquid-state.html#build-a-molecule) and add sticky spots. Two spots allow chains to form. Four allow a network, as in water. Notice that spots are mostly bonded in the liquid and mostly free in the vapor.

## Worked example: how many hydrogen bonds in ethanol?

1. **Reason.** The bond energy is large and the partners are close, so most spots should be bonded.
2. **Estimate.** A model fitted to ethanol uses $\varepsilon_b/k_B=2653\,\mathrm K$. At $298\,\mathrm K$ the exponential is $e^{8.9}=7300$. The bonding volume is only about $1.0\,\text{Å}^3$. The liquid has $0.0102$ molecules per cubic ångström, and contact is about $3.5$ times more likely than average.
3. **Calculate.** $\rho\Delta=0.0102\times1.04\times7330\times3.52=273$. Then $X=2/(1+\sqrt{1+1092})=0.059$.
4. **Interpret.** About $94$ percent of the spots are bonded. In the vapor at the boiling point the same theory gives $4$ percent.

**What if the bonds were switched off?** The model then predicts that ethanol would boil near $238\,\mathrm K$, close to propane. The bonds are responsible for more than a hundred kelvins. They also make the vaporization of ethanol cost about $39\,\mathrm{kJ/mol}$, twice the value for propane.

## Things that sticky spots explain

**Acetic acid.** Its molecules form closed pairs with two bonds, and the pairs survive in the vapor. The vapor has a compressibility factor far below one even at one atmosphere, although its density is low. Pressure counts movers, and there are fewer movers than molecules.

**Water.** Four spots per molecule form a network. The heat capacity of liquid water is more than twice that of its vapor, because heating must also break bonds. This is the bump of a two-state unit, spread over a wide range of temperature.

**Life.** Proteins fold and DNA strands pair with bonds of a few $k_BT$. They hold at body temperature and still open when needed. A bond of $100\,k_BT$ would be useless for that.

## What this picture leaves out

One spot holds one bond in this theory, and closed rings of bonds are ignored. It also does not know that a second bond may form more easily after the first. Water's density maximum depends on the direction of its bonds in space, and a theory without directions does not predict it well.

## Right for the wrong reason?

**You see:** a model with sticky spots describes the high boiling point of methanol.

**A rival:** methanol simply attracts more strongly in all directions.

Both can be fitted to the boiling point. They differ in the entropy. Partners on a sticky spot must be in one direction, and this costs freedom. So methanol has a larger entropy of vaporization than a round molecule with the same boiling point. Infrared light gives a second test. A free O–H group and a bonded one absorb at different frequencies, and you can count them.

## Test your intuition

Answer each question in words before opening the reply.

**Why does diluting ethanol in hexane break hydrogen bonds, although hexane does not attack them?**

<details><summary>Compare your reasoning</summary>

The energy of the bond is the same, but a free spot has far more room. A partner is hard to find, so the free state wins on entropy.

</details>

**Two bonds have the same energy. One needs an exact angle and the other accepts a wide range. Which is formed more often at equilibrium?**

<details><summary>Compare your reasoning</summary>

The tolerant one. Its bonding volume $\kappa$ is larger, so the bonded state costs less entropy.

</details>

**Heat capacity measures the ability to absorb energy. Why is it large when bonds are half formed?**

<details><summary>Compare your reasoning</summary>

A small change in temperature then converts many spots from one state to the other. When all are bonded or all are free, there is nothing left to convert.

</details>
