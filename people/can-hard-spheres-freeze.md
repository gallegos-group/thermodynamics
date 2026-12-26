<!-- Can hard spheres freeze? | Kirkwood suspects it, a room full of physicists votes on it twice, and two of the first computers disagree about it. -->
## A question with no attraction in it

Take spheres that feel nothing until they touch. They never pull on each other. Put them in a box and squeeze.

Everyone agreed that such spheres never form a liquid drop, since nothing holds a drop together. Freezing was another matter.

**Will the spheres ever arrange themselves into a crystal? Decide before you read on.**

<details><summary>Compare your reasoning</summary>

The usual answer is no. A crystal forms because molecules attract each other and settle into the arrangement of lowest energy. Hard spheres have no energy to lower. So the disordered fluid, which has more arrangements, should always win.

The weak place in this argument is the last sentence. Does the fluid have more arrangements at *every* density? Nobody had counted.

</details>

## 1939: a suspicion

[John Kirkwood](john-kirkwood.html) was working on a theory of liquids. His equations gave the chance of finding one molecule at a given distance from another. For hard spheres the solution broke down above a certain density. He [suspected](https://www.aip.org/hard-sphere-crystallization) that only a crystal could exist beyond it. He called the idea highly tentative. In 1940 he and Elizabeth Monroe worked it into a prediction.

**His theory was approximate, and it stopped working at some density. What are the two ways to read that?**

<details><summary>Compare your reasoning</summary>

Either the fluid really ends there, or only the approximation does. From inside the theory you cannot tell. Kirkwood said so himself. He needed a test that did not use his approximation, and there was no material made of hard spheres to put in a laboratory.

</details>

## 1956 and 1957: a show of hands

At a meeting in Seattle in September 1956 the experts voted on whether hard spheres have a transition. The vote was even. In January 1957 George Uhlenbeck asked again at a symposium in Hoboken, with Kirkwood in the room. He counted, and remarked, ["Even, again!"](https://www.aip.org/hard-sphere-crystallization)

**What does a tied vote tell you about the spheres?**

<details><summary>Compare your reasoning</summary>

Nothing. It tells you about the evidence. Good physicists with the same facts split down the middle, so the facts were not enough. What was missing was an experiment, and it would have to happen inside a computer.

</details>

## Two machines, two methods

There were two ways to do it.

- **Chance.** At Los Alamos, [Arianna Rosenbluth](arianna-rosenbluth.html) and her coworkers had shown in 1953 how to visit the arrangements of a crowded system at random. Move one sphere a little. If it overlaps another, take the move back.
- **Motion.** At Livermore, [Berni Alder](berni-alder.html) and Thomas Wainwright let the spheres fly. Find the next collision, let the two spheres bounce, and repeat.

If the statistics of Gibbs are right, both must give the same pressure. They did not. In the dense region the early results from chance were [different from the results from motion](https://gibbs.ccny.cuny.edu/teaching/s2021/labs/HardDiskSimulation/Wood&Jacobson1957.pdf).

**Which would you suspect first: the physics, one of the programs, or something else?**

<details><summary>Compare your reasoning</summary>

William Wood and J. D. Jacobson repeated the random calculation on a faster machine. The programs were not wrong, and neither was Gibbs. The first runs had been too short. The system had been started as a crystal and had not been given time to do anything else.

A short run answers the question "what happens soon?" We had asked "what happens in the end?"

</details>

## What the long runs showed

Both groups now ran 32 spheres much longer. At one and the same density the system had two kinds of states. In one the spheres stayed near their places, and the pressure was lower. In the other they wandered freely, and the pressure was higher. For long stretches nothing changed. Then, suddenly, the system jumped.

Alder and Wainwright started from the crystal and counted collisions until the first jump to the fluid. Here $v/v_0$ is the volume compared with the closest possible packing.

| $v/v_0$ | Packing fraction $\eta$ | Collisions before the first jump |
|---:|---:|---:|
| $1.60$ | $0.463$ | $5\,000$ |
| $1.55$ | $0.478$ | $25\,000$ |
| $1.54$ | $0.481$ | $400$ |
| $1.535$ | $0.482$ | $7\,000$ |
| $1.53$ | $0.484$ | $75\,000$ |
| $1.525$ | $0.486$ | $95\,000$ |
| $1.50$ | $0.494$ | no jump in $50\,000$ |

**Look at the row for $1.54$. Is it a mistake?**

<details><summary>Compare your reasoning</summary>

Probably not. Each row is one run. A jump needs many spheres to move together by chance, and that can happen early or late. The trend is visible only across rows: jumps become rarer as the box gets tighter. One waiting time says little about the average waiting time.

</details>

**At $1.50$ the crystal survived. Does this prove that the crystal is the stable state there?**

<details><summary>Compare your reasoning</summary>

No. The run at $1.525$ took $95\,000$ collisions to jump, and this one was stopped at $50\,000$. The authors said so. A state can last a long time without being the most probable one. Diamonds last too, and graphite is more stable.

</details>

Both papers appeared next to each other in 1957. They said that a transition of first order was strongly suggested. They did not say it was proven.

Now squeeze the spheres yourself.

{{experiment:hard-spheres-under-pressure}}

## 1968: count, don't wait

Watching jumps can never settle the matter. Two phases coexist when their pressure and their chemical potential are equal, so somebody had to compute the entropy of each.

The fluid is easy. Start from a thin gas, where the entropy is known, and add up the pressure while you compress. This works until the crystal gets in the way.

**The crystal cannot be reached from a gas without crossing the transition. How could you find its entropy?**

<details><summary>Compare your reasoning</summary>

Find another road. [William Hoover and Francis Ree](https://doi.org/10.1063/1.1670641) gave every sphere its own cell and never let it leave. This artificial crystal can be expanded all the way to a thin gas without melting, because its spheres cannot trade places. Its entropy is easy to calculate when it is thin. Then compress it again and add up the pressure until it becomes the real crystal.

</details>

They found that the fluid begins to freeze at $0.67$ of the density of closest packing, and that the crystal melts at $0.74$. These are the packing fractions $0.494$ and $0.545$ that you will find in [our article on hard spheres](../concepts/hard-spheres-the-skeleton-of-liquids.html). Compare the first number with the last row of the table. The run that would not jump sat right at the edge.

## 1986: spheres you can hold

Peter Pusey and William van Megen made plastic balls a few hundred nanometers wide and gave them a thin coat, so that they hardly attract each other. Suspended in a liquid and left alone, the samples [froze as they became more crowded](https://www.nature.com/articles/320340a0.pdf). The crystals shimmered with color, as opals do.

**Why was the first guess wrong?**

<details><summary>Compare your reasoning</summary>

It counted arrangements of places and forgot the room around each place. In a dense random heap most spheres are jammed against their neighbors. In a crystal of the same density each sphere has some room to rattle. Above $\eta\approx0.5$ the room gained is worth more than the disorder lost. The crystal has the higher entropy.

</details>

## What the story shows

A theory raised the question. A vote could not answer it. Two methods that disagreed turned out to be more useful than one that looked fine, because the disagreement led to the mistake. And the last word came from counting states, the same work we have done since the first article.

## Carry it further

1. The table has one run for each density. Design a better study with the same total number of collisions. How many densities would you give up?
2. The system had 32 spheres. Would you expect jumps to become more or less frequent with 500? Think about how many spheres must move together, and about how many places a jump can start.
3. You cannot vote on the value of an entropy. Name a question in engineering on which a vote of experts *is* useful, and say what makes it different.
