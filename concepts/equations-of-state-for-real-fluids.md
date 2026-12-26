<!-- Equations of state for real fluids | Repair the van der Waals equation where its physics is weakest, then choose and judge an equation for a real design. -->
**Play first.** You buy two gas cylinders of the same size at $100\,\mathrm{bar}$ and $300\,\mathrm K$. One holds nitrogen and the other methane. Which one contains more molecules? Guess first, then [compare the gases](../lab/real-fluids.html#compressibility-of-real-gases).

## In plain words

A good suit is made for one person. That takes many measurements. Most of us buy one from the rack and tell the seller two or three numbers. It fits well enough at the shoulders, and less well elsewhere.

Equations of state come in the same two kinds. A *reference equation* is made for one substance, from thousands of measurements. A *cubic equation*, such as Peng–Robinson, comes from the rack. It asks for three numbers: the critical temperature, the critical pressure, and one number for the shape of the molecule. With these it serves nearly every gas in a chemical plant.

You can do much with the first number alone. Divide the temperature by the critical temperature.

- Nitrogen at 300 K: $300/126=2.4$. For nitrogen, room temperature is hot. Attraction hardly counts.
- Methane at 300 K: $300/191=1.6$. This is only warm. Attraction is still at work, so methane packs more tightly.

So at the same pressure, the methane cylinder should hold more molecules. The accurate values at 100 bar are $\mathcal Z=1.01$ for nitrogen and $0.86$ for methane. The methane cylinder holds 17% more. One division has told you the direction, before any equation was solved.

## Right shape, wrong numbers

The van der Waals equation explains why a gas can be softer or harder than ideal, why there is a critical point, and why simple fluids resemble each other. It is not accurate enough to design a tank. An engineer needs better numbers without losing the picture that makes them trustworthy.

So keep the structure, thermal motion in the remaining room minus the pull of the neighbors:

$$
P=\frac{RT}{v-b}-(\text{attraction}).
$$

Then ask where the averages were too crude.

## Two repairs

**The attraction should fade as the fluid warms.** The mean-field picture spreads the neighbors evenly at every temperature. Real molecules linger near each other more at low temperature, as the factor $e^{-u/(k_BT)}$ shows. The effective attraction must therefore be larger when the fluid is cold and smaller when it is hot. The pair energy of argon shows how much this matters. The mean-field picture weighs the bottom of the well by $\varepsilon/(k_BT)$, while the true gain is $e^{\varepsilon/(k_BT)}-1$. At $300\,\mathrm K$ the true gain is $1.23$ times larger. At $150\,\mathrm K$ it is $1.53$ times larger. Cold molecules find their neighbors more often than chance allows.

Replace the constant $a$ by $a\,\alpha(T)$, where $\alpha$ decreases with temperature and equals one at $T_c$.

**The density dependence should be corrected.** The term $a/v^2$ assumes that the number of neighbors grows in proportion to density without limit. Changing the denominator slightly adjusts how the attraction behaves in a dense fluid and moves $\mathcal Z_c$ closer to real values.

The Peng–Robinson equation makes both repairs:

$$
\boxed{P=\frac{RT}{v-b}-\frac{a\,\alpha(T)}{v^2+2bv-b^2}},
$$

$$
a=0.45724\frac{R^2T_c^2}{P_c},\qquad b=0.07780\frac{RT_c}{P_c},\qquad
\alpha=\left[1+\kappa\left(1-\sqrt{T/T_c}\right)\right]^2 .
$$

The numbers $0.45724$ and $0.07780$ are fixed by requiring a critical point at the measured $T_c$ and $P_c$, as before. The new constant $\kappa$ sets how fast the attraction fades. It is correlated with the acentric factor $\omega$ by $\kappa=0.37464+1.54226\,\omega-0.26992\,\omega^2$.

The acentric factor measures how far a fluid departs from the family of small round molecules. It is near zero for argon and methane and $0.224$ for carbon dioxide. Its definition uses the vapor pressure, so its origin belongs to phase equilibrium. For now read $\omega$ as a third label, after size and stickiness, that describes shape.

The forms of the repairs were chosen for convenience and accuracy. They are informed by molecular reasoning but not derived from it. Knowing which parts are physics and which are fitting tells you when to be careful.

## Look before you calculate

Four questions usually predict the answer to within a few percent, and they catch most errors made by a program.

1. **What is $T_r$?** Near one, attraction is strong and $\mathcal Z$ dips well below one. Above about $2.5$, crowding wins and $\mathcal Z$ stays near or above one.
2. **What is $P_r$?** Far below one, molecules are far apart and $\mathcal Z\approx1$. Near one, pairs and small groups matter. Far above one, cores are packed and $\mathcal Z$ grows with pressure.
3. **Who should win?** State whether you expect $\mathcal Z$ above or below one.
4. **What does a similar fluid do?** By corresponding states, a fluid at the same $T_r$ and $P_r$ has nearly the same $\mathcal Z$.

{{experiment:compressibility-of-real-gases}}

## Worked example: a natural gas tank

A $50\,\mathrm L$ tank holds methane at $300\,\mathrm K$ and $200\,\mathrm{bar}$. How much gas does it contain?

1. **Reason.** $T_r=300/190.6=1.57$, so attraction still matters. $P_r=200/46=4.3$, so the gas is dense. Attraction should win, and the tank should hold more than the ideal-gas law says.
2. **Ideal estimate.** $n=PV/(RT)=401\,\mathrm{mol}$.
3. **Try the virial equation.** With $B=-42\,\mathrm{cm^3/mol}$, $1+BP/(RT)=0.66$. The correction is a third of the total, so molecules meet in larger groups than pairs. The estimate cannot be trusted.
4. **Peng–Robinson.** $\mathcal Z=0.811$ and $n=401/0.811=494\,\mathrm{mol}$.
5. **Test.** The [reference equation for methane](https://srd.nist.gov/jpcrdreprint/1.555898.pdf) gives $\mathcal Z=0.828$ and $484\,\mathrm{mol}$.

The tank holds about $20$ percent more gas than the ideal estimate. Peng–Robinson is off by two percent. An ideal-gas calculation would have been wrong in a direction that we predicted before starting.

### A solvent you can tune

Density is what a dense gas offers as a solvent, because dissolving means surrounding a molecule with attractive neighbors. Look at carbon dioxide at $320\,\mathrm K$, slightly above its critical temperature. Raising the pressure from $50$ to $150\,\mathrm{bar}$ multiplies the pressure by three. The factor $\mathcal Z$ falls from $0.77$ to $0.34$, so the density rises by a factor of $6.8$.

Near its critical point a fluid turns from a poor solvent into a good one with a modest change in pressure, and back again when the pressure is released. Nothing has to be boiled off. In 1967 Kurt Zosel [noticed that supercritical carbon dioxide dissolves caffeine](https://www.mpg.de/8365156/coffee-decaffeination-processes). His patented process treats coffee beans at $70\,^\circ\mathrm C$ and about $160\,\mathrm{bar}$. The softness of a fluid near its critical point became a way to make decaffeinated coffee.

## How much should you trust it?

Compare Peng–Robinson with reference equations for the seven isotherms in the experiment. Up to $100\,\mathrm{bar}$ most values of $\mathcal Z$ agree within four percent. Near the critical point, for carbon dioxide at $320\,\mathrm K$, the error reaches six percent. For nitrogen at $150\,\mathrm K$ and $400\,\mathrm{bar}$, where the fluid is nearly as dense as a liquid, it reaches eleven percent.

The pattern makes sense. Errors are small when molecules are far apart and grow where the simple estimate of room matters most.

| Situation | Reasonable choice | Why |
|---|---|---|
| $P_r$ far below one, well above condensation | Ideal gas | Molecules rarely meet |
| Correction of a few percent | Virial with $B$ | Only pairs meet |
| Dense gases, many process calculations | Cubic equation | Averages over many neighbors |
| Custody transfer, standards, dense or critical states | Reference equation | Fitted to precise measurements |
| Water and other strongly bonding fluids | Specialized equation | Directional bonds break the simple picture |

## Three roots, and what they mean

At a given $T$ and $P$ a cubic equation can have three real volumes. The physical picture tells you what each one is.

<details class="scientific-extension">
<summary>Mathematics: solving the cubic</summary>

Write the Peng–Robinson equation in terms of $\mathcal Z$ with two dimensionless numbers:

$$
A=\frac{a\alpha P}{(RT)^2},\qquad B=\frac{bP}{RT}.
$$

$B$ compares the room denied by molecules with the ideal molar volume. $A$ measures the attraction on the same scale. The equation becomes

$$
\mathcal Z^3-(1-B)\mathcal Z^2+(A-3B^2-2B)\mathcal Z-(AB-B^2-B^3)=0 .
$$

As a check, let the pressure go to zero. Then $A$ and $B$ vanish and $\mathcal Z^3-\mathcal Z^2=0$, whose nonzero root is the ideal gas. To find a gas root by hand or by program, start from $\mathcal Z=1$ and improve the guess. To find a liquid root, start slightly above $\mathcal Z=B$. The starting point expresses what you believe about the state, which is why a careless start can return the wrong phase.

</details>

- The **largest** volume is gas-like. Molecules are far apart.
- The **smallest** volume is liquid-like and only slightly larger than $b$. Molecules are packed.
- The **middle** volume lies where squeezing lowers the pressure. No uniform fluid can exist there, so discard it.

Above the critical temperature these equations have only one physical root. Below it there may be two candidates left, and the equation of state alone does not say which one nature chooses. That choice is a competition between two forms of the same substance. It is the first question of phase equilibrium.

## Mixtures

The molecular picture extends to mixtures with little effort. Room adds up, so each species brings its own share of $b$. Attraction acts between pairs, so every kind of pair contributes in proportion to how often it meets:

$$
b=\sum_ix_ib_i,\qquad a=\sum_i\sum_jx_ix_ja_{ij},\qquad a_{ij}=\sqrt{a_ia_j}\,(1-k_{ij}).
$$

Here $x_i$ is a mole fraction. The square root is a guess that unlike molecules attract with a strength between those of the two like pairs. The correction $k_{ij}$ is fitted to mixture data. When unlike molecules bond or differ greatly in size, the guess fails and $k_{ij}$ matters.

## What the equation leaves out

- **Critical fluctuations.** Close to the critical point, large patches of high and low density appear. An equation built on averages misses them, whatever its constants.
- **Directional bonding.** Water molecules hold each other in particular arrangements. Equations that count such bonds explicitly do better.
- **Liquid volume.** Cubic equations can predict liquid densities that are off by several percent or more, because their treatment of room is crude.

An equation of state gives more than volume. It contains the energy, the entropy, and the tendency of molecules to escape. The next article extracts them.

## Right for the wrong reason?

**You see:** Peng–Robinson gives good vapor pressures for hydrocarbons.

**Your explanation:** it is a good theory of molecules.

**A rival:** the function $\alpha(T)$ was fitted to vapor pressures, so it had to work.

**What would decide?** Check something that was not fitted. The density of the liquid, the heat capacity, and the speed of sound were not used. They are noticeably worse. This does not make the equation useless. It tells you which questions to ask it.

## Test your intuition

Answer each question in words before opening the reply.

**A simulation reports $\mathcal Z=1.4$ for ethane at $310\,\mathrm K$ and $50\,\mathrm{bar}$. The critical point of ethane is near $305\,\mathrm K$ and $49\,\mathrm{bar}$. Do you believe it?**

<details><summary>Compare your reasoning</summary>

No. The state is just above the critical point, where attraction and crowding nearly balance and $\mathcal Z$ is far below one. A value of $1.4$ suggests a wrong root, a unit error, or the wrong substance.

</details>

**Two students design a hydrogen tank for $300\,\mathrm K$ and $700\,\mathrm{bar}$. One uses the ideal-gas law. Will the real tank hold more or less than that student expects?**

<details><summary>Compare your reasoning</summary>

Less. For hydrogen $T_r$ is near nine, so attraction hardly matters and crowding wins. The error is large at this pressure because the molecules are packed.

</details>

**Why should an equation of state fitted to gas data not be trusted automatically for a liquid?**

<details><summary>Compare your reasoning</summary>

In a gas the attraction and a few encounters dominate. In a liquid the packing of cores dominates. An equation can describe the first well and still have a poor account of the second.

</details>
