<!-- Energy constraints and statistical equilibrium | Introduce energy in two-state systems and derive the equilibrium probabilities of energy allocations. -->
**Play first.** Two groups of units share ten portions of energy. One group is three times as large. Guess the most likely split, and guess whether you would ever see all ten portions in the small group. Then try it in [Coupled equilibrium](../lab/coupled-equilibrium.html). If your guess was "in proportion to size", ask yourself which rule told you so. The article finds the rule.

## In plain words

Take two small groups, A and B, with two units each. Together they own two portions of energy, and each unit can hold at most one. How can they share?

- **Both portions in A:** one arrangement.
- **Both in B:** one arrangement.
- **One each:** A can hold its portion in two ways and B in two ways, so $2\times2=4$ arrangements.

There are six arrangements in total. If none of them is special, you find the energy shared evenly in four looks out of six. No force pulls the energy toward fairness. There are just *more ways* to be shared.

With four units this is a mild preference. With $10^{23}$ units it becomes a certainty, for the same reason that a million coins never show all heads. This is the thought behind equilibrium: **the world wanders among its arrangements without a preference, and we find it where most of them are.**

Two things are needed to make this precise. We must say which arrangements are allowed, because energy cannot appear from nothing. And we must state openly the assumption that none of the allowed ones is special.

## Give the coins an energy {#7-from-configurations-to-physical-states}

Replace each coin by a small magnet in a magnetic field. It points along the field or against it. Pointing against costs energy. Call the cheap state $0$ and the expensive state $\epsilon$. For unit $i$ the energy is $\epsilon s_i$, with $s_i=0$ or $1$ as before.

If the units do not push on each other, their energies add:

$$
E=\epsilon\sum_is_i=n\epsilon .
$$

So the number of heads has become an energy. A unit in the upper state is called **excited**, and $n$ counts the portions of energy in the crowd. The multiplicity now has a physical meaning: $\Omega(E)=\binom{N}{E/\epsilon}$ is the number of ways in which the crowd can hold the energy $E$.

This **two-state unit** is a poor picture of water. But it is a very good picture of a magnetic atom, a molecule with two shapes, or a site on a surface that is empty or full. We will keep it for the whole of Part I, because everything can be counted by hand.

## What is allowed? {#8-physical-constraints-and-compatible-states}

The coins could show any number of heads. Energy is different. It cannot appear from nothing, so what a system can do depends on what crosses its boundary.

| System | Matter crosses? | Energy crosses? | Example |
|---|---|---|---|
| **Open** | yes | yes | a boiling pot, a section of pipe |
| **Closed** | no | yes | a sealed can on a stove |
| **Isolated** | no | no | a perfect vacuum flask |

Do not confuse *insulated* with *isolated*. A gas behind an insulated piston can still receive energy when somebody pushes the piston.

Take eight units, isolated, with three portions of energy. Without the energy rule there would be $2^8=256$ microstates. With it, only those with exactly three excited units remain:

$$
\Omega=\binom83=56 .
$$

The rule removed most possibilities, and it still left $56$. **Knowing the energy exactly does not tell you the microstate.**

There is one more restriction, and it is easy to forget. A state may be allowed by the energy and still never be visited, because no process leads there. If our units truly ignored each other, no portion could ever move from one to another. We need a tiny contact between them that lets energy pass. We assume that it exists, and that its own energy is too small to matter.

{{experiment:energy-constraints}}

## Two crowds in contact {#9-two-systems-exchanging-energy}

Now bring together a crowd A of $N_A$ units and a crowd B of $N_B$ units. They may pass energy to each other, but the pair is isolated. So the total number of portions is fixed:

$$
n_A+n_B=n .
$$

In how many ways can A have $n_A$ portions? Each arrangement of A can occur together with each arrangement of B, so the numbers multiply:

$$
\boxed{\Omega_{AB}(n_A)=\binom{N_A}{n_A}\binom{N_B}{n-n_A}}.
$$

Put six portions into two crowds of six units each.

| $n_A$ | $n_B$ | Ways in A | Ways in B | Ways together |
|---:|---:|---:|---:|---:|
| 0 | 6 | 1 | 1 | 1 |
| 1 | 5 | 6 | 6 | 36 |
| 2 | 4 | 15 | 15 | 225 |
| 3 | 3 | 20 | 20 | 400 |
| 4 | 2 | 15 | 15 | 225 |
| 5 | 1 | 6 | 6 | 36 |
| 6 | 0 | 1 | 1 | 1 |

The energy rule allows all seven rows. Yet the even split has $400$ ways, and the extreme ones have a single way.

## The one assumption {#10-the-statistical-equilibrium-assumption}

We have counted ways. To speak about probabilities we must say how likely each way is. For real matter nobody can follow the motion of all molecules and find out. Instead we make an assumption and judge it by its results:

> **An isolated system at equilibrium is equally likely to be in any of its accessible microstates.**

This is called the postulate of equal a priori probabilities. It says that we have no reason to favor one allowed arrangement over another. It is plausible, because collisions stir the system and none of them aims at anything. But it is not a theorem of counting. Everything in this book rests on it, and the evidence is that the results keep agreeing with experiments.

What does **equilibrium** mean here? Not that everything stands still. Portions of energy keep moving. Equilibrium means that the *probabilities* no longer change, and that no energy flows from A to B on average. A river has a constant level too, but it is not at equilibrium, because water runs through it all the time. That is a **steady state**.

