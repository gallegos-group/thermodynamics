<!-- A battery is a crowded lattice | Lithium ions are guests that look for a seat. The voltage of a battery tells you how full the theater is, and whether the guests like each other. -->
**Play first.** Two phones have batteries of different kinds. One knows its charge to a percent. The other stays at the same voltage for hours and then falls suddenly. What is different inside? [Fill both solids with ions](../lab/voltage-and-current.html#fill-the-electrode) and see.

## In plain words

Imagine a theater with numbered seats. Guests arrive one by one. The first ones find a seat easily. The last ones search for a long time. If each guest tells you how happy they are to come in, you can guess how full the house is.

A lithium battery consists of two such theaters. In the solid there are places of the right size for a lithium ion, millions of them in every direction. When you charge the battery, you carry ions from one theater to the other. When you use it, they walk back by themselves, and the electrons have to go around through your phone.

The voltage is the difference between how welcome an ion is in the two houses, in joules for each coulomb. **So a voltmeter on a battery reads a chemical potential,** and its slow change tells you about seats and neighbors.

## Seats without neighbors

Let a share $x$ of the seats be filled. If the guests do not notice each other, you know this problem. It is the [surface with sites](sites-that-fill.html), and the [lattice gas](liquids-on-a-lattice.html). The number of arrangements gives

$$
\mu=\mu_0+RT\ln\frac{x}{1-x}.
$$

A single ion carries one charge, so the voltage against lithium metal is

$$
E=E_0-\frac{RT}{F}\ln\frac{x}{1-x}.
$$

Between 10% and 90% filling this changes by only $113\,\mathrm{mV}$. Is that what one measures?

{{experiment:fill-the-electrode}}

Choose the oxide of nickel, manganese, and cobalt, which many cars use. The [measured voltage](https://doi.org/10.1149/1945-7111/ab9050) falls from $4.2$ to $3.6\,\mathrm V$ while $x$ goes from $0.3$ to $0.9$. This is much more than counting can explain. The guests do notice each other.

## Neighbors who push

Let each pair of neighbors add some energy. In the simplest average, the one that we used for [liquid mixtures](liquids-on-a-lattice.html), each new ion feels the filling of all others:

$$
\boxed{E=E_0-\frac{RT}{F}\ln\frac{x}{1-x}-\frac{\Omega}{F}\,(1-2x)}
$$

A positive $\Omega$ means that neighbors attract, and a negative one that they repel. Lithium ions carry equal charges, so repulsion is plausible. Try $\Omega=-50\,\mathrm{kJ/mol}$. The line passes through the measured points with a usual distance of $25\,\mathrm{mV}$, over a range of $700$.

The first ions sit comfortably. Each further one is pushed by those already there, and the voltage falls. This is a nuisance for the engineer who wants a constant voltage. It is a gift for the one who wants to know how much is left.

## Neighbors who pull

Now choose iron phosphate, with $E_0=3.4\,\mathrm V$. Its [voltage is flat](https://arxiv.org/abs/1709.03970). It changes by some hundredths of a volt while the solid goes from nearly empty to nearly full. No repulsion can do that, and counting alone gives too steep a line.

So turn $\Omega$ to the positive side. At first the line becomes flatter. When $\Omega$ passes $2RT$, something strange happens. The curve bends back. For a part of the range, the voltage would *rise* when you add ions.

You have seen this before. It is the loop of [van der Waals](why-a-fluid-splits-in-two.html). And the cure is the same. The solid does not stay evenly filled. It splits in two parts, one nearly empty and one nearly full, with the same chemical potential. If you add ions, the full part grows at the expense of the empty one, and nothing else changes. The voltage must be constant, as the pressure of a boiling liquid is.

**A flat battery voltage is a phase transition.** It is the vapor pressure of lithium in a solid. [Experiments confirm it](https://web.mit.edu/ceder/publications/2013_LFP_Review_paper.pdf): at room temperature there are two crystals, $\rm LiFePO_4$ and $\rm FePO_4$, and hardly anything between.

Graphite, the usual other side, is even richer. Its voltage has several steps. The ions fill every third or second gap between the carbon sheets first, and each pattern is a phase of its own. No choice of our two numbers can give more than one step. This is a clean failure of the model, and it tells you exactly what is missing: the seats are not all equal, and *who sits where* matters.

## Two theaters make a battery

The voltage of a whole cell is the difference:

$$
E_{\rm cell}=E_{\rm positive}(x_+)-E_{\rm negative}(x_-).
$$

As the battery empties, $x_+$ rises and $x_-$ falls. The energy it delivers is the area under this difference, against the charge. Each seat gives one electron. A mole of $\rm LiFePO_4$ weighs $158\,\mathrm g$ and holds $96\,485\,\mathrm C$. This is $170\,\mathrm{mAh}$ for each gram. No clever engineering of the wires can go beyond this number. It follows from the atomic masses and from the one electron in each seat.

## Worked example: how good is a voltage as a fuel gauge?

Your voltmeter has an error of $5\,\mathrm{mV}$. How well do you know the charge of an oxide battery at half filling, and of an iron phosphate battery?

**Reason first.** What counts is the slope. A steep line turns a small voltage error into a small error of $x$. A flat line does the opposite.

**Calculate.** For the oxide, the measured values are $4.002\,\mathrm V$ at $x=0.478$ and $3.924$ at $0.533$. The slope is $-1.42\,\mathrm V$ for a full filling. So $5\,\mathrm{mV}$ mean $0.005/1.42=0.4\%$. For iron phosphate the fitted slope is $-0.02\,\mathrm V$. So $5\,\mathrm{mV}$ mean $25\%$.

**Judge.** In iron phosphate it is worse still. Charging and discharging give plateaus that differ by about [$20\,\mathrm{mV}$](https://web.mit.edu/ceder/publications/2013_LFP_Review_paper.pdf), even if you go extremely slowly. This is more than the whole change along the plateau. The voltage tells you *nothing* about the charge in the middle. Such batteries must count the electrons instead. The design problem [Read the fuel gauge](../workbooks/read-the-fuel-gauge.html) begins here.

## What to watch for

- **At rest.** All these are voltages after long waiting. When a current flows, the surface of each grain is fuller or emptier than its inside.
- **$\Omega$ is a bag for many things.** It holds the repulsion of the ions, but also the change in the metal atoms that take up the electron. In the oxide this is probably the larger part.
- **The ends are dangerous.** At $x\to0$ the formula says infinity. Real solids change their structure or fall apart before. This is why a charger stops early.

## What we have, and what is missing

We can read the voltage of a resting battery as a picture of its seats. But nobody buys a battery to let it rest. The price of a current is still missing. We will find it where it hurts most, in [a fuel cell in a hurry](a-fuel-cell-in-a-hurry.html).

## Right for the wrong reason?

**You see:** the voltage of an iron phosphate electrode is flat.

**Your explanation:** two phases are present in every grain, and a border moves through it.

**A rival:** each grain is either full or empty. The grains fill one after the other, like a row of cups.

**What would decide?** Both give the same flat line, since the voltage only needs two phases *somewhere*. So the voltmeter cannot decide. You must look at single grains, with X-rays or an electron microscope, while the battery runs. The answer depends on size and speed. For small grains and slow charging, the rival is [favored](https://web.mit.edu/ceder/publications/2013_LFP_Review_paper.pdf).

## Test your intuition

**You heat an electrode with $\Omega=6\,\mathrm{kJ/mol}$ from 300 to 400 K. What happens to its plateau?**

<details><summary>Compare your reasoning</summary>

At $300\,\mathrm K$ the ratio $\Omega/RT$ is $2.4$, above the limit of 2. There is a plateau in the middle. At $400\,\mathrm K$ it is $1.8$, and the two phases have become one. The plateau turns into a gentle slope. The critical temperature is $\Omega/2R=361\,\mathrm K$.

</details>

**Two half-charged iron phosphate batteries of different size are connected. Does charge flow from one to the other?**

<details><summary>Compare your reasoning</summary>

If both sit on their plateau, they have the same voltage, and nothing flows, even if one is at 30% and the other at 70%. This is like two vessels with boiling water at the same temperature. The amounts of liquid do not matter. With oxide batteries charge would flow until the fillings are equal.

</details>

**Why is lithium, and not sodium or potassium, the usual guest?**

<details><summary>Compare your reasoning</summary>

Lithium gives a high voltage because it holds its electron weakly and is bound strongly in the solid. It is also light and small, so it fits into many solids and moves well there. Sodium loses some voltage and some charge per gram. But it is common and cheap, and for a battery that stands in a cellar, grams do not count.

</details>
