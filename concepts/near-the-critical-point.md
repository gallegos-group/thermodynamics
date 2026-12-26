<!-- Where averages fail | Heat a fluid to its critical point, watch it turn milky, and learn why very different substances behave alike. -->
**Play first.** Look at a picture of filled and empty places. Can you tell how far away the camera was? [Compare a cold, a hot, and a critical fluid](../lab/beyond-averages.html#at-every-scale), and step back from each. One of them keeps its secret.

## In plain words

Ask a million people a question that they answer by tossing a coin. The number who say yes will be off from half by about 500. Relative to the crowd, this is nothing.

Now let people copy their neighbors. They form groups of 10,000 who all give the same answer. You no longer have a million voices. You have a hundred. A hundred coins are typically off by 5. So the result now swings by 5% of the crowd, or 50,000 people. **Nobody has become louder. They have only begun to agree.**

This is what happens to a fluid near its critical point. Molecules gather a little, neighbors follow, and the regions that agree grow larger and larger. When they are as large as the wavelength of light, you can see them. The clear fluid becomes milky.

It also tells you which theories must fail. Van der Waals gave each molecule an *average* neighborhood. That is a good idea when everyone decides alone. It is a bad one when whole districts vote together.

## What happens at the end of the boiling line?

Seal a liquid with its vapor in a strong glass tube and warm it. The liquid expands, and the vapor becomes denser. The line between them grows faint. At one temperature it is gone. There was no boiling. Two phases have become one.

Thomas Andrews studied this with carbon dioxide and gave the critical point its name. James Thomson of Belfast drew the consequence in 1871. The boundary between liquid and gas ["comes to an end at a point of pressure and temperature"](https://www.nature.com/articles/005106a0.pdf). In the same article he proposed one continuous curve through both states, including a part where the fluid is unstable. Van der Waals soon supplied the equation for it.

Just before the line vanishes, the clear fluid turns milky. Shine light through it and it looks white from the side and brown in front. It is one pure substance. Where does the milk come from?

## Molecules that agree over long distances

We have the tool. In an [open system](matter-crossing-a-boundary.html) the number of molecules fluctuates, and

$$
\frac{\overline{(\Delta N)^2}}{\overline N}=\rho k_BT\,\kappa_T .
$$

At the critical point the [pressure curve is flat](from-crowding-and-attraction-to-an-equation-of-state.html). A small push changes the volume greatly, so $\kappa_T\to\infty$. Then the fluctuations must also grow without limit. Dense and dilute regions appear at all sizes. When they become as large as the wavelength of light, they scatter it. The fluid turns white like a cloud. Marian Smoluchowski [gave this explanation in 1908, and Einstein worked out the brightness in 1910](https://en.wikipedia.org/wiki/Critical_opalescence).

The [pair distribution](what-a-liquid-looks-like.html) says the same. The integral of $g(r)-1$ measures fluctuations. It can diverge only if molecules influence each other far beyond the range of their forces. Each one speaks only to its neighbors. But near the critical point the message is passed on, and on. The distance over which it survives is the **correlation length** $\xi$.

{{experiment:at-every-scale}}

Set the temperature to the critical one and step back. The picture still looks like itself. Lakes contain islands that contain lakes. There is no typical size.

## Where our theories go wrong

Van der Waals replaced the neighbors of a molecule by their average. This is a good trade when each molecule feels many neighbors, or when all neighborhoods are alike. Near the critical point they are not. One molecule sits in a dense region and another in a thin one, and the average describes neither.

There is a test. Every theory of this kind predicts that the densities approach each other as a square root:

$$
\frac{\rho_{\rm liq}-\rho_{\rm vap}}{2\rho_c}\propto\left(1-\frac{T}{T_c}\right)^{\beta},\qquad\beta=\tfrac12 .
$$

Peng–Robinson and SAFT predict $\tfrac12$ too. Better molecules do not help, because the square root comes only from the smoothness of the free energy.

<details class="scientific-extension">
<summary>Mathematics: why every smooth theory gives one half</summary>

Let $m$ be the distance in density from the critical point. A smooth, symmetric free energy near $m=0$ is $f=\tfrac{A}{2}(T-T_c)m^2+\tfrac{B}{4}m^4$. Higher powers are smaller. Its minimum obeys $A(T-T_c)m+Bm^3=0$. Below $T_c$

$$
m=\sqrt{\frac{A(T_c-T)}{B}} .
$$

The numbers $A$ and $B$ depend on the molecule, and the exponent does not. The argument fails only if the free energy is *not* smooth at the critical point. Fluctuations of all sizes make it so.

</details>

{{experiment:one-curve-for-many-fluids}}

The measurements disagree with one half. For xenon, carbon dioxide, and sulfur hexafluoride careful work close to the critical point gave [exponents from $0.321$ to $0.328$](https://aip.brightspotcdn.com/PTO.v30.i12.42_1.online.pdf). The three molecules have little in common. Yet they agree with each other, and with a lattice of sites that are either filled or empty.

## Why do different substances agree?

Look at the lattice from farther and farther away. At each step replace a block of sites by its majority. Below $T_c$ the picture becomes more uniform with each step. Above $T_c$ it becomes more random. Exactly at $T_c$ nothing changes.

Now start with another fluid. Its details, such as the shape of the molecules and the depth of the attraction, live at small distances. Each step back erases some of them. After many steps all fluids look the same. What survives is only this: space has three dimensions, and the density is one number that can be high or low.

This is **universality**. Kenneth Wilson turned the idea of stepping back into a method of calculation in 1971, called the renormalization group. The [Nobel announcement](https://nobelprize.org/prizes/physics/1982/press-release) describes it as dividing one hard problem into a sequence of simpler ones. It gives $0.326$ for fluids. The same number holds for the separation of two liquids and for some magnets.

*No other prediction in this book needs so little knowledge about the molecule.* All other chapters taught us to look at molecular details. Here we learn when to forget them.

## Worked example: when may I use an ordinary equation?

A process runs with carbon dioxide at $305\,\mathrm K$ near $74\,\mathrm{bar}$. The critical point is $304.13\,\mathrm K$ and $73.8\,\mathrm{bar}$. Can Peng–Robinson be trusted?

1. **Reason.** The distance is $(305-304.13)/304.13=0.003$. This is inside the region where fluctuations rule.
2. **What fails.** Densities, heat capacities, and compressibilities there change violently. A cubic equation smooths them.
3. **How large is the error in the gap?** Fit a square root to the reference point at $1$ percent below $T_c$ and use it at $0.3$ percent. The table gives $0.394\sqrt{0.3}=0.216$. The reference value is $0.259$, so the gap is $17$ percent too small.
4. **Decide.** Use a [reference equation](https://doi.org/10.1063/1.555991) made for this fluid, or move away. A plant would avoid this point anyway, because a tenth of a kelvin changes the density.
5. **Use it.** At a safe distance *above* the critical point the high compressibility becomes a tool. A small change in pressure turns carbon dioxide from a good solvent into a poor one. The solute drops out, and the gas can be used again.

## What to watch for

- **Slow as well as large.** Big fluctuations take long to fade. An experiment near the critical point needs patience and very uniform temperature.
- **Gravity.** The fluid is so soft that its own weight compresses it. A tube a few centimeters high has a density gradient.
- **Where averages are fine.** A few percent away from the critical point the theories of the earlier parts work as before.

## Looking back

We began with units that had two levels. We counted arrangements and found entropy. We let units share energy and found temperature. Then we removed one simplification at a time. Atoms got a box, a name, rotation, neighbors, tails, sticky spots, and partners. The questions stayed the same.

- What does a molecule gain in energy, and what does it lose in room?
- Which quantities are held, and which are free to adjust?
- What does the average hide?

If you can ask these three questions about a new material, a new process, or a new climate, you can begin to reason about it before you know any formula.

One promise remains open. We said that details fade when you look from far away, but we did not calculate it. The next article steps back from a fluid, again and again, and finds an exponent that way.

## Right for the wrong reason?

**You see:** the density gap closes as $(T_c-T)^{0.35}$ over the range that you measured.

**A rival:** the exponent is $1/2$, as average theories say, and you were too far from the critical point.

The fit also depends on the value of $T_c$, which you do not know exactly. A small error in $T_c$ changes the exponent. So plot the *local* slope, and see how it changes as you come closer. If the average theory were right, the slope would rise toward $0.5$. In real fluids it goes to about $0.33$. A power law over a short range is never proof of an exponent.

## Test your intuition

Answer each question in words before opening the reply.

**Can a gas be turned into a liquid without ever crossing a boundary between them?**

<details><summary>Compare your reasoning</summary>

Yes. Compress it above the critical temperature, cool it at high pressure, and then lower the pressure. At no moment do two phases coexist. Liquid and gas differ in degree, not in kind.

</details>

**Is there a critical point between a liquid and a crystal?**

<details><summary>Compare your reasoning</summary>

None is known. A crystal has a regular order that a liquid lacks. A symmetry is either there or not, and it cannot fade in gradually along a path around a critical point.

</details>

**Two fluids have different $T_c$ and different molecules, but the same exponent. Does this follow from the law of corresponding states?**

<details><summary>Compare your reasoning</summary>

Corresponding states says that whole curves agree after scaling with $T_c$ and $\rho_c$, and it holds only roughly. Universality claims less and is exact: only the exponent agrees, for fluids of any shape.

</details>

**Why does a lattice in two dimensions have a critical temperature $43$ percent lower than the average-neighbor theory predicts, and in three dimensions only about $25$ percent lower?**

<details><summary>Compare your reasoning</summary>

With more neighbors, the average describes each neighborhood better. In four or more dimensions the average-neighbor exponents even become exact.

</details>
