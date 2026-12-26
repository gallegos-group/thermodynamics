<!-- Stochastic energy exchange | Connect the exact equilibrium distribution to the dynamics of a lazy energy-conserving swap model. -->
**Play first.** Start with all of the energy on one side and let pairs of units swap at random. Will the energy flow evenly to the other side and stop, or will it do something else? Sketch the curve, noise included. Then run the [Monte Carlo exchange](../lab/monte-carlo-exchange.html). Watch what it does after it has "arrived".

## In plain words

Imagine 60 people in two rooms, 20 in room A and 40 in room B. At first 24 people in B hold a card, and nobody in A does. Now blindfolded helpers choose two people at random and swap what they hold. Nobody knows where the cards should go. Will they still spread?

Look at a pair with one person from each room. At the start, someone in B holds a card 24 times out of 40, and nobody in A has one to give back. So every swap that matters carries a card into A. Later A fills up, and cards begin to come back.

When do the two streams match? Count the pairs that move a card from A to B, and those that move one from B to A. With 8 cards in A and 16 in B, they are $8\times24=192$ and $12\times16=192$. The traffic is balanced. It has *not* stopped. Cards still cross in both directions, and the number in A keeps trembling around 8.

A blind rule has produced a direction. That is worth a moment of wonder, because heat flows for the same reason.

## Probabilities do not move by themselves {#13-probability-versus-dynamics-watching-energy-redistribute}

The last article counted arrangements and found where most of them are. That is a map, and a map does not travel. To see the energy spread, we need a rule for motion.

Real atoms exchange energy in complicated ways. We choose the simplest rule that respects the physics:

1. Pick two units at random from the whole system.
2. Toss a coin. On heads, let them swap their states. On tails, do nothing.

If both units are excited, or neither is, a swap changes nothing. If one is excited, a portion moves. Energy is never made or lost. Nobody looks at the balance, and no step has a goal.

### Which way does it drift?

Count the pairs that matter. A portion moves from B to A if we pick an excited unit in B and an unexcited one in A. There are $(N_A-n_A)\,n_B$ such pairs. For the opposite direction there are $n_A(N_B-n_B)$. Subtract, and use $n_A+n_B=n$ and $M=N_A+N_B$ units in total:

$$
(N_A-n_A)n_B-n_A(N_B-n_B)=N_An-Mn_A .
$$

Divide by the number of all pairs, $M(M-1)/2$, and by two for the coin. This is the average change in one step:

$$
\boxed{\langle\Delta n_A\rangle=\frac{1}{M-1}\left(\frac{N_An}{M}-n_A\right)}.
$$

The bracket is the distance to $N_An/M$, exactly the average that we found by counting. If A has too little, it gains on average. If it has too much, it loses. The farther away, the faster. **A rule without a goal has produced a drift with a destination.**

The approach therefore has a familiar shape. A quantity that closes a fixed share of its remaining distance in every step approaches exponentially, like a cooling cup of coffee.

<details class="scientific-extension">
<summary>Optional: how the average approaches equilibrium, exactly</summary>

The drift also permits an exact prediction of the ensemble mean after any number of updates. Let $t$ count attempted lazy updates, $m_t=\mathbb E[n_A(t)]$, and $m_{\rm eq}=N_A n/M$. Since $2\binom M2=M(M-1)$, averaging the conditional drift over the distribution at update $t$ gives

$$
m_{t+1}-m_t=\frac{m_{\rm eq}-m_t}{M-1}.
$$

This step uses the law of total expectation and the linear dependence of the drift on $n_A$. Subtracting the equilibrium mean and iterating yields, for $M>2$,

$$
\boxed{m_t=m_{\rm eq}+(m_0-m_{\rm eq})\left(1-\frac{1}{M-1}\right)^t.}
$$

For $M=2$, the mean reaches its equilibrium value after one update and remains there. The initial mean is $m_0$ in all cases. The formula is exact for the specified lazy full-pair proposal, not for arbitrary energy exchange dynamics.

For $M>2$, define the relaxation scale in attempted updates by

$$
\tau=-\frac{1}{\ln[1-1/(M-1)]},\qquad m_t-m_{\rm eq}=(m_0-m_{\rm eq})e^{-t/\tau}.
$$

