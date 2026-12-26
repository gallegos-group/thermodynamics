<!-- Playing with probability | Bend a distribution with your hands, watch the entropy, and discover where the exponential comes from. -->
Somebody has rolled a die many times and tells you only one thing. The average was $4.5$, not $3.5$. What is the chance that the next roll is a six?

The die is clearly not fair. But how unfair is each face? Write down six numbers that you would bet on. They must add up to one, and their average must be $4.5$.

[Edwin Jaynes](https://arxiv.org/abs/1408.6803) made this puzzle famous. It hides the central idea of statistical thermodynamics, and we can find it by playing.

## Many answers fit

Here are two answers. Half fours and half fives. Or half threes and half sixes. Both have the average $4.5$. Both also claim something that nobody told you. The first one says that a six never happens. How would you know?

We want the answer that adds the least. For this we need a way to measure how much a distribution claims.

## Count the ways

Imagine $100$ rolls written down in a list. If all of them are fours, there is one possible list. If half are fours and half are fives, there are $\binom{100}{50}\approx10^{29}$ lists. If more faces take part, there are far more.

So the number of lists measures freedom. A distribution that can happen in many ways claims little. For $N$ rolls with fractions $p_i$, the number of lists grows as $e^{NH}$, with

$$
H=-\sum_i p_i\ln p_i .
$$

This $H$ is the **entropy** of the distribution, in units of $k$. Read $e^{H}$ as the number of states that are really in play. A fair die has $e^H=6$. A die that shows only fours and fives has $e^H=2$. (The [article on Gibbs entropy](gibbs-entropy-and-helmholtz-identity.html) derives the formula by counting.)

## Bend it

Now play. The experiment has nine states instead of six. Choose what you know, then bend the bars in any way that keeps the known facts true. Watch the dot on the hill.

{{experiment:shape-a-distribution}}

Whichever way you bend, there is one top. Try all the bends and look at the shape at the top:

- If you know **nothing**, the top is flat. All states are equal.
- If you know the **average**, the top is an exponential. Each bar is the same fraction of the bar before it.
- If you know the **average and the spread**, the top is a bell curve.

These are the most famous shapes in thermal physics, and none of them was put in. They are what remains when you claim nothing beyond the facts.

## Why an exponential?

You can find the reason with three neighboring bars and no calculus. Take two people from the middle bar. Move one a step to the left and the other a step to the right. The average has not changed, so this move is always allowed.

If the move increases the number of ways, you were not at the top. If the opposite move increases it, you were not at the top either. At the top, neither helps. Counting the ways before and after shows that this happens when

$$
\frac{p_{\text{left}}}{p_{\text{middle}}}=\frac{p_{\text{middle}}}{p_{\text{right}}}.
$$

This must hold for every three neighbors. So each bar is the same fraction of the one before, all the way along. **That is an exponential.**

If the states are energies, and you know only the average energy, this is [Boltzmann's law](maximum-entropy-and-conjugate-variables.html). The common fraction is what we will call temperature.

<details class="scientific-extension">
<summary>Mathematics: the three-bar argument, and one more bar</summary>

With $m_j$ units in state $j$, the number of ways is $W=N!/\prod_j m_j!$. Moving two units from $j$ to $j-1$ and $j+1$ changes it by the factor

$$
\frac{W'}{W}=\frac{m_j(m_j-1)}{(m_{j-1}+1)(m_{j+1}+1)}\approx\frac{m_j^2}{m_{j-1}m_{j+1}}.
$$

At the top this factor is one, which gives the constant ratio.

If the spread is also known, the smallest move that keeps the average and the spread needs four bars. Take three units from $j$ and one from $j+2$, and add three to $j+1$ and one to $j-1$. At the top

$$
\frac{m_j^3\,m_{j+2}}{m_{j+1}^3\,m_{j-1}}=1 .
$$

The logarithm of the bars then has a zero third difference. So $\ln p_j$ is a parabola in $j$, which is a bell curve.

</details>

## Nobody maximizes anything

Here is a fair complaint. Molecules do not know calculus. Why should they care about our hill?

They do not care. Give each of two thousand units some energy, and let pairs meet at random. When two meet, they pool their energy and split it in a random way. Nobody aims at anything. Predict the shape after many meetings, then wait.

{{experiment:let-chance-decide}}

The crowd climbs the hill anyway. It wanders blindly among all the possible arrangements, and almost all of them look like the top. Each split is fair, and yet the result is not equal. Most units end up with little, and a few have a lot.

Try the rule with colliding velocities too. The conserved quantity is now the total of $v^2$, and the result is a bell curve. This is how the velocities of gas molecules come to be distributed.

## Worked example: the die

**Reason.** We know the average only, so the bars must rise by a constant factor $r$ from face to face. The high faces must be favored, so $r>1$.

**Estimate.** The average must move up by one from $3.5$. For a fair die the spread squared is $35/12=2.9$, and a small tilt $\ln r$ moves the average by about $2.9\ln r$. This gives $\ln r\approx0.34$ and $r\approx1.4$.

**Calculate.** Solve $\sum i\,r^i/\sum r^i=4.5$ by trial. The answer is $r=1.449$, and

| Face | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Probability | 0.054 | 0.079 | 0.114 | 0.165 | 0.240 | 0.347 |

**Test.** The entropy is $H=1.61$, so $e^H=5.0$ faces are still in play. For $100$ rolls, this distribution has $e^{100(1.61-0.69)}\approx10^{40}$ times as many lists as "half fours and half fives". That is how strongly the second answer overclaims.

## When the data say no

Suppose you now roll the die a thousand times and find $45\%$ sixes and almost no threes. Your distribution has failed. Was the idea wrong?

The calculation was right for what you knew. The failure says that **you did not know everything that matters**. Perhaps the die has a weight behind one face, or two faces were painted over. You have found a clue about a cause. Add it as a new fact, find the new top, and test again.

In the same way, when a gas does not follow Boltzmann's law with the energies you assumed, you look for a missing energy. This is how thermodynamics finds out things about molecules without seeing them.

## What to watch for

- The method needs a list of states that are equal before you know anything. The faces of a die are a natural list. For molecules, [quantum mechanics](particle-in-a-box.html) provides the list.
- A known average means the average over many rolls. After only ten rolls, the average itself is uncertain. [One analysis of the dice puzzle](https://arxiv.org/abs/1408.6803) discusses exactly this and concludes that "Stat Mech is more than just MaxEnt."
- A crowd reaches the top only if its rule can reach every arrangement. A rule with a hidden conservation law stops at a lower hill.

## Challenge

Choose the rule in which units share energy, and start with two camps. The entropy can go down for a moment. Find a run where it does. How would the dips change if the crowd had ten times as many units? Write your guess down. You will meet the answer in [Microscopic configurations and macroscopic predictability](counting-and-fluctuations.html).

## Test your intuition

Answer each question in words before opening the reply.

**Money moves between people in fair random splits. Does everybody end up with the same?**

<details><summary>Compare your reasoning</summary>

No. The exponential shape has the most arrangements at a fixed total, so most people have little and a few have a lot. Real economies have other rules, but the model shows that inequality does not need a cheater.

</details>

**You know that the average is exactly in the middle. What is the shape at the top?**

<details><summary>Compare your reasoning</summary>

Flat. The average then tells you nothing that the flat shape did not already say, so the ratio of neighbors is one.

</details>

**Can a distribution be bent so that the entropy rises above the top of the hill?**

<details><summary>Compare your reasoning</summary>

Only by breaking one of the known facts. More freedom needs fewer constraints. When you remove a wall between two gases, you do exactly this.

</details>

[Previous: Thinking like a researcher](thinking-like-a-researcher.html)

[Next: Microscopic configurations and macroscopic predictability](counting-and-fluctuations.html)
