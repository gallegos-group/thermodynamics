<!-- Energy carried by flow | Follow matter through pumps, turbines, nozzles, and valves with one balance of energy and one of entropy. -->
**Play first.** You want a gas to flow faster. Do you make the pipe narrower or wider? Most people are sure. [Raise the pressure](../lab/flow-and-cycles.html#gas-through-a-nozzle) and look at the shape the gas asks for.

## In plain words

You enter a crowded bus. You bring what is in your pockets. But somebody behind you also *pushed* you in, and the people inside felt the push.

A kilogram of fluid that enters a machine does the same. It brings its internal energy, and it is pushed in by the fluid behind it. For steam at 100 °C and atmospheric pressure:

- in its pockets: 2506 kJ
- the push, $Pv=101\ \mathrm{kPa}\times1.67\ \mathrm{m^3}$: 170 kJ
- together: 2676 kJ

The sum is the enthalpy. **It is the energy that arrives with matter that flows.** You will find it in every steam table, and now you know why the tables list this number.

With it, a power plant becomes simple bookkeeping. Write down what enters and what leaves. If a kilogram of steam enters a turbine with 3400 kJ and leaves with 2300, and no heat was lost, then 1100 kJ went into the shaft. You did not have to know the shape of a single blade.

## What does a molecule bring through the door?

So far a system stood still and we watched it. A chemical plant never stands still. Steam rushes through a turbine, gas is squeezed in a compressor, and liquid passes a valve. New molecules replace the old ones every second.

We already know how to count molecules that [cross a boundary](matter-crossing-a-boundary.html). Now ask what each of them carries. Draw an imaginary box around a machine. A kilogram enters. It brings its internal energy $u$. But it does not enter by itself. The fluid behind it must push it in, against the pressure $P$ at the entrance, and sweep out the volume $v$. This push delivers the work $Pv$. So the box gains $u+Pv$.

We have met this sum. It is the enthalpy $h$. **Enthalpy is the energy that flowing matter brings, including the push that gets it through the door.** This is why tables for engineers list $h$ and not $u$.

A moving kilogram also has kinetic energy $\tfrac12 c^2$, where $c$ is its speed, and potential energy $gz$.

## Two balances for every machine

Let heat $\dot Q$ and shaft work $\dot W$ enter the box each second. If nothing accumulates, the energy that enters must leave. For one stream with mass flow $\dot m$:

$$
\boxed{\dot Q+\dot W=\dot m\left[\left(h+\tfrac12c^2+gz\right)_{\rm out}-\left(h+\tfrac12c^2+gz\right)_{\rm in}\right]}.
$$

Entropy also rides along with matter. Heat that enters at temperature $T$ brings $\dot Q/T$. In addition, entropy can be created inside:

$$
\boxed{\dot S_{\rm gen}=\dot m\,(s_{\rm out}-s_{\rm in})-\frac{\dot Q}{T}\ge0}.
$$

The first balance says what is conserved. The second says what is possible. They are the same two laws as before, written for a place instead of a fixed set of molecules.

<details class="scientific-extension">
<summary>Mathematics: balances that change in time</summary>

If the box fills or empties, the difference accumulates:

$$
\frac{d(mu)}{dt}=\dot Q+\dot W+\sum_{\rm in}\dot m h-\sum_{\rm out}\dot m h,\qquad
\frac{d(ms)}{dt}=\frac{\dot Q}{T}+\sum_{\rm in}\dot m s-\sum_{\rm out}\dot m s+\dot S_{\rm gen}.
$$

Kinetic and potential terms are left out. Look closely at the left side of the first equation. The matter *inside* counts with $u$, and matter that *crosses* counts with $h$. Integrate over the filling of an empty, insulated tank from a pipe. All matter that ends inside entered with $h_{\rm in}$, so $u_{\rm final}=h_{\rm in}$. For an ideal gas with constant heat capacities $C_VT_{\rm final}=C_PT_{\rm in}$. The gas in the tank is warmer than the pipe by the factor $\gamma=C_P/C_V$. The pushing work is trapped inside. For air at $300\,\mathrm K$ this gives $420\,\mathrm K$.

</details>

## How large are the terms?

Estimate before you calculate. Heating a kilogram of water by one kelvin takes $4.2\,\mathrm{kJ}$. The same energy

- lifts the kilogram by $430$ meters,
- accelerates it to $92\,\mathrm{m/s}$, or $330$ kilometers per hour.

Evaporating the kilogram takes about $2300\,\mathrm{kJ}$. So in most equipment height and speed can be ignored. The enthalpy decides. There is one exception, a machine built to make speed.

| Machine | What is left of the energy balance | Ideal limit |
|---|---|---|
| Heat exchanger | $\dot Q=\dot m\,\Delta h$ | equal temperatures at one end |
| Valve | $h_{\rm out}=h_{\rm in}$ | never reversible |
| Pump, compressor | $w=h_{\rm out}-h_{\rm in}$ | $s_{\rm out}=s_{\rm in}$ without cooling |
| Turbine | $-w=h_{\rm in}-h_{\rm out}$ | $s_{\rm out}=s_{\rm in}$ |
| Nozzle | $\tfrac12c^2=h_{\rm in}-h_{\rm out}$ | $s_{\rm out}=s_{\rm in}$ |

You do not need a new law for a new machine. Cross out what is zero, and read what is left.

## Speed from disorder: the nozzle

Gas in a tank has molecules that fly in all directions at hundreds of meters per second. Yet the gas goes nowhere. A nozzle lets it expand in one direction. The random motion becomes orderly motion, and the gas cools.

How fast can it go? At most all of its enthalpy turns into motion:

$$
c_{\max}=\sqrt{2h}=\sqrt{\frac{7RT}{M}}\quad\text{for a gas of diatomic molecules.}
$$

Compare this with the [typical molecular speed](mathematics-for-many-particles.html) $\sqrt{3RT/M}$. The jet can be faster than its own molecules were, because rotation and the push of the neighbors also contribute. For air at $300\,\mathrm K$ the limit is $776\,\mathrm{m/s}$. A rocket wants a hot gas of light molecules, and this formula shows why.

{{experiment:gas-through-a-nozzle}}

The channel first narrows, because the gas speeds up. Then something strange happens. Beyond the speed of sound the gas thins out faster than it accelerates. It needs *more* room, and the channel must widen. Gustaf de Laval used such nozzles to drive a [steam turbine with one very fast wheel](https://en.wikipedia.org/wiki/Steam_turbine). Every large rocket has the same shape.

At the narrowest point the gas moves exactly at the speed of sound. A lower pressure outside no longer increases the flow. The news of the lower pressure travels with the speed of sound, and it cannot swim upstream. The flow is **choked**. The leak from a punctured gas cylinder is limited in this way.

## Squeezing a gas

Without cooling, a reversible compression keeps the entropy constant. The gas loses room in space, so it must gain room in energy: it gets hot. We found $TV^{\gamma-1}$ constant for a [box that shrinks](particle-in-a-box.html). In terms of pressure:

$$
\frac{T_2}{T_1}=\left(\frac{P_2}{P_1}\right)^{R/C_P},\qquad w=C_P(T_2-T_1).
$$

From $1$ to $100\,\mathrm{bar}$ air would reach $1110\,\mathrm K$. The hot gas pushes back harder, and this costs work. If we could cool perfectly on the way, the work would be only $w=RT_1\ln(P_2/P_1)$. The practical compromise is to compress in stages and cool the gas between them.

{{experiment:squeezing-in-stages}}

A real compressor needs more work than a reversible one, and a real turbine delivers less. The ratio is the **isentropic efficiency**, typically between $0.7$ and $0.9$. The missing work appears as extra enthalpy at the exit. *Energy is not lost. The gas leaves warmer than it had to, and with more entropy.*

**Why is pumping a liquid so cheap?** The reversible work is $\int v\,dP$. The specific volume of water is about a thousandth of that of low-pressure steam. Raising water to $100\,\mathrm{bar}$ takes $10\,\mathrm{kJ/kg}$. The whole steam engine rests on this difference.

## Reading a property table

For a real fluid $h$ and $s$ come from an equation of state plus the ideal-gas heat capacity, as we saw for [real fluids](energy-entropy-and-fugacity-of-real-fluids.html). For water the work has been done with great care. The values below are from the [IAPWS reference equation](https://doi.org/10.1063/1.1461829), per kilogram.

| $T$ (°C) | $P^{\rm sat}$ (bar) | $h$ liquid (kJ) | $h$ vapor (kJ) | $s$ liquid (kJ/K) | $s$ vapor (kJ/K) |
|---:|---:|---:|---:|---:|---:|
| $25$ | $0.0317$ | $105$ | $2547$ | $0.367$ | $8.557$ |
| $45$ | $0.096$ | $188$ | $2582$ | $0.639$ | $8.163$ |
| $100$ | $1.014$ | $419$ | $2676$ | $1.307$ | $7.354$ |
| $200$ | $15.5$ | $852$ | $2792$ | $2.331$ | $6.430$ |
| $300$ | $85.9$ | $1345$ | $2750$ | $3.255$ | $5.706$ |

Read it with the eyes of statistical mechanics.

- **Check it.** The two phases have [equal Gibbs energy](why-a-fluid-splits-in-two.html), so $h_{\rm vap}-h_{\rm liq}$ must equal $T(s_{\rm vap}-s_{\rm liq})$. At $100\,^\circ\mathrm C$: $2257$ against $373.15\times6.047=2256$. The table passes.
- **The gap closes** toward the critical point at $374\,^\circ\mathrm C$. The phases become alike.
- **The vapor column hardly changes.** Hotter vapor has more energy per molecule, but it is also denser, and attraction takes the gain back.
- **The zero is a choice.** Only differences have meaning. Never mix two tables with different zeros.

For a wet mixture with the vapor share $q$ (called **quality**), each property is an average: $h=(1-q)h_{\rm liq}+q\,h_{\rm vap}$. This is the lever rule once more.

## Worked example: a turbine

Steam at $100\,\mathrm{bar}$ and $500\,^\circ\mathrm C$ has $h=3375\,\mathrm{kJ/kg}$ and $s=6.599\,\mathrm{kJ/(kg\,K)}$. It expands to a condenser at $45\,^\circ\mathrm C$. The turbine has an isentropic efficiency of $85$ percent. What work does it give?

1. **Reason.** The entropy of vapor at $45\,^\circ\mathrm C$ is $8.16$. Our steam has only $6.6$. It cannot stay completely vapor. Some must condense to give the rest enough entropy.
2. **Ideal exit.** $q=(6.599-0.639)/(8.163-0.639)=0.792$. Then $h=188+0.792\times2394=2084\,\mathrm{kJ/kg}$.
3. **Ideal work.** $3375-2084=1291\,\mathrm{kJ/kg}$. The real turbine gives $0.85\times1291=1097$.
4. **Real exit.** $h=3375-1097=2278\,\mathrm{kJ/kg}$, so $q=0.873$. The waste has dried the steam a little.
5. **Judge.** One kilogram per second gives about a megawatt, enough for several hundred homes. And the steam still carries more than two thousand kilojoules per kilogram into the condenser. The next article asks whether this waste can be avoided.

## What to watch for

- **Steady means steady at each place.** A molecule may still change greatly on its way through.
- **Which temperature in $\dot Q/T$?** The one at the boundary where the heat crosses. Choose a larger box and the creation of entropy between machine and surroundings moves inside.
- **Equilibrium inside.** We assign $T$, $P$, and $h$ to a moving fluid. This assumes that molecules collide often enough to share their energy locally. In shock waves or very thin gases it fails.

## Right for the wrong reason?

**You see:** a tank becomes hot when a gas flows in from a pipe.

**A rival:** friction at the valve heats the gas.

Friction moves energy around and brings none in. Choose an ideal gas and compare two valves, one narrow and one wide. The final temperature of an insulated tank is the same, $\gamma T$ if the tank began empty. It does not depend on the valve at all. The heat came from the work with which the gas behind pushed the gas in front.

## Test your intuition

Answer each question in words before opening the reply.

**Air leaks from a tire. The rubber near the valve becomes cold. Is this the cooling in a valve or in a nozzle?**

<details><summary>Compare your reasoning</summary>

Mostly the nozzle. The air speeds up at the expense of its enthalpy and is cold while it is fast. When it slows down in the surroundings, it warms again to almost the temperature in the tire. A gas passing slowly through a valve would hardly change its temperature, because $h$ is constant and air at a few bar is almost ideal.

</details>

**An open refrigerator stands in a closed, insulated kitchen. Does the kitchen get cooler?**

<details><summary>Compare your reasoning</summary>

No, warmer. Draw the box around the kitchen. Only electrical work enters, and no heat leaves. The energy inside must rise.

</details>

**Two streams of water, hot and cold, mix in a faucet. No heat is lost. Has anything been lost?**

<details><summary>Compare your reasoning</summary>

Energy is conserved, but entropy is created. Before mixing, the temperature difference could have driven a small engine. Afterwards it cannot. The last article of this part puts a price on it.

</details>

**Why does a turbine need many rows of blades, while a compressor needs even more?**

<details><summary>Compare your reasoning</summary>

Each row can handle only a limited change of speed. In a compressor the gas flows toward higher pressure and tends to break away from the blades, so each row must do less.

</details>
