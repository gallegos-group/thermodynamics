<!-- Choosing what to hold fixed | Match the free energy to the experiment, and use one mixed derivative to replace a hard measurement with an easy one. -->
**Play first.** Lay a ruler against a curve and note where it crosses the axis. Do this for every slope. Could a friend redraw the curve from your notes alone? [Move the tangent](../lab/mixtures.html#trading-volume-for-pressure) and think about it. The answer is the whole idea of this article.

## In plain words

You want to buy a sofa. One shop shows you the price of the sofa. Another shows the price with delivery. If you have to get it home, only the second number helps you to decide.

Boiling water has a delivery charge too. To turn one kilogram of water at 100 °C into steam, you must pull the molecules apart, and this costs 2087 kJ. But the steam also needs 1.67 cubic meters of space, and the space is occupied by the air of the atmosphere. Pushing it aside costs $101\ \mathrm{kPa}\times1.67\ \mathrm{m^3}=169$ kJ. The stove has to pay both, 2256 kJ.

In a closed rigid pot nobody pushes the atmosphere, and there is no delivery charge. In an open pot there is. The molecules are the same in both. **The difference lies in what you hold fixed: the volume or the pressure.**

So there are two free energies. $A$ is the price without delivery, and it decides at fixed volume. $G=A+PV$ is the price with delivery, and it decides at fixed pressure. Most of chemistry happens under an open sky. This is why chemists talk about $G$ all day.

## Which free energy should an engineer use?

Our molecular theories hand us the Helmholtz free energy $A(T,V,N)$. It has its minimum at equilibrium when temperature and volume are fixed. But few processes run at fixed volume. A flask is open to the atmosphere. A distillation column runs at a set pressure. You control $T$ and $P$, and the volume adjusts itself.

Ask what then stops changing. The fluid can lower its own $A$, and it can also push on the surroundings. If it expands by $\Delta V$ against a constant pressure, the surroundings receive the work $P\Delta V$. A change happens by itself when the sum of both effects is favorable. The quantity that decides is

$$
\boxed{G=A+PV=U+PV-TS}.
$$

This is the **Gibbs energy**. At fixed $T$, $P$, and amounts it can only fall, and it has its minimum at equilibrium. The term $PV$ is the price of making room in a world that pushes back. For the same reason heat supplied at constant pressure equals the change of the enthalpy $H=U+PV$. Part of the heat pays for making room.

### Let a piston decide

Take one mole of ideal gas under a piston. The outside pressure is fixed at $0.25\,RT$ per liter. The gas may choose its volume. Its Helmholtz energy falls as it spreads out, $A/RT=-\ln v$ plus a constant. Making room costs $Pv/RT=0.25\,v$.

| Volume $v$ (L) | $A/RT$ | Price of the room | Sum, $G/RT$ |
|---:|---:|---:|---:|
| $1$ | $0$ | $0.25$ | $0.25$ |
| $2$ | $-0.69$ | $0.50$ | $-0.19$ |
| $4$ | $-1.39$ | $1.00$ | $-0.39$ |
| $8$ | $-2.08$ | $2.00$ | $-0.08$ |

Left to itself, $A$ would fall forever, and the gas would expand forever. The price stops it. The sum is lowest at $4$ liters. Check it with the ideal-gas law: $P=RT/v=0.25\,RT$ per liter. **The gas law is the place where the bargain ends.**

## The same information in a new variable

Nothing is lost in this change. Plot $A$ against $V$ at constant temperature. The slope is $-P$. Draw the tangent and follow it back to $V=0$. The intercept is $A+PV$, which is $G$.

So a curve can be described in two ways: by its height at every volume, or by the intercept of its tangent at every slope. The change from one description to the other is called a **Legendre transform**. Choose the description whose variable you can control.

| You control | Quantity with a minimum | Its differential |
|---|---|---|
| $S,V$ | $U$ | $dU=T\,dS-P\,dV+\mu\,dN$ |
| $S,P$ | $H=U+PV$ | $dH=T\,dS+V\,dP+\mu\,dN$ |
| $T,V$ | $A=U-TS$ | $dA=-S\,dT-P\,dV+\mu\,dN$ |
| $T,P$ | $G=A+PV$ | $dG=-S\,dT+V\,dP+\mu\,dN$ |

Doubling a system at fixed $T$ and $P$ doubles $G$, while $T$, $P$, and $\mu$ stay the same. Therefore $G=\mu N$ for a pure substance. **The chemical potential is the Gibbs energy per molecule.** With several substances $G=\sum_i\mu_iN_i$.

{{experiment:trading-volume-for-pressure}}

Cool the fluid below its critical temperature in the experiment. The curve of $G$ against $P$ crosses itself. Nature follows the lowest branch, so $G$ has a corner. The slope of $G$ is the volume, and the corner is the jump in volume when the vapor condenses. The [common tangent](why-a-fluid-splits-in-two.html) and the corner are two pictures of one event.

## One surface, two orders of measurement

Here is a question that looks impossible. How does the entropy of water change when you compress it? No instrument reads entropy.

Think of $G$ as a landscape over $T$ and $P$. The slope toward higher $T$ is $-S$. The slope toward higher $P$ is $V$. Ask how the first slope changes as you walk toward higher $P$, and how the second changes as you walk toward higher $T$. For a smooth landscape these mixed changes are equal. The order of the two steps does not matter. Therefore

$$
\boxed{\left(\frac{\partial S}{\partial P}\right)_T=-\left(\frac{\partial V}{\partial T}\right)_P}.
$$

**Check it on four numbers.** Stand on a square patch of a hill. The heights at the corners are $10$ in the southwest, $7$ in the southeast, $14$ in the northwest, and $12$ in the northeast. Walking east changes the height by $-3$ along the south side and by $-2$ along the north side. So the eastward slope grew by $1$ when we moved north. Walking north changes the height by $+4$ on the west side and by $+5$ on the east side. The northward slope also grew by $1$. Try other numbers. It always works, because both ways add and subtract the same four heights.

This is a **Maxwell relation**. The left side needs a calorimeter under high pressure. The right side needs a thermometer and a ruler.

The meaning is physical. A substance that expands on heating is one whose molecules gain disorder when they get room. Squeezing it removes room and entropy. Water between $0$ and $4\,^\circ\mathrm C$ shrinks when heated. The relation then says that squeezing cold water *increases* its entropy. Pressure breaks some of the open hydrogen-bonded structure.

The other landscapes give similar relations. From $A(T,V)$:

$$
\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial P}{\partial T}\right)_V .
$$

