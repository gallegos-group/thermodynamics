<!-- A guest between two liquids | Shake a solution with a second liquid, find why several small washes beat one large one, and save a medicine that will not wait. -->
**Play first.** You have one liter of solvent to wash an unwanted substance out of water. Will you use it all at once, or in portions? Would it help to let the two liquids travel in opposite directions? [Try it](../lab/freezing-and-dissolving.html#share-the-solvent) before you calculate anything.

## In plain words

Pour oil and water together, add a drop of a dye, and shake. The dye spreads over both liquids, but not evenly. It stays longer where it feels better.

Say it is three times as concentrated in the oil. If you use as much oil as water, then of every four dye molecules three are in the oil and one is still in the water. You throw the oil away and take fresh oil. Of the one, a quarter remains. After two washes one of sixteen is left.

Now use the same two portions of oil at once. The oil is twice as much and holds six for every one in the water. One of seven is left. **Two small washes beat one large one.** You did not buy more oil. You only let the last oil meet water that was already nearly clean.

## One price, two crowds

At equilibrium the guest has the same chemical potential in both liquids. The pure guest is the same reference for both, so it cancels:

$$
\gamma_{\rm w}\,x_{\rm w}=\gamma_{\rm s}\,x_{\rm s}
\qquad\Longrightarrow\qquad
\frac{x_{\rm s}}{x_{\rm w}}=\frac{\gamma_{\rm w}}{\gamma_{\rm s}}.
$$

If the guest is dilute, the activity coefficients are constant, and so is the ratio. This is the **partition coefficient** $K$. It measures how much less the guest dislikes the solvent than the water. In the language of energies,

$$
K=e^{-\Delta\mu/RT},
$$

where $\Delta\mu$ is the price of moving one guest from water into the solvent, at equal shares. Boltzmann's factor again. At room temperature every $5.7\,\mathrm{kJ/mol}$ gives a factor of ten. So a difference of one weak hydrogen bond is enough for a good separation.

It does not matter that the two liquids share no molecules in this picture. They never do so perfectly. Both must be [so unfriendly to each other that they split](liquids-on-a-lattice.html), and yet the guest should like at least one of them. That is the difficulty of finding a good solvent.

## How to spend a liter

Let there be $S$ kilograms of solvent for each kilogram of water, and let $K$ be the ratio of concentrations by mass. After one contact with everything, the part left in the water is

$$
\frac{1}{1+KS}.
$$

The product $E=KS$ is the **extraction factor**. It compares how much guest the solvent can carry with how much the water can carry. Divide the solvent in $N$ equal and fresh portions:

$$
\text{left}=\left(\frac1{1+E/N}\right)^{N}\;\longrightarrow\;e^{-E}.
$$

Infinitely many portions do not remove everything. With $E=3$ the limit is 5%.

**Can you do better?** Look at the portions when they leave. The first is rich in guest. The last is almost clean. It met water with little guest in it, and so it could not take much. You throw away good solvent!

Use the last portion again. Let it wash the water that comes *before*. If you carry this to its end, the solvent and the water travel in opposite directions. Fresh solvent meets the cleanest water, and the loaded solvent leaves where the water is richest. Then

$$
\boxed{\text{left}=\frac{E-1}{E^{N+1}-1}}
$$

With $E=3$ and three contacts, one big wash leaves 25%, fresh portions leave 12.5%, and opposite directions leave 2.5%.

<details class="scientific-extension"><summary>Mathematics: where the boxed formula comes from</summary>

Number the contacts along the water. Let $a_n$ be the guest that leaves contact $n$ with the water. The solvent that leaves the same contact is in equilibrium and carries $E\,a_n$. A balance around contact $n$ says that what enters equals what leaves:

$$
a_{n-1}+E\,a_{n+1}=a_n+E\,a_n .
$$

So $a_{n-1}-a_n=E\,(a_n-a_{n+1})$. The steps in $a$ shrink by a factor $E$ from one contact to the next. Fresh solvent enters at the end, so $a_{N+1}=0$. The steps form a geometric series: from the clean end they are $a_N$, $E a_N$, $E^2a_N$, and so on, up to $E^Na_N$. Their sum is the feed: $1=a_N(1+E+\dots+E^N)=a_N\,\dfrac{E^{N+1}-1}{E-1}$.

</details>

{{experiment:share-the-solvent}}

You have met this trick before. A heat exchanger with opposite flows [wastes less work](lost-work-and-separation.html), because hot meets hot and cold meets cold. The kidney uses it, and so does a distillation column. In every case the driving difference is kept small everywhere and is used many times.

**A limit that no machine can pass.** If $E<1$, the solvent cannot carry the guest, however many contacts you build. The part $1-E$ stays in the water. The boxed formula shows it: let $N$ grow, and look at what remains. So the smallest amount of solvent is $S=1/K$. A better solvent, not a longer machine, solves this.

## A real guest

Vinegar is dilute acetic acid. To make the pure acid from a thin solution in water, you could distill. But you would have to boil off almost all the water. So the acid is first moved into an organic liquid.

The second plot of the experiment shows [measurements](https://trc.nist.gov/ThermoML/10.1021/acs.jced.5b00370.html) for a ketone as the solvent. Each thin line joins two liquids that are in equilibrium.

- With little acid, the ketone layer holds $4.5\%$ and the water layer $2.9\%$. So $K=1.57$.
- With much acid, it is $36\%$ against $33\%$, and $K=1.10$.

So $K$ is not a constant. Why does it fall? The acid is a friend of both liquids. The more acid there is, the more ketone goes into the water layer, from $1.5\%$ to $20\%$, and the more water goes into the ketone layer. The two liquids become alike, and with every step they have less reason to treat the guest differently. At the top of the curve they become *one* liquid, and $K=1$. It is a [critical point](near-the-critical-point.html), reached by adding a guest.

## Worked example: a medicine in a hurry

In 1941 a group in Oxford had to take [penicillin out of a weak broth](https://www.jameslindlibrary.org/wp-data/uploads/2014/07/Abraham_EP_1941.pdf). Boiling would destroy it. They found a trick with acid. How does it work?

**Reason first.** Penicillin is a weak acid with a $\mathrm pK_a$ of about $2.7$. Without its proton it carries a charge, and [a charge does not like to leave water](ions-in-solution.html). With its proton it is neutral, and an organic solvent accepts it. So the acidity of the water decides on which side it lives.

**Calculate.** The part with a proton is $1/(1+10^{\,\mathrm{pH}-\mathrm pK_a})$. At pH 2 this is $1/(1+10^{-0.7})=83\%$. At pH 7 it is $1/(1+10^{4.3})=0.005\%$. Only this part can cross. So the effective $K$ changes by a factor of $17\,000$.

**Judge.** The Oxford group made the broth sour, pH 2, and shook it with amyl acetate. Then they took the solvent and shook it with fresh water at pH 6 to 7. The penicillin went back, now in a smaller volume and without most of its former companions. But at pH 2 penicillin is quickly destroyed at room temperature. So they cooled the liquid and let drops of it fall through rising solvent, in opposite directions. Equilibrium told them which way to go. The clock told them to hurry.

## What to watch for

- **Which concentration?** $K$ can be a ratio of mole fractions, of mass fractions, or of concentrations per liter. The numbers differ. In $E=KS$ the amount $S$ must fit the choice.
- **Dilute only.** The formulas assume a constant $K$ and liquids that keep their amounts. For the acid above this is good to about 5%.
- **Shaking too well.** Tiny drops reach equilibrium quickly, and then need hours to separate.
- **You are not finished.** The guest now sits in another liquid, and you must still separate the two. Extraction pays only if the second separation is easier than the first.

## What we have, and what is missing

A partition coefficient is a difference between two activity coefficients, so every [activity model](local-composition-and-activity-models.html) predicts it. The model must describe two liquids at the same time, and this is a hard test.

One guest needed special care, the one with a charge. [Next we ask](ions-in-solution.html) why a charge is so hard to move out of water, and what ions do to each other.

## Right for the wrong reason?

**You see:** the more often you shake the same two layers, the more acid goes over.

**Your explanation:** each round of shaking is one more contact, as in the formula.

**A rival:** it was only the first contact all the time, and it had not reached equilibrium yet.

**What would decide?** The number of contacts is the number of times the layers are *separated* and meet a new partner, not the number of shakes. Shake for one minute, ten minutes, and an hour. If the concentrations stop changing, you were watching the clock. Nothing you do with the same two layers can go beyond $1/(1+E)$.

## Test your intuition

**Your solvent has $K=0.5$. A friend says that it is useless, because the guest prefers water. Is it?**

<details><summary>Compare your reasoning</summary>

Not necessarily. You need $E=KS>1$, so more than two kilograms of solvent for each kilogram of water, and enough contacts in opposite directions. It may be too expensive, but it is possible. If you find a solvent that also separates easily afterwards, it can even be the best choice.

</details>

**Coffee beans are soaked in a solvent that removes caffeine. Why would a solvent that dissolves everything well be a bad choice?**

<details><summary>Compare your reasoning</summary>

You want a *difference* between guests. What counts is the ratio of the two partition coefficients, for caffeine and for the substances that give the taste. A solvent that likes everything carries the taste away too.

</details>

**In opposite directions with $E=1$, what does the boxed formula give?**

<details><summary>Compare your reasoning</summary>

It gives $0/0$, so go back to the sum in the derivation. It has $N+1$ equal terms, and the part left is $1/(N+1)$. The solvent can just carry the guest, and every further contact helps less.

</details>
