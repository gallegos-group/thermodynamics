<!-- Hard spheres, the skeleton of liquids | Find how much pressure crowding alone creates, repair the van der Waals room, and see order appear without attraction. -->
**Play first.** Fill a box with hard balls that never attract. How full can it be before nothing moves: a quarter, a half, three quarters? Write down your number. Then [raise the filled fraction](../lab/liquid-state.html#hard-spheres-under-pressure) and see how the pressure answers.

## In plain words

Pour oranges into a box until it is full. They are hard, round, and do not stick to each other. How much of the box is orange, and how much is air?

If you stack them carefully, as on a market stand, the oranges fill 74% of the space. If you just pour them, about 64%. So even a full box is one third empty, and yet not one more orange goes in. **Room that you cannot use is no room.**

This is why crowding is so powerful. Calculate how the pressure of moving spheres exceeds the ideal-gas value. In a thin gas each sphere denies the others four times its own volume. So if spheres fill 10% of the space, you expect a factor of $1+4\times0.10=1.4$. The true factor is 1.5, which is close.

Now try 44%, about as dense as liquid argon. The simple rule says $1+4\times0.44=2.8$. The truth is almost 9. The spheres stand in each other's way, and those stand in the way of others. In a crowd, one plus one is much more than two. This article finds a formula for the crowd.

## Why throw the attraction away?

We just saw that packing shapes a dense liquid. There is a simple reason. A molecule deep in a liquid is pulled by neighbors on every side, and the pulls nearly cancel. The pushes do not. They are short and sudden, and they decide who can be where. As David Chandler put it, [repulsive forces "are found to determine the structure of dense liquids"](https://arxiv.org/pdf/1609.04837).

So take the simplest molecule that pushes: a sphere of diameter $\sigma$ that cannot be penetrated and does nothing else. All allowed arrangements have the same energy, namely zero. Temperature only sets the speed of the spheres. Everything that happens in this fluid is entropy.

Use the filled fraction as the measure of density:

$$
\eta=\frac{\pi}{6}\rho\sigma^3 .
$$

## How much pressure does crowding add?

Hard spheres push only at contact. The pressure integral of the previous article then needs $g(r)$ at a single distance:

$$
\boxed{\mathcal Z=\frac{P}{\rho k_BT}=1+4\eta\,g(\sigma)}.
$$

The term $4\eta$ counts collisions in a thin gas. The factor $g(\sigma)$ says how much more often spheres touch because of the crowd. For a thin gas $g(\sigma)=1$ and we recover the [second virial coefficient](pairs-and-the-virial-expansion.html#read-b-as-a-volume) of hard spheres.

**What did van der Waals assume?** That each sphere removes a fixed volume, four times its own. This gives $1/(1-4\eta)$, which says that the fluid jams at $\eta=\tfrac14$. Try it with coins on a table. When coins are close, their forbidden regions overlap and are counted twice. Spheres share their forbidden space, so there is more room than van der Waals thought. Oranges in a careful pile fill $74$ percent of space. Balls poured into a box fill about $64$ percent.

## An equation from a pattern

The virial series can be continued. Its first terms are known exactly, and the later ones come from large calculations:

$$
\mathcal Z=1+4\eta+10\eta^2+18.36\eta^3+28.22\eta^4+39.8\eta^5+\dots
$$

In 1969 Norman Carnahan and Kenneth Starling noticed that these numbers are close to the integers $4,10,18,28,40$. The integers follow a rule: the coefficient of $\eta^k$ is $k^2+3k$. Assume that the rule continues forever, and add all the terms:

$$
\boxed{\mathcal Z=\frac{1+\eta+\eta^2-\eta^3}{(1-\eta)^3}}.
$$

This is the Carnahan–Starling equation. A guess about a pattern of integers became one of the most used results in liquid theory, because it agrees closely with computer simulations up to the density where the fluid freezes.

<details class="scientific-extension">
<summary>Mathematics: adding the series and finding the free energy</summary>

Use two sums from the geometric series:

$$
\sum_{k\ge1}k\,\eta^k=\frac{\eta}{(1-\eta)^2},\qquad
\sum_{k\ge1}k^2\eta^k=\frac{\eta(1+\eta)}{(1-\eta)^3}.
$$

Then $\mathcal Z-1=\dfrac{\eta(1+\eta)+3\eta(1-\eta)}{(1-\eta)^3}=\dfrac{4\eta-2\eta^2}{(1-\eta)^3}$, which rearranges to the boxed equation. Comparing with $1+4\eta g(\sigma)$ gives $g(\sigma)=\dfrac{1-\eta/2}{(1-\eta)^3}$.

The residual free energy follows from $\eta\,\dfrac{\partial}{\partial\eta}\dfrac{A^{\rm res}}{Nk_BT}=\mathcal Z-1$. Integrate from zero density:

$$
\frac{A^{\rm res}}{Nk_BT}=\int_0^\eta\frac{4-2x}{(1-x)^3}\,dx=\frac{\eta(4-3\eta)}{(1-\eta)^2}.
$$

Since the energy does not change, this is minus the entropy that crowding takes away, in units of $k_B$ per sphere.

</details>

{{experiment:hard-spheres-under-pressure}}

## Worked example: what holds liquid argon together?

Suppose the attraction between argon atoms vanished at $85\,\mathrm K$ and you had to hold the liquid at its density with a piston. How much pressure would you need?

1. **Reason.** You would replace the inward pull of the attraction. The liquid at $1\,\mathrm{bar}$ is as crowded as a hard-sphere fluid, so its spheres push outward strongly.
2. **Estimate.** At $0.0213$ atoms per cubic ångström an ideal gas would have $250\,\mathrm{bar}$. Crowding multiplies this several times.
3. **Calculate.** With $\sigma=3.4\,\text{Å}$ the filled fraction is $\eta=0.44$. Carnahan–Starling gives $\mathcal Z\approx8.7$, so $P\approx2200\,\mathrm{bar}$.
4. **Test the meaning.** The real pressure is about $1\,\mathrm{bar}$. Attraction supplies the other two thousand bars. A quiet cup of liquid is a balance between two enormous effects. This is why liquids are hard to compress, and why a small error in either effect gives a poor liquid density.

## Order without attraction

Raise the density past $\eta=0.494$ and something surprising happens. The fluid freezes. The spheres have no attraction, so no energy is gained. They crystallize because of entropy.

**How can an ordered crystal have more entropy?** Think about moving through a packed room. In a random crowd people are stuck in awkward gaps. If everyone stands in rows, each person has a little room to move. The crystal gives up the choice of overall arrangement and gains freedom for every sphere. Above $\eta\approx0.5$ this trade wins.

The effect was found in early computer simulations and later seen in the laboratory. Peter Pusey and William van Megen prepared tiny plastic spheres in a liquid. As the concentration rose, the suspensions went [from fluid to fluid with crystals to fully crystalline](https://www.nature.com/articles/320340a0.pdf), much as hard spheres should. Real liquids freeze at a similar crowding. Our liquid argon at $\eta\approx0.44$ is close to its freezing point of $84\,\mathrm K$.

## What this skeleton cannot do

A hard-sphere fluid never splits into liquid and vapor. Its pressure always rises with density. Splitting needs attraction. The next step puts it back without destroying what we have gained.

## Right for the wrong reason?

**You see:** hard spheres become a crystal when they are squeezed enough.

**A rival:** the spheres must attract each other a little.

It is a natural thought, since ordered things look as if they had been pulled into place. In a computer there is no attraction unless you program it, and the crystal still forms. Order gives each sphere more room to rattle, and this gain is larger than the loss of random places. Where you expect a force, look for entropy first.

## Test your intuition

Answer each question in words before opening the reply.

**You heat a hard-sphere fluid at constant volume. What happens to its structure?**

<details><summary>Compare your reasoning</summary>

Nothing. All allowed arrangements have the same energy, so temperature does not favor any of them. The pressure rises in proportion to $T$ because the spheres move faster.

</details>

**Why is $1/(1-4\eta)$ right at low density and wrong at high density?**

<details><summary>Compare your reasoning</summary>

At low density the forbidden regions of different spheres do not overlap, and counting them one by one is correct. In a crowd they overlap, so the count exceeds the true forbidden volume.

</details>

**Shaking a jar of marbles can make them more orderly. Is this a violation of the second law?**

<details><summary>Compare your reasoning</summary>

No. For hard objects at high density, the ordered arrangement leaves more free room for each object. Total entropy can rise while the visible pattern becomes more regular. Gravity also helps by favoring dense packing.

</details>
