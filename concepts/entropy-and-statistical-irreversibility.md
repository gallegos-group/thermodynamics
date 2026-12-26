<!-- Entropy fluctuations and statistical irreversibility | Separate subsystem, allocation, and shell entropies and examine the statistical rarity of macroscopic reversals. -->
**Play first.** If you film ten gas molecules, could you tell whether the film runs backward? And with a million? Write down the number at which you think you would begin to be sure. The experiment on [macroscopic reversals](../lab/macroscopic-reversal.html) lets you test it.

## In plain words

Put ten gas molecules in a box. How often are all ten in the left half? Once in $2^{10}=1024$ looks. You would see it before lunch.

Now take a hundred molecules. The chance is $1/2^{100}$, or about $8\times10^{-31}$. Suppose that you look a billion times per second, for the age of the universe, and that every look shows a fresh arrangement. That gives about $4\times10^{26}$ looks. You would still expect to see it only $0.0003$ times. And a hundred molecules are nothing. A breath holds more than $10^{22}$.

So the gas does not return to the left half, but no law forbids it. There are just absurdly many other things to do. **"Never" is the everyday word for a very large difference in entropy.**

This also answers a question that worried physicists for decades. If every collision could run backward, why can the world not? Because the *start* was special. Somebody had pushed the gas to one side.

## Which entropy do you mean? {#4-three-entropy-descriptions-during-energy-exchange}

Let two crowds A and B share $n$ portions of energy, isolated from the rest of the world. Suppose that at this moment A holds $k$ of them. Three different entropies can now be written down, and much confusion comes from mixing them up.

| Entropy | What it counts | Does it change? |
|---|---|---|
| Of A alone, $S_A(k)=k_B\ln\binom{N_A}{k}$ | ways inside A | up and down |
| Of the present split, $S_{AB}(k)=S_A(k)+S_B(n-k)$ | ways with exactly this split | rises on average, but trembles |
| Of everything allowed, $S_{\rm all}=k_B\ln\binom{N_A+N_B}{n}$ | all splits together | never |

The third one is constant, because the energy rule never changes what is *allowed*. The system does not create new ways. It wanders from a small room of the house into a large one, and the house stays as it is.

Since every way is equally likely, the chance of a split is its share of the house:

$$
\boxed{P(k)=e^{\,[S_{AB}(k)-S_{\rm all}]/k_B}}.
$$

When people say "entropy increases", they usually mean the middle row. Watch it in the experiment. It climbs quickly, and then it does *not* stay at the top. It dips, again and again.

{{experiment:isolated-entropy-trajectory}}

## How deep can it dip? {#5-statistical-irreversibility-and-the-magnitude-of-fluctuations}

By the last formula, a split whose entropy lies $\Delta S$ below the peak is $e^{-\Delta S/k_B}$ times as likely as the peak. Dips of one or two $k_B$ happen all the time. The question is how large a dip we would *notice*.

Take two equal crowds of $N$ units with $N$ portions. The start with all portions in A has a single way. The even split has $\binom{N}{N/2}^2$. The ratio tells how likely it is that the system returns to the start:

| Units in each crowd | Start compared with the even split |
|---:|---:|
| $4$ | $1$ in $36$ |
| $10$ | $1$ in $64{,}000$ |
| $20$ | $1$ in $3\times10^{10}$ |
| $100$ | $1$ in $10^{58}$ |
| $1000$ | $1$ in $10^{599}$ |

Between ten units and a hundred, "you will see it if you wait" turns into "never". No new law entered at some size. The odds simply ran away.

{{experiment:macroscopic-reversal}}

## Where does the arrow of time come from?

We can now state the **second law** in the language of counting: *an isolated system that starts in a rare macrostate will, almost certainly, be found later in more common ones.* Let us be careful about what is inside this sentence.

- **"Almost certainly"** is honest. The law is about odds. For anything large enough to see, the odds are so extreme that no exception will ever be recorded.
- **"Starts in a rare macrostate"** is where the direction comes from. Our swapping rule works the same forward and backward. If you begin at the peak, a film of the system looks the same in both directions. Only the rare start gives the film a direction.
- **A decrease is allowed in a part.** Water in a freezer loses entropy, because the kitchen gains more.

