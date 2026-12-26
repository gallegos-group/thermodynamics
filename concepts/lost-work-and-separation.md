<!-- Lost work and the price of separation | Measure what every irreversible step throws away and find the least work that nature charges for unmixing. -->
**Play first.** Carbon dioxide is three hundred times rarer in air than in the smoke of a power plant. Must it cost three hundred times more work to collect it? Write down your factor, then [compare the two](../lab/flow-and-cycles.html#price-of-separation).

## In plain words

A kilogram of boiling water stands in a room at 25 °C. While it cools, it gives away 314 kJ. How much of this could a perfect machine turn into work?

The first joules come at 100 °C, and an engine could use about a fifth of them. The last come at 25 °C and are worth nothing. Add up all the steps, and you get 34 kJ, or 11%. Leave the pot standing on the table, and you get none.

Where did the 34 kJ go? No energy is missing. The room has all 314 kJ. What has disappeared is a *difference*: hot here and cold there. **You cannot live from energy. You live from differences, and once they are gone, no one can sell them to you again.**

Mixing is another way to lose a difference. Salt and water, or smoke and air, mix by themselves and give nothing in return. If you want them apart again, nature sends you a bill, and we can calculate the smallest one she accepts. It depends on how rare the wanted thing is, but only through a logarithm. This will settle the bet that you made above.

## If energy is conserved, what do we pay for?

A power plant sends more energy into the river than into the grid. The river gains a huge amount of energy, and nobody wants to buy it. Energy is conserved, so it cannot be what we consume. What do we consume?

Think of two boxes, one hot and one cold. The energy can be arranged in many more ways when it is spread out. While it is still uneven, we can make it do something for us on its way to evenness. **We pay for unevenness.** Our surroundings are the level that everything falls to. Once a stream has the temperature, pressure, and composition of the surroundings, it is worthless, however much energy it holds.

## How much work is hidden in a stream?

Let a stream with $h$ and $s$ come to the state of the surroundings, $h_0$ and $s_0$, while it exchanges heat only with the surroundings at $T_0$. The energy balance and the entropy balance of the last two articles give

$$
w_{\rm out}=h-h_0+q,\qquad s_{\rm gen}=(s_0-s)-\frac{q}{T_0}\ge0 .
$$

Eliminate $q$:

$$
w_{\rm out}=\underbrace{(h-h_0)-T_0(s-s_0)}_{b}-T_0s_{\rm gen}.
$$

The quantity $b$ is the most work that the stream can give. It is called **exergy**, or availability. And for any process at all:

$$
\boxed{W_{\rm lost}=T_0S_{\rm gen}}.
$$

This result is named after Gouy and Stodola. It turns the abstract creation of entropy into kilojoules, and these into money. Compare exergy with the Gibbs energy: it has the same form, but the temperature is that of the *surroundings*, not of the stream.

**Heat has a quality.** From heat $Q$ at temperature $T$ one can get at most $Q(1-T_0/T)$. At the temperature of a flame almost all of it is useful. At $40\,^\circ\mathrm C$ only a few percent are.

## Find the leak

Take the electric heater in a room at $20\,^\circ\mathrm C$ when it is $0\,^\circ\mathrm C$ outside. It delivers $1\,\mathrm{kJ}$ of heat for $1\,\mathrm{kJ}$ of work. The least work for this task is $1\times(1-273/293)=0.068\,\mathrm{kJ}$. The heater destroys $93$ percent of the exergy. A gas furnace does the same with a flame of $2000\,\mathrm K$.

The same accounting works for a whole plant. Calculate $T_0S_{\rm gen}$ for each unit and look for the largest number. In a steam power plant the condenser rejects most of the *energy*, but the greatest loss of *exergy* is in the boiler, where a flame heats water that is more than a thousand kelvins colder. An energy balance would send you to repair the wrong machine.

Where does entropy come from in a plant? Always from something falling without being used:

| What falls | Where | Remedy |
|---|---|---|
| Heat through a temperature difference | exchangers, boilers | more area, matched streams |
| Fluid through a pressure difference | valves, pipes | turbines, wider pipes |
| Molecules through a difference in $\mu$ | mixing, reactions | stages, membranes, fuel cells |

Each remedy costs equipment. A reversible plant would waste nothing and would need infinite size and infinite time. *Design is the art of choosing how much to waste.*

## The least work to unmix

[Mixing](mixtures-and-the-phase-rule.html) happens by itself because each molecule gains room. To undo it, we must take that room away. The least work is the increase in Gibbs energy at $T_0$. For ideal gases, or for an ideal solution, only entropy matters. For one mole of feed that is separated completely:

$$
\boxed{w_{\min}=-RT_0\sum_ix_i\ln x_i}.
$$

For an equal mixture of two substances this is $RT_0\ln2=1.7\,\mathrm{kJ/mol}$. That is tiny. It is a twentieth of the heat needed to evaporate a mole of most liquids. Forces between the molecules change the number a little through activity coefficients.

Now make the target rare. Take one molecule from a large feed in which its mole fraction is $x$. The work is $RT_0\ln(1/x)$. Each factor of ten in dilution costs the same $5.7\,\mathrm{kJ/mol}$.

{{experiment:price-of-separation}}

**A logarithm is kind to dilution, but a pipe is not.** The least work of capturing carbon dioxide from air is only about three times that from flue gas. But to collect one mole from air, thousands of moles must be moved through the plant. Moving them costs work that no equation of mixing contains.

## Why distillation needs so much heat

Distillation separates by boiling part of the liquid again and again. The heat enters at the hot bottom and leaves at the cooler top. In between it does the separating. Look at a column with these eyes: it is a heat engine whose product is not a turning shaft but an unmixed liquid.

Take equal amounts of benzene and toluene, with a relative volatility near $2.5$. A typical column must boil about $1.3$ moles for each mole of feed. This takes about $42\,\mathrm{kJ}$.

- By the first law, all $42\,\mathrm{kJ}$ leave again in the condenser. Nothing seems to be used.
- The least work of separation is $1.7\,\mathrm{kJ}$.
- The steam for the bottom comes at about $420\,\mathrm K$, and cooling water takes the heat at $298\,\mathrm K$. The exergy supplied is $42(1-298/420)=12\,\mathrm{kJ}$.

The efficiency is about $14$ percent. Not as bad as "$1.7$ out of $42$", but there is room for ideas: use the heat of one column to drive the next, or replace boiling by a membrane.

This matters. Separations take [about half of the energy used by industry in the United States](https://www.nature.com/articles/532437a.pdf), and $10$ to $15$ percent of all energy in that country.

## Worked example: capturing carbon dioxide

How much work does it take to capture carbon dioxide from air, and from the exhaust of a power plant?

1. **Reason.** In air $x=4\times10^{-4}$, in flue gas about $0.12$. The logarithms are $7.8$ and $2.1$. Expect roughly $20$ and $5\,\mathrm{kJ/mol}$.
2. **Calculate** for a product of $99$ percent purity. From air, capturing half: $20.0\,\mathrm{kJ/mol}$. From flue gas, capturing $90$ percent: $6.8\,\mathrm{kJ/mol}$. The remaining few kilojoules come from depleting the feed.
3. **Convert.** $20\,\mathrm{kJ/mol}$ is $126\,\mathrm{kWh}$ per tonne.
4. **Compare with the source.** Burning methane gives $802\,\mathrm{kJ}$ per mole of carbon dioxide. A plant of $50$ percent efficiency makes $400\,\mathrm{kJ}$ of electricity. Capturing the same mole at the least work would take $2$ percent of it from flue gas and $5$ percent from air.
5. **Test against practice.** [House and coworkers](https://dspace.mit.edu/handle/1721.1/71854) studied how close real separations of dilute gases come to the limit. They concluded that capture from air may need [more than $400\,\mathrm{kJ}$ of work per mole](https://pmc.ncbi.nlm.nih.gov/articles/PMC3382470), twenty times the minimum.
6. **Judge.** At that efficiency the capture from air would consume all the electricity of the plant that released the gas. Thermodynamics does not forbid capture from air. It says that dilute sources should come last, and that there is a factor of twenty to be won by better chemistry and engineering.

## What to watch for

- **Exergy depends on the surroundings.** A stream at $0\,^\circ\mathrm C$ has value in summer and little in winter.
- **The minimum is not a target.** Reversible separation is infinitely slow. Desalination, a mature technology, [works at three to four and a half times the minimum](dilute-solutions.html).
- **Do not add the exergy of heat and work as if both were energy.** Check each line with its own temperature.
- **Chemical exergy.** A fuel at room temperature holds no thermal exergy. Its value lies in the difference in $\mu$ between its atoms and the same atoms in air.

## Right for the wrong reason?

**You see:** a separation plant uses five times the smallest possible work.

**A rival to "it is badly designed":** it must be fast.

The least work belongs to a process that takes forever. Run the same plant at half its rate and measure the work per kilogram. The part that shrinks is the price of speed. The part that stays comes from the design, for instance from heating and cooling something that did not need it.

## Test your intuition

Answer each question in words before opening the reply.

**You mix a liter of boiling water with a liter of ice-cold water. No energy is lost. How would you explain to a friend that something is gone?**

<details><summary>Compare your reasoning</summary>

With the two liters you could have run a small engine, or heated a baby bottle to $70\,^\circ\mathrm C$. With two liters of lukewarm water you can do neither, and it will never separate by itself again.

</details>

**Two membranes separate the same mixture at the same purity. One is twice as thick. Does the least work of separation change?**

<details><summary>Compare your reasoning</summary>

No. The least work depends only on the states at the beginning and the end. The thicker membrane needs a larger driving force for the same flow, so the *lost* work grows.

</details>

**A valuable metal is a billion times more dilute in seawater than in the solution from a mine. Is the least work of extraction a billion times greater?**

<details><summary>Compare your reasoning</summary>

No. It grows by $RT\ln10^9\approx51\,\mathrm{kJ/mol}$, which is little for a precious metal. The volume of water that must touch the sorbent is the true obstacle.

</details>

**A valve and a turbine take the same gas from $10$ to $1\,\mathrm{bar}$. The gas is ideal. Compare the energy lost.**

<details><summary>Compare your reasoning</summary>

No energy is lost in either. The valve leaves $h$ and $T$ unchanged and destroys exergy $RT_0\ln10$ per mole. The turbine hands a large part of it over as work and leaves cold gas.

</details>
