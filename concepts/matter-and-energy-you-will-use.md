<!-- Matter and energy you will use | Six skills from physics, chemistry, and the first engineering classes, each with a picture, an example, and the mistake to avoid. -->
**Play first.** Which number is larger: the molecules in the breath that you just took, or the breaths in the whole atmosphere? Write down a guess. By the end of the second section you can find out.

## In plain words

This page reviews what you have met in chemistry, in physics, and in your first engineering classes. Take the [self-check](../workbooks/ready-for-thermodynamics.html) first and read only the sections that it sends you to.

One idea runs through all of them: **some things are only moved around, and never made or lost.** Atoms are. Energy is. If you keep honest books, you can find a number that nobody measured. Pour a bucket of water into a tub, take a photo before and after, and you know what was in the bucket.

You will not find entropy here, and heat only in passing. The book builds both from the beginning.

## Units, sizes, and estimates {#units}

A unit is a free test of every line that you write. If the left side is an energy and the right side is a force, you have made a mistake, and you know it before you put in any numbers.

These few connections are enough for most of the book.

| Quantity | Unit | Made of |
|---|---|---|
| Force | newton | $1\,\mathrm N=1\,\mathrm{kg\,m/s^2}$ |
| Pressure | pascal | $1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$, and $1\,\mathrm{bar}=10^5\,\mathrm{Pa}$ |
| Energy | joule | $1\,\mathrm J=1\,\mathrm{N\,m}=1\,\mathrm{Pa\,m^3}$ |
| Power | watt | $1\,\mathrm W=1\,\mathrm{J/s}$ |
| Temperature | kelvin | $T/\mathrm K=t/^\circ\mathrm C+273.15$ |

**An example.** Pressure times volume is an energy, because $\mathrm{(N/m^2)\,m^3=N\,m}$. How large is $1\,\mathrm{L\,bar}$? Replace each unit by what it is: $10^{-3}\,\mathrm{m^3}\times10^5\,\mathrm{Pa}=100\,\mathrm J$. That lifts this book, if it were a one-kilogram book, about ten meters.

**Estimate before you calculate.** Round everything to one digit and keep track of the powers of ten. How much energy does a $70\,\mathrm{kg}$ person need to climb a $100\,\mathrm m$ tower? About $70\times10\times100=7\times10^4\,\mathrm J$, or $70\,\mathrm{kJ}$. A calculator that says $68.7\,\mathrm{MJ}$ has just told you that you pressed a wrong key.

**The usual mistake** is to put degrees Celsius into a formula that contains $T$. Warming a gas from $20$ to $40\,^\circ\mathrm C$ does not double anything. In kelvin it goes from $293$ to $313$, which is $7\%$ more. A *difference* is the same in both, so $20\,^\circ\mathrm C$ of warming is $20\,\mathrm K$ of warming.

**Try it.** A person eats about $8.4\,\mathrm{MJ}$ of food in a day. What is this in watts?

<details><summary>Compare your reasoning</summary>

A day has $24\times3600=86\,400\,\mathrm s$, so the power is $8.4\times10^6/8.64\times10^4\approx97\,\mathrm W$. You run on about as much as an old light bulb, and you warm the room about as much.

</details>