With the assumption, probability is a share of the ways. The total number of ways is the number of choices of $n$ excited units among all $N_A+N_B$, so

$$
\boxed{P(n_A)=\frac{\binom{N_A}{n_A}\binom{N_B}{n-n_A}}{\binom{N_A+N_B}{n}}}.
$$

In our table the sum is $924$. The even split has a probability of $400/924=43$ percent. Add its two neighbors, and we have $92$ percent. Compare this with the coins. There we chose the bias. Here the probabilities follow from a rule of physics and one assumption.

{{experiment:coupled-equilibrium}}

## What becomes equal? {#11-what-does-equilibrium-equalize}

On average every unit is excited with the same probability $q=n/(N_A+N_B)$, because nothing distinguishes one unit from another. Therefore

$$
\langle n_A\rangle=N_Aq,\qquad \langle n_B\rangle=N_Bq .
$$

The large crowd gets more energy, and each unit gets the same. The scatter around this average is

$$
\operatorname{Var}(n_A)=N_Aq(1-q)\,\frac{N_B}{N_A+N_B-1}.
$$

The first part is the result for biased coins. The last factor is new. The portions in A and B must add up to $n$, so when A has too many, B has too few. If B is small, it cannot give much, and A scatters less. If B is huge, the factor becomes one, and A behaves like independent coins with the bias $q$. **A large neighbor turns a fixed total into a bias.** We will build on this soon.

You may now think that equilibrium equalizes the energy per unit. For identical units it does. But put these magnets in contact with a gas, whose molecules have quite different energy levels. There is no reason to expect equal energy per member. So what becomes equal in general?

## The question that leads to temperature {#12-a-universal-candidate-maximizing-multiplicity}

Look at a single portion of energy that moves from B to A. A gains ways, and B loses ways. The ratio of the new number of ways to the old one is

$$
\frac{P(n_A+1)}{P(n_A)}=\underbrace{\frac{\Omega_A(n_A+1)}{\Omega_A(n_A)}}_{\text{A gains}}\times\underbrace{\frac{\Omega_B(n_B-1)}{\Omega_B(n_B)}}_{\text{B loses}} .
$$

If the ratio is larger than one, the move leads to a more common macrostate. If it is smaller than one, the reverse move does. At the peak, neither pays. The gain of one crowd just balances the loss of the other.

Products and ratios are awkward. Take the logarithm, and they become sums and differences. For large crowds the difference made by one small portion is a slope, and the peak lies where the two slopes match:

$$
\boxed{\frac{\partial\ln\Omega_A}{\partial E_A}=\frac{\partial\ln\Omega_B}{\partial E_B}}.
$$

Nothing in this line mentions two states. It holds for any two systems that share energy, a magnet and a gas, or a spoon and a cup of tea. **What becomes equal is not the energy, but how strongly the number of ways responds to energy.** We have found the quantity before we have given it a name.

## Worked example: where do the portions go?

Crowd A has $20$ units, B has $40$, and they share $24$ portions. Where is the peak, and how sharp is it?

1. **Reason.** With identical units, expect equal shares per unit: $q=24/60=0.4$, so $8$ portions in A and $16$ in B.
2. **Test the peak with single moves.** To take A from $7$ to $8$ portions, use the ratio of neighbors: $\frac{13}{8}\times\frac{17}{24}=1.15$. This is above one, so the move pays. From $8$ to $9$: $\frac{12}{9}\times\frac{16}{25}=0.85$. This is below one. The peak is at $8$.
3. **Width.** The variance is $20\times0.4\times0.6\times40/59=3.25$, so the typical miss is $1.8$ portions. You will often find $6$ or $10$ in A.
4. **Now think big.** Make both crowds $10^{20}$ times larger. The relative miss shrinks by a factor of $10^{10}$. The peak becomes a needle, and nobody will ever see anything but the balance.

## What we have, and what is missing

One assumption and some counting tell us where energy will be found. But we have only compared *finished* states. We have not shown that a system which starts far from the peak will actually get there. Let us watch one do it.

## Right for the wrong reason?

**You see:** two groups in contact share the energy in proportion to their sizes.

**Your explanation:** nature divides fairly, the same amount for everybody.

**A rival:** nature only maximizes the number of arrangements. Fair shares are an accident that happens because all units are identical.

**What would decide?** Give the units in B a gap twice as large. If fairness were the rule, the energy per unit would stay equal. Counting predicts otherwise. When a typical unit of A holds $0.27$ of its gap $\epsilon$, a unit of B holds $0.24\,\epsilon$ on average. Something is still equal, but it is not the energy. The [article on temperature](thermal-equilibrium-and-temperature.html) finds out what.

## Test your intuition

**Could you ever see all the energy in the smaller group?**

<details><summary>Compare your reasoning</summary>

Yes, if it has room for it. That arrangement is as likely as any other single arrangement. It is rare only because it stands alone against a crowd.

</details>

**A has one unit and B has three. They share two portions. How often is the unit in A excited?**

<details><summary>Compare your reasoning</summary>

Half of the time. If A is excited, the other portion has 3 places in B. In total there are $\binom42=6$ arrangements, so the chance is $3/6$. You can also see it without counting: two portions on four equal units fill each one half of the time.

</details>

**At equilibrium, has everything stopped?**

<details><summary>Compare your reasoning</summary>

No. Portions keep moving. Only the *probabilities* have stopped changing. Look at a busy square from a tower: the crowd looks steady, although every person is walking.

</details>