At large $M$, $\tau\sim M-1$. For $N_A=20$, $N_B=40$, and $n=24$, start with all excitations in B. The equilibrium mean is 8, the relaxation scale is about 58.5 updates, and after 60 updates the expected population in A is about 5.13. An ensemble of independent runs initialized in this way can be used to estimate this curve; a single trajectory need not follow it.

Convergence of the mean alone does not establish convergence of the entire distribution. For example, initializing every run at $n_A=8$ gives the equilibrium mean from the beginning, but the initial allocation distribution has zero variance rather than the nonzero equilibrium variance. The earlier connectivity, detailed balance and aperiodicity arguments establish convergence of the finite Markov chain; the calculation here describes only one observable's relaxation. Neither the update count nor the relaxation scale is a physical time without an additional physical kinetic model.

</details>

### Why does it end in the right place?

There is a deeper reason why this rule must agree with counting. Look at two microstates that differ by one swap. The rule goes from the first to the second exactly as often as from the second to the first, because picking the pair does not depend on who is excited. So if all microstates are equally likely, the traffic between any two of them is balanced, and nothing changes any more.

This is called **detailed balance**. It gives a recipe that we will use again: *if you want a random process to end in a certain distribution, make sure that this distribution balances the traffic on every road.* You also need roads between all states, and the lazy coin toss makes sure that the process does not hop back and forth in step forever.

### Arrival is not rest

After the approach, the number of portions in A keeps trembling around its average. The equilibrium is a busy place in which arrivals and departures cancel. If you record $n_A$ for a long time and draw the histogram, you get the distribution of the last article.

{{experiment:monte-carlo-exchange}}

One warning about the horizontal axis. It counts attempts, and not seconds. We invented the rule for swapping, so its speed means nothing. The *destination* is physics. The *journey* belongs to our rule. This way of computing, with random steps that lead to a known distribution, is called the **Monte Carlo method**. Today it is one of the main tools for predicting the properties of liquids.

## Worked example: how long until it is settled?

A has $20$ units and B has $40$. All $24$ portions start in B. How many attempts does it take until A is close to its balance?

1. **Reason.** The balance is $20\times24/60=8$ portions. Every unit must be picked at least about once before the memory of the start can fade. There are $60$ units, so expect something like $60$ attempts, and a few times that to be safe.
2. **First step.** The formula gives an average gain of $8/59=0.14$ portions per attempt. At this speed, $8$ portions would take $59$ attempts.
3. **But it slows down.** After $59$ attempts only $37$ percent of the distance is left, since the gain shrinks with the distance. A then holds about $5.1$ portions on average. After $180$ attempts it holds $7.6$.
4. **Compare with one run.** The equilibrium scatter is $1.8$ portions. After about $90$ attempts the remaining distance is smaller than that. From then on a *single* run looks settled, although the average is still moving.

## What we have, and what is missing

Blind swaps lead to the most common macrostates and stay near them. There is no force behind this, only traffic. But we still describe the destination with huge products of binomials. Before we can speak about real matter, we need a better way to measure how many ways there are.

## Right for the wrong reason?

**You see:** the energy in A rises quickly, then slowly, and settles near 8 portions.

**Your explanation:** something pushes energy toward the place where it is missing.

**A rival:** nothing pushes. Every swap is blind, and the crowd on one side makes the traffic uneven.

**What would decide?** Follow one chosen pair instead of the total. If a push existed, a pair would swap more readily when the swap helps the balance. In the blind model it swaps equally often in both directions, at the start and at the end. The average has a direction, but no single event does.

## Test your intuition

**You make every swap happen twice as fast. What changes, the final state or the journey?**

<details><summary>Compare your reasoning</summary>

Only the journey. The final distribution comes from counting arrangements, and the counts do not know about speed.

</details>

**One run gives 11 portions in A long after the start. Is the model wrong?**

<details><summary>Compare your reasoning</summary>

No. Eight is the average. Single moments scatter around it. Look at the histogram of many moments before you judge.

</details>

**You double the number of units. Why does it take about twice as many swap attempts to settle?**

<details><summary>Compare your reasoning</summary>

Each attempt touches only two units. To give every unit the same number of chances, you need twice as many attempts. In real matter many pairs act at the same time, so attempts are not seconds.

</details>