More practice: [working with units](https://openstax.org/books/chemistry-2e/pages/1-6-mathematical-treatment-of-measurement-results) in OpenStax *Chemistry*.

## Moles and molecules {#moles}

Bakers count in dozens, because single rolls are too many. Chemists count in moles for the same reason. A mole is a number, $N_A=6.022\times10^{23}$. The molar mass $M$ is what that many molecules weigh.

$$
n=\frac mM,\qquad N=nN_A .
$$

**An example.** You breathe in about half a liter of air. Near room conditions, one mole of gas fills about $25\,\mathrm L$. So the breath is $0.02$ moles, or $1.2\times10^{22}$ molecules. The atmosphere weighs about $5\times10^{21}\,\mathrm g$, and air has $29\,\mathrm{g/mol}$, so it holds about $1.8\times10^{20}$ moles. In breaths, that is $1.8\times10^{20}/0.02\approx9\times10^{21}$. The two numbers are nearly equal. If the last breath of Julius Caesar has mixed evenly through the air, each of your breaths contains about one molecule of it.

**Two ways to describe a mixture.** A mole fraction counts molecules, and a mass fraction weighs them. Put $1\,\mathrm g$ of hydrogen and $16\,\mathrm g$ of oxygen together. Each is half a mole, so the mole fraction of hydrogen is $0.5$. Its mass fraction is only $1/17=0.06$.

**The usual mistake** is to compare amounts by weight when the physics counts molecules. A gram of hydrogen has sixteen times as many molecules as a gram of oxygen. A gas does not push harder because its molecules are heavy. It asks only how many there are and how hot it is.

**Try it.** Which has more *atoms*: $18\,\mathrm g$ of water or $18\,\mathrm g$ of aluminum ($27\,\mathrm{g/mol}$)?

<details><summary>Compare your reasoning</summary>

The water is one mole of molecules, and each has three atoms, so it has $3$ moles of atoms. The aluminum is $18/27=0.67$ moles of atoms. Water wins by more than a factor of four. Light atoms make a crowd.

</details>

More practice: [formula mass and the mole](https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept) in OpenStax *Chemistry*.

## Pressure and the ideal gas {#gas}

Hold your hand out in hail. Each hailstone gives it a small push, and many small pushes feel like one steady force. A gas does the same to every wall. Pressure is that force divided by the area:

$$
P=\frac FA .
$$

More molecules in the same room hit more often. Hotter molecules hit harder and more often. A larger room gives each of them a longer way between hits. The ideal-gas law says all three at once:

$$
PV=nRT,\qquad R=8.314\,\mathrm{\frac{J}{mol\,K}}=0.08314\,\mathrm{\frac{L\,bar}{mol\,K}} .
$$

Here $P$ is the *absolute* pressure and $T$ is in kelvin. The law does not contain the kind of molecule. It works when the molecules are far apart, so that they rarely notice each other.

**An example.** A tire holds air at $3.0\,\mathrm{bar}$ absolute and $10\,^\circ\mathrm C$. After a long drive it is at $50\,^\circ\mathrm C$. If the volume hardly changes, $P$ is proportional to $T$, so the new pressure is $3.0\times323/283=3.4\,\mathrm{bar}$. You do not need $R$, $n$, or $V$. Ask first what stays the same, and divide two states by each other.

**The usual mistake** is the gauge. A tire gauge reads zero when the tire is open to the air. It shows how much the pressure is *above* the atmosphere. A gauge that reads $2.0\,\mathrm{bar}$ means about $3.0\,\mathrm{bar}$ absolute.

**Try it.** A bubble of $1.0\,\mathrm{cm^3}$ leaves a diver $20\,\mathrm m$ below the surface, where the pressure is about $3\,\mathrm{bar}$. How large is it just below the surface, if the temperature stays the same?

<details><summary>Compare your reasoning</summary>

$PV$ stays the same, so $V=3\times1.0/1=3.0\,\mathrm{cm^3}$. This is why a diver must never hold a breath on the way up.

</details>

Try the [ideal-gas experiment](../lab/ideal-gas.html). More practice: [the ideal-gas law](https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law) in OpenStax *Chemistry*.

## Energy and work {#energy}

Energy is the currency of nature. It changes hands and it changes form, but the total stays the same. You know two forms well.

$$
\text{motion: }\tfrac12mv^2,\qquad\qquad\text{height: }mgh .
$$

**Work is a payment made by a force.** You push something along a path, and the amount is force times distance, $w=\int F\,dx$. No distance, no work, however tired your arms become from holding a heavy bag.

**For a gas, the force acts through a piston.** The force is $P$ times the area $A$. When the piston moves by $dx$, the volume changes by $A\,dx$. So the energy that passes through the piston is pressure times change in volume, $PA\,dx=P\,dV$. In a graph of pressure against volume it is an area.

**An example.** A roller coaster starts from rest at $40\,\mathrm m$. How fast is it at the bottom, without friction? All of $mgh$ becomes $\tfrac12mv^2$, so $v=\sqrt{2gh}=\sqrt{2\times9.81\times40}=28\,\mathrm{m/s}$. The mass drops out, and so does the shape of the track. This is the beauty of energy: you compare the beginning with the end, and you may ignore what lies between.

**And with friction?** The coaster arrives more slowly. The missing energy is not lost. The wheels, the track, and the air are a little warmer, which means that their molecules move a little faster in all directions. The books still balance. What has changed is that the energy is now spread over so many molecules that you cannot easily get it back. Why this is so is the question of this whole book.

**The usual mistake** is the sign. When a gas pushes a piston out, the gas *pays*. When the piston is pushed in, the gas *receives*. This book counts whatever enters the system as positive, so a gas that expands has negative work. Some books choose the opposite. Decide who pays, and the sign takes care of itself.

**Try it.** A gas at a steady $5\,\mathrm{bar}$ pushes a piston out and grows from $1\,\mathrm L$ to $3\,\mathrm L$. How many joules pass through the piston, and what is the sign of the work in this book?

<details><summary>Compare your reasoning</summary>

$5\,\mathrm{bar}\times2\,\mathrm L=10\,\mathrm{L\,bar}=1000\,\mathrm J$. The gas pays, so the work into the gas is $-1000\,\mathrm J$.

</details>

More practice: [heat, specific heat, and calorimetry](https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry) in OpenStax *University Physics 2*, for the bookkeeping of warm and cold bodies.

## Keeping the books {#balances}

Draw a line around the thing that you study. It may be a tank, a pipe, or a whole factory. Now everything is simple:

$$
\text{what builds up}=\text{what comes in}-\text{what goes out}+\text{what is made inside}.
$$

If nothing changes with time, nothing builds up. This is called *steady state*. If you count atoms, mass, or energy, nothing is made inside. If you count a kind of molecule, a reaction may make it or use it up.

**An example.** Each hour, $100\,\mathrm{kg}$ of juice with $12\%$ sugar enters an evaporator. Pure water leaves as vapor, and a syrup with $48\%$ sugar leaves as liquid. How much syrup? Follow the sugar, because it has only one way out. $12\,\mathrm{kg}$ go in, so $12\,\mathrm{kg}$ go out, and they are $48\%$ of the syrup. The syrup is $12/0.48=25\,\mathrm{kg}$, and the remaining $75\,\mathrm{kg}$ are vapor. You did not need to know how an evaporator works.

**A reaction is a recipe.** In $\mathrm{CH_4+2\,O_2\to CO_2+2\,H_2O}$, each methane uses two oxygens. Start with $1$ mole of methane and $3$ of oxygen. Let $\xi$ be the number of times, in moles, that the reaction has happened:

| | $\mathrm{CH_4}$ | $\mathrm{O_2}$ | $\mathrm{CO_2}$ | $\mathrm{H_2O}$ |
|---|---:|---:|---:|---:|
| Start | 1 | 3 | 0 | 0 |
| Later | $1-\xi$ | $3-2\xi$ | $\xi$ | $2\xi$ |

No amount can be negative, so $\xi$ stops at $1$, when the methane is gone. One mole of oxygen is left over. This little table will carry you through all of chemical equilibrium. There, nature stops before anything is used up, and the only new question is *where*.

**The usual mistake** is to balance something that is not conserved. Moles are not: $\mathrm{N_2+3\,H_2\to2\,NH_3}$ turns four moles into two. Volumes are not either. Atoms, mass, and energy are.

**Try it.** A stream of $50\,\mathrm{kg/h}$ with $20\%$ salt joins a stream of $150\,\mathrm{kg/h}$ with $4\%$ salt. What leaves the mixer?

<details><summary>Compare your reasoning</summary>

The total is $200\,\mathrm{kg/h}$. The salt is $10+6=16\,\mathrm{kg/h}$, so the outlet has $8\%$. It lies between the two, and closer to the larger stream, as it should. The plain average of $20\%$ and $4\%$ would be $12\%$, which forgets that one stream is three times larger.

</details>

More practice: [material balances](https://www.engr.colostate.edu/CBE101/topics/material_balances.html) from Colorado State University.

## How molecules push and pull {#molecules}

Two molecules far apart do not notice each other. Bring them closer, and they attract. Press them together, and they resist strongly, because their electrons cannot all be in the same place. One curve tells the whole story.

<figure class="thermal-figure">
<svg viewBox="0 0 560 235" role="img" aria-label="Energy of two molecules against their distance. The curve falls steeply, has a lowest point, and rises slowly toward zero. To the left of the lowest point the molecules push each other apart. To the right they pull each other together.">
<path d="M60 25V200H500" fill="none" stroke="#5b6170"/>
<path d="M60 95H500" fill="none" stroke="#5b6170" stroke-dasharray="3 5"/>
<polyline points="92.8,56.7 95.9,80.4 98.9,99.3 102.0,114.4 105.1,126.2 108.1,135.4 111.2,142.5 114.2,147.8 117.3,151.6 120.3,154.2 123.4,155.9 126.4,156.7 129.5,157.0 132.5,156.7 135.6,156.1 138.7,155.1 141.7,153.9 144.8,152.5 147.8,150.9 150.9,149.3 153.9,147.5 157.0,145.8 160.0,144.0 163.1,142.2 166.1,140.5 169.2,138.7 172.3,137.0 175.3,135.3 178.4,133.7 181.4,132.1 184.5,130.6 187.5,129.1 190.6,127.6 193.6,126.3 196.7,124.9 199.7,123.7 202.8,122.4 205.9,121.3 208.9,120.1 212.0,119.1 215.0,118.0 218.1,117.1 221.1,116.1 224.2,115.2 227.2,114.4 230.3,113.5 233.3,112.8 236.4,112.0 239.5,111.3 242.5,110.6 245.6,110.0 248.6,109.3 251.7,108.8 264.4,106.6 277.1,104.7 289.9,103.3 302.6,102.0 315.3,101.0 328.0,100.1 340.8,99.4 353.5,98.8 366.2,98.3 378.9,97.8 391.7,97.5 404.4,97.2 417.1,96.9 429.9,96.7 442.6,96.5 455.3,96.3 468.0,96.1" fill="none" stroke="#8c0b42" stroke-width="2.5"/>
<circle cx="129.4" cy="157.0" r="4.5" fill="#8c0b42"/>
<text x="52" y="100" text-anchor="end">0</text>
<text x="66" y="20">Energy of the pair</text>
<text x="280" y="225" text-anchor="middle">Distance between the molecules</text>
<text x="133.4" y="184" text-anchor="middle">rest</text>
<text x="112" y="52" fill="#2f5d8a">push apart</text>
<text x="215" y="138" fill="#2f5d8a">pull together</text>
<text x="400" y="84" fill="#2f5d8a">hardly notice</text>
</svg>
<figcaption>The energy of two molecules at different distances. Read it like a landscape. The force always points downhill.</figcaption>
</figure>

A marble rolls downhill, and it is pushed harder where the ground is steep. Molecules do the same on this curve. The force is the negative slope, $F=-dU/dr$. To the right of the lowest point, downhill means *closer*. To the left, downhill means *farther apart*. At the bottom there is no force. The depth of the valley is the energy that you must pay to separate the pair.

**Know the sizes.** They decide what can happen.

| What you break | Rough price per mole |
|---|---:|
| The attraction between two argon atoms | $1\,\mathrm{kJ}$ |
| A hydrogen bond between two water molecules | $20\,\mathrm{kJ}$ |
| A chemical bond, such as O–H in water | $460\,\mathrm{kJ}$ |

For comparison, $RT$ at room temperature is $2.5\,\mathrm{kJ/mol}$. It is roughly the pocket money that the surroundings offer. It easily separates argon atoms. It separates two waters only now and then, and it never breaks a chemical bond in your glass.

**An example.** Why does ethane boil at $-89\,^\circ\mathrm C$ and methanol at $65\,^\circ\mathrm C$, although a mole of either weighs about the same? Methanol has an O–H group and can form hydrogen bonds with its neighbors. Its molecules are harder to pull apart, so the liquid survives to a higher temperature.

**The usual mistake** is to think that boiling water breaks the water *molecules*. Steam is still $\mathrm{H_2O}$. Boiling separates molecules from each other, and the price is about $41\,\mathrm{kJ/mol}$. Taking the molecules themselves apart would cost more than twenty times as much.

**Try it.** Neon and xenon are both single, round atoms. Xenon has many more electrons, which are easier to push aside. Which one boils at the higher temperature?

<details><summary>Compare your reasoning</summary>

Xenon, at $165\,\mathrm K$ against $27\,\mathrm K$ for neon. Electrons that are easily displaced make the mutual attraction stronger, so the valley is deeper.

</details>

You can move [two molecules](../lab/real-fluids.html#two-molecules-at-a-distance) yourself. More practice: [energy curves and stability](https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability) in OpenStax *University Physics 1*, and [forces between molecules](https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces) in *Chemistry*.

## Test your intuition

**A closed jar with a fly in it stands on a scale. The fly takes off and hovers. Does the reading change?**

<details><summary>Compare your reasoning</summary>

Not on average. Draw the line around the whole jar. Nothing has come in or gone out. The hovering fly pushes air down with a force equal to its weight, and the air passes this on to the bottom of the jar.

</details>

**Humid air and dry air have the same temperature and pressure. Which is denser?**

<details><summary>Compare your reasoning</summary>

Dry air. At the same $T$, $P$, and $V$, both contain the same number of molecules. In humid air some of the molecules with a mass of about $29$ have been replaced by water with $18$. Humid air feels heavy, but it is light.

</details>

**A car with the brakes on comes to rest. Its kinetic energy is gone. Is this a violation of the conservation of energy?**

<details><summary>Compare your reasoning</summary>

No. The brakes are hot. All of the energy is there, but it has changed from one large motion into countless small ones. The reverse has never been seen: a parked car whose brakes cool down while it starts to roll. Energy conservation would allow it. Something else does not. That something is where the book begins.

</details>
