<!-- A fuel cell in a hurry | Hydrogen can give its energy without a flame. See what thermodynamics promises, and what you pay when you want it quickly. -->
**Play first.** A hydrogen cell at rest shows about one volt. Ask it for a current, and the voltage falls at once. Then it falls slowly, and at some point it collapses. There are three different losses. [Can you tell which one is at work?](../lab/voltage-and-current.html#hurry-the-cell)

## In plain words

Hydrogen and oxygen like to become water. Light the mixture, and you get a bang and hot steam. An engine can turn a part of this heat into motion. But making heat first and work second is a detour, and [the second law asks for a toll](engines-refrigeration-and-property-diagrams.html) at that point.

There is another way. Put a thin plastic skin between the two gases, one that lets only protons pass. On one side hydrogen breaks into protons and electrons. The protons walk through the skin. The electrons cannot, and must take the wire. On the other side they meet again with oxygen, and water appears. No flame.

How much can you get? Of every 286 kilojoules that burning would give as heat, 237 can become electric work. That is 83%. Real cells in cars reach about 60% when they run gently, and less when you press the pedal.

**Where is the rest? Not lost in a badly designed machine. It is the price of hurry.** This article reads the bill, line by line.

## The promise

At $25\,^\circ\mathrm C$ and $1\,\mathrm{bar}$, for $\rm H_2+\tfrac12O_2\to H_2O$ as a liquid, the [tables](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2) give $\Delta H=-285.8\,\mathrm{kJ/mol}$ and $\Delta S=-163\,\mathrm{J/(mol\,K)}$. So $\Delta G=-237.1\,\mathrm{kJ/mol}$. Two electrons pass for each molecule:

$$
E=\frac{237\,100}{2\times96\,485}=1.229\,\mathrm V .
$$

The entropy is negative, because one and a half molecules of gas become a drop of liquid. The cell must give the heat $T\Delta S=49\,\mathrm{kJ}$ to the room, even if it is perfect. When it is warmer, this duty costs more. The voltage falls by $0.85\,\mathrm{mV}$ for each kelvin, to $1.18\,\mathrm V$ at $80\,^\circ\mathrm C$.

This is strange for somebody who has learned about engines. **An engine wants to be hot, and a fuel cell wants to be cold.**

{{experiment:burn-or-wire}}

### Does it beat Carnot?

You may read that fuel cells are not bound by Carnot's limit. At $80\,^\circ\mathrm C$ a Carnot engine reaches 16% and the perfect cell more than 90% (here counted with the water as vapor). So the statement seems right.

But look at the dashed line in the experiment. Let an engine use the waste heat of the cell. What the cell loses at high temperature, the engine gains, exactly. The sum does not depend on the temperature. It is always $94.5\%$.

Now ask for the temperature at which hydrogen could burn *without any waste*. This is where burning and splitting are in balance, $\Delta G=0$, so $T^*=\Delta H/\Delta S$. A Carnot engine with its hot side there has the efficiency

$$
1-\frac{T_0}{T^*}=1-\frac{T_0\Delta S}{\Delta H}=\frac{\Delta G(T_0)}{\Delta H}.
$$

This is the efficiency of the fuel cell. So the cell and the best possible engine have *the same* limit. The cell does not break Carnot's law. It only avoids the furnace of 5400 kelvin that no material could stand. (The number is rough, since we kept $\Delta H$ and $\Delta S$ constant.)

## The first bill: getting started

At rest the oxygen electrode is not quiet. Oxygen is constantly being turned into water and back, with equal traffic in both directions. We call this traffic $j_0$, the **exchange current**. A net current appears when you tilt the balance.

To react, a molecule has to cross a barrier. Lower the voltage by $\eta$, and a part of the electrical energy, $\alpha F\eta$, helps it over. The forward traffic grows by a [Boltzmann factor](thermodynamic-laws-and-kinetic-limits.html), and soon the backward one can be neglected:

$$
j=j_0\,e^{\alpha F\eta/RT}
\qquad\Longrightarrow\qquad
\boxed{\eta=\frac{RT}{\alpha F}\ln\frac{j}{j_0}}
$$

Julius Tafel found this law in 1905 by experiment. With $\alpha=1$ it gives $70\,\mathrm{mV}$ for each factor of ten at $80\,^\circ\mathrm C$, and [$65$ to $70$](https://www.mdpi.com/1996-1944/15/1/78) are measured.

For hydrogen $j_0$ is large, and we may ignore the loss. For oxygen it is miserable. The two atoms hold together with a strong double bond, and four electrons and four protons are needed to finish the job. The traffic at rest is about a *millionth* of an ampere on each square centimeter, on platinum. If you want one ampere, you need almost six factors of ten, and each costs $70\,\mathrm{mV}$. That is $0.4\,\mathrm V$, a third of everything.

The logarithm is cruel and kind. Cruel, since even a tiny current costs $0.3\,\mathrm V$. Kind, since the next factor of ten costs little.

## The second and the third bill

**Resistance.** Protons have to walk through the skin. This loss is $jR$, as in any wire. With $R=0.06\,\Omega\,\mathrm{cm^2}$ it is $60\,\mathrm{mV}$ at $1\,\mathrm{A/cm^2}$.

**Supply.** Oxygen must [diffuse](diffusion-and-chemical-potential.html) through a porous layer, against the water that comes out. The flow is proportional to the difference in concentration. It is largest when the concentration at the catalyst is zero. No voltage can make the flow larger than this limiting current $j_L$. On the way there the concentration falls to the share $1-j/j_L$, and the starting loss rises by $-b\log_{10}(1-j/j_L)$, with the same $b=70\,\mathrm{mV}$.

$$
E(j)=E_{\rm rev}-b\log_{10}\frac{j}{j_0}-jR+b\log_{10}\!\left(1-\frac{j}{j_L}\right)
$$

{{experiment:hurry-the-cell}}

## Worked example: a model that is tested once

The U.S. Department of Energy [lists](https://www.energy.gov/cmei/fuels/doe-technical-targets-polymer-electrolyte-membrane-fuel-cell-components) what a good cell with hydrogen and air could do in 2015: $0.24\,\mathrm{A/cm^2}$ at $0.8\,\mathrm V$, and a rated power of $0.81\,\mathrm{W/cm^2}$. We read the rated point as $0.67\,\mathrm V$. Can we predict the second number from the first? (We ignore that the oxygen in air is dilute. For the reversible voltage this is only about $10\,\mathrm{mV}$.)

**Reason first.** We know $E_{\rm rev}$, $b$, and roughly $R$. One point gives $j_0$. If the first two losses are enough, the second point must follow.

**Calculate.** At $0.24$ we have $1.182-0.8-0.24\times0.06=0.368\,\mathrm V$ for the start. This is $5.2$ factors of ten, so $j_0=1.4\times10^{-6}\,\mathrm{A/cm^2}$. At $0.67\,\mathrm V$ the balance $0.512=0.07\log_{10}(j/j_0)+0.06\,j$ gives $j=1.5\,\mathrm{A/cm^2}$, and a power of $1.0\,\mathrm{W/cm^2}$.

**Judge.** Measured is $0.81$. We promise a quarter too much. The error grows with the current, and it has the sign of a missing loss. This points to the oxygen supply. With $j_L=2.3\,\mathrm{A/cm^2}$ the second point fits too. But now both points are used up, and nothing is left for a test. If somebody gives you a third, measured in pure oxygen instead of air, what do you expect? There $j_L$ should be almost five times larger, and the third bill should disappear.

## Where to run it?

Power is voltage times current. It rises, passes a maximum near $2.1\,\mathrm{A/cm^2}$, and falls. Efficiency is proportional to the voltage and falls all the way. At the top of the power curve only 43% of the heat of burning is left as electricity, and more than half is waste heat that has to go through a radiator.

You cannot have both. But look at where the losses sit. A car needs its full power for a few seconds. For the rest of the day it asks for a tenth. A fuel cell is *better* at a tenth, while an engine is worse, because its friction stays the same. The measured [peak efficiency of 60%](https://www.energy.gov/cmei/fuels/doe-technical-targets-fuel-cell-systems-and-stacks-transportation-applications) lies below a quarter of the full power. The design problem [A van that runs on hydrogen](../workbooks/a-van-that-runs-on-hydrogen.html) lets you use this.

**An old idea.** William Grove, a Welsh lawyer who did experiments, described his "gas voltaic battery" to Faraday [in 1842](https://www.aps.org/apsnews/2019/09/grove-letter-faraday-fuel-cell). With many cells in a row he got "an unpleasant shock". He saw hydrogen and oxygen disappear and water appear. The first bill explains why it took more than a century to become useful. Everything depended on the surface where gas, liquid, and metal meet.

## What to watch for

- **Which heat?** Efficiencies are often given for burning to vapor ($242\,\mathrm{kJ/mol}$), and sometimes to liquid ($286$). The same cell has 60% or 51%.
- **A cell at rest.** You will not measure $1.18\,\mathrm V$. A little hydrogen leaks through the skin and reacts directly. The electrode has to carry this hidden current, and the first bill applies to it. So one sees about $0.95\,\mathrm V$.
- **The machine around it.** Pumps and an air compressor take perhaps a tenth of the power.
- **Where does the hydrogen come from?** Made from [methane](heat-and-yield-of-reactions.html), it brings its carbon dioxide with it. A cell can only be as clean as its fuel.

## What we have, and what is missing

Two kinds of numbers describe the cell. $E_{\rm rev}$ comes from thermodynamics, and nobody can improve it. $j_0$, $R$, and $j_L$ come from materials, and people improve them every year. It is worth knowing which of the two you are arguing about.

We have not explained *why* $j_0$ is so small. This needs the [height of the barrier](thermodynamic-laws-and-kinetic-limits.html#22-equilibrium-thermodynamics-does-not-determine-kinetics), and the theory of rates is a branch that this book has not grown yet.

## Right for the wrong reason?

**You see:** you add platinum, and the voltage at every current rises.

**Your explanation:** more catalyst makes the reaction more favorable.

**A rival:** a catalyst never changes $\Delta G$. It only gives more places and lower barriers, so $j_0$ rises.

**What would decide?** Look at the *shape* of the gain. If $\Delta G$ had changed, the reversible voltage would rise. In the rival's picture every factor of ten in $j_0$ lifts the curve by the same $70\,\mathrm{mV}$, and the voltage can never pass the reversible value. A concentration cell with the same catalyst on both sides must not change at all. If it did, you could build [a machine that runs forever](../workbooks/the-catalyst-that-cheated.html).

## Test your intuition

**You double the pressure of the air. What is the gain in voltage from thermodynamics alone? Why do engineers see more?**

<details><summary>Compare your reasoning</summary>

Nernst gives $\frac{RT}{4F}\ln2=5\,\mathrm{mV}$ at $80\,^\circ\mathrm C$, since one oxygen takes four electrons. But more oxygen also doubles the traffic at rest, about $20\,\mathrm{mV}$, and doubles the limiting current, which matters most at high current. The small thermodynamic gain is the least important one.

</details>

**Somebody proposes a cell at $800\,^\circ\mathrm C$ although the reversible voltage is lower there. Why could this be wise?**

<details><summary>Compare your reasoning</summary>

The promise falls by about a sixth, but the first bill nearly vanishes, because barriers are easy to cross when it is hot. Cheap metals can replace platinum. And the waste heat is now hot enough to drive a turbine. Cell and engine together come closer to the common limit.

</details>

**At the point of highest power, you make the cell area twice as large and ask for the same power. What happens to the hydrogen consumption?**

<details><summary>Compare your reasoning</summary>

Each square centimeter now carries less than half the current, at a higher voltage. The voltage rises from about $0.54$ to $0.72\,\mathrm V$. The hydrogen consumption falls by the same ratio, about a quarter. You have bought efficiency with area.

</details>
