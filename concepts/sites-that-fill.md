<!-- Sites that fill | Fill a surface, an acid, and a hemoglobin molecule with one idea: the two-state unit in contact with a reservoir. -->
**Play first.** Your blood must grab oxygen in the lungs and let go of it in the muscles. Would four seats that ignore each other do this well? Then let the seats [help each other](../lab/reactions.html#filling-sites-together), and compare how much is delivered.

## In plain words

A parking lot stands at a busy road. Each place is empty or taken. When will it be half full?

That depends on two things: how many cars pass, and how much the drivers like the place. Let $r$ be the ratio of "taken" to "empty". Twice as many cars make it twice as large. So the fraction taken is $r/(1+r)$.

| Cars, compared with half full | Fraction taken |
|---:|---:|
| 1/10 | 9% |
| 1 | 50% |
| 10 | 91% |
| 100 | 99% |

Two things catch the eye. At the beginning, twice as many cars fill twice as many places. At the end, even ten times as many change almost nothing. **You cannot fill the last places by force.**

Now replace the cars by gas molecules and the lot by a surface, or a protein, or an acid that holds protons. The table stays the same. It describes a gas mask, a drug, and the pH of vinegar.

It also shows a problem. To go from 9% to 91% you need a hundredfold change. Your blood has to do most of this between the lungs and the muscles, where the oxygen changes only fivefold. How does it manage? Its places help each other.

## A parking problem

A surface has places where molecules can park. So has a protein in your blood, a grain of charcoal in a gas mask, and an acid group in vinegar. A place is empty or full. That is again the unit with which we started, but now its two states differ by one *molecule*. The [open system](matter-crossing-a-boundary.html#a-small-system-open-to-a-reservoir) tells us the weights: $1$ for empty and $e^{(\mu-\varepsilon)/(k_BT)}$ for full.

## One guest per site

The gas around the site sets $\mu$, and $e^{\mu/(k_BT)}$ is proportional to the pressure. Let $P_{1/2}$ be the pressure at which the site is full half of the time. The filled fraction is

$$
\boxed{\theta=\frac{P/P_{1/2}}{1+P/P_{1/2}}}.
$$

Irving Langmuir derived this curve [in 1918](https://zenodo.org/records/1429050), while studying gases on surfaces such as those in light bulbs. Read its two ends. At low pressure $\theta\propto P$, which is Henry's law for a surface. At high pressure the parking lot is full, and more pressure does not help.

The half-filling pressure contains the familiar competition. A strong bond lowers it. Heating raises it steeply, because the guest gives up the freedom of the gas:

$$
P_{1/2}\propto T^{5/2}\,e^{-|\varepsilon|/(k_BT)} .
$$

**This is how gases are separated and stored.** Let a mixture flow over a porous solid. One gas sticks better and stays. Then heat the solid or lower the pressure, and it comes off. The best material is not the one that binds most strongly. It must also let go.

**Two guests, one site.** If A and B compete, the weights are $1$, $a$, and $b$, where $a=P_A/P_{1/2,A}$. Then $\theta_A=a/(1+a+b)$. Each guest blocks the other. This one line describes a poisoned catalyst and a drug that blocks a receptor.

## An acid is a site for a proton

An acid group HA is a site that is full when it holds a proton. The reservoir is the solution, and pH measures how eager its protons are. Each unit of pH lowers $\mu$ by $2.303\,RT$. The fraction that has lost its proton is

$$
\boxed{\alpha=\frac{1}{1+10^{\,{\rm p}K_a-{\rm pH}}}}.
$$

At pH $=$ p$K_a$ half the sites are full. One unit away it is $10$ to $90$ percent. That is why a weak acid resists changes of pH near its p$K_a$: its sites release or take up the protons that you add. The curve is the same as that of a surface, with a logarithmic axis.

On a chain with many acid groups the first charges make it harder to remove the next proton, since equal charges repel. The curve becomes broader than for single sites. The chain swells as its charges push apart. Superabsorbent polymers in diapers use this effect.

## Sites that help each other

Hemoglobin carries oxygen from the lungs, where its pressure is about $100\,\mathrm{mmHg}$, to working muscle, where it is about $20$. Independent sites would do this badly. A Langmuir curve is gentle: it needs a factor of $81$ in pressure to go from $10$ to $90$ percent. Between the lungs and the muscle the pressure falls only by a factor of five.

Nature's solution is teamwork. When one site is filled, the molecule changes its shape and the other sites bind more strongly. Let every pair of filled sites multiply the weight of the state by a factor $c$. The weight of a state with $k$ guests is then

$$
w_k=\binom4k\,x^k\,c^{\,k(k-1)/2} .
$$

{{experiment:filling-sites-together}}

With $c>1$ the states in between are rare. The molecule is mostly empty or mostly full. The curve becomes steep, and a small change in pressure has a large effect. A useful measure is the slope at half filling, called the **Hill coefficient**. It is $1$ for independent sites and at most the number of sites. Notice that it equals the *fluctuation* of the number of guests compared with independent sites. Sites that act together fluctuate together.

## Worked example: oxygen for a runner

For human hemoglobin [the half-filling pressure is about $26\,\mathrm{mmHg}$ and the Hill coefficient about $2.6$](https://pmc.ncbi.nlm.nih.gov/articles/PMC7370311/). How much oxygen does it deliver to a working muscle at $20\,\mathrm{mmHg}$?

1. **Reason.** The useful range lies on the steep part of the curve. Teamwork should deliver more.
2. **Independent sites.** $\theta=100/126=0.79$ in the lungs and $20/46=0.43$ in the muscle. The difference is $0.36$.
3. **With teamwork.** The Hill form $\theta=x^n/(1+x^n)$ with $n=2.6$ gives $0.97$ and $0.34$. The difference is $0.63$.
4. **Judge.** The same protein delivers almost twice as much oxygen. The energy needed for this is small. In our model $c\approx4$, or $1.4\,k_BT$ per pair.

**A deadly competitor.** Carbon monoxide binds to the same sites, [up to $240$ times more tightly](https://pmc.ncbi.nlm.nih.gov/articles/PMC7370311/). Air with less than $0.1$ percent of it can occupy half of the sites, since $0.21/240\approx0.0009$. The remaining sites also hold their oxygen more tightly than before. The treatment follows from the competition formula: breathe pure oxygen.

## The largest teams

If every site helps its neighbors on a whole surface, the guests condense at once at a certain pressure. The filled fraction jumps. This is the [splitting of a fluid](why-a-fluid-splits-in-two.html) again, in two dimensions. A small team gives a steep curve, and an infinite team gives a phase transition.

The next three articles follow a guest with a charge. When electrons must take another way than the ions, a reaction becomes [a voltage](a-reaction-through-a-wire.html), and a solid full of sites becomes [a battery](a-battery-is-a-crowded-lattice.html).

## Right for the wrong reason?

**You see:** a loading curve rises and levels off, and the Langmuir equation fits.

**A rival:** there are two kinds of sites, or the molecules repel each other, or the pores are simply full.

Many pictures level off. A single isotherm is a weak test. Measure at several temperatures and calculate the heat of adsorption at each loading. For equal and independent sites it is constant. For two kinds of sites it falls, because the best sites fill first. For molecules that attract each other it rises.

## Test your intuition

Answer each question in words before opening the reply.

**A solid binds a gas so strongly that it is $99.9$ percent full at the lowest useful pressure. Why is it a poor storage material?**

<details><summary>Compare your reasoning</summary>

It releases almost nothing when the pressure falls. What counts is the difference between filling and emptying conditions.

</details>

**Why does the Hill coefficient of hemoglobin stay below four?**

<details><summary>Compare your reasoning</summary>

Four would mean that only empty and completely full molecules exist. Real molecules also spend time with one, two, or three guests.

</details>

**Lactic acid lowers the pH in a working muscle, and hemoglobin then binds oxygen less strongly. Is this useful?**

<details><summary>Compare your reasoning</summary>

Yes. More oxygen is released exactly where it is needed. The protons bind to other sites and favor the shape with weak oxygen binding. This is called the Bohr effect.

</details>
