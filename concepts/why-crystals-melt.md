<!-- Why crystals melt | Two falling lines decide when a solid gives up its order, why ice melts under pressure, and why even hard spheres freeze. -->
**Play first.** Ice at $-5\,^\circ\mathrm C$ is safely frozen. Now press on it. How hard must you press before it melts, without any warming? And what happens if you press on solid argon instead? [Press here](../lab/freezing-and-dissolving.html#crystal-or-liquid) before you read why.

## In plain words

In a crystal every molecule has an address. In a liquid it has none. The crystal offers strong bonds, and the liquid offers freedom. Which one is the better place to be?

Put a price on both. The crystal is cheaper by the energy of its bonds. The liquid earns a discount for its freedom, and the discount is worth more when it is warmer. Suppose the bonds are worth 6010 joules for a mole of water, and the freedom is worth 22 joules for each kelvin of temperature. Then the two offers are equal at 6010 ÷ 22 = 273 kelvin. You have just calculated the melting point of ice.

**A solid melts at the temperature where its lost bonds are paid for by the freedom gained.** That is all. The rest of this article asks where the two numbers come from, and how you can shift the balance.

## Two falling lines

So far this part of the book compared a liquid with its vapor. Both are disordered, and one can be turned into the other without crossing a border, by walking around the critical point. A crystal is different. It has an order that a fluid does not have. You cannot be a little bit crystalline. So we need a separate price for the crystal.

At constant pressure the chemical potential falls when the temperature rises, and its slope is the entropy: $(\partial\mu/\partial T)_P=-s$. The liquid has more entropy, so its line falls faster. Somewhere the lines cross.

Near the crossing we can treat the heat of melting $\Delta h$ and the entropy of melting $\Delta s$ as constants. The difference between the prices is

$$
\mu_{\rm liquid}-\mu_{\rm crystal}=\Delta h-T\Delta s .
$$

At the melting point $T_m$ it is zero, so $\Delta s=\Delta h/T_m$. Put this back:

$$
\boxed{\mu_{\rm liquid}-\mu_{\rm crystal}=\Delta h\left(1-\frac{T}{T_m}\right)}
$$

This small formula will do a lot of work in the next part of the book. It says how much a molecule prefers the crystal when the temperature is below $T_m$. For ice at $-20\,^\circ\mathrm C$ it is $440\,\mathrm{J/mol}$. This is only a fifth of $RT$. A molecule hardly notices it. A piece of ice contains a great many molecules, and together they do notice.

{{experiment:crystal-or-liquid}}

## How much freedom is set free?

Divide the entropy of melting by $R$. You get a pure number, and it counts something. If $\Delta s/R=2.65$, then each molecule has on average $e^{2.65}=14$ times as many states in the liquid as in the crystal.

| Substance | $T_m$ (K) | $\Delta h$ (kJ/mol) | $\Delta s/R$ |
|---|---:|---:|---:|
| Argon | $83.8$ | $1.18$ | $1.7$ |
| Cyclohexane | $279.6$ | $2.68$ | $1.2$ |
| Water | $273.15$ | $6.01$ | $2.6$ |
| Naphthalene | $353.2$ | $19.01$ | $6.5$ |
| Glycerol | $291$ | $18.28$ | $7.6$ |

Argon is a ball. When it melts it only gains the freedom to wander. This is worth less than $2R$.

Naphthalene is a flat plate. In the crystal the plates are stacked and cannot turn. In the liquid they wander *and* tumble, and the entropy is almost four times as large.

Now look at cyclohexane. It is much larger than argon, and still its entropy of melting is smaller. Something must be wrong with our story. Or perhaps with our picture of the crystal? Cyclohexane is nearly round. At $186\,\mathrm K$, far below its melting point, the crystal changes into another one in which the molecules [already rotate](https://webbook.nist.gov/cgi/cbook.cgi?ID=C110827&Mask=4). That earlier step paid out $4.3R$, almost four times as much as the melting. When the crystal finally melts, there is little left to gain. Such a **plastic crystal** is soft and waxy.

So the entropy of melting tells you about the *crystal* as much as about the liquid. Look for a small value, and you may have found molecules that spin in their places.

## Press on it

Melting can also be moved by pressure. The [Clapeyron equation](why-a-fluid-splits-in-two.html) needs only that the two prices stay equal, so it holds here too:

$$
\frac{dP}{dT}=\frac{\Delta s}{\Delta v}.
$$

Argon takes more room when it melts, as nearly everything does. The crystal is the smaller house. Pressure favors it, and the melting point rises by $1\,\mathrm K$ for each $4\,\mathrm{MPa}$.

Ice is strange. Its molecules hold each other in an open network with large holes. When the network breaks, the molecules fall into the holes, and the liquid is *denser*. Here $\Delta v=-1.63\,\mathrm{cm^3/mol}$, and the slope is

$$
\frac{dP}{dT}=\frac{22.0\,\mathrm{J/(mol\,K)}}{-1.63\times10^{-6}\,\mathrm{m^3/mol}}=-13.5\,\mathrm{MPa/K}.
$$

You need 135 atmospheres to lower the melting point by one degree.

**Does this explain skating?** It is a favorite story. In 1886 John Joly calculated that a skate could press with 466 atmospheres. Our slope turns this into $-3.5\,^\circ\mathrm C$, exactly what he found. But people ski at $-30\,^\circ\mathrm C$. Friction, and a thin liquid-like layer that ice has on its surface even without pressure, [do most of the work](https://physicstoday.aip.org/features/why-is-ice-slippery). The Clapeyron equation is right, and the story is still wrong. You need a number to see that.

## A liquid that forgets to freeze

Clouds are full of liquid water below $0\,^\circ\mathrm C$. Aircraft fly into it, and [it freezes on the wings](https://aircrafticing.grc.nasa.gov/1_1_2_2.html). Very clean droplets can stay liquid almost down to $-40\,^\circ\mathrm C$. Why do they not freeze at zero, when the crystal is the cheaper place?

The price tells you where the molecules would like to be. It does not tell you how they get there. The first crystal is tiny, and nearly all its molecules sit on its surface, where they have the wrong neighbors. This surface costs energy. Just below the melting point the gain for each molecule is almost nothing, and only a large crystal can pay for its surface. A large crystal does not appear by accident. It is the same difficulty that [a small drop has in a cloud](interfaces-and-nucleation.html). A speck of dust or a crystal of ice helps, because it offers a ready-made surface.

Does it also happen in the other direction? Almost never. Crystals rarely superheat. Their surface is where melting begins, and every crystal brings its own.

## Balls that freeze without bonds

We said that the crystal has the bonds and the liquid has the freedom. Now take the bonds away. Imagine hard balls that do not attract each other at all. There is no energy to gain. Surely they will never form a crystal?

In 1957 computer simulations [suggested that they do](https://arxiv.org/pdf/0908.1663). Fill a box to 49.4% with hard balls. If you add more, a part of them arranges itself in a crystal that is 54.5% full. Later the same was seen with tiny plastic spheres in a liquid.

How can order win when only freedom counts? Think of a crowded parking lot. If everybody parks at random, nobody can move. Paint lines, and everybody gets a place with a little room on each side. The spheres in the crystal give up the freedom to be anywhere. In return each one gets more room to rattle. Above a certain crowding the second kind of freedom is larger. **The crystal has more entropy than the fluid.** You do not have to give up "nature seeks the largest number of states". You have to give up "a crystal looks ordered, so it must have little entropy".

This also explains why simple liquids freeze at almost the same crowding. The repulsion decides when, and the attraction mostly decides at which temperature that crowding is reached.

## Worked example: melting ice in the cold

A tank holds ice at $-10\,^\circ\mathrm C$. How much pressure melts it?

**Reason first.** Melting gives a smaller volume, so pressure helps. It must be large, because $13.5\,\mathrm{MPa}$ buys only one kelvin.

**Calculate.** $10\,\mathrm K\times13.5\,\mathrm{MPa/K}=135\,\mathrm{MPa}$, or 1350 bar. This is more than the pressure at the bottom of the deepest ocean trench.

**Judge.** The [reference equation for real ice](https://webbook.nist.gov/chemistry/fluid/) gives $110\,\mathrm{MPa}$. We are 23% too high. At $-2\,^\circ\mathrm C$ the straight line gives $27$ and the reference gives $26$. So the slope at the beginning is right, but the true line bends. Water is easier to compress than ice, so under pressure its advantage in volume grows. We assumed it to be constant.

At about $-22\,^\circ\mathrm C$ the trick ends. There the pressure is so high that the ice changes into [another crystal](https://en.wikipedia.org/wiki/Phases_of_ice), which is denser than water. From then on pressure favors the solid, as in other substances.

## What to watch for

- **A price is not a speed.** Below $T_m$ the liquid would like to freeze. It may wait for years.
- **The constants are not constant.** Far below the melting point the liquid has lost some of its extra entropy, and our boxed formula gives too large a preference for the crystal.
- **Several crystals may exist.** Each has its own line. The lowest one wins, if it finds a way to begin.

## What we have, and what is missing

We can compare a pure crystal with its own pure liquid. But the liquids of the chemical engineer are mixtures. What happens to the crossing when the liquid is offered company, and the crystal is not? [The next part](choosing-what-to-hold-fixed.html) begins with mixtures. When it reaches solids, [the boxed formula returns](how-crystals-dissolve.html) and tells you how much of a crystal dissolves, without a word about the solvent.

## Right for the wrong reason?

**You see:** ice is slippery, and pressure melts ice.

**Your explanation:** the skate melts the ice by its pressure.

**A rival:** the surface of ice carries a mobile layer, and friction adds heat.

**What would decide?** Change the temperature. Pressure from a skate helps only down to a few degrees below zero, so the first explanation predicts that skating ends at about $-4\,^\circ\mathrm C$. Then change the load: a light child should not be able to skate at all. Then stop moving: pressure works at rest, and friction does not. Each test needs only a cold day and a thermometer.

## Test your intuition

**A substance has a low heat of melting. Must it melt at a low temperature?**

<details><summary>Compare your reasoning</summary>

No. The melting point is the *ratio* $\Delta h/\Delta s$. A round molecule that already rotates in its crystal has a small heat and a small entropy of melting. Its melting point can be high. Cyclohexane needs only $2.7\,\mathrm{kJ/mol}$ and melts at $6\,^\circ\mathrm C$. Its chain-like relative hexane has about the same mass and melts near $-95\,^\circ\mathrm C$, because the flexible chain gains so much when it is set free.

</details>

**A lake freezes from the top. What would happen if ice were like argon?**

<details><summary>Compare your reasoning</summary>

Solid argon is denser than its liquid and sinks. Ice of that kind would collect at the bottom, far from the summer sun, and it would no longer protect the water below from the cold air. It would also melt less easily at depth, since pressure would favor it.

</details>

**You shake a jar of marbles, and they settle into a regular pattern. Has their entropy fallen?**

<details><summary>Compare your reasoning</summary>

The pattern of the average positions has become regular, but this is not the entropy. Ask how much room each marble has to move. In a crowded jar it can be more in the pattern than in the mess. Shaken marbles also lose energy and feel gravity, so they are not an equilibrium system, and the comparison has limits.

</details>
