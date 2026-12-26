<!-- Engines, refrigeration, and property diagrams | Analyze Otto and Carnot cycles, cooling performance, the classical second law, and coordinated state diagrams. -->
**Play first.** Can you build an engine whose working substance is a set of tiny switches? You may heat them, cool them, and stretch or shrink the step between their two positions. Plan four strokes on paper. Then run the [two-level engine](../lab/microscopic-cycles.html#two-level-otto-cycle), and find settings where it gives work and settings where it swallows it.

## In plain words

Why can we not turn heat completely into work? Energy would be conserved. The obstacle is the *freedom* that comes with the heat.

Take 1000 J from a reservoir at 600 K. With it come $1000/600=1.67$ J/K of entropy. Work carries no entropy. So if everything left as work, the entropy would have nowhere to go, and the engine could not return to its starting state.

It must be thrown out with some heat. At 300 K, carrying away $1.67$ J/K takes $300\times1.67=500$ J. So at least 500 J have to be given up, and at most 500 J can become work. **The cold side is not a design fault. It is the drain for the entropy.** A colder drain is a better one, because each joule carries more entropy away.

This argument did not mention steam, pistons, or molecules. That is why the limit holds for every engine, including one that is built from tiny switches. We now build exactly that engine, because in it you can watch every stroke.

**And backward?** A refrigerator uses work to pump entropy uphill. The kitchen has to receive the heat from the food *and* the work of the compressor. Put your hand behind your refrigerator and feel both.

## An engine made of switches {#12-a-microscopic-heat-engine-the-two-level-otto-cycle}

We know how to lift the rungs and how to let units climb. An engine does both in a clever order: *let the units climb where the rungs are high, and let them fall where the rungs are low.* Each unit then takes in a large portion of heat and gives back a small one. The difference comes out as work. You can also see it in the strokes between. When many units are up, we lower the rungs, and the crowd pushes: we receive work. When few units are up, we raise the rungs again, and this costs little.

There is a hot reservoir at $T_H$ and a cold one at $T_C$, and the gap switches between $\epsilon_H$ (large) and $\epsilon_C$ (small).

| Stroke | What happens | Heat into the units | Work done by the units |
|---|---|---:|---:|
| 1. Hot contact | units climb, $x_C\to x_H$, at the large gap | $N\epsilon_H(x_H-x_C)$ | $0$ |
| 2. Lower the rungs | isolated, many units up | $0$ | $+Nx_H(\epsilon_H-\epsilon_C)$ |
| 3. Cold contact | units fall, $x_H\to x_C$, at the small gap | $-N\epsilon_C(x_H-x_C)$ | $0$ |
| 4. Raise the rungs | isolated, few units up | $0$ | $-Nx_C(\epsilon_H-\epsilon_C)$ |

Here $x_H$ and $x_C$ are the equilibrium populations at each contact, $x=1/(1+e^{\epsilon/k_BT})$. Add up the last column:

$$
\boxed{W_{\rm out}=N(\epsilon_H-\epsilon_C)(x_H-x_C)}.
$$

The work is the area of a rectangle, as in every [loop](microscopic-energy-transfer.html#3-cycles-and-the-geometrical-meaning-of-work). A petrol engine follows the same four steps, with a volume instead of a gap. It is called the **Otto cycle**.

**When does it work?** We need $x_H>x_C$: more units must be up after the hot contact, although the rungs are higher there. That requires $\epsilon_H/T_H<\epsilon_C/T_C$. So a hot and a cold body are not enough. If the gap is stretched too far, the machine swallows work, takes heat from the *cold* side, and has become a refrigerator.

**How good is it?** Divide the work by the heat from the hot side. The populations cancel:

$$
\boxed{\eta=\frac{W_{\rm out}}{Q_H}=1-\frac{\epsilon_C}{\epsilon_H}}.
$$

The condition for running gives $\epsilon_C/\epsilon_H>T_C/T_H$. So the efficiency always stays below $1-T_C/T_H$. This limit has appeared by itself, from a machine of switches.

### Where is the loss? {#entropy-production-of-the-otto-cycle}

The strokes with work are perfect. The contacts are not. At the beginning of stroke 1 the units are colder than the hot reservoir, and heat falls across the difference. The same happens at the cold side. The entropy generated in one cycle is

$$
S_{\rm gen}=N(x_H-x_C)\left(\frac{\epsilon_C}{T_C}-\frac{\epsilon_H}{T_H}\right)\ge0 .
$$

Both factors have the same sign, so the product is never negative. Bring $\epsilon_H/T_H$ and $\epsilon_C/T_C$ close together, and the loss vanishes. Then $x_H$ approaches $x_C$, and the work vanishes too. **The perfect version of this engine does nothing.**

{{experiment:two-level-otto-cycle}}

<details class="scientific-extension">
<summary>Optional: close to the edge where the engine stops</summary>

To approach the zero-output boundary from the engine side, hold $b_H=\epsilon_H/(k_BT_H)>0$ and both reservoir temperatures fixed. Vary $\epsilon_C=k_BT_C(b_H+a)$, with $a=b_C-b_H$. The engine regime has $0<a<b_H(T_H/T_C-1)$ so the gap ordering is preserved. With $x_H$ fixed, $x_H-x_C=x_H(1-x_H)a+O(a^2)$, giving

$$
\frac{S_{\rm gen}}{Nk_B}=a(x_H-x_C)=x_H(1-x_H)a^2+O(a^3),
$$

$$
W_{\rm out}=Nk_B[(T_H-T_C)b_H-T_Ca](x_H-x_C)
=Nk_B(T_H-T_C)b_H\,x_H(1-x_H)a+O(a^2).
$$

The exact efficiency deficit on this engine branch is $\eta_{\rm Carnot}-\eta_{\rm Otto}=(T_C/T_H)a/b_H$. Near $a=0$ the work per cycle vanishes linearly, while entropy generation vanishes quadratically. Both heats and work are zero at the boundary itself, so the efficiency ratio is undefined there. A power prediction would also require a cycle duration.

</details>

## No engine can do better {#13-carnot-s-bound-for-arbitrary-working-substances}

Is the limit special to switches? Draw a box around *any* engine that works in cycles between two reservoirs. Forget what is inside. After one cycle the engine is back in its starting state, so its own energy and entropy have not changed. The accounts are:

$$
W_{\rm out}=Q_H-Q_C,\qquad S_{\rm gen}=\frac{Q_C}{T_C}-\frac{Q_H}{T_H}\ge0 .
$$

The second line says how much heat must go to the cold side: at least $Q_H\,T_C/T_H$. Insert it into the first:

$$
\boxed{\eta=\frac{W_{\rm out}}{Q_H}\le1-\frac{T_C}{T_H}}.
$$

This is **Carnot's limit**. It contains no steam, no levels, and no pistons. Sadi Carnot found it in 1824, before the first law was known and while he still believed that heat was a fluid. A picture can be wrong and lead to something right, if one asks a question that is simple enough.

For a real engine the lost work follows from the same two lines:

$$
\boxed{W_{\rm out}=Q_H\left(1-\frac{T_C}{T_H}\right)-T_CS_{\rm gen}}.
$$

{{experiment:engine-irreversibility-budget}}

## Can the switches reach the limit? {#14-a-reversible-two-state-carnot-cycle}

Yes, if we avoid every temperature difference. Replace the two contacts at a fixed gap by contacts at a fixed *temperature*. While the crowd touches the hot reservoir, lower the rungs slowly. Units climb all the time, but always in balance with the reservoir. Then isolate the crowd and lower the rungs further until its temperature has fallen to $T_C$. Do the same in reverse on the cold side.

| Stroke | Temperature | Populations | Heat into the units |
|---|---|---|---:|
| Lower the rungs in hot contact | $T_H$ | $x_a\to x_b$ | $T_H\Delta S$ |
| Lower the rungs, isolated | falls to $T_C$ | $x_b$ | $0$ |
| Raise the rungs in cold contact | $T_C$ | $x_b\to x_a$ | $-T_C\Delta S$ |
| Raise the rungs, isolated | rises to $T_H$ | $x_a$ | $0$ |

The entropy taken in on the hot side, $\Delta S$, is thrown out completely on the cold side. Nothing is generated, and

$$
W_{\rm out}=(T_H-T_C)\,\Delta S,\qquad\eta=1-\frac{T_C}{T_H}.
$$

This is the **Carnot cycle**. In a diagram of temperature against entropy it is a simple rectangle. The upper edge is the heat taken in, the lower edge the heat given away, and the area between them is the work.

It gives a finite amount of work per cycle. But it needs to be in balance at all times, so each cycle takes forever. The *power* is zero. Real engines give up some efficiency in order to run at all.

{{experiment:two-state-carnot-cycle}}

## Run it backward {#15-refrigeration-and-heat-pumps}

A refrigerator takes heat $Q_C$ from the cold side, needs the work $W_{\rm in}$, and gives $Q_H=Q_C+W_{\rm in}$ to the warm side. The entropy account now says that enough heat must arrive on the warm side to carry the entropy away. This requires a minimum of work:

$$
W_{\rm in}\ge Q_C\left(\frac{T_H}{T_C}-1\right).
$$

The measure of success is the heat moved per unit of work, called the **coefficient of performance**:

$$
\boxed{\mathrm{COP}_{\rm cooling}=\frac{Q_C}{W_{\rm in}}\le\frac{T_C}{T_H-T_C},\qquad
\mathrm{COP}_{\rm heating}=\frac{Q_H}{W_{\rm in}}\le\frac{T_H}{T_H-T_C}}.
$$

These numbers can be much larger than one. Nothing is created. The work only *moves* heat, and moving it up a small step is cheap. If the two temperatures are close, a little work goes a long way. For very low temperatures it becomes expensive: to take one joule from $4\,\mathrm K$ and deliver it at $300\,\mathrm K$, even an ideal machine needs $74$ joules.

{{experiment:refrigerator-heat-pump}}

## Three sentences that say the same {#16-classical-statements-of-the-second-law-and-cyclic-inequality}

The second law was first stated in words, by people who built and studied machines.

- **Kelvin and Planck:** no cyclic machine can take heat from one reservoir and turn all of it into work, with no other effect. *In our account: the reservoir would lose entropy, and nobody would gain it.*
- **Clausius:** no cyclic machine can move heat from cold to hot with no other effect. *The cold side would lose more entropy than the hot side gains.*
- **For any cycle:** the sum of each heat, divided by the temperature at which it enters, is never positive:

$$
\oint\frac{\delta Q}{T}\le0 .
$$

The last one is the **Clausius inequality**. A cycle must send out the entropy that it takes in, *and* the entropy that it makes. All three follow from $S_{\rm gen}\ge0$.

## Maps of a process {#17-property-diagrams-one-state-space-many-descriptions}

Two numbers fix the state of our crowd, for example $x$ and $\epsilon$. But we may choose any two. In the same way a city can be drawn as a street map or as a map of altitudes. It is the same city, and each map is good for a different question.

| Diagram | What is a straight line? | What is an area? |
|---|---|---|
| Force against control, such as $P$ against $V$ | fixed control: vertical | work |
| Temperature against entropy | isothermal: horizontal. Reversible adiabatic: vertical | heat |

In a closed loop the net heat equals the net work, so both diagrams enclose the same area. In the first you see what the machine does, and in the second why it cannot do better.

One warning: the area under a curve is the heat or the work only if the process is reversible. The map shows the states. It does not show what was wasted between them.

{{experiment:coordinated-property-diagrams}}

## Worked example: heat a house with gas or with electricity?

A house needs $10\,\mathrm{kW}$ at $20\,^\circ\mathrm C$ while it is $0\,^\circ\mathrm C$ outside. A gas boiler turns $95$ percent of the fuel energy into heat. A power plant turns $50$ percent into electricity, and a heat pump in the house reaches $40$ percent of the ideal performance. Which one needs less fuel?

1. **Reason.** The boiler takes heat from a flame and lets it fall to $20\,^\circ\mathrm C$ without using the fall. The other way uses the fall in the power plant and spends the work to lift heat from outside. It should win if the machines are good.
2. **Boiler.** $10/0.95=10.5\,\mathrm{kW}$ of fuel.
3. **Heat pump.** The ideal value is $293/20=14.7$. Forty percent of this is $5.9$. It needs $10/5.9=1.7\,\mathrm{kW}$ of electricity, made from $3.4\,\mathrm{kW}$ of fuel.
4. **Judge.** The heat pump needs a third of the fuel. On a very cold day with old radiators the lift may be $60$ kelvins instead of $20$, and the ideal value falls to about $5.5$. With forty percent of that it needs $9\,\mathrm{kW}$ of fuel, and the advantage is nearly gone. *Before you improve the machine, reduce the lift.*

## What we have, and what is missing

Between two temperatures, the entropy account limits every machine, whatever it is made of. The colder the cold side, the better the engine and the harder the work of the refrigerator. This raises a question. Is there a coldest temperature, and what happens to entropy there?

## Right for the wrong reason?

**You see:** a careful engine reaches 35%, although Carnot allows 50%.

**Your explanation:** friction ate the rest.

**A rival:** the engine has no friction at all, but its heat falls across a temperature difference when it enters and leaves. Our two-level Otto engine is of this kind. Its missing work was lost at the contacts.

**What would decide?** Make an entropy account for each stroke. Friction shows up in the strokes that do work. The other loss shows up in the strokes that exchange heat. The remedy is different too: one needs oil, and the other needs a better match between the temperatures.

## Test your intuition

**You leave the refrigerator door open to cool the kitchen. What happens?**

<details><summary>Compare your reasoning</summary>

The kitchen becomes warmer. All heat taken from the front is given back behind, together with the work of the compressor.

</details>

**An electric heater turns 100% of its electricity into heat. How can a heat pump do better?**

<details><summary>Compare your reasoning</summary>

It does not make heat but moves it. Between 0 °C and 20 °C an ideal pump could deliver $293/20\approx15$ joules for each joule of work. Real ones deliver perhaps 3 to 5. The heater wastes the ability of electricity to move heat.

</details>

**Which helps an engine more, a hot side that is 50 K hotter, or a cold side that is 50 K colder?**

<details><summary>Compare your reasoning</summary>

The colder drain, for the ideal limit. From 600 K and 300 K, the limit rises from 50% to 58% with a colder drain and to 54% with a hotter source. In practice the river has the temperature that it has, so engineers push the hot side.

</details>
