<!-- Chains in a narrow place | Bring the chains of SAFT to a wall. Learn why they first avoid it, why a crowd changes their mind, and why oil fills a pore before gas does. -->
**What to bring.** [Molecules that are chains](molecules-that-are-chains.html), [assembling SAFT](assembling-saft.html), [crowds against a wall](crowds-against-a-wall.html), and [condensation in a pore](condensation-in-a-pore.html).

## Two roads that should meet

You have built two theories. [SAFT](assembling-saft.html) knows that molecules are chains, but it only describes a uniform fluid. The [density functional](condensation-in-a-pore.html#put-the-pieces-together) knows walls and pores, but its molecules are single balls. Oil in rock, a lubricant between two gears, and a polymer film on glass need both.

Before we join them, make a guess.

**Fill a box with short chains of hard beads. Nothing attracts anything. Will you find more beads next to the wall than in the middle, or fewer?** For [single beads](crowds-against-a-wall.html) the answer was more. Does tying them together change it?

{{experiment:chains-at-a-wall}}

In a thin fluid the chains avoid the wall. In a crowded one they press against it. Two effects compete. Can we say more than that?

## In plain words

Hold a pencil in the middle of a room. You can point it in any direction. Now put one end against a wall. Half of the directions are gone, because the pencil would have to go through the wall.

A molecule of two beads has the same trouble. When one bead touches the wall, only half of its positions are allowed. **So you find it there half as often.** Nothing repels it. It has just fewer ways to be there. A longer chain loses more, and stays away more strongly.

But this is the story of a chain that is alone. Fill the room with chains, and each of them is pushed from all sides, except from the side of the wall. Now the crowd presses them against it, as it does with single beads.

So the answer to the question above is "it depends". Few chains avoid the wall, and many chains crowd against it. In between, the two effects balance, and you could believe that the wall does nothing at all. The next section finds the exact rule behind this.

## The wall counts molecules

There is an exact statement, and we already have it. The [density at a hard wall equals the pressure](crowds-against-a-wall.html#the-wall-feels-the-pressure) divided by $k_BT$. The wall is hit by beads, so this is the density of *beads*:

$$
\rho_{\rm beads}(\text{wall})=\frac{P}{k_BT}.
$$

In a very thin fluid the pressure counts independent movers, and these are the *chains*. With $m$ beads per chain, $P/k_BT=\rho_{\rm beads}/m$. Therefore

$$
\boxed{\frac{\rho_{\rm beads}(\text{wall})}{\rho_{\rm beads}(\text{far away})}\longrightarrow\frac1m\quad\text{(thin fluid)}} .
$$

No property of the chain except $m$ appears. Stiff or flexible, straight or bent, the wall finds $1/m$ of the usual beads.

**Can you see it?** Take a pair of beads. Put one bead at the wall. Its partner can sit in any direction, but half of the directions point into the wall. Half of the arrangements are lost, so the density is one half. For longer chains the loss is larger, because every bead of the chain must stay on the same side.

In a crowd the pressure rises above the ideal value, and with it the density at the wall. For four beads the two effects balance when $18$ percent of the space is filled. For eight beads it takes $20$ percent. The chain loses shapes at the wall, but it leaves more room to all the others.

**Which part of a chain touches the wall?** Look at the dashed curve. The ends come closer than the rest. An end has one neighbor to place, and a bead in the middle has two.

## Join the two theories

Write the free energy as a sum again. One new part comes from SAFT, and one old part must be done more carefully:

$$
\boxed{F[\rho]=\underbrace{F_{\rm ideal\ chains}}_{\text{all shapes}}+\underbrace{F_{\rm hard}}_{\text{crowding}}+\underbrace{F_{\rm chain}}_{\text{bonds in a crowd}}+\underbrace{F_{\rm attraction}}_{\text{neighbors}}} .
$$

**Bonds in a crowd.** In the uniform fluid each bond contributed [$-k_BT\ln g(\sigma)$](molecules-that-are-chains.html#the-price-of-a-bond-in-a-crowd). The contact value depends on the filled share $\eta$. Near a wall we do not use the density at a point, which can be enormous for an instant. We use the averages over a bead's neighborhood that [fundamental measure theory](crowds-against-a-wall.html#from-rods-to-spheres) gives us anyway. Yang-Xin Yu and Jianzhong Wu [built such a functional in 2002](https://data.zhenzhi.com/details/1/899479960) for chains of hard spheres. Sandeep Tripathi and Walter Chapman, one of the authors of SAFT, [proposed another in 2005](https://ouci.dntb.gov.ua/works/452dqMDl), which grew into a method called interfacial SAFT.

**All shapes.** A chain in a field is a [walk](coacervates-in-a-pore.html#build-the-functional). At each step the walker goes one bead length in a random direction, and each place has a Boltzmann weight. Count all walks from both ends and multiply. You have met this for the coacervate, on a lattice. Now the beads move freely.

<details class="scientific-extension">
<summary>Mathematics: the equations that your browser solves</summary>

Let $\lambda(z)$ be the total work, in $k_BT$, of placing one bead at height $z$: the wall plus the change of the excess free energy, $\lambda=V+\delta F_{\rm ex}/\delta\rho$. A bond of length $\sigma$ in a random direction changes the height by anything between $-\sigma$ and $\sigma$ with equal probability. So the weight of all chain parts with $n$ beads that end at $z$ obeys

$$
G_1(z)=1,\qquad G_{n+1}(z)=\frac1{2\sigma}\int_{z-\sigma}^{z+\sigma}e^{-\lambda(z')}G_n(z')\,\mathrm dz' .
$$

The density of beads is

$$
\rho(z)=e^{\mu}\,e^{-\lambda(z)}\sum_{n=1}^{m}G_n(z)\,G_{m+1-n}(z).
$$

But $\lambda$ depends on $\rho$. Guess a field, find the density, calculate a new field, and repeat until nothing changes. For $m=1$ this is the theory of the [previous article](condensation-in-a-pore.html).

</details>

## Is it any good?

Nothing in this functional was adjusted to chains at walls, so a comparison is a real test. The gold points in the experiment are molecular simulations of exactly the same chains, made for this book. For chains of four beads at three densities, and of eight beads at one, the theory deviates by $2$ percent on average and by $9$ percent at worst. The largest errors are right at the wall for eight beads and in the first dip of the crowded fluid.

That is remarkable for a theory in which each bond does not know about the others. It has also a known weakness: it lets distant beads of the *same* chain overlap when the fluid is thin.

## Now add attraction and close the walls

Give the beads the attraction of methane and put them between carbon planes, as we did with [nitrogen](condensation-in-a-pore.html#what-the-pore-does). Compare chains of different length at the same distance from their own critical temperature, $T=0.7\,T_c$. The pressure is given as a share of the saturation pressure of the same fluid.

**Predict.** Which one fills the pore first, single beads or long chains?

{{experiment:chains-fill-a-pore}}

The full pore becomes the better state at these values of $P/P_0$:

| Beads per chain | Slit of $3\,\mathrm{nm}$ | $4\,\mathrm{nm}$ | $5\,\mathrm{nm}$ | Kelvin equation, $3\,\mathrm{nm}$ |
|---:|---:|---:|---:|---:|
| $1$ | $0.39$ | $0.58$ | $0.69$ | $0.79$ |
| $2$ | $0.30$ | $0.51$ | $0.64$ | $0.76$ |
| $4$ | $0.20$ | $0.41$ | $0.56$ | $0.71$ |
| $8$ | $0.09$ | $0.28$ | $0.44$ | $0.63$ |

Long chains fill the pore earlier, in every width. For the last column we calculated the surface tension with the same functional.

**Why?** The vapor counts chains, and the liquid holds beads. When a chain moves into the liquid of the pore, it gains the comfort of all its $m$ beads and gives up the freedom of one molecule. We have now met this sentence three times: for the [vapor pressure of long molecules](molecules-that-are-chains.html#what-does-a-chain-lose), at the bare wall, and in the pore. *A chain is many for the energy and one for the entropy.*

The Kelvin equation contains a part of this. In $\ln(P/P_0)=-2\gamma v/(wk_BT)$ the volume $v$ belongs to a whole *molecule*, so it grows with the chain. The direction is right, but the predicted differences are much too small.

**In absolute numbers** the effect is far larger. At the same temperature, $k_BT=\varepsilon$, the saturation pressure of pairs is $150$ times lower than that of single beads, and that of chains of four is two million times lower. When a mixture of light and heavy hydrocarbons reaches a rock with narrow pores, the heavy ones should condense there first, even if the mixture outside is still a gas.

## Right for the wrong reason?

**You see:** long chains fill a pore at a smaller share of their saturation pressure. The Kelvin equation predicts this order.

**A rival:** the order has little to do with curved surfaces. The *wall* pulls on every bead, so it holds a longer chain more firmly.

Both stories predict the same order. Which experiment separates them? Weaken the wall. The Kelvin equation does not contain its pull at all. Compare single beads and chains of four in the slit of $3\,\mathrm{nm}$:

| | Single beads fill at | Chains of four fill at | Difference in $\ln P$ |
|---|---:|---:|---:|
| Walls like graphite | $0.39$ | $0.20$ | $0.68$ |
| Walls at $60$ percent | $0.52$ | $0.33$ | $0.45$ |
| Kelvin equation | $0.79$ | $0.71$ | $0.11$ |

The difference shrinks with the pull of the wall, and it is far above Kelvin's value. So in this narrow slit the rival carries most of the weight. Kelvin predicted the right order for a reason that is true but minor here. In wider pores the two stories come closer, since the pull of a wall reaches only a few beads.

Real explanations often end like this. Ask *how much* each cause contributes, and not only which one is true.

## Does it happen?

Yes. In silica with pores $3.5\,\mathrm{nm}$ wide, methane loses the difference between vapor and liquid at [$185.4\,\mathrm K$ and $24.5\,\mathrm{bar}$](https://www.osti.gov/pages/servlets/purl/1865671). In the open the critical point is at $190.6\,\mathrm K$ and $46.0\,\mathrm{bar}$. Propane has been studied in silica with [pores of $6$, $8$, and $10\,\mathrm{nm}$](https://pubs.rsc.org/en/content/articlehtml/2024/cp/d3cp04378a) from $-27$ to $20\,^\circ\mathrm C$. The authors described its condensation with a version of SAFT and Laplace's law for curved surfaces.

Such numbers matter for gas in shale, where much of the space is a few nanometers wide. They also matter for drying a coating, for storing fuel, and for the oil film that keeps two pieces of metal apart.

## Worked example: a pair at a wall, by hand

A very thin gas of pairs, two beads joined at the distance $\sigma$, is near a hard wall. How does the density of beads change with the distance $z$ from the closest approach?

1. **Reason.** A bead at $z\geq\sigma$ has all directions for its partner. A bead at $z<\sigma$ has fewer.
2. **Count.** All height differences between $-\sigma$ and $\sigma$ are equally likely. The partner needs a height of at least zero, so differences from $-z$ to $\sigma$ are allowed.
3. **Result.** $\rho(z)/\rho=(z+\sigma)/(2\sigma)$ for $z<\sigma$, and $1$ beyond.
4. **Test.** At $z=0$ this is $\tfrac12=1/m$, as the wall theorem demands.
5. **Use it.** The missing beads per area are $\rho\int_0^\sigma\big(1-\tfrac{z+\sigma}{2\sigma}\big)\mathrm dz=\rho\sigma/4$. Two walls brought close together share this loss, and the gas outside pushes them toward each other. This is the [depletion force](crowds-against-a-wall.html#a-force-that-swings) again, now caused by shapes.

## What this picture leaves out

- **Stiffness.** Real molecules resist bending. A stiff chain can lie flat on a wall, which gains energy without losing many shapes.
- **Average attraction.** As before, neighbors are not allowed to crowd around each other because they attract. The model puts the critical temperature of single beads at $1.42\,\varepsilon/k_B$, and simulations of such beads find about $1.3$.
- **Fluctuations.** Close to the critical point of the pore the average fails, for the reason we met in [stepping back](what-stays-the-same-when-you-step-back.html).
- **Real walls.** Rock is rough, and its pores have many widths and chemistries. Water competes for them.

## Where to go from here

- Give the ends of the chain [sticky spots](sticky-spots-and-association.html). They can bind to a wall, and you have a model for a lubricant additive or an adhesive.
- Mix short and long chains. Which ones sit at the wall? Does the answer change with the density?
- Charge the beads, and you are back at the [coacervate in a pore](coacervates-in-a-pore.html), without a lattice.

## Test your intuition

Answer each question in words before opening the reply.

**A thin solution of long polymers is next to a hard wall. A second wall comes close. Do the walls attract or repel each other?**

<details><summary>Compare your reasoning</summary>

They attract. The chains leave the narrow gap because they would lose shapes there. Then the solution presses on the walls only from outside. Colloids in polymer solutions gather for this reason.

</details>

**In a thin fluid the wall finds $1/m$ of the usual beads. Does this hold for a stiff rod of $m$ beads?**

<details><summary>Compare your reasoning</summary>

Yes. The argument used only the pressure and the number of independent molecules. But the *profile* is different. The rod is disturbed up to its full length from the wall.

</details>

**A pore is filled with single beads. You add a trace of long chains that attract the wall equally strongly per bead. What happens?**

<details><summary>Compare your reasoning</summary>

The chains push single beads from the wall. One chain that lies down replaces many beads and gives freedom back to all of them, while it loses the freedom of only one molecule. This is how polymers stay on surfaces although each bead is held weakly.

</details>

**The theory agrees with simulations of hard chains within a few percent. Does this show that it describes hexane in rock?**

<details><summary>Compare your reasoning</summary>

No. It shows that the mathematics treats this model well. Whether hexane is a string of tangent beads and rock a smooth plane is a separate question. Only measurements can answer it.

</details>