So the question "why does entropy increase?" becomes "why was it low before?" For an ink drop, somebody put it there. For the Earth, the hot Sun and the cold sky keep it away from equilibrium. Follow this chain back, and you end at the beginning of the universe, where physics does not yet have an answer.

<details class="scientific-extension">
<summary>Optional: which entropy increases, and which stays the same?</summary>

What about microscopic information? A complete microscopic description retains more information than the population alone. Coarse-graining discards distinctions, not necessarily physical information. For reversible Hamiltonian dynamics, fine-grained ensemble entropy is conserved (with an invariant phase-space measure); coarse-grained entropy may increase. In the stochastic exchange simulation an initially concentrated ensemble can spread across the shell and its Gibbs entropy can increase as well. These are different descriptions and different dynamics. Do not identify the shell entropy, instantaneous allocation entropy and time-dependent probability-distribution entropy. Later connections include information theory, Liouville's theorem, Loschmidt's paradox, recurrence and the arrow of time; these remain open questions for the present development.

The ensemble entropy deficit measures departure from uniform equilibrium on the same shell. [Entropy under coarse-graining](entropy-of-coarse-graining.html#deterministic-motion-stochastic-motion-and-coarse-graining) shows why this deficit is nonincreasing under the doubly stochastic update. The result applies to the ensemble distribution. Recurrence times and fluctuations along individual trajectories require separate analysis.

</details>

## Worked example: a gas returns to its corner

A mole of gas is let out of one half of a box into the whole. What are the odds that you find it back in the first half?

1. **Reason.** For each molecule the chance is one half, independent of the others. For all of them it is $(1/2)^{N}$.
2. **In entropy.** The gas gained $\Delta S=k_B\ln2^{N}=R\ln2=5.8\ \mathrm{J/K}$ when it expanded. This is a modest number, about what you give a glass of water when you warm it by one or two kelvins.
3. **In odds.** $\Delta S/k_B=4\times10^{23}$. The chance is one in $10^{1.8\times10^{23}}$.
4. **Judge.** To print this number you would need more paper than all forests of the Earth could supply. "One mole gained six joules per kelvin" and "this will never undo itself" are the same statement.

## What we have, and what is missing

Entropy can dip, but never enough to see. The direction of time enters through the start. Now return to the two crowds and ask the practical question: when two bodies touch, which one gives and which one receives? The answer is the slope of the entropy.

## Right for the wrong reason?

**You see:** ink spreads in water and never gathers again.

**Your explanation:** the laws of motion must prefer one direction of time.

**A rival:** the laws have no direction. The drop was a very rare arrangement, and almost everything that can follow is more common.

**What would decide?** Film the water *after* the ink has spread, close enough to see single molecules. Run the film backward. If the laws had a direction, you could tell. You cannot. The arrow was in the way the experiment was prepared. The story [Running backward](../people/running-backward.html) lets you judge the original dispute.

## Test your intuition

**A small system can lower its entropy by $k_B$ for a moment. Is that a miracle?**

<details><summary>Compare your reasoning</summary>

Not at all. The lower macrostate is $e^{-1}=0.37$ times as likely as the higher one. A drop by $10\,k_B$ is one in 22,000. A visible drop, about $10^{20}\,k_B$, is what we call impossible.

</details>

**Water freezes in a freezer. Its entropy falls. Has the second law failed?**

<details><summary>Compare your reasoning</summary>

No. The water is not alone. The freezer and the kitchen gain more arrangements than the water loses. Draw the boundary around everything that takes part before you count.

</details>

**Would a film of the planets look wrong if it ran backward? Why is it different from a film of a breaking cup?**

<details><summary>Compare your reasoning</summary>

The planets look fine, because only a few bodies move and no arrangement is much rarer than another. The cup looks absurd, because the pieces would have to jump together in one of very few ways.

</details>
