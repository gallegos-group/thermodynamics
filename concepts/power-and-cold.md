<!-- Power and cold from a fluid that boils | Follow water through a power plant, pump heat uphill, and liquefy air with one valve. -->
**Play first.** You may improve one thing in a power plant: hotter steam, higher pressure, or colder cooling water. Which would you pay for? Place your bet, then [turn one knob at a time](../lab/flow-and-cycles.html#steam-power-cycle).

## In plain words

An engine pushes a fluid out and has to push it back in. Whatever the return costs is lost from the profit. So make the return cheap.

Take one kilogram of water and bring it to 100 bar, in two ways.

- **As a liquid.** It has a volume of one liter, and it hardly changes. The work is pressure times volume, $10^7\ \mathrm{Pa}\times0.001\ \mathrm{m^3}=10$ kJ.
- **As a vapor.** At 500 K, squeezing it from 1 to 100 bar takes about $\frac{RT}{M}\ln100\approx1060$ kJ, if it behaves as an ideal gas.

The liquid is a hundred times cheaper. **So let the fluid condense, push it back while it is small, and let it boil again.** This is the whole secret of the steam plant. The turbine receives about 1100 kJ from each kilogram, and the pump asks for 10.

Run the same trick backward, and you have a refrigerator. A liquid that boils in a cold place takes up a lot of heat there. Compress its vapor, let it condense in a warm place, and it gives the heat away. The machine in your kitchen and the power plant are the same loop, walked in two directions.

## Why boil water to move a train?

A [cycle between two temperatures](engines-refrigeration-and-property-diagrams.html#13-carnot-s-bound-for-arbitrary-working-substances) cannot do better than Carnot. Nothing in that statement mentions water, steam, or boiling. Why then do power plants boil water?

The answer is a trick with volume. An engine must push the fluid back to high pressure in every cycle. That costs $\int v\,dP$. With a gas this takes a large part of the work that the expansion delivers. If the fluid *condenses* first, its volume shrinks more than ten thousand times, and pushing it back costs almost nothing. Then it boils, regains its volume, and expands. **We compress while the molecules hold on to each other and expand while they are free.** Part IV explained why a fluid splits into two phases. Here we make a living from it.

There is a second benefit. Boiling and condensing take place at constant temperature. This is what the Carnot cycle asks for, and it is hard to arrange with a gas.

## The steam cycle

Four machines in a ring, each with one line of the energy balance:

1. **Pump.** Liquid from the condenser goes to boiler pressure. $w_{\rm pump}=v\,\Delta P$.
2. **Boiler.** Liquid warms, boils, and is superheated. $q_{\rm in}=h_3-h_2$.
3. **Turbine.** Steam expands and does work. $w_{\rm out}=h_3-h_4$.
4. **Condenser.** The wet steam gives heat to a river or to the air. $q_{\rm out}=h_4-h_1$.

This is the Rankine cycle. Around the ring the energies cancel, so the net work is the difference between the two heats.

There is a simple way to see what limits it. Let $\bar T$ be the average temperature at which heat enters, $\bar T=q_{\rm in}/(s_3-s_1)$. For ideal machines

$$
\boxed{\eta=1-\frac{T_{\rm cold}}{\bar T}}.
$$

This looks like Carnot, with the average in place of the maximum. The flame may be at $2000\,\mathrm K$ and the steam at $773\,\mathrm K$. What matters is the average, and that is pulled down by the cool water that must first be warmed and boiled.

{{experiment:steam-power-cycle}}

Try the three controls. A hotter boiler helps. Higher pressure helps, because boiling then happens at a higher temperature. But the steam ends wetter, and droplets damage the blades. A colder condenser helps greatly. Its pressure is then a small fraction of an atmosphere, so the turbine exhausts into a near vacuum.

**A little history.** Thomas Newcomen's engine cooled and reheated its whole cylinder at every stroke. [Fifteen of them, measured by John Smeaton, averaged about $0.8$ percent](https://peer.asee.org/18853.pdf). James Watt added a separate condenser that stayed cold while the cylinder stayed hot. An engine of his from 1792 reached about $4.7$ percent. All this happened before the first law was known. Carnot wrote his book [in 1824](https://www.e-rara.ch/zut/doi/10.3931/e-rara-9118) to understand machines that already worked. Today a gas turbine whose hot exhaust boils water for a second turbine has passed [$63$ percent](https://www.ge.com/news/press-releases/ges-ha-gas-turbine-delivers-second-world-record-efficiency/).

## Pumping heat uphill

Run the ring backward. A fluid evaporates in a cold place and takes up heat there. A compressor squeezes the vapor. At the higher pressure the fluid condenses in a warm place and gives the heat away. A valve lets the liquid return.

The performance is the useful heat divided by the work. For a refrigerator and for a heat pump the reversible limits are

$$
{\rm COP}_{\rm cold}=\frac{T_C}{T_H-T_C},\qquad {\rm COP}_{\rm hot}=\frac{T_H}{T_H-T_C}.
$$

**The numbers can exceed one, and nothing is wrong.** The work does not become heat to be delivered. It lifts heat that is already there. The less you lift, the more you get for your work. This is why floor heating at $35\,^\circ\mathrm C$ suits a heat pump, and radiators at $60\,^\circ\mathrm C$ do not.

{{experiment:pumping-heat}}

**Why a valve and not a turbine?** The expanding liquid could do a little work. A turbine would have to handle a mixture of liquid and vapor, and the gain is small. In the experiment you can read the price: part of the liquid flashes in the valve and can no longer cool anything.

## Which molecule should do the job?

The two temperatures set the performance. Fluids differ by only a few percent. So the choice rests on other molecular properties:

- **Vapor pressure** near a few bar at both temperatures. Lower would draw in air, and higher needs thick walls.
- **Heat of vaporization.** Ammonia takes up $1100\,\mathrm{kJ/kg}$ in our cycle and propane $280$. Small, sticky molecules carry more per kilogram.
- **What happens when it escapes.** This has written the history.

In the 1920s Thomas Midgley and coworkers searched for a safe replacement for toxic and flammable fluids. They found [chlorofluorocarbons](https://en.wikipedia.org/wiki/Refrigerant), which are stable and harmless to breathe. Their stability was the problem. They survive long enough to reach the ozone layer, as Mario Molina and Sherwood Rowland predicted in 1974. The Montreal Protocol of 1987 phased them out. Their successors, such as R-134a, spare the ozone but warm the climate about $1500$ times as strongly as the same mass of carbon dioxide. Now engineers return to propane, ammonia, and carbon dioxide, whose risks can be handled.

*A molecule was judged by all its properties except the ones that nobody had asked about.* Keep this story in mind when a new material looks perfect.

## Cold enough to liquefy air

Air boils near $80\,\mathrm K$. No common refrigerant reaches this from room temperature. In 1895 Carl von Linde used only a compressor, a heat exchanger, and a [valve](energy-entropy-and-fugacity-of-real-fluids.html#flow-through-a-valve). The cold gas that leaves the valve cools the gas that arrives. The next portion starts colder and ends colder still. [It took three days until the liquid appeared, about three liters per hour](https://www.thechemicalengineer.com/features/cewctw-carl-von-linde-and-william-hampson-cool-inventions/). William Hampson in England had filed for the same idea two weeks earlier.

How much of the gas becomes liquid? Draw a box around the exchanger, the valve, and the liquid tank. Compressed gas enters at $300\,\mathrm K$. Liquid leaves, and the rest leaves as gas at $1\,\mathrm{bar}$, warmed back to $300\,\mathrm K$. No work and no heat cross the box. With a liquid share $y$:

$$
h(300\,\mathrm K,P)=y\,h_{\rm liquid}+(1-y)\,h(300\,\mathrm K,1\,\mathrm{bar})
\quad\Rightarrow\quad
\boxed{y=\frac{h(1\,\mathrm{bar})-h(P)}{h(1\,\mathrm{bar})-h_{\rm liquid}}}.
$$

Look at the top line. It is the difference in enthalpy between dilute and compressed gas *at the same warm temperature*. An ideal gas has none. **Linde's machine runs on nothing but the attraction between molecules.** We calculated this attraction as a [residual enthalpy](energy-entropy-and-fugacity-of-real-fluids.html).

## Worked example: a liter of liquid air

Compress air to $200\,\mathrm{bar}$ at $300\,\mathrm K$. Reference data give $y=0.081$.

1. **Reason.** Only the residual enthalpy at $300\,\mathrm K$ drives the process, and air is far from sticky there. Expect a small yield.
2. **Work of compression** at constant temperature: $RT\ln200/M=8.314\times300\times5.30/0.029=456\,\mathrm{kJ}$ per kilogram of gas.
3. **Per kilogram of liquid:** $456/0.081=5600\,\mathrm{kJ}$.
4. **Compare with the limit.** A reversible machine would need $\Delta h-T_0\Delta s=740\,\mathrm{kJ/kg}$. The simple Linde process reaches about $13$ percent of the ideal, even with a perfect compressor.
5. **Judge.** Where does the rest go? Into the valve, where gas falls from $200$ bar to $1$ and does nothing, and into the exchanger, where warm and cold gas do not match. Modern plants replace most of the valve flow by a turbine.

## What to watch for

- **Efficiency and performance are different ratios.** One divides work by heat, the other heat by work.
- **Ideal cycles are maps.** Friction, pressure drops, and temperature differences in exchangers all cost extra.
- **Cooling water has a temperature too.** The river sets $T_{\rm cold}$. On a hot day a power plant delivers less.

## Right for the wrong reason?

**You see:** a heat pump delivers three units of heat for one unit of electricity.

**A rival:** the meter is wrong, since nothing can have an efficiency of $300\%$.

Measure the third flow. The outdoor air leaves colder than it came. The heat that is missing there is the heat that you gained. When a number looks impossible, look for a flow that nobody has counted before you doubt either the law or the meter.

## Test your intuition

Answer each question in words before opening the reply.

**A plant raises its steam temperature by $50\,\mathrm K$. Another lowers its condenser temperature by $20\,\mathrm K$. Which gains more?**

<details><summary>Compare your reasoning</summary>

Use $\eta=1-T_{\rm cold}/\bar T$. Superheating raises the *average* temperature only a little, because most heat enters below the boiling point. The colder condenser acts with its full weight. The experiment gives about $0.7$ points for the first and $2.3$ for the second.

</details>

**Could the heat rejected by a power plant be used to run the same plant again?**

<details><summary>Compare your reasoning</summary>

No. It leaves at nearly the temperature of the surroundings, so no engine can use it. It can heat homes if the plant condenses at a higher temperature and gives up some work.

</details>

**Would Linde’s machine liquefy helium if it started at $300\,\mathrm K$?**

<details><summary>Compare your reasoning</summary>

No. Helium at $300\,\mathrm K$ is above its inversion temperature. Its residual enthalpy has the other sign, and the valve warms it. The gas must first be cooled by another liquid.

</details>

**An electric heater turns all of its energy into heat. Is it perfect?**

<details><summary>Compare your reasoning</summary>

By the first law, yes. A heat pump with the same electricity delivers three to five times as much. The heater wastes the chance to lift heat. The next article makes this precise.

</details>
