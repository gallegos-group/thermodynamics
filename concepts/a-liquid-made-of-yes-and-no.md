<!-- A liquid made of yes and no | Find the properties of a crowd of molecules with random moves, one rule, and patience. -->
**Play first.** A molecule climbs around on a ladder. It tries a random step, and *you* decide: yes or no. Which rule makes it spend its time as nature does? [Try a few rules](../lab/simulate-a-liquid.html#a-rule-for-yes-and-no) before you read on.

## In plain words

How would you find out what people do on a Sunday? You could list everything that a person might do and work out the chance of each. Nobody can. Or you could follow one person for many Sundays and take notes. If you follow long enough, the notes give you the shares.

We have a formula for the chance of every arrangement of molecules, $e^{-E/k_BT}$. The trouble is the list. Take only $100$ molecules, and allow each one just $10$ positions in every direction. That is $1000$ places for each, and $1000^{100}=10^{300}$ arrangements in total. A computer that checks a billion billion of them in a second would need far longer than the age of the universe.

So do not make the list. **Take a walk through it, and visit each arrangement as often as nature would.** Then an average over the walk is an average over nature.

All we need is a rule for the steps.

## Why do we need this at all?

This part of the book built theories: a fog of neighbors, spheres with a skeleton, chains, sticky spots. We compared them with propane and argon. When a theory missed, we could not tell why. Was the *arithmetic* too rough? Or were the *molecules* wrong, because argon is not exactly a ball with a simple attraction?

A simulation separates the two questions. Invent a molecule, and decide exactly how two of them attract. Then let the computer find what a crowd of them does. Now you have a substance whose molecules you know perfectly.

| Compare | A difference tells you |
|---|---|
| Theory and simulation, same molecules | the arithmetic of the theory is too rough |
| Simulation and measurement | the invented molecules differ from the real ones |

A theory that is compared only with measurements can make both mistakes at once, and they can cancel.

## Which rule is fair?

Let two arrangements A and B differ by one small move, and let B have the higher energy, by $\Delta E$. Imagine a great many copies of our box. In equilibrium the number in A stays the same, so as many copies must go from A to B as come back.

**Think of $1000$ copies in A.** With $\Delta E=k_BT$ there should be $1000\,e^{-1}=368$ in B. Suppose that every downhill move is allowed. If all copies try the move, $368$ come down from B. How many of the $1000$ may go up? Exactly $368$. So the chance to say yes to an uphill move must be

$$
\frac{368}{1000}=e^{-1}.
$$

For any difference in energy the same argument gives

$$
\boxed{\text{chance of yes}=\begin{cases}1 & \Delta E\le0\\[2pt] e^{-\Delta E/k_BT} & \Delta E>0\end{cases}}
$$

This is called the **Metropolis rule**. Look at what is *not* in it. The partition function $Z$ has disappeared, because a ratio of two weights does not need the sum of all weights. That is the whole trick.

{{experiment:a-rule-for-yes-and-no}}

**Traffic must balance on every road.** We asked for balance between each pair of arrangements. This is called detailed balance, and we used it when [energy moved between units](stochastic-energy-exchange.html). There every arrangement had the same energy, so every move could go through. Now the arrangements differ, and some moves must be refused.

**A refusal is also a result.** When the answer is no, the molecule stays, and the old arrangement is counted *again*. Many first programs forget this. They count only the moves that happened, and every state that is hard to leave comes out too rare.

## A liquid in five lines

Put $108$ molecules in a box. Give each pair the energy that we found by asking [what two molecules feel](when-molecules-feel-each-other.html), the Lennard-Jones curve with depth $\varepsilon$ and size $\sigma$. Then repeat:

1. Pick a molecule at random.
2. Propose a small random shift.
3. Calculate how the energy would change.
4. Say yes or no by the rule.
5. Every now and then, write down what you want to average.

**A box without walls.** In a cube of $108$ molecules most would sit at a wall. So we remove the walls. A molecule that leaves on the right enters on the left, and each one sees copies of the box on all sides.

**How long is a good step?** Tiny steps are nearly always accepted and lead nowhere. Huge steps land on other molecules and are nearly always refused. A step for which about four of ten moves succeed is a common choice. The result must not depend on it. The time to reach it does.

**How do you measure a pressure without a wall?** The article on structure gave [a formula](what-a-liquid-looks-like.html#three-roads-from-structure-to-properties): the ideal pressure plus the average push between pairs.

{{experiment:your-own-liquid}}

You have just measured a liquid that does not exist anywhere.

## Worked example: put van der Waals on trial

Take $k_BT=2\varepsilon$ and a density of $\rho\sigma^3=0.3$. For argon this would be about $240\,\mathrm K$ and $500\,\mathrm{kg/m^3}$, a dense gas. What is its pressure?

1. **Reason.** The gas is hot, so attraction should not win. Molecules fill a good part of the space. Crowding raises the pressure and attraction lowers it.
2. **Ideal gas.** $P\sigma^3/\varepsilon=0.3\times2=0.60$.
3. **Van der Waals.** We know the molecule, so the constants are not free. [Two spheres exclude](from-crowding-and-attraction-to-an-equation-of-state.html) $b=\tfrac{2\pi}3\sigma^3=2.09\,\sigma^3$, and the attraction beyond contact adds up to $a=\tfrac{16\pi}9\varepsilon\sigma^3=5.59\,\varepsilon\sigma^3$. Then
$$
P=\frac{0.60}{1-0.628}-5.59\times0.09=1.61-0.50=1.11 .
$$
4. **Simulation.** A long run of the same molecules gives $P\sigma^3/\varepsilon=0.49$. Your own short run should give this within about $0.02$.
5. **Judge.** The simulation says that attraction and crowding nearly cancel, and a little attraction is left. Van der Waals is wrong by a factor of two, for exactly the same molecules. So the *arithmetic* is to blame. His term $1/(1-b\rho)$ punishes crowding far too much.
6. **And argon?** Measured argon at this temperature and density has $0.50$ in the same units. The invented molecule is a good copy, at least here.

## How sure is a number that was made with dice?

Run the experiment twice with the same settings. The results differ. A simulation has error bars, like any measurement.

**Neighboring notes are not independent.** After one move, the box looks nearly the same. So cut the run into ten blocks, average each block, and look at the scatter of the ten averages. If the blocks are long enough, they are independent. The uncertainty of the total is the scatter divided by $\sqrt{10}$.

**Four times the work halves the error**, because the scatter of an average falls as $1/\sqrt n$, as it did for [coins](counting-and-fluctuations.html).

An error bar covers only bad luck. It does not know about a crystal that has [not yet melted](../workbooks/a-simulation-that-remembers.html), a box that is too small, or a mistake in the program.

## Who had the idea?

After the war the mathematician Stanislaw Ulam recovered from brain surgery and played solitaire. He [asked for the chance that a hand comes out](https://discover.lanl.gov/publications/actinide-research-quarterly/first-quarter-2023/hitting-the-jackpot-the-birth-of-the-monte-carlo-method/). Calculating it was hopeless. Playing many hands and counting was easy, at least for one of the new computers.

The rule for molecules came in 1953, in a paper by five authors: Nicholas Metropolis, Arianna and Marshall Rosenbluth, and Augusta and Edward Teller. By [Marshall Rosenbluth's account](https://www.aps.org/apsnews/2022/03/rosenbluth-metropolis-monte-carlo-algorithm), he and Arianna did nearly all the work. She wrote the program, and they ran the MANIAC computer in the midnight shift. Metropolis supplied the computer. The rule carries his name because it came first in the list. The machine had about a thousand words of memory. A browser on a phone now does in a second what took them nights.

## What to watch for

- **The order of the pictures is not a film.** The walk visits the right arrangements, but it does not follow the motion. It cannot tell you how long anything takes.
- **Molecules beyond the edge.** We stop counting pairs at a few diameters and replace the rest by an even fog. Always ask where the cut was made.
- **Slow substances.** If a state can be left only over a high hill, the walk may never leave it. Glasses, long chains, and strong bonds need cleverer moves.
- **A computer returns what you put in.** The result is exact for the *invented* molecule. Whether it says something about nature is a question for an experiment.

## What we have, and what is missing

One rule and many random moves give the properties of a crowd, without the sum over all arrangements. But our molecules jump about without any reason. Real ones move because they are pushed. The next article replaces the dice by Newton's laws, and we can ask whether both roads lead to the same place.

## Right for the wrong reason?

**You see:** a simulation of simple balls gives the density of liquid argon within about two percent.

**Your explanation:** real argon atoms attract each other as our balls do.

**A rival:** the balls are wrong, but two mistakes cancel.

The rival wins. Careful calculations for *two* argon atoms alone find a well that is [$143\,\mathrm K$ deep](https://www.hsu-hh.de/thermodynamik/wp-content/uploads/sites/741/2019/06/Ab-initio-virial-equation-of-state-for-argon-using-a-new-nonadditive-three-body-potential-1.pdf), while our ball uses $120\,\mathrm K$. In a liquid, a third atom nearby weakens the attraction of a pair a little. The shallow well of the ball includes this on average.

**What would decide?** Look where no third atom is near. In a very thin gas only pairs count, and there the ball must fail in small ways. A model that was adjusted in a crowd shows its error among couples.

## Test your intuition

**Your friend's rule accepts an uphill move with chance one half, whatever the height. For steps of one size $\Delta E$, is it always wrong?**

<details><summary>Compare your reasoning</summary>

It is right at a single temperature, where $e^{-\Delta E/k_BT}=\tfrac12$, so $k_BT=\Delta E/\ln2=1.44\,\Delta E$. At every other temperature it gives the same distribution, which is then wrong. A program can pass one test by accident.

</details>

**Why does the rule contain the temperature, although nothing in the box moves fast or slowly?**

<details><summary>Compare your reasoning</summary>

The temperature is the price of energy in the surroundings. The rule asks how willing the bath is to lend $\Delta E$. The kinetic energy does not depend on the positions, so we can add its share, $\tfrac32k_BT$ per molecule, by hand.

</details>

**Nearly all your moves are accepted. Are you doing well?**

<details><summary>Compare your reasoning</summary>

Not necessarily. In a thin gas it is natural. In a liquid it means that the steps are tiny. The molecules tremble in place, and the box remembers how it started.

</details>