## Worked example: does a liquid heat up in a pump?

Water at $25\,^\circ\mathrm C$ is compressed from $1$ to $100\,\mathrm{bar}$ in an ideal pump. How much does it warm?

1. **Reason.** An ideal pump adds no entropy. Compression alone would lower the entropy a little, since water at $25\,^\circ\mathrm C$ expands on heating. The temperature must rise a little to compensate.
2. **Derive.** At constant entropy $0=(C_P/T)\,dT-(\partial V/\partial T)_P\,dP$, so $dT/dP=TV\alpha/C_P$, where $\alpha=(1/V)(\partial V/\partial T)_P$.
3. **Calculate.** With $\alpha=2.6\times10^{-4}\,\mathrm{K^{-1}}$, $V=18\,\mathrm{cm^3/mol}$, and $C_P=75\,\mathrm{J/(mol\,K)}$, the rise is $298\times18\times10^{-6}\times2.6\times10^{-4}\times10^7/75\approx0.18\,\mathrm K$.
4. **Judge.** The work is $V\Delta P\approx180\,\mathrm{J/mol}$. If it all became thermal energy, the water would warm by $2.4\,\mathrm K$. Most of the work is stored as flow energy and can be recovered in a turbine. A pump that warms the water by a full kelvin is wasting work.

## Stability is a rule about responses

A minimum must curve upward. For $A$ and $G$ this gives two rules that no stable substance can break:

$$
C_V>0,\qquad -\left(\frac{\partial V}{\partial P}\right)_T>0 .
$$

Adding energy raises the temperature, and squeezing reduces the volume. If either rule failed, a small disturbance would grow. You have seen the second one fail. That is where a [uniform fluid falls apart](why-a-fluid-splits-in-two.html#living-on-the-wrong-side-of-the-line).

There is no such rule for thermal expansion. It may have either sign, as water shows. The two heat capacities differ by

$$
C_P-C_V=\frac{TV\alpha^2}{\kappa_T},\qquad \kappa_T=-\frac1V\left(\frac{\partial V}{\partial P}\right)_T .
$$

The square makes the difference positive whatever the sign of $\alpha$. For an ideal gas it becomes $R$ per mole.

<details class="scientific-extension">
<summary>Mathematics: the difference between the heat capacities</summary>

Take $S(T,V)$ and let $V$ vary with $T$ at constant $P$:

$$
\left(\frac{\partial S}{\partial T}\right)_P=\left(\frac{\partial S}{\partial T}\right)_V+\left(\frac{\partial S}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_P .
$$

Multiply by $T$ and use the Maxwell relation $(\partial S/\partial V)_T=(\partial P/\partial T)_V$. Along a line of constant volume $dV=V\alpha\,dT-V\kappa_T\,dP=0$, so $(\partial P/\partial T)_V=\alpha/\kappa_T$. Then $C_P-C_V=T(\alpha/\kappa_T)(V\alpha)$.

</details>

## What we have built

We can move a molecular free energy to the variables of an experiment. We can also replace an entropy that cannot be measured with a volume that can. For a mixture the most useful form is $G(T,P,N_1,N_2,\dots)$. The next question is what $\mu_i$ means when several kinds of molecules share one phase.

## Right for the wrong reason?

**You see:** a process runs by itself, and $G$ falls.

**A rival:** systems like to have low energy.

Ice that melts in your hand and salts that cool the water in which they dissolve gain energy. What falls is $G$, and only because the pressure and temperature are held. Put the same system into a closed and insulated box. $G$ is no longer the judge there, and you must ask for the total entropy. The likes of a system are really the freedom of the whole world.

## Test your intuition

Answer each question in words before opening the reply.

**Why does ice melt at a lower temperature under pressure, while most solids melt at a higher one?**

<details><summary>Compare your reasoning</summary>

The corner in $G$ moves toward the phase with the smaller volume when the pressure rises. Liquid water is denser than ice, so pressure favors the liquid. Most solids are denser than their liquids.

</details>

**A rigid sealed tank at constant temperature contains a reacting mixture. Which free energy decides where the reaction stops?**

<details><summary>Compare your reasoning</summary>

The Helmholtz free energy, because $T$ and $V$ are fixed. The Gibbs energy decides when $T$ and $P$ are fixed. At equilibrium both give the same balance of chemical potentials.

</details>

**Rubber warms when it is stretched quickly. What does this say about its tension as the temperature rises at fixed length?**

<details><summary>Compare your reasoning</summary>

Stretching lowers the entropy of its chains. By the matching Maxwell relation, the tension must rise with temperature.

</details>
