<!-- How molecules find their way | Let blind walkers spread, find what really drives diffusion, and meet mixtures that unmix by themselves. -->
**Play first.** A hundred blindfolded walkers start in the middle of a hall. After an hour they have spread ten meters. How far after four hours? Guess, then [let the crowd walk](../lab/beyond-averages.html#a-crowd-of-walkers).

## In plain words

Toss a coin and take a step to the right for heads and to the left for tails. After 100 steps, where are you? On average, exactly where you began. But you are rarely *there*. Typically you are about 10 steps away, on one side or the other.

Ten is the square root of a hundred. To get twice as far, you need four times as many steps. **A random walk becomes hopeless over long distances.** A small molecule in water shows it:

| Distance | Time |
|---|---:|
| 10 µm, a cell | 0.025 s |
| 0.1 mm | 2.5 s |
| 1 cm | 7 hours |

So a cell can live without a pump, and you cannot. You need a heart and lungs, because no part of you may be farther from your blood than diffusion can go in a second or so.

Now a puzzle. If each molecule walks blindly, why does sugar always spread *out* of the crowded region? Nobody tells it to. There are just more walkers who can leave the crowded side than walkers who can come back.

## How does a molecule know where to go?

Open a bottle of perfume in a corner. After a while the scent reaches the whole room. It looks as if the molecules wanted to go where there are few of them. But a molecule knows nothing about concentration. It is hit from all sides and turns at random.

For the whole book we asked *where* a system ends up. Equal $\mu$ was the answer. Now we ask *how it gets there*, and we find $\mu$ again.

Begin with walkers on a line. At each step a walker goes up or down with equal chance, or rests. Put many of them at one height. Consider two neighboring heights with $100$ and $80$ walkers. A quarter of each group steps toward the other. So $25$ go one way and $20$ the other. **A net flow appears although nobody prefers a direction.** It is proportional to the difference in number:

$$
\boxed{J=-D\,\frac{dc}{dx}}.
$$

This is Fick's law. $D$ is the diffusion coefficient. The law is pure counting, like [our first two boxes](counting-and-fluctuations.html).

## Why is diffusion so slow?

Each step is as likely to undo the last one as to extend it. After $n$ steps of length $a$ the average *squared* distance is $na^2$, because all cross terms cancel. Distance grows as the square root of time:

$$
\overline{x^2}=2Dt .
$$

For a small molecule in water $D\approx2\times10^{-9}\,\mathrm{m^2/s}$. Calculate how long it takes to travel.

| Distance | Time |
|---|---|
| $1\,\mathrm{\mu m}$, a bacterium | $0.25$ milliseconds |
| $0.1\,\mathrm{mm}$, a hair | $2.5$ seconds |
| $1\,\mathrm{cm}$ | $7$ hours |
| $1\,\mathrm m$ | $8$ years |

Bacteria need no lungs and no blood. We need both, and a chemical reactor needs a stirrer. *Flow carries matter over long distances, and diffusion finishes the job over short ones.*

{{experiment:a-crowd-of-walkers}}

## Einstein's argument

Now let the walkers be pushed. Fine dust in water sinks slowly, with a speed proportional to the force: $v=MF$, where $M$ is the mobility. The dust collects near the floor. But there are then more walkers below than above, and wandering carries them back up. At last the two flows cancel:

$$
cMF=-D\frac{dc}{dz}.
$$

We already know this final state. It is equilibrium, so it must follow [Boltzmann's law](finite-reservoir-and-canonical-ensemble.html): $c\propto e^{-mgz/(k_BT)}$, which gives $dc/dz=-cF/(k_BT)$. Insert it, and the concentration cancels:

$$
\boxed{D=Mk_BT}.
$$

**How easily a particle is pushed tells how fast it wanders.** The same collisions that slow it down also make it move. For a sphere of radius $a$ in a liquid of viscosity $\eta$, $M=1/(6\pi\eta a)$.

Einstein published this [in 1905, and William Sutherland in Australia had derived nearly the same relation a little earlier](https://link.springer.com/article/10.1007/s00407-024-00337-1). It gave a way to count molecules by watching pollen-sized grains with a clock. Jean Perrin [did it](https://web.lemoyne.edu/GIUNTA/perrin.html) and convinced the last doubters that atoms exist.

**Test it on the smallest particle.** Treat a water molecule as a sphere of radius $0.11\,\mathrm{nm}$ in water, with $\eta=0.89\,\mathrm{mPa\,s}$. We get $D=2.2\times10^{-9}\,\mathrm{m^2/s}$. A [fit to measurements](https://pythonhosted.org/chempy/_modules/chempy/water_diffusivity_holz_2000.html) gives $2.3\times10^{-9}$. A formula for a ball in syrup works for a molecule among its equals. Part of this success is luck, but the size of $D$ is no mystery.

## What really pushes a molecule?

In the argument the force was gravity. But a gradient in $\mu$ acts in exactly the same way. Work is needed to carry a molecule to higher $\mu$, whatever the reason. So write the flow as

$$
\boxed{J=-cM\,\frac{d\mu}{dx}}.
$$

For a dilute solution $\mu=\mu^\circ+k_BT\ln c$, so $d\mu/dx=(k_BT/c)\,dc/dx$. The concentration cancels and Fick's law returns with $D=Mk_BT$. In a mixture whose molecules [like or dislike each other](liquids-on-a-lattice.html) an extra factor remains:

$$
D=Mk_BT\left(1+\frac{d\ln\gamma}{d\ln x}\right).
$$

If the two kinds dislike each other, a molecule in a rich region is among friends and has less reason to leave. Diffusion slows down. The factor is the curvature of the mixing free energy. For the regular solution it is $1-2\chi x(1-x)$.

What if it becomes negative?

{{experiment:fade-or-grow}}

**Then molecules flow from poor to rich regions.** Every small fluctuation grows, and the mixture separates everywhere at once. This is what happens in the [unstable region](why-a-fluid-splits-in-two.html). It breaks Fick's law, but not the second law. The molecules still move toward lower chemical potential. Fick's law was a special case that we took for a principle.

Look at the shape too. Waves that are too long grow slowly, because molecules must travel far. Waves that are too short do not grow at all, because boundaries cost energy. One length wins, and it sets the pattern in some glasses, alloys, and plastic films.

<details class="scientific-extension">
<summary>Mathematics: which wave wins?</summary>

Give a boundary the cost $\tfrac{\kappa}{2}(dx/dz)^2$ in the free energy. The next article explains it. For a small wave of wave number $q=2\pi/\lambda$ the amplitude follows $e^{\omega t}$ with

$$
\omega=-Mk_BT\,q^2\left[1-2\chi x(1-x)+x(1-x)\,\kappa q^2\right].
$$

For $2\chi x(1-x)>1$ the bracket is negative at small $q$. The rate has its largest value at $q^2=[2\chi x(1-x)-1]/[2\kappa x(1-x)]$. All shorter waves with more than twice this $q^2$ fade.

</details>

## Worked example: carbon that climbed uphill

Lawrence Darken joined two bars of steel. Both contained nearly the same amount of carbon, but one also contained almost four percent of silicon. He heated them to $1050\,^\circ\mathrm C$ for about two weeks. What should happen to the carbon?

1. **Fick's answer.** Nothing. There is no gradient of carbon.
2. **Reason with $\mu$.** Silicon makes carbon uncomfortable in iron and raises its activity coefficient. At equal concentration $\mu$ is higher on the side with silicon. Carbon should leave it.
3. **Observation.** [The carbon moved, until one side of the joint held $0.32$ and the other $0.59$ percent](https://arxiv.org/pdf/2103.03909).
4. **Why did silicon not simply even out?** Silicon is large and swaps places with iron atoms. Carbon is small and slips between them. It moves far faster and reaches its own balance while the silicon still stands.
5. **Judge.** Carbon created a gradient of concentration and removed its gradient in $\mu$. After a very long time the silicon would spread too, and the carbon would become even again.

## Flows that carry each other

Heat flows down a temperature gradient and matter down a gradient in $\mu$. In a mixture each gradient can also drive the *other* flow. A temperature difference can partly separate a gas. A flow of ions carries charge, and a voltage moves ions.

Lars Onsager found in 1931 that such cross effects are equal in both directions. If a temperature gradient drives matter with a certain strength, a gradient in $\mu$ drives heat with the same strength. His proof uses only that the motions of molecules look equally natural when time runs backward. The [Nobel committee noted](https://nobelprize.org/prizes/chemistry/1968/ceremony-speech) that the two papers had only $22$ and $15$ pages, and called the relations a universal natural law.

Every one of these flows creates entropy, at the rate of flow times driving force. This is the [lost work](lost-work-and-separation.html) that we located in valves, exchangers, and columns. *A process at a finite rate must have a gradient, and a gradient costs work.*

## What to watch for

- **Fluxes relative to what?** In a mixture, one species can move only if another makes room. Books define $D$ relative to the average motion. Compare definitions before comparing numbers.
- **More than two species.** Then a gradient of one can drag another uphill even in an ideal gas.
- **Diffusion or flow?** In a real room the perfume travels mostly with drafts. In still air the first meter would take many hours.

## Right for the wrong reason?

**You see:** a drop of ink spreads through a glass of water.

**A rival:** the water is flowing.

In a glass on a table, it usually is. Differences in temperature of a tenth of a degree move water faster than diffusion does. Test the law of time. Under diffusion, twice the distance takes four times as long. Under flow, it takes about twice as long. Then stop the flow with a gel and compare. Many classroom demonstrations of diffusion show convection.

## Test your intuition

Answer each question in words before opening the reply.

**A drop of ink spreads in still water to a width of $1\,\mathrm{mm}$ in some minutes. How long until $1\,\mathrm{cm}$?**

<details><summary>Compare your reasoning</summary>

A hundred times longer. Ten times the distance needs a hundred times the time. In practice small currents will be faster.

</details>

**Hot syrup is stirred into cold tea. Name everything that diffuses.**

<details><summary>Compare your reasoning</summary>

Sugar moves toward lower $\mu$, water moves the other way, and heat moves toward the cold. Momentum also diffuses: this is viscosity, and it brings the stirred liquid to rest.

</details>

**Two connected vessels contain the same gas at the same concentration, but at different temperatures. Is there a flow?**

<details><summary>Compare your reasoning</summary>

Yes. Equal concentration is not equilibrium. The hot side has a higher pressure and drives a flow until the pressures are equal. Then concentrations differ. A small thermal diffusion may remain in a mixture.

</details>

**A mixture lies between the coexistence curve and the unstable region. Will waves in composition grow?**

<details><summary>Compare your reasoning</summary>

Small waves fade, because the curvature is still positive. The mixture can separate only if a large enough fluctuation appears. How large is the subject of the next article.

</details>
