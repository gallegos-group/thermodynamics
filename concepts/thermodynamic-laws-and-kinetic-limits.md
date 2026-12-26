<!-- The four laws and the limits of equilibrium predictions | Test cyclic proposals with energy and entropy balances and distinguish equilibrium from kinetics. -->
**Play first.** An inventor offers you an engine. It takes 1000 J from a source at 600 K, delivers 700 J of work, and gives 300 J to a river at 300 K. The energy balance is perfect. Would you invest? Decide, and then test it in the [feasibility experiment](../lab/engineering-energy-conversion.html#cyclic-engine-feasibility).

## In plain words

You now have four laws. Each of them answers one short question about any proposal.

- **Zeroth:** can we compare the temperatures at all?
- **First:** does the energy add up?
- **Second:** does the entropy add up, with nothing destroyed?
- **Third:** where does the scale of entropy begin?

The inventor passes the first test. Now the second. The source loses $1000/600=1.67$ J/K, and the river gains only $300/300=1$ J/K. The world would lose $0.67$ J/K. Keep your money. You did not need to see the machine.

**But the laws are referees, and not clocks.** They say which moves are allowed, but not when anybody will make them. A mixture of hydrogen and oxygen can wait in a balloon for years, although water is far more favorable. One spark, and it takes a moment. The spark changed nothing about the energies of the beginning and the end. It opened a path.

So keep two questions apart whenever you look at a process: *Where does it want to go?* and *How fast can it get there?* This book is mostly about the first. The second needs information that equilibrium does not contain.

## Four laws, one picture {#21-the-four-laws-in-a-unified-physical-picture}

You have met all four laws, one by one, as results about counting. Here they are together.

| Law | What it says | What it means for the ways |
|---|---|---|
| Zeroth | Bodies in thermal balance share one property, the temperature | equal slopes of entropy |
| First | $\Delta U=Q+W$ | populations and levels can change, energy cannot appear |
| Second | $S_{\rm gen}\ge0$ | the world moves to more common macrostates |
| Third | $S\to0$ for a single lowest state | nothing has fewer than one way |

They were not discovered in this order, and not in this way. Engineers and physicians found them in steam engines and in the color of blood, while atoms were still a disputed idea. That the same laws follow from counting is one of the strongest reasons to believe in atoms.

The laws also share the work. Take a refrigerator. The first law tells you how much heat the kitchen receives. The second tells you the least electricity that it needs. The zeroth allows you to put a thermometer inside and trust it. The third explains why there is no refrigerator for absolute zero.

### Test a claim in two minutes {#engineering-feasibility-test}

For any cyclic engine between two reservoirs, two lines are enough.

1. **Energy:** does $Q_H=Q_C+W$ hold?
2. **Entropy:** is $S_{\rm gen}=Q_C/T_C-Q_H/T_H$ zero or more?

Here are four offers. Each engine takes $1000\,\mathrm J$ at $600\,\mathrm K$ and rejects heat at $300\,\mathrm K$.

| Offer | Work (J) | Rejected (J) | Energy | $S_{\rm gen}$ (J/K) | Verdict |
|---|---:|---:|---|---:|---|
| A | $700$ | $300$ | adds up | $-0.67$ | impossible |
| B | $500$ | $500$ | adds up | $0$ | the ideal limit |
| C | $350$ | $650$ | adds up | $+0.50$ | allowed |
| D | $400$ | $500$ | $100$ missing | $0$ | the account is wrong |

Offer D is interesting. Its entropy looks fine, but the entropy test means nothing as long as the energy does not add up. Always ask for the missing joules first.

{{experiment:cyclic-engine-feasibility}}

## The laws carry no watch {#22-equilibrium-thermodynamics-does-not-determine-kinetics}

Diamond should turn into graphite. Hydrogen and oxygen should turn into water. Your body should turn into carbon dioxide, water, and some ash. All these changes are allowed and favored, and fortunately nobody is in a hurry.

How much more do we need to know in order to predict the *speed*? Take the simplest case. A unit jumps up with the rate $k_\uparrow$ and down with the rate $k_\downarrow$. The excited fraction changes by the traffic in both directions:

$$
\frac{dx}{dt}=k_\uparrow(1-x)-k_\downarrow x .
$$

At equilibrium the traffic is balanced, so

$$
\frac{x_{\rm eq}}{1-x_{\rm eq}}=\frac{k_\uparrow}{k_\downarrow}=e^{-\epsilon/(k_BT)} .
$$

**Thermodynamics fixes the ratio of the two rates, and nothing more.** The approach to equilibrium depends on their sum:

$$
\boxed{x(t)=x_{\rm eq}+(x_0-x_{\rm eq})\,e^{-t/\tau},\qquad\tau=\frac{1}{k_\uparrow+k_\downarrow}}.
$$

Multiply both rates by a million. The ratio is the same, and so is the destination. Only the journey is a million times shorter. This is what a catalyst does. It lowers the hill between the two states, and a lower hill helps the traffic in both directions equally.

{{experiment:same-equilibrium-different-rates}}

<details class="scientific-extension">
<summary>Optional: how fast is entropy produced?</summary>

The rate model also specifies how fast the [ensemble relative entropy](helmholtz-variational-equilibrium.html#negative-and-infinite-temperatures-short-qualification) decreases. For a fixed gap, a positive-temperature bath, and equilibrium probability $q=x_e\in(0,1)$, the Bernoulli relative entropy is

$$
D(x\Vert q)=x\ln\frac{x}{q}+(1-x)\ln\frac{1-x}{1-q}.
$$

For interior $x$, the rate equation gives

$$
\frac{dD}{dt}=-\frac{x-q}{\tau}\ln\frac{x(1-q)}{q(1-x)}\le0.
$$

The logarithm is the difference of the increasing log-odds function at $x$ and $q$, so it has the sign of $x-q$. At fixed gap there is no work. Under the stipulated thermal rates the total entropy production rate per unit, including the bath, is $-k_B\,dD/dt$. The production accumulated by time $t$ is $k_B[D(x_0\Vert q)-D(x(t)\Vert q)]$ and tends to $k_BD(x_0\Vert q)$. Multiply by $N$ for $N$ independent identically prepared units. At $x=0$ or $1$ the entropy has a continuous limit, although an instantaneous derivative can diverge. Changing both rates by a common factor changes the time profile and production rate, while leaving the equilibrium and final integrated production unchanged.

Near equilibrium the leading term is $D(x\Vert q)\simeq (x-q)^2/[2q(1-q)]$. Thus for a nonstationary preparation the deficit falls asymptotically as $e^{-2t/\tau}$, compared with $e^{-t/\tau}$ for the population deviation. This factor of two follows from the quadratic relative entropy and the specified exponential relaxation model. The experiment compares both the remaining deficit and the entropy already produced.

</details>

| Question | Who answers it |
|---|---|
| Is it allowed? Where does it end? | thermodynamics |
| Why there? What are the properties? | statistical mechanics |
| How fast? | kinetics |
| How does it get from here to there in space? | transport |

## Worked example: a hot pack and a cold test

A chemical hand warmer holds a salt solution that should have crystallized long ago. It stays liquid for years at room temperature. You bend a small metal disk inside, and within seconds it turns solid and [warms to $54\,^\circ\mathrm C$](https://antoine.frostburg.edu/chem/senese/101/consumer/faq/how-do-handwarmers-work.shtml). Which law explains which part?

1. **Why does it get warm?** First law. The crystal has a lower energy than the solution, and the difference goes into heat.
2. **Why does it crystallize at all, although the crystal is more ordered?** Second law. The heat brings more freedom to the pack and its surroundings than the crystal loses.
3. **Why does it stop at $54\,^\circ\mathrm C$?** Zeroth and second law. This is the melting point, where crystal and solution are in balance. Above it, melting would win.
4. **Why did it wait for years?** None of the laws. The first tiny crystal is hard to form, and the disk provides a start. [Part VIII](interfaces-and-nucleation.html) explains the hill that it has to climb.
5. **Judge.** Three questions out of four belong to thermodynamics. The fourth one decides whether you have a product.

## Right for the wrong reason?

**You see:** a mixture has not changed for a year.

**Your explanation:** it is at equilibrium.

**A rival:** it is far from equilibrium, but every path is blocked by a high barrier.

**What would decide?** Give it a chance to move. Add a catalyst, warm it a little and cool it again, or drop in a small crystal of the suspected product. True equilibrium returns to where it was. You can also start from the *other* side, with the products. If both roads end at the same composition, you have found equilibrium. If each stays where it began, you have found patience.

## Test your intuition

**A catalyst makes a reaction a thousand times faster. Does it change the final composition?**

<details><summary>Compare your reasoning</summary>

No. It speeds up both directions. If it could shift the balance, you could insert and remove it in a cycle and get work from nothing.

</details>

**A proposed process passes the energy test and the entropy test. Will it work?**

<details><summary>Compare your reasoning</summary>

It is *allowed*. Nobody has shown that a device exists, that it runs fast enough, or that somebody can pay for it. The laws can say no with certainty, but they never say yes.

</details>

**Which of the four laws would you miss most if you had to design a refrigerator without it?**

<details><summary>Compare your reasoning</summary>

There is no single right answer, but try. Without the first you do not know how much heat to remove behind it. Without the second you could believe in a refrigerator that needs no electricity. Without the zeroth, "colder" would have no meaning. The third matters only if you want to cool nearly to zero.

</details>

## 23. From two-state units to matter

Part I began with a glass of water whose molecules move, rotate, and interact. We set those complications aside and studied units with two states. That was enough to build entropy, temperature, the partition function, free energy, heat, work, and the four laws. None of those definitions depended on there being only two levels.

The two-state unit left several questions about matter unanswered:

| What Part I assumed | The question it leaves |
|---|---|
| A gap $\epsilon$ chosen by us and changed by an external agent | What sets the energy levels, and what does moving a wall do to them? |
| Two levels per unit | What changes when the ladder of levels has no top? |
| Units labeled by their positions | How do we count identical atoms that share one container? |
| A fixed number of units | What happens when matter can cross the boundary? |
| Independent units | What do forces between molecules change? |

Part II takes these questions in order and keeps the same method: list the states, weight them, sum them, and differentiate the logarithm. It starts with a single atom, because a cold atom in a small box turns out to be a two-state unit.
