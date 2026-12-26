<!-- Boiling a mixture | Predict what leaves first, draw phase diagrams, calculate a flash, and see why distillation stops at an azeotrope. -->
**Play first.** Heat a half-and-half mixture of benzene and toluene until the first bubble appears. Is the bubble half and half? Which way does it lean? Guess, then [heat the mixture](../lab/mixtures.html#boiling-diagram) through the whole range and follow both compositions.

## In plain words

A room holds 50 lively guests and 50 sleepy ones. A lively guest leaves three times as easily. Look at the first people at the door: three lively for each sleepy one. So 75% of those outside are lively, although it was 50% inside.

Now collect these people in a second room and do the same again. The odds are $3:1$ inside, and at the door they become $9:1$, or 90%. A third room gives $27:1$, or 96%. **Each step multiplies the odds by three.**

You have invented distillation. The rooms are the trays of a column. The number three is called the *relative volatility*, and for benzene and toluene it is about 2.5. You see at once how to get a purer product, and why the last bit of purity needs many more trays.

You can also see what would spoil it. Suppose the lively guests become less lively when only a few sleepy ones are left. At some composition both kinds leave equally easily, and the odds stop changing. No number of rooms will help. This happens to ethanol and water. It is the azeotrope.

## What leaves first?

Heat a mixture of benzene and toluene. Benzene attracts its neighbors less, so it escapes more easily. The vapor will contain more benzene than the liquid. This small difference is the basis of distillation, the most common large-scale separation in the chemical industry.

How much richer is the vapor? The condition is always the same. Each species crosses the surface until its chemical potential, or its [fugacity](energy-entropy-and-fugacity-of-real-fluids.html#fugacity-the-eagerness-to-leave), is equal on both sides:

$$
\boxed{f_i^{\,\rm vapor}=f_i^{\,\rm liquid}\qquad\text{for every species}}.
$$

## Raoult's law from counting

In a thin vapor the fugacity of species $i$ is its partial pressure $y_iP$. In the liquid, start with the pure substance. It is in equilibrium with its own vapor at the pressure $P_i^{\rm sat}$. Dilute it. If the neighbors are all alike, the molecule at the surface does not notice any change. There are only fewer such molecules, by the factor $x_i$. Therefore

$$
y_iP=x_iP_i^{\rm sat}(T).
$$

This is **Raoult's law**. When the neighbors matter, the activity coefficient enters:

$$
\boxed{y_iP=x_i\,\gamma_i\,P_i^{\rm sat}(T)}.
$$

Read it from right to left as three questions. How eager is the pure substance to leave? How unhappy is it in this company? How many of its molecules are there?

At high pressure two further corrections appear. The vapor needs a fugacity coefficient, and the liquid is squeezed. An equation of state such as Peng–Robinson or SAFT handles both phases with one model:

$$
y_i\,\varphi_i^{\,\rm vapor}=x_i\,\varphi_i^{\,\rm liquid} .
$$

Its parameters for a mixture are averages over pairs. For the attraction, $a=\sum_i\sum_jx_ix_ja_{ij}$, because attraction acts between pairs of molecules. The room $b=\sum_ix_ib_i$ belongs to single molecules.

## Four questions, one set of equations

| Given | Find | Name |
|---|---|---|
| $x$, $P$ | $T$, $y$ | Bubble point: the first bubble |
| $y$, $P$ | $T$, $x$ | Dew point: the first drop |
| $T$, $P$, overall $z$ | $x$, $y$, amounts | Flash |
| $x$, $T$ | $P$, $y$ | Bubble pressure |

**Bubble point.** The partial pressures must add up to the total pressure: $\sum_ix_i\gamma_iP_i^{\rm sat}(T)=P$. Guess $T$ and correct it until this holds.

**Flash.** A feed with composition $z$ is held at $T$ and $P$. A fraction $V$ becomes vapor. Let $K_i=y_i/x_i$. The balance $z_i=(1-V)x_i+Vy_i$ gives $x_i=z_i/[1+V(K_i-1)]$. Both phases must have mole fractions that add up to one, so

$$
\sum_i\frac{z_i(K_i-1)}{1+V(K_i-1)}=0 .
$$

This is the Rachford–Rice equation. Its left side only falls as $V$ rises, so there is one answer and it is easy to find.

{{experiment:boiling-diagram}}

## Worked example: a flash of benzene and toluene

An equimolar mixture enters a drum at $368\,\mathrm K$ and $1.013\,\mathrm{bar}$. What comes out?

1. **Reason.** Benzene boils at $353\,\mathrm K$ and toluene at $384\,\mathrm K$. The drum is between them, so both phases should be present. The molecules are similar, so use Raoult's law.
2. **Volatilities.** $P^{\rm sat}$ is $1.56$ and $0.633\,\mathrm{bar}$. The ratios are $K=1.54$ and $0.625$.
3. **Solve.** $V=0.41$, $x_{\rm benzene}=0.41$, and $y_{\rm benzene}=0.63$.
4. **Check.** $0.59\times0.41+0.41\times0.63=0.50$. The feed is recovered.
5. **Judge.** One drum enriches benzene from $50$ to $63$ percent. Condense this vapor, flash it again, and repeat. A distillation column does this on every tray, with vapor rising and liquid falling.

## Where distillation gets stuck

Distilling beer or wine gives stronger alcohol, but never pure alcohol at one atmosphere. At [about $95.5$ percent ethanol by mass](https://www.wikiwand.com/en/Ethanol_(data_page)) the vapor and the liquid have the same composition. The mixture boils at $78.1\,^\circ\mathrm C$, just below pure ethanol. This is an **azeotrope**, from the Greek for "boiling without change".

The reason is in the activity coefficients. At $x=y$ the equation gives

$$
\gamma_1P_1^{\rm sat}=\gamma_2P_2^{\rm sat}.
$$

Water is less volatile by a factor of $2.3$. But a little water in much ethanol is unhappy, with $\gamma_2\approx2.3$. The two effects cancel, and the mixture leaves as if it were one substance.

**How do you get around it?** Change one of the two factors. A different pressure changes the ratio of vapor pressures. A third substance changes the activity coefficients. A membrane or a molecular sieve does not use volatility at all. A sieve with pores of $3\,\text{Å}$ admits water and rejects ethanol, so size does what boiling cannot.

## Close to an ideal answer

When should you trust Raoult's law? Compare the neighbors. Benzene and toluene, or hexane and heptane, are nearly ideal. Alcohol and hydrocarbon are not. A molecule that breaks hydrogen bonds to enter the mixture will be unhappy there, and its activity coefficient will be well above one. Acetone and chloroform are the opposite. Neither pure liquid has hydrogen bonds, but together they form some. Their activity coefficients are below one, and the azeotrope boils at a higher temperature than either liquid.

## Right for the wrong reason?

**You see:** a distillation gets stuck at one composition.

**A rival:** the column is too short.

Both give an incomplete separation. Add stages. A short column improves, and an azeotrope does not. Or change the pressure. The composition of an azeotrope moves, since it depends on the ratio of two vapor pressures. That is also the trick by which engineers get past it.

## Test your intuition

Answer each question in words before opening the reply.

**A mixture has a minimum-boiling azeotrope. What comes out at the top of a very long column, and what at the bottom?**

<details><summary>Compare your reasoning</summary>

The azeotrope at the top, because it boils lowest. The bottom gives whichever pure component the feed has in excess of the azeotropic composition.

</details>

**Steam is blown through a mixture of water and an oil that does not dissolve in it. The oil boils at $180\,^\circ\mathrm C$, yet it distills below $100\,^\circ\mathrm C$. Why?**

<details><summary>Compare your reasoning</summary>

Two separate liquids each exert their own full vapor pressure. The sum reaches one atmosphere below the boiling point of water. This gentle method recovers fragrant oils from plants.

</details>

**Your flash program returns $V=1.2$. Is this an error?**

<details><summary>Compare your reasoning</summary>

It means that the mixture is all vapor, above its dew point. The equation has a mathematical root outside the physical range. Check the bubble and dew points before solving a flash.

</details>
