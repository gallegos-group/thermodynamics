<!-- The liquid that never arrived | A glass is a liquid that ran out of time. Cool one yourself, and see how waiting changes what it becomes. -->
**Play first.** Water has a freezing point. Does a glass have one too? Cool a syrup slowly, and then a million times faster. [Watch when it gets stuck](../lab/freezing-and-dissolving.html#cool-it-faster).

## In plain words

Think of a large dance floor where everybody looks for a better partner. While the music is quick, people change places all the time. Now the music slows down. Everybody moves less, and each change needs that several neighbors step aside together. At some moment the lights go out. Whoever stands somewhere stays there.

Nobody chose this arrangement. It is not a good one, and it is not the best one. It is the last one before the time ran out.

**That is a glass.** It has the disorder of a liquid and the stiffness of a solid. If you had given it more time, you would have a different glass.

## Two clocks

Molecules in a liquid need a certain time $\tau$ to rearrange. For water at room temperature this is about a picosecond. For glycerol at the same temperature it is some nanoseconds. Now cool glycerol. If it does not [find the way to a crystal](why-crystals-melt.html), it stays liquid and becomes slower. And it does so with an incredible speed. From $291$ to $190\,\mathrm K$ the time grows from $6$ nanoseconds to $100$ seconds, more than ten powers of ten. A [review with many such curves](https://ar5iv.labs.arxiv.org/html/cond-mat/0508648) calls it one of the deepest puzzles of condensed matter.

You bring the second clock yourself. It is the time you wait. If you cool by one kelvin per minute, the molecules have about a minute to adapt to each kelvin. As long as $\tau$ is much shorter, they follow. Once it is much longer, they cannot.

$$
\boxed{\tau(T_g)\approx\text{the time you allow}}
$$

This defines the **glass transition** $T_g$. No energy, no order, and no crystal appears in it. Only two clocks.

By agreement one often uses $\tau=100$ seconds. For glycerol this gives $T_g\approx190\,\mathrm K$. A geologist who can wait for a million years would find a lower one.

{{experiment:cool-it-faster}}

## How much does time buy?

The experiment uses an equation that is common for liquids of this kind,

$$
\log_{10}\tau=-14+\frac{917}{T-132.7},
$$

with constants chosen to come close to glycerol. It then lets the structure follow the temperature with the delay $\tau$. Look at the table.

| Cooling rate | Stuck near |
|---|---:|
| $1\,\mathrm K$ in 10 days ($10^{-6}\,\mathrm{K/s}$) | $178\,\mathrm K$ |
| $1\,\mathrm K$ in 100 seconds | $189\,\mathrm K$ |
| $1\,\mathrm K$ in 1 second | $196\,\mathrm K$ |
| $10^4\,\mathrm K$ in 1 second | $218\,\mathrm K$ |

You change the rate by ten powers of ten, and $T_g$ moves by only 40 kelvin. That is why a table can list one $T_g$ and be nearly right, and why people long believed in a real transition. The time depends so steeply on temperature that every patience ends at nearly the same place.

**What can become a glass?** Everything, if you are fast enough to pass by the crystal. Metals are difficult, because their round atoms find the crystal quickly. In 1960 [Pol Duwez](https://en.wikipedia.org/wiki/Pol_Duwez) at Caltech threw molten metal onto a cold surface so quickly that it stayed disordered. Clumsy molecules make it easy. Sugar does it in your kitchen: hard candy is a glass.

## Entropy that was never paid out

At its melting point liquid glycerol has $62.8\,\mathrm{J/(mol\,K)}$ more entropy than the crystal. The liquid loses entropy faster on cooling, since its heat capacity is larger. So the lead shrinks. When the liquid gets stuck, the rest is locked in.

In our model about $24\,\mathrm{J/(mol\,K)}$ remains. Can one measure this? Yes, with a calorimeter. Go down to absolute zero with the glass, and up again with the crystal, and add up the heat divided by the temperature. The [measured difference](https://webbook.nist.gov/cgi/cbook.cgi?ID=C56815&Mask=6F) is $19.4\,\mathrm{J/(mol\,K)}$. Our model is simple and the number is a little high, but it has the right size.

Does this break [the third law](third-law-and-absolute-entropy.html)? The law speaks about a system in equilibrium. A glass is not in equilibrium. It has $e^{19.4/8.314}\approx10$ arrangements for each molecule, and it is caught in one of them. The [residual entropy of ice](third-law-and-absolute-entropy.html#degenerate-ground-states-and-residual-entropy) has the same origin.

## The paradox

Now go on with the thought. Suppose you could cool so slowly that the liquid *never* gets stuck. Follow the blue line in the experiment. The lead of the liquid keeps shrinking. At $145\,\mathrm K$ it is gone.

And below that? A disordered liquid would have less entropy than the perfect crystal. This looks absurd. Walter Kauzmann noticed it in 1948. The glass transition always arrives before it happens. But the glass transition is only a matter of our patience. Does nature really need us to be impatient, to save itself from a paradox?

Three answers have been given.

1. **There is a true transition below $T_g$.** The liquid runs out of arrangements at a definite temperature. We never reach it, because the time grows without limit on the way.
2. **The crystal comes first.** This was [Kauzmann's own answer](https://arxiv.org/pdf/0903.4264). Before the entropy is used up, the liquid would crystallize faster than it can relax. So the line that we extended does not exist.
3. **The line bends.** We extended a curve over tens of kelvins without a measurement. Nothing says that it goes on straight. [Hard balls in a crystal](why-crystals-melt.html) have more entropy than in a liquid of the same crowding, so "less than the crystal" is not even forbidden.

The question is open. You are looking at the edge of what is known.

## Worked example: do old windows flow?

The panes of old churches are often thicker at the bottom. A guide tells you that glass is a slow liquid and has flowed for 800 years. Is that possible?

**Reason first.** Window glass has its $T_g$ far above $500\,^\circ\mathrm C$. At room temperature it is hundreds of kelvins below. The time must be enormous.

**Estimate.** Use our syrup as a model. At only $30\,\mathrm K$ below its $T_g$, at $160\,\mathrm K$, the equation gives $4\times10^{19}$ seconds, nearly a hundred times the age of the universe. A window is much further below its own $T_g$.

**Judge.** A careful estimate for window glass gives about [$10^{23}$ years](https://www.doitpoms.ac.uk/tlplib/glass-transition/myth.php). In 800 years nothing visible happens. The panes were uneven when they were made, and it is easy to imagine that a builder put the thick side down.

But the guide was not foolish. In Brisbane, [a funnel of pitch](https://physicsmuseum.uq.edu.au/famous-pitch-drop-experiment) has been dripping since 1930. By 2014 nine drops had fallen. Pitch breaks under a hammer, and it flows if you wait ten years. The difference between pitch and a window is not a difference of kind. It is a difference of time.

## What to watch for

- **$T_g$ is not a melting point.** There is no latent heat, and the number depends on the experiment.
- **The history counts.** Two pieces of the same glass at the same temperature and pressure can have different densities. So $T$ and $P$ are not enough to fix the state. This breaks the first rule of equilibrium thermodynamics, and it is the clearest sign that we have left it.
- **Our equation has a hidden claim.** It makes $\tau$ infinite at $132.7\,\mathrm K$. The data do not reach so far, and other equations without such a point fit about as well.

## What we have, and what is missing

We can say when a liquid falls out of equilibrium. We cannot say *why* its molecules slow down so quickly. The structure of the liquid hardly changes on the way, and [the count of neighbors](what-a-liquid-looks-like.html) looks the same when the liquid is ten billion times slower.

## Right for the wrong reason?

**You see:** the extra heat capacity of the liquid disappears in a narrow range near $T_g$. It looks like a phase transition.

**Your explanation:** at $T_g$ the substance turns into a new phase.

**A rival:** the molecules still have the ability to rearrange, but they do not get the time to show it to your calorimeter.

**What would decide?** Change the rate. A phase transition stays where it is, and a race between clocks moves. Then hold the sample just below $T_g$ and wait. A true phase stays as it is. A glass slowly becomes denser, and this is measured.

## Test your intuition

**You cool two samples of the same syrup, one in an hour and one in a second. Which glass is denser?**

<details><summary>Compare your reasoning</summary>

The one that had an hour. It followed the liquid to a lower temperature, where the liquid is denser, before it got stuck. The quick one keeps the more open arrangement of a warmer liquid.

</details>

**Can you store embryos in a freezer without ice crystals?**

<details><summary>Compare your reasoning</summary>

Yes, if the water becomes a glass. Add something that makes the liquid sluggish, such as glycerol or a sugar, and cool very quickly, so that there is no time for a crystal. You must also warm up quickly. On the way back the liquid passes the same dangerous range, now with small seeds that may be waiting.

</details>

**Is a glass a state of matter?**

<details><summary>Compare your reasoning</summary>

Try to say what you mean by a state. If it must be fixed by temperature, pressure, and composition, a glass is not one, because its history counts. If it is enough that it keeps its shape and its properties for as long as anybody cares, it is one. Both uses are found in good books. The question tells you more about the word than about the glass.

</details>
