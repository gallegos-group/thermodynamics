<!-- Molecular origin of gas pressure | Build the pressure of a dilute gas from single collisions with a wall, and see why compression warms a gas. -->
**Play first.** Set some molecules in motion in the [experiment on molecular speeds](../lab/gas-of-particles.html#speeds-of-gas-molecules). Change the temperature. Which molecules would you notice most if you were the wall?

## In plain words

Hold an umbrella in heavy rain. You do not feel single drops. You feel a steady push. Its strength depends on three things: how many drops arrive each second, how heavy they are, and how fast they come.

The pressure of a gas is rain that falls on every wall from the inside. The drops are very light, but the rain is dense. In the air around you, about $3\times10^{23}$ molecules strike each square centimeter every second. No instrument can hear one of them.

Two things happen when you heat the gas. The molecules hit **harder**, and they hit **more often**. Both effects grow with the speed. Together they grow with the speed squared, and this is why pressure follows the energy of the molecules.

## One molecule gives one kick {#momentum-transfer-at-a-wall}

Let a molecule of mass $m$ fly toward a wall, and let $v_x$ be the part of its velocity that points at the wall. It bounces back like a ball. The motion along the wall does not change. The motion toward the wall turns around, from $+mv_x$ to $-mv_x$. The wall receives a kick of

$$
2mv_x.
$$

How many such kicks are there? During a short time $dt$, a molecule can reach the wall only if it is closer than $v_x\,dt$. For a wall of area $A$, that is a slab of volume $Av_x\,dt$. If the gas has $N/V$ molecules per volume, all with this speed, half of them move toward the wall and half move away. The number of kicks is

$$
\tfrac12\,\frac NV\,Av_x\,dt.
$$

## From kicks to pressure {#from-collisions-to-pressure}

Pressure is kick per time and area. Multiply the two results. The factor 2 from the bounce cancels the factor ½ from the direction, and $v_x$ appears twice, once for *harder* and once for *more often*. Real molecules have different speeds, so we take the average:

$$
P=\frac NV\,m\langle v_x^2\rangle.
$$

No direction is special in a gas at rest. So $\langle v_x^2\rangle$, $\langle v_y^2\rangle$, and $\langle v_z^2\rangle$ are equal, and each is a third of $\langle v^2\rangle$:

$$
\boxed{P=\frac13\,\frac NV\,m\langle v^2\rangle}.
$$

The right side contains the kinetic energy. In a [gas at temperature $T$](gas-of-particles.html), the average kinetic energy of a molecule is $\tfrac12m\langle v^2\rangle=\tfrac32k_BT$. Put it in, and the mass disappears:

$$
PV=Nk_BT.
$$

A heavy molecule is slow, and a light one is fast. The heavy one kicks harder, and the light one kicks more often. At the same temperature the two effects balance exactly.

<details class="scientific-extension"><summary>Must the molecules bounce like balls?</summary>

No. A real wall is rough and warm. A molecule may stick for a moment and leave in another direction, with another speed. In equilibrium the molecules that leave must have, on average, the same distribution as those that arrive. Otherwise the gas would change by itself. The average momentum returned is then the same as for a perfect bounce, and so is the pressure. The model does need molecules that ignore each other. If neighbors attract, a molecule near the wall is pulled back by the crowd behind it, and it arrives more gently.

</details>

## Why does a gas get warm when you compress it?

Push a piston slowly inward with speed $u$. A molecule that meets a moving wall comes back faster, like a ball from a racket. Its speed toward the wall grows by $2u$, so for slow pushing its energy grows by about

$$
\tfrac12m(v_x+2u)^2-\tfrac12mv_x^2\approx(2mv_x)\,u.
$$

This is the kick, multiplied by the speed of the wall. Add up all kicks in the time $dt$. The energy given to the gas is force times distance: $PA\,u\,dt=-P\,dV$. **The work of compression is delivered molecule by molecule, at the moving wall.** If the energy cannot leave as heat, the molecules stay faster, and the gas is warmer. A bicycle pump tells you so.

How much warmer? For atoms, $U=\tfrac32Nk_BT$, and $dU=-P\,dV$ gives

$$
\frac{dT}{T}=-\frac23\frac{dV}{V},\qquad TV^{2/3}=\text{constant}.
$$

Squeeze argon at 300 K slowly to half its volume, and it reaches $300\times2^{2/3}=476$ K.

## Worked example: a rain of nitrogen

Nitrogen is at 25 °C and 1 bar. How fast is the rain, and how long does a clean surface stay clean?

1. **Estimate the speed.** From $\tfrac12m\langle v^2\rangle=\tfrac32k_BT$ with $m=4.65\times10^{-26}$ kg, the typical speed is $\sqrt{3k_BT/m}=515$ m/s. This is faster than sound in the same gas, as it should be, because sound is carried by the molecules.
2. **Count the hits.** The density is $P/(k_BT)=2.43\times10^{25}$ per cubic meter. Averaged over all directions, the rate per area is $\tfrac14\tfrac NV\langle|v|\rangle$, with a mean speed of 475 m/s. This gives $2.9\times10^{23}$ hits per second on one square centimeter.
3. **Check the pressure.** One bar is 10 N on a square centimeter. Divide by the rate, and the average kick is $3.5\times10^{-23}$ N s. This equals $2m\times373$ m/s. The number is reasonable for a molecule in this gas.
4. **Use it.** A solid surface has about $10^{15}$ sites on a square centimeter. At 1 bar each site is hit about 300 million times per second. If every hit sticks, the surface is covered in a few nanoseconds. To keep it clean for one hour, you need a pressure about $10^{12}$ times lower. This is why people who study clean surfaces work in [ultrahigh vacuum](https://en.wikipedia.org/wiki/Ultra-high_vacuum).

## What we have, and what is missing

We found the ideal-gas law twice. [Counting states](gas-of-particles.html) told us how the entropy grows with the volume. Counting kicks told us what the wall feels. The kicks show the mechanism. The count is more powerful, because it also works for liquids and solids, where nobody can follow the collisions.

## Right for the wrong reason?

**You see:** you heat a closed bottle of gas, and the pressure rises in proportion to $T$.

**Your explanation:** hotter molecules hit the wall harder.

**A rival:** they hit more often.

**What would decide?** Measure one of them alone. Make a tiny hole in the wall and count the molecules that escape into vacuum. This rate is the rate of hits. At fixed density it grows only as $\sqrt T$. So "more often" explains one factor $\sqrt T$, and "harder" must supply the other. Each story was half of the truth.

## Test your intuition

**Helium and xenon are at the same temperature and density. Which gives the higher pressure?**

<details><summary>Compare your reasoning</summary>

They are equal. Xenon is 33 times heavier and therefore about 5.7 times slower. Each kick is 5.7 times harder, and there are 5.7 times fewer.

</details>

**A satellite flies where the molecules have a temperature of 1000 K. Will it melt?**

<details><summary>Compare your reasoning</summary>

No. Temperature tells you how hard each molecule hits, but there are almost no molecules. The rain is hot and very thin, and the satellite radiates the energy away easily.

</details>

**You pull the piston out faster than any molecule can fly. How much work does the gas do?**

<details><summary>Compare your reasoning</summary>

None. No molecule catches the piston, so nobody gives it a kick. The gas expands without cooling, if it is ideal. The formula $-P\,dV$ assumed that the wall is slow compared with the molecules.

</details>
