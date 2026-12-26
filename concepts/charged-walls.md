<!-- Charged walls | Follow ions to a charged surface, find how much charge a wall can hold, and catch the theory when it packs ions like ghosts. -->
**What to bring.** The [cloud around an ion](ions-in-solution.html#every-ion-has-a-cloud) and the [functional of a density profile](fluids-in-an-external-field.html#one-quantity-that-knows-everything).

## In plain words

Thermal motion can climb a certain voltage by itself. For one unit of charge at room temperature this is about 25 mV, a sixtieth of the voltage of a small battery. **Each 25 mV on a wall multiplies the ions of opposite charge near it by 2.7, and divides the others by the same factor.**

Try it with salt water of 0.1 mol/L.

| Wall | Opposite ions at the wall |
|---:|---:|
| 25 mV | 0.27 mol/L |
| 50 mV | 0.7 mol/L |
| 100 mV | 5 mol/L |
| 200 mV | 240 mol/L |

The first lines look reasonable. With so many opposite ions close by, the wall is soon hidden, and a few nanometers away nobody notices its charge. This thin double layer of charge can store electricity.

Now look at the last line. A liter of pure water contains only 55 moles of molecules. Where should 240 moles of ions go? The rule has treated the ions as if they had no size. **A good theory tells you itself where it stops being good, if you look at its numbers.** You will see how to repair it.

## How does a battery electrode hide its charge?

Put a metal plate into salt water and give it a positive voltage. Negative ions come closer, and positive ones move away. A few nanometers from the plate, nothing of its charge can be felt. The layer of ions is so thin that it stores a large amount of charge at a small voltage. A supercapacitor is nothing else, folded into a carbon full of pores.

We met this cloud around a single ion. Now the wall is flat and strongly charged, and the weak-potential shortcut of [Debye and Hückel](ions-in-solution.html) no longer holds.

## The same functional, with a long-range force

Ions in a field are a [gas in a field](fluids-in-an-external-field.html). The field, however, is made by the ions themselves. The functional has only two parts:

$$
\Omega=k_BT\sum_i\int\rho_i\left[\ln\frac{\rho_i}{c_0}-1\right]d\mathbf r+\underbrace{\text{energy of the electric field}}_{\text{all charges, on average}} .
$$

Its minimum gives a Boltzmann factor for each ion, $\rho_\pm=c_0\,e^{\mp y}$, where $y=e\psi/(k_BT)$ is the potential in thermal units. One unit is $25.7\,\mathrm{mV}$ at room temperature. The electric potential in turn follows from the charges. Together,

$$
\boxed{\frac{d^2y}{dx^2}=\frac{\sinh y}{\lambda_D^2}}.
$$

This is the **Poisson–Boltzmann equation** for a salt with single charges. Louis Georges Gouy (1910) and David Chapman (1913) solved it, ten years before Debye and Hückel.

<details class="scientific-extension">
<summary>Mathematics: solving it with energy conservation</summary>

Multiply by $dy/dx$ and integrate, as for a particle that rolls in a potential. Far away both $y$ and its slope vanish, so

$$
\frac12\left(\frac{dy}{dx}\right)^2=\frac{\cosh y-1}{\lambda_D^2}\quad\Rightarrow\quad\frac{dy}{dx}=-\frac{2}{\lambda_D}\sinh\frac y2 .
$$

The slope at the wall gives the surface charge $q$ (per area):

$$
q=\sqrt{8\,\epsilon_0\epsilon_r\,k_BT\,c_0}\;\sinh\frac{y_0}{2} .
$$

In water at $25\,^\circ\mathrm C$ this is $11.7\,\mathrm{\mu C/cm^2}\,\sqrt{c_0/(\mathrm{mol/L})}\,\sinh(y_0/2)$. A second integration gives $\tanh(y/4)=\tanh(y_0/4)\,e^{-x/\lambda_D}$.

</details>

**Read the ends.** For small voltages the charge is proportional to the voltage. The ion layer is a capacitor whose plates are one Debye length apart. For large voltages the charge grows exponentially.

## Watch the theory leave the world

Exponential growth should make you suspicious. **Do the numbers.** In a salt of $0.1\,\mathrm{mol/L}$, a wall at $200\,\mathrm{mV}$ has $y_0=7.8$. The counterions at the wall reach $0.1\times e^{7.8}\approx240\,\mathrm{mol/L}$. Pure water has $55$ moles of molecules in a liter. At $400\,\mathrm{mV}$ the theory asks for more than half a million moles per liter.

{{experiment:ions-at-a-charged-wall}}

What is missing? Look at the functional. It contains freedom and the electric field, and nothing about *room*. The ions are points. They can sit inside one another like ghosts.

**Repair it.** Let each ion occupy a cell of size $a$. Then sharing cells costs entropy, just as on a [lattice](liquids-on-a-lattice.html), and the density becomes

$$
\boxed{\rho_\pm=\frac{c_0\,e^{\mp y}}{1+4a^3c_0\,\sinh^2(y/2)}}.
$$

The denominator is the price of room. The density can never exceed $1/a^3$. This correction goes back to J. J. Bikerman in the 1940s and was [worked out for large voltages much later](https://www.mit.edu/~bazant/papers/pdf/Kilic_2007_Phys_Rev_E_DD3.pdf).

With it, the capacitance behaves in a new way. First it rises with the voltage, as before. Then the wall is covered. Every further ion must queue behind the others, farther from the wall. The capacitor becomes thicker, and the capacitance *falls*. A curve with one minimum turns into one with two humps.

Measured curves can show a minimum and humps, and there is a warning in this. Real electrodes also have a layer of water and ions that touch the metal, as Otto Stern proposed in 1924. That layer limits the capacitance too. Two mechanisms give similar curves. A single measurement cannot choose between them.

## Worked example: how large must an electrode be?

A capacitor should store $1\,\mathrm{F}$ at each electrode, at small voltages, in a salt of $1\,\mathrm{mol/L}$.

1. **Reason.** A thinner cloud stores more. At $1\,\mathrm{mol/L}$ the Debye length is $0.30\,\mathrm{nm}$, as thin as a molecule.
2. **Calculate.** $C/A=\epsilon_0\epsilon_r/\lambda_D=78\times8.85\times10^{-12}/0.30\times10^{-9}=2.3\,\mathrm{F/m^2}$.
3. **Area.** We need less than half a square meter. A carbon with [$1000\,\mathrm{m^2}$ per gram](layers-upon-layers.html#measure-an-area) would do it with half a milligram.
4. **Judge.** This is far too optimistic. The Debye length is smaller than an ion, so the theory has no right to this number. Ions also do not reach every pore. The estimate is an upper limit, and it explains why porous carbon is the right idea.

## Two walls and a surprise

Two equally charged walls repel each other, because their clouds are squeezed and the ions want room. With the average field this is always so. Yet clay sheets and DNA strands, both strongly negative, can *attract* each other when ions with two or three charges are present.

The average field cannot explain this. An ion with three charges keeps the others at a distance, and on a strongly charged wall such ions arrange themselves almost like a crystal. The ions on two walls can interlock. Each wall then faces the gaps in the other's pattern. The ingredient is **correlation**: where one ion is, another is not.

You have seen the remedy already. The [direct influence](how-influence-spreads.html) $c(r)$ describes such correlations, and it can be added to the functional. The next article uses the simplest version of this correction, and there it does not merely improve a result. It creates a new phase.

## Test your intuition

Answer each question in words before opening the reply.

**Why does river clay settle where the river meets the sea, in terms of this article?**

<details><summary>Compare your reasoning</summary>

Salt shrinks the Debye length from several nanometers to less than half a nanometer. The clouds no longer keep the particles apart, and they come close enough for short-range attraction.

</details>

**The voltage of a wall is raised from $25$ to $50\,\mathrm{mV}$, and later from $425$ to $450$. In which case does the point-ion theory add more charge? What about ions with a size?**

<details><summary>Compare your reasoning</summary>

For point ions the later step adds far more, because the charge grows as $\sinh(y_0/2)$. With a size the wall is already covered in the later step, and less charge is added.

</details>

**Pure water contains $10^{-7}\,\mathrm{mol/L}$ of ions. Is a charged wall in pure water screened?**

<details><summary>Compare your reasoning</summary>

Yes, but only over about a micrometer. A strongly charged wall also gathers its own counterions close by, whatever the salt in the bulk.

</details>
