<!-- A spring made of disorder | Explain why a rubber band pulls, and why it shortens when it is heated. -->
Find a wide rubber band. Touch it to your lips, which feel small temperature differences well. Stretch it quickly and touch it again. It has become warm. Hold it stretched for half a minute, let it shrink quickly, and touch it. It is cool.

In 1805 [John Gough](https://en.wikipedia.org/wiki/Rubber_elasticity) described this experiment. Before you read on, decide what a hanging weight on a rubber band will do when you warm the band with a hair dryer. Will it sink or rise?

## Two explanations

**The spring.** A steel wire pulls back because its bonds have been stretched. Stretched bonds store energy. Rubber pulls back too, so perhaps its bonds are stretched.

This story is simple and explains the pull. It also makes a prediction. Heat makes bonds longer and softer, so the weight should sink.

**The crowd of shapes.** Rubber consists of long chains whose links turn freely. A long chain can fold in a huge number of ways and can be straight in only one. If the links move at random, then the ends will almost always be close together. To pull them apart you must take away shapes. No bond is stretched at all.

This story predicts the opposite. The pull comes from random motion, and warmer links move more violently. The chain pulls harder, and the weight **rises**.

Try both.

{{experiment:pull-a-chain}}

A real weight on a rubber band rises when you heat it. The spring story explained the pull perfectly, and it was wrong.

## How strong is a chain?

Take $N$ links of length $l$, each pointing left or right. Under a pull $f$, a link that points along the pull has the lower energy $-fl$, and the other has $+fl$. This is the two-state unit again:

$$
\frac{\text{length}}{Nl}=\tanh\frac{fl}{kT}.
$$

For a weak pull this becomes

$$
f=\frac{kT}{Nl^2}\times\text{length}.
$$

It looks like the law of a spring. But the stiffness is proportional to $T$, and it contains no bond energy. Everything in it comes from counting. A longer chain is softer, because it has more shapes to spare.

Compare this with a gas. Its pressure $NkT/V$ does not come from any repulsion between the molecules. It comes from the number of ways to be spread out. **A gas resists being squeezed, and a rubber band resists being stretched, for the same reason.**

## Why it warms

The energy of an ideal chain depends on temperature only, as in an ideal gas. When you stretch it quickly, your work has nowhere to go except into motion, so it warms up. You can also say it with entropy. Stretching removes shapes. If no heat leaves, the lost disorder of shape must appear as disorder of motion.

This is the same as the warming of a [gas that you compress](molecular-pressure.html). A refrigerator that uses rubber bands instead of a fluid is possible. Stretch, let the heat go, release, and collect the cold.

<details class="scientific-extension">
<summary>Mathematics: how a thermometer separates energy from entropy</summary>

At constant volume, a stretched band has $dF=-S\,dT+f\,dL$. The Maxwell relation is $(\partial S/\partial L)_T=-(\partial f/\partial T)_L$. Therefore

$$
f=\left(\frac{\partial U}{\partial L}\right)_T-T\left(\frac{\partial S}{\partial L}\right)_T
=\left(\frac{\partial U}{\partial L}\right)_T+T\left(\frac{\partial f}{\partial T}\right)_L .
$$

Measure the force at fixed length at several temperatures and draw the line. Its value extended to $T=0$ is the part that comes from energy. The rest comes from entropy. For an ideal chain, the line passes through the origin. For an ideal steel spring, the force hardly depends on $T$, and nearly all of it is energy.

This is a test in the sense of [Thinking like a researcher](thinking-like-a-researcher.html). It lets the two stories disagree about a number. The same relation, with pressure and volume, separates the two parts of the [pressure of a real gas](choosing-what-to-hold-fixed.html).

</details>

## Worked example: how many chains hold a rubber band?

**Reason.** Sulfur ties the chains of rubber into a net. [Charles Goodyear](https://en.wikipedia.org/wiki/Rubber_elasticity) found this in 1838. Each piece of chain between two ties is one spring. In the simplest theory the shear stiffness is $G=nkT$, where $n$ is the number of pieces per volume.

**Estimate.** Soft rubber has $G\approx0.4\,\mathrm{MPa}$. This is like the pressure of a gas at $4$ atmospheres. So the number of springs per volume must be like the number of molecules in such a gas.

**Calculate.**

$$
n=\frac{G}{kT}=\frac{4\times10^5}{1.38\times10^{-23}\times300}=1.0\times10^{26}\,\mathrm{m^{-3}} .
$$

Each piece of chain has about $10\,\mathrm{nm^3}$ to itself. At a density of $0.93\,\mathrm{g/cm^3}$ this is $5.8\,\mathrm{kg}$ of rubber per mole of pieces, or about $85$ units of isoprene.

**Test.** More sulfur gives shorter pieces, a larger $n$, and stiffer rubber. That is what happens, up to hard rubber. The theory also explains why rubber is about $100\,000$ times softer than steel. Steel pulls with every bond, and rubber with only one spring for about a thousand atoms.

## Right for the wrong reason?

Suppose you pull a rubber band by only a few percent and heat it. The force goes **down**. Does this save the spring story?

No. Rubber expands when heated, like most materials. At a fixed length, a band that has grown is less stretched. When the stretch is small, this small effect wins. When the stretch is large, entropy wins. The two effects cancel near ten percent of stretch. Somebody who tested only small stretches would have reached the wrong conclusion from correct data.

Real chains also have a small energetic part, since some shapes of a link cost more than others. And at a very large stretch the chains line up and can form small crystals, which release extra heat.

## What to watch for

- The links must be able to turn. Cool rubber in liquid nitrogen, and it shatters like glass. The shapes are still possible, but the chain cannot reach them in time.
- The simple law fails when the chain is almost straight. There the force rises steeply, as the experiment shows.
- Gels, muscles, and DNA contain chains that pull for this reason too. [Molecules that are chains](molecules-that-are-chains.html) shows what the same freedom does in a solution.

## Test your intuition

Answer each question in words before opening the reply.

**A chain has twice as many links. How does the force change at the same distance between its ends?**

<details><summary>Compare your reasoning</summary>

It is halved. The longer chain loses a smaller part of its freedom.

</details>

**A sealed box contains something that pulls back when stretched. You may use a heater. How do you tell steel from rubber?**

<details><summary>Compare your reasoning</summary>

Stretch it well, hold its length, and warm it. If the force grows in proportion to the absolute temperature, it is made of entropy. If it falls slightly, it is made of bonds.

</details>

**Does the rubber band cool because it does work, or because its entropy rises?**

<details><summary>Compare your reasoning</summary>

Both sentences describe the same event. It does work at the cost of its thermal energy. The entropy of its shapes rises, and the entropy of its motion falls by as much if the process is reversible.

</details>

[Previous: The crystal that would not warm](the-crystal-that-would-not-warm.html)

[Next: A demon and the price of forgetting](the-demon-and-the-price-of-forgetting.html)
