<!-- When a crack fills and empties | Use the layer calculation to see a vapor condense too early, a liquid evaporate too early, and a crack that remembers its past. -->
**Play first.** The air is dry enough that no drop can form. The vapor has $85\%$ of the pressure at which it would condense. What is inside a crack that is six molecules wide? Write down a guess. Then [fill and empty the crack](../lab/edges-and-pores.html#a-crack-that-fills-and-empties). You will find two answers, and both are right.

## In plain words

Think of a narrow hallway with a warm stove along each wall. Outside it is too cold to sit down. In the hallway every seat is close to a stove, so people stay. In a wide hall only the seats at the walls are warm, and the middle stays empty.

A crack works in the same way. The walls attract molecules, and in a narrow crack all of them are near a wall. So the crack can fill with liquid while the vapor outside is still too thin to condense. This is **capillary condensation**.

Let us estimate it. Take a wall that pulls as strongly as a neighbor in the liquid, and a crack that is six layers wide.

- Follow one row of six molecules from wall to wall. The row touches two walls. At each wall the last molecule misses half a bond, because a neighbor is gone, but the wall offers it a full one. That is half a bond gained at each end, [as we counted before](calculate-the-edge-of-a-liquid.html#will-a-drop-spread). Together: **one bond gained**.
- Outside, vapor is stable. Each molecule that becomes liquid pays a small penalty. With six molecules in the row, each can afford **one sixth of a bond**.
- In a crack of twelve layers, each could afford only one twelfth.

**The gain sits at the walls, and the cost is spread over the width. So a narrow crack fills first.** Now turn the walls around. Let them be waxy, so that touching the liquid is a loss. Then the liquid leaves a narrow crack although it is stable outside. That is **capillary evaporation**. It is the same story with the sign reversed.

## From one row to an equation

Fill a crack of width $H$ with liquid. Compare it with the same crack full of vapor. Two things change, per area of wall.

**The walls.** Two surfaces change from solid–vapor to solid–liquid. The gain is $2(\gamma_{sv}-\gamma_{sl})$. By [Young's equation](calculate-the-edge-of-a-liquid.html#will-a-drop-spread) this equals $2\gamma\cos\theta$.

**The inside.** Let the vapor outside have a pressure $P$ below the saturation value $P_0$. A molecule in the vapor then has a chemical potential that is lower by $k_BT\ln(P_0/P)$. This is what each molecule loses when it joins the liquid. The crack holds $H/v$ molecules per area, where $v$ is the volume of one molecule in the liquid. The loss is $(H/v)\,k_BT\ln(P_0/P)$.

When gain and loss are equal, the empty and the full crack cost the same:

$$
\boxed{\ln\frac{P}{P_0}=-\frac{2\gamma\cos\theta\;v}{H\,k_BT}} .
$$

This is the **Kelvin equation** for a crack. You have met it for [a small drop](interfaces-and-nucleation.html#pressure-inside-a-small-drop). Look at the sign of $\cos\theta$:

| Wall | $\cos\theta$ | The crack prefers liquid |
|---|---|---|
| Loves the liquid | positive | already *below* saturation: condensation |
| No preference | zero | exactly at saturation |
| Waxy | negative | only *above* saturation: evaporation |

**Try the numbers from the hallway.** One bond gained, six molecules, and $k_BT=1.125$ bonds, which is $0.75\,T_c$. The crack should fill at $P/P_0=e^{-1/(6\times1.125)}=0.86$.

## Now calculate it, layer by layer

The Kelvin equation treats the liquid in the crack as a piece of a large pool with two thin skins. For a crack of six molecules this is bold. The [layer calculation](calculate-the-edge-of-a-liquid.html#one-rule-for-every-layer) does not need skins. Take six layers. The first and the last feel a wall. Apply the rule until nothing changes.

One thing is new. You must decide where to start: from an empty crack or from a full one.

{{experiment:a-crack-that-fills-and-empties}}

Start with the vapor at $P/P_0=0.85$ and look at both pictures. Then move the pressure slowly from left to right and back.

**First the walls get wet.** At low pressure only the two layers at the walls hold molecules.

**Then the middle fills at once.** Between two neighboring pressures the crack jumps from mostly empty to full. This is a real [phase transition](why-a-fluid-splits-in-two.html), moved by the walls.

**Compare with the Kelvin equation.** Here is the pressure at which the empty and the full crack cost the same, for $w=1$ and $T=0.75\,T_c$:

| Width (layers) | Kelvin equation | Layer calculation |
|---:|---:|---:|
| $3$ | $0.87$ | $0.76$ |
| $6$ | $0.93$ | $0.89$ |
| $12$ | $0.96$ | $0.95$ |
| $16$ | $0.97$ | $0.97$ |

For a wide crack the two agree. For a narrow one the calculation fills earlier. Why? In the narrow crack one layer on each wall is already nearly full before the jump. The empty space is only four layers wide, not six. Put $4$ in place of $6$ in the Kelvin equation and you get $0.90$, close to the $0.89$ of the calculation. The simple formula was not wrong. It was given the wrong width.

## A crack that remembers

At $P/P_0=0.85$ the crack is $20\%$ full if you come from below, and $85\%$ full if you come from above. The curve makes a loop. This is called **hysteresis**.

| Six layers, $w=1$, $0.75\,T_c$ | $P/P_0$ |
|---|---:|
| Filling: the jump | $0.97$ |
| Empty and full cost the same | $0.89$ |
| Emptying: the jump | $0.77$ |

Which one is the truth? The state with the lower cost is the stable one. The other is *metastable*. It sits in a small valley, next to a deeper one, with a hill between them. To fill, the vapor must first make a bridge of liquid from wall to wall. To empty, the liquid must first make a bubble. Both are costly at the start, just like [the first droplet in clean air](interfaces-and-nucleation.html#why-clouds-need-dust).

Our calculation walks only downhill. So it follows each valley to its very end, where the valley disappears.

**What does a real pore do?** It depends on its ends. A real pore is open. The liquid at the open end already has a surface, so it needs no bubble. It simply retreats from the end. For nitrogen in regular silica pores, [emptying follows the pressure of equal cost, and filling is delayed almost to the end of its valley](https://ftp.rush.edu/users/molebio/Bob_Eisenberg/CV%20on%20moleobio-Bob_Eisenberg/__Fragments%20and%20Ideas/Bubbles/Bubbles%20References/Neimark%20adsorption%20hysteresis%20in%20nanopores.pdf). So if you want to know the size of a pore from such a loop, use the emptying branch in this case.

## A crack that throws the liquid out

Set the pull of the walls to $0.2$ bonds. Now the walls are waxy, with a contact angle far above $90^\circ$. Raise the pressure to saturation and beyond. The crack stays dry, although outside a liquid is stable.

| Six layers, $w=0.2$, $0.75\,T_c$ | $P/P_0$ |
|---|---:|
| Filling: the jump | $1.28$ |
| Empty and full cost the same | $1.08$ |
| Emptying: the jump | $0.98$ |

Compare these numbers with a wall of $0.8$ bonds. They are the mirror image: $1/0.78$, $1/0.93$, and $1/1.02$. For this model, evaporation from a waxy crack *is* condensation, with molecules and empty places exchanged.

**How can a vapor have more than its saturation pressure?** It cannot, for long. In this region the fluid outside is a liquid under pressure. For a liquid, $P/P_0$ in our formula stands for $e^{\Delta\mu/k_BT}$, and pressure raises $\mu$ by $v\,\Delta P$. The Kelvin equation then becomes very simple:

$$
\boxed{\Delta P=\frac{2\gamma\,|\cos\theta|}{H}} .
$$

This is the pressure needed to push a liquid into a waxy crack. For a round pore of radius $r$, replace $H$ by $r$.

**People use this every day.** A rain jacket holds water back with pores that water does not want to enter. In a *mercury porosimeter*, mercury is pushed into a rock or a catalyst. Mercury wets almost nothing, so each step of pressure opens the next smaller pores, and the volume that disappears tells how many there are.

## Warm the crack

Raise the temperature. The loop becomes narrower. Then it vanishes, although the liquid outside is still well below its critical temperature. The crack now fills smoothly.

**Count neighbors to see why.** Take a crack of a single layer between walls without preference. A place has only *four* neighbors in place of six. With fewer neighbors, attraction gives in to motion at a lower temperature: at four sixths of $T_c$. A wider crack comes closer to the bulk:

| Width (layers) | Highest temperature with a jump, for $w=0.5$ |
|---:|---:|
| $1$ | $0.67\,T_c$ |
| $3$ | $0.90\,T_c$ |
| $6$ | $0.97\,T_c$ |

<details class="scientific-extension"><summary>Mathematics: the critical temperature of a crack</summary>

At its critical point the crack is about to separate, starting from half-filled layers. Write $x_i=\tfrac12+\delta_i$ with small $\delta_i$. The slope of the rule at one half is $1/(4k_BT)$, so

$$
4k_BT\,\delta_i=\varepsilon\,(4\delta_i+\delta_{i-1}+\delta_{i+1}),
$$

with $\delta=0$ beyond the walls. The solution that grows first is a half wave, $\delta_i\propto\sin\dfrac{\pi i}{n+1}$, for $n$ layers. It gives

$$
4k_BT=\varepsilon\Bigl(4+2\cos\frac{\pi}{n+1}\Bigr),\qquad\frac{T}{T_c}=\frac{2+\cos\bigl(\pi/(n+1)\bigr)}{3}.
$$

For $n=1$ the cosine is zero and the result is $2/3$. For many layers it approaches one.

</details>

Real pores do the same. For nitrogen at $77\,\mathrm K$ the loop [disappears in silica pores narrower than about $4\,\mathrm{nm}$](https://ftp.rush.edu/users/molebio/Bob_Eisenberg/CV%20on%20moleobio-Bob_Eisenberg/__Fragments%20and%20Ideas/Bubbles/Bubbles%20References/Neimark%20adsorption%20hysteresis%20in%20nanopores.pdf). In such pores the hills are so low that the fluid crosses them by itself.

## Worked example: pushing water into a waxy crack

Water touches a crack of $20\,\mathrm{nm}$ between two walls of a fluoropolymer. The contact angle is $110^\circ$ and the surface tension $72\,\mathrm{mN/m}$. Will the water enter?

1. **Guess.** The angle is above $90^\circ$, so water does not enter by itself. The gap is very small, so the pressure should be large.
2. **Calculate.** $\Delta P=2(0.072)(0.342)/(20\times10^{-9})=2.5\times10^6\,\mathrm{Pa}$, or $25\,\mathrm{bar}$.
3. **Picture it.** This is the pressure under $250\,\mathrm m$ of water.
4. **Translate to the language of the experiment.** One molecule of water has $v=0.030\,\mathrm{nm^3}$. At room temperature $v\,\Delta P/k_BT=0.018$, so $P/P_0=1.018$. A tiny step beyond saturation in the experiment is a large pressure in the laboratory.
5. **Judge.** The crack is about seventy water molecules wide. The table above shows that the simple equation is good at such a width. For a gap of $1\,\mathrm{nm}$ you should not trust it.

## What to watch for

- **The width that counts** is the space left between the layers that are already bound to the walls.
- **Real pores have many sizes.** Each size jumps at its own pressure, so a sponge of many pores fills smoothly. Pores are also connected. A wide cavity behind a narrow neck must wait until the neck is empty, and this makes a loop of another kind.
- **A grid is a sketch.** Our layers cannot show how molecules pack in a crack that fits, for example, two and a half of them. The [advanced version](condensation-in-a-pore.html) lets molecules sit anywhere and gives numbers for nitrogen and methane.

## Right for the wrong reason?

**You see:** a powder takes up water vapor at $60\%$ humidity. You conclude that its pores fill by capillary condensation, and from the Kelvin equation you calculate their size.

**A rival:** the powder contains a little salt. Salt pulls water from the air and dissolves in it. There may be no pores at all.

**A test that decides:** look for memory. Dry the powder slowly and see whether water leaves at a lower humidity than it entered. Then try another vapor that does not dissolve salt, such as nitrogen when cold. Pores of the same size must explain both. Salt cannot explain the second. But take care: a salt crystal also shows a loop with water, because it dissolves and crystallizes at different humidities. So the loop alone does not decide. The second vapor does.

## Test your intuition

Answer each question in words before opening the reply.

**Wet sand makes a castle. Dry sand does not, and neither does sand under water. Why?**

<details><summary>Compare your reasoning</summary>

In damp sand, small bridges of water sit where grains touch. Their surfaces are hollow, so the water in them is under a lower pressure than the air, and it pulls the grains together. Dry sand has no bridges. Under water there is no surface between water and air, so there is nothing that pulls.

</details>

**Two waxy plates are pushed together under water. At a small distance they suddenly snap together. What could have happened?**

<details><summary>Compare your reasoning</summary>

The gap became so narrow that vapor costs less than liquid. The water leaves, and only vapor remains between the plates. The water outside keeps its pressure and pushes the plates together. In experiments, gases dissolved in the water can also form the bubble, so one must check for them.

</details>

**A crack is filled at $P/P_0=0.80$ when you arrive. Can you tell whether the pressure was higher or lower before?**

<details><summary>Compare your reasoning</summary>

For the crack in the table, yes. At $0.80$ a crack that came from below would still be nearly empty, since it fills only at $0.97$. So the pressure must have been above $0.97$ at some time. The crack has stored a piece of its history. If you wait long enough, a rare fluctuation will erase the memory.

</details>
