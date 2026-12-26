<!-- The edge of a liquid and the birth of a droplet | Look at the few molecular layers where one phase ends, and find out why clouds need dust. -->
**Play first.** Moist air holds three times more water than it should. So it must rain at once, or not? Guess how long you would wait for the first droplet in perfectly clean air. Then [raise the supersaturation slowly](../lab/beyond-averages.html#birth-of-a-droplet) and watch for the moment when everything changes.

## In plain words

Build a cube from 1000 small blocks, ten along each edge. How many blocks can you see from outside? Remove the outer layer, and $8\times8\times8=512$ are left. So 488 of the 1000 were at the surface. That is almost half.

Now use a million blocks, a hundred along each edge. Only 6% are at the surface. **A small thing is mostly surface.**

For molecules, a place at the surface is a bad place, because neighbors are missing on one side. In a drop of rain hardly anybody has to live there. In a droplet of a few dozen molecules nearly everybody does. Such a droplet is unhappy, and it evaporates, even in air so moist that a large drop would grow.

Do you see the problem? Every large drop was once a small one. **To be allowed to grow, a droplet must first survive an age at which it should not exist.** It can wait for a lucky accident, which may take longer than the age of the universe. Or it can cheat, and begin on a grain of dust. Nearly all clouds cheat.

## Why is a droplet round?

A water strider stands on a pond. A needle can float. Water behaves as if it had a skin. There is no skin, only molecules that miss some neighbors.

A molecule inside the liquid is surrounded by attraction. One at the surface has given up part of it. To create more surface, molecules must be brought from the inside to the edge, and that costs work. The work per area is the **surface tension** $\gamma$. A droplet is round because a sphere has the smallest surface for its volume.

**Estimate it from a boiling point.** To evaporate a molecule, all its bonds must be broken, at a cost $\Delta h_{\rm vap}/N_A$. On a simple cubic lattice a molecule has six neighbors and misses one at the surface. So the energy is about one sixth of this per molecule, spread over the area $v^{2/3}$ of one molecule.

| Liquid | Estimate (mN/m) | Measured (mN/m) |
|---|---:|---:|
| Argon, $87\,\mathrm K$ | $14$ | $13$ |
| Water, $298\,\mathrm K$ | $130$ | $72$ |

One sixth is a crude guess, so the close agreement for argon is partly luck. Water does better than expected at keeping its surface cheap: molecules at the edge turn so that they keep most of their hydrogen bonds.

## How thick is the edge?

The density cannot jump from liquid to vapor at a line. Molecules move, and the edge is blurred. How wide? Two wishes compete:

- **Keep it thin.** In between, the density is neither liquid nor vapor. The [free energy](why-a-fluid-splits-in-two.html) there lies above the common tangent.
- **Keep it smooth.** A steep change leaves molecules on the dense side without neighbors.

Write the cost as a sum over the whole profile:

$$
\gamma=\int\left[\Delta f(\rho)+\frac{\kappa}{2}\left(\frac{d\rho}{dz}\right)^2\right]dz .
$$

The first term is the height above the common tangent. The second punishes steep changes, and $\kappa$ measures how far attraction reaches. The best profile balances them at each point, and the result is

$$
\boxed{\gamma=\int_{\rho_{\rm vap}}^{\rho_{\rm liq}}\sqrt{2\kappa\,\Delta f(\rho)}\;d\rho}.
$$

**The barrier in the free energy, which we never saw in the bulk, sets the surface tension.** Van der Waals did this [in 1893](https://arxiv.org/pdf/0704.3738). John Cahn and John Hilliard extended it to mixtures in 1958.

<details class="scientific-extension">
<summary>Mathematics: from pair attraction to κ</summary>

The attraction energy is $\tfrac12\iint\rho(\mathbf r)\rho(\mathbf r')u\,d\mathbf r\,d\mathbf r'$. Expand $\rho(\mathbf r')$ around $\mathbf r$. The constant term gives $-a\rho^2$ as before. The first correction, after an integration by parts, gives

$$
\kappa=-\frac16\int s^2u(s)\,d\mathbf s .
$$

For $u=-C/s^6$ outside a diameter $\sigma$, both integrals are easy and $\kappa=a\sigma^2$. So the van der Waals $a$ and $b$ predict a surface tension without any new parameter.

To find the best profile, note that the problem has the form of a ball rolling on a hill, with position as time. "Energy" is conserved, so $\tfrac{\kappa}{2}(d\rho/dz)^2=\Delta f$. Insert this in the integral.

</details>

{{experiment:the-edge-of-a-liquid}}

For argon at $85\,\mathrm K$ the van der Waals fluid gives $6\,\mathrm{mN/m}$, and measurements give $13$. That is no surprise. We know that this equation makes a poor liquid. The trends are right: the edge is a few molecules thick when the liquid is cold. It broadens on heating, and the tension vanishes at the critical point.

**The modern version.** Here the free energy depends on the whole *function* $\rho(z)$, not on one number. Such an expression is called a functional, and the method is **density functional theory** of liquids. Replace our simple terms by hard spheres, chains, and bonds, as in [SAFT](assembling-saft.html), and the same idea describes liquids in pores, at electrodes, and around proteins. Minimize the total and the structure comes out. Even the layers near a wall appear. The [next article](calculate-the-edge-of-a-liquid.html) lets you do such a calculation yourself, with a pencil and a spreadsheet.

## Pressure inside a small drop

Surface tension squeezes a droplet. Let the radius grow by $dr$. The volume work $\Delta P\,4\pi r^2dr$ must pay for the new surface $\gamma\,8\pi r\,dr$:

$$
\boxed{\Delta P=\frac{2\gamma}{r}}.
$$

A water drop of $1\,\mathrm{\mu m}$ has an extra pressure of $1.4\,\mathrm{bar}$, and one of $10\,\mathrm{nm}$ has $144$.

Pressure raises the chemical potential of the liquid by $v\,\Delta P$. The molecules are less comfortable, so more of them escape. The vapor pressure over a small drop is higher than over a pond:

$$
\ln\frac{P(r)}{P^{\rm sat}}=\frac{2\gamma v}{r\,k_BT}.
$$

This is the Kelvin equation. In a cloud, small droplets evaporate while large ones grow. In a crystallizer the same happens to crystals. The rich get richer, because their surface is flatter.

## Why clouds need dust

Now cool moist air until its pressure exceeds the equilibrium value by a factor $S$. The vapor *should* condense. But the first droplet must be small, and small droplets evaporate. How can anything begin?

Add up the cost of a droplet of radius $r$. Its surface costs, and its volume pays:

$$
\Delta G(r)=4\pi r^2\gamma-\frac{4\pi r^3}{3v}\,k_BT\ln S .
$$

At first the surface wins and the cost rises. Later the volume wins. At the top of the hill

$$
\boxed{r^*=\frac{2\gamma v}{k_BT\ln S},\qquad\Delta G^*=\frac{4\pi}{3}\,\gamma\,r^{*2}}.
$$

A droplet smaller than $r^*$ almost always evaporates, and a larger one grows. The vapor must wait for a rare fluctuation that carries it over the top. We [know the chance](matter-crossing-a-boundary.html) of such a fluctuation: $e^{-\Delta G^*/(k_BT)}$.

{{experiment:birth-of-a-droplet}}

Move $S$ slowly. Nothing happens for a long time, and then, within a small step, fog appears at once. The rate changes by many powers of ten because the barrier sits in an exponent.

**A speck of dust** offers a surface that is already there. Water only has to cover it, and the hill becomes low. Real clouds form at a supersaturation of a percent or less, always on particles. The boiling stones in a laboratory flask do the same job for bubbles.

## Worked example: a cloud in a bottle

In 1894 Charles Wilson spent some weeks at the observatory on Ben Nevis in Scotland. The colored rings around shadows on the mist ["made me wish to imitate them in the laboratory"](https://encyclopedia.com/people/science-and-technology/physics-biographies/charles-thomson-rees-wilson). He expanded moist air suddenly in a glass vessel. With all dust removed, a dense cloud appeared only when the volume grew by a factor of $1.38$. Can we explain this number?

1. **Reason.** Sudden expansion cools the gas. Colder water needs much less vapor for equilibrium, so $S$ rises steeply.
2. **Cooling.** From $293\,\mathrm K$, $T_2=293\times1.38^{-0.4}=258\,\mathrm K$.
3. **Supersaturation.** The partial pressure of water falls by $1.38^{1.4}=1.57$. Its equilibrium pressure falls by a factor of $13$. So $S\approx8.5$. Wilson's own value was about eight.
4. **Barrier.** With $\gamma=78\,\mathrm{mN/m}$ the critical droplet has a radius of $0.6\,\mathrm{nm}$ and contains about $32$ molecules. The barrier is $34\,k_BT$.
5. **Rate.** With an attempt rate of $10^{25}$ per cubic centimeter and second, about $10^{10}$ droplets appear per cubic centimeter each second. That is a dense fog.
6. **A weaker expansion.** At $1.25$ we find $S\approx4.2$ and a rate of $10^{-3}$. No fog. Yet Wilson saw a few drops there. They formed on *ions*, whose charge attracts water and lowers the hill.
7. **Judge.** A model with a sharp surface and the tension of a pond describes a cluster of $32$ molecules. It should not work so well, and for other liquids it can be wrong by many powers of ten.

The drops on ions became Wilson's great discovery. A fast particle leaves a trail of ions, and in his chamber the trail turns into a line of fog. With it physicists saw the paths of single particles for the first time. He [shared the Nobel Prize of 1927](https://nobelprize.org/prizes/physics/1927/wilson/lecture).

## What to watch for

- **Freezing too.** Very clean water in small drops can be cooled to [about $230\,\mathrm K$](https://pmc.ncbi.nlm.nih.gov/articles/PMC7828621) before ice forms.
- **Surface active molecules.** Soap prefers the edge, lowers $\gamma$, and makes foams possible. Agnes Pockels measured this at home in Germany with a trough of her own design. Lord Rayleigh [sent her letter to *Nature*, which printed it in 1891](https://www.sciencehistory.org/stories/distillations-pod/agnes-pockels-and-the-kitchen-sink-myth/). Laboratories still use such troughs.
- **Tension is a free energy.** It includes entropy, falls on heating, and is not simply the energy of missing bonds.

## Right for the wrong reason?

**You see:** water in a clean bottle cools well below zero and stays liquid.

**A rival:** it contains something dissolved that lowers the freezing point.

Drop in a tiny crystal of ice. Water with an equilibrium freezing point below that temperature would melt the crystal. Supercooled water freezes around it at once, and warms up to zero. The first is a matter of balance, and the second is a matter of a barrier.

## Test your intuition

Answer each question in words before opening the reply.

**Two soap bubbles of different size are connected by a tube. What happens?**

<details><summary>Compare your reasoning</summary>

The small one has the higher pressure and empties into the large one. The two do not become equal. Compare the small droplets in a cloud.

</details>

**Why is it dangerous to heat very clean water in a smooth cup in a microwave oven?**

<details><summary>Compare your reasoning</summary>

Without scratches or dust, bubbles face a high barrier. The water can pass its boiling point without boiling. A spoon or a grain of sugar provides the surface, and much vapor forms at once.

</details>

**Doubling $\ln S$ changes the barrier by which factor?**

<details><summary>Compare your reasoning</summary>

By one quarter. The critical radius halves, and the barrier contains its square. If the barrier was $80\,k_BT$, the rate grows by $e^{60}$, about $10^{26}$.

</details>

**A detergent lowers the surface tension of water by one half. What does this do to the barrier for droplets at the same $S$?**

<details><summary>Compare your reasoning</summary>

The barrier contains $\gamma^3$, because $r^*$ contains $\gamma$ as well. It falls to one eighth.

</details>
