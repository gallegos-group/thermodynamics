<!-- What does one more molecule cost? | Let visitors knock at a simulated liquid, turn their welcome into a chemical potential, and find the boiling line without a single bubble. -->
**Play first.** Put a visitor at a random place in a crowded liquid. How often is there room? [Run a dense liquid](../lab/simulate-a-liquid.html#your-own-liquid) and read the line about visitors who would like to stay. Guess first: one in ten, one in a hundred, or one in a thousand?

## In plain words

A new guest arrives at a party and looks in through the door. If the room is empty, there is much space and nobody to talk to. If it is pleasantly full, there is somebody nice near almost every free spot. If it is packed, there is no spot.

How welcome is the guest? You do not have to let anybody in. **Just ask many visitors to look, and average how much they would like the place they see.**

Molecules do the same with their energy. A visitor who lands between neighbors at a good distance would gain energy. One who lands on top of somebody would pay a huge price. The average welcome tells you what one more molecule costs, and that is the chemical potential $\mu$.

Why do we want it? A liquid boils when a molecule finds the vapor and the liquid equally attractive. If we know the price in both, we can predict boiling, and we never have to boil anything.

## A visitor who is never let in

The [price of one more molecule](matter-crossing-a-boundary.html) is the change of the free energy when $N$ becomes $N+1$ at fixed temperature and volume:

$$
\mu=F(N+1)-F(N)=-k_BT\ln\frac{Z_{N+1}}{Z_N}.
$$

We cannot calculate a partition function. But a *ratio* of two of them was good enough before. Try it again.

$Z_{N+1}$ contains the arrangements of $N$ molecules and one visitor. Let $\Delta U$ be the energy between the visitor and all the others. The weight of an arrangement splits into two factors:

$$
e^{-U_{N+1}/k_BT}=e^{-U_N/k_BT}\;e^{-\Delta U/k_BT}.
$$

The first factor is exactly how often our simulation of $N$ molecules visits that arrangement. So the ratio is the average of the second factor, over the walk and over all places for the visitor. The rest is the ideal gas:

$$
\boxed{\mu=\mu_{\rm ideal}(\rho,T)-k_BT\ln\big\langle e^{-\Delta U/k_BT}\big\rangle}.
$$

Benjamin Widom found this in 1963. The visitor is a ghost. It feels the others, and they do not feel it.

**Check the ends.** In a thin gas $\Delta U$ is nearly always zero. The average is one, and $\mu$ is ideal. For hard spheres $e^{-\Delta U/k_BT}$ is one where there is room and zero where there is none. So the average is simply the *chance to find a hole*, and $\mu$ is the price of finding one. This is what every term for crowding in this book tried to estimate.

<details class="scientific-extension"><summary>Mathematics: where the ideal part comes from</summary>

For identical molecules $Z_N=\dfrac{1}{N!\,\Lambda^{3N}}\displaystyle\int e^{-U_N/k_BT}\,d\mathbf r^N$. Divide the expression for $N+1$ by the one for $N$. The factorials leave $1/(N+1)$ and the wavelengths leave $1/\Lambda^3$. The integral over the position of the visitor is $V$ times an average over the box. Together

$$
\frac{Z_{N+1}}{Z_N}=\frac{V}{(N+1)\Lambda^3}\big\langle e^{-\Delta U/k_BT}\big\rangle .
$$

With $\rho=N/V$ and a large $N$, the first factor gives $\mu_{\rm ideal}=k_BT\ln(\rho\Lambda^3)$. In the experiments we leave out the constant $k_BT\ln(\Lambda^3/\sigma^3)$. It is the same in both phases at one temperature.

</details>

## Few visitors decide

At $k_BT=\varepsilon$ and the density of a boiling liquid, only about one visitor in a hundred finds a place that it would like to keep. In a colder and denser liquid it is one in three hundred. All the others see a molecule in the way and add nothing.

So the average rests on a few lucky ones. If you send too few, you may miss them, and the price looks too high. That is why the points in the experiment scatter at high density, although the pressure is already steady.

In a crystal, a visitor finds no hole at all. The method that is so simple in a gas breaks down where it is needed most. People then let the visitor in little by little, first as a ghost, then as a faint shadow, and at last as a full molecule.

## Find the boiling line without a bubble

A vapor and a liquid live side by side when three things agree: the temperature, the pressure, and the price of a molecule. The [same conditions](why-a-fluid-splits-in-two.html) gave us the common tangent.

So simulate a vapor in one box and a liquid in another. They never meet. For each box write down the pressure and the price. Then search for the pair that agrees in both.

{{experiment:where-two-phases-agree}}

**Why is this better than watching a drop form?** With a hundred molecules, most of a drop is surface, and the surface [costs energy](interfaces-and-nucleation.html). A small drop needs a higher pressure than a flat liquid. Two boxes without any surface avoid the problem.

How good is the result? Others have simulated the same molecules with [another method and much longer runs](https://mmlapps.nist.gov/srs/LJ_PURE/sattmmc.htm).

| $k_BT/\varepsilon$ | Vapor density, ours | Published | Liquid density, ours | Published | Pressure, ours | Published |
|---:|---:|---:|---:|---:|---:|---:|
| $0.9$ | $0.0136$ | $0.0145$ | $0.751$ | $0.753$ | $0.0112$ | $0.0118$ |
| $1.0$ | $0.0293$ | $0.0296$ | $0.702$ | $0.701$ | $0.0248$ | $0.0250$ |
| $1.1$ | $0.0539$ | $0.0551$ | $0.644$ | $0.641$ | $0.0454$ | $0.0460$ |
| $1.2$ | $0.106$ | $0.100$ | $0.581$ | $0.563$ | $0.0800$ | $0.0772$ |

The middle rows agree within about two percent. The first row suffers from too few lucky visitors in the cold liquid. The last row is close to the critical point, where our box of $216$ molecules is too small.

## Worked example: boil argon without argon

Take the Lennard-Jones constants that people have long used for argon, $\varepsilon/k_B=119.8\,\mathrm K$ and $\sigma=3.405\,\text{Å}$. At what pressure does argon boil at $119.8\,\mathrm K$?

1. **Reason.** This temperature is $k_BT=\varepsilon$, so the second row of the table applies.
2. **Convert.** The unit of pressure is $\varepsilon/\sigma^3=419\,\mathrm{bar}$. So $P=0.0248\times419=10.4\,\mathrm{bar}$.
3. **Compare.** Argon boils at $12.0\,\mathrm{bar}$ at this temperature. The density of the liquid is off by one percent.
4. **Judge.** The pressure is $14$ percent too low. Is our simulation bad? No. The published one gives $10.5\,\mathrm{bar}$ for the same molecules. The *molecules* are not quite argon. They hold on to each other a little too strongly.

No boiling argon was used, only the energy of two molecules. The [workbook](../workbooks/boil-argon-without-argon.html) continues from here to the heat of boiling.

## Three judges for one theory

You can now test an equation of state in a new way. Give the theory the *same* molecules as the simulation, with no fitted constant.

At $k_BT=2\varepsilon$ and $\rho\sigma^3=0.3$ the pressure is:

| | $P\sigma^3/\varepsilon$ | What it assumes |
|---|---:|---|
| Ideal gas | $0.60$ | nobody notices anybody |
| Van der Waals | $1.11$ | crude crowding, an even fog of attraction |
| [Better spheres](hard-spheres-the-skeleton-of-liquids.html), same fog | $0.68$ | good crowding, an even fog |
| Simulation | $0.49$ | only the energy of a pair |
| Argon | $0.50$ | nothing |

Read it from the top. Repairing the crowding removes most of the error of van der Waals. What remains, $0.68$ against $0.49$, is the fog. Molecules in a gas of medium density are not spread evenly. They gather where the attraction is best, as the [second correction](attraction-as-a-perturbation.html) said they would. **The simulation tells you which part of a theory to repair.** Argon alone could only tell you that something is wrong.

## What to watch for

- **Precision.** Two curves that cross at a small angle must both be known well. A mistake of $0.05\,\varepsilon$ in the price changes the vapor pressure by five percent.
- **Near the critical point** the two phases become alike, and large regions fluctuate together. A small box cuts them off, and the result depends on its size.
- **Large molecules** never find a hole. For chains one builds the visitor bead by bead.
- **There is a faster road.** Since 1987 many people let two boxes exchange molecules and volume by themselves until both conditions hold. It is called the Gibbs ensemble method.

## What we have, and what is missing

Dice give the pressure, Newton gives the time, and a ghost gives the price. With these three you can boil a liquid that exists only in your computer, and you can use it as a judge between a theory and a measurement.

One thing never happened in our boxes: the molecules did not form a crystal. [Why should they](why-crystals-melt.html)? That is the last question of this part. All of this was also for one kind of molecule, and the [part after it](choosing-what-to-hold-fixed.html) mixes them. Whenever a theory there makes a promise, you know now how somebody could check it.

## Right for the wrong reason?

**You see:** the pressures of two simulated boxes agree within their error bars.

**Your explanation:** they are in equilibrium with each other.

**A rival:** equal pressure means only that a wall between them would not move. Molecules may still want to cross.

**What would decide?** Compare the prices. In the experiment, set both pressures equal, with a vapor that is a little too thick, and read the note. Mechanical balance and chemical balance are two different questions.

## Test your intuition

**You double the attraction between the visitor and the others, but not among the others. What does the average then tell you?**

<details><summary>Compare your reasoning</summary>

The price of a *different* molecule in the same liquid. This is a prediction of solubility: how much does a stranger like this solvent? With strangers that are few, it gives [Henry's constant](dilute-solutions.html).

</details>

**Two hard-sphere fluids have the same density. In one, all spheres are a little larger. Which one charges the higher price?**

<details><summary>Compare your reasoning</summary>

The one with larger spheres. The holes are fewer and the visitor is larger. Both make the chance to find room smaller, and $\mu$ rises although nobody attracts or repels at a distance.

</details>

**A simulation of a cold liquid used $1000$ visitors, and none of them found a hole. What is $\mu$?**

<details><summary>Compare your reasoning</summary>

You do not know. The formula would say infinity, and that is not a result. You only learned that the welcome is smaller than about one in a thousand. Send more visitors, or use a method that lets them in step by step.

</details>
