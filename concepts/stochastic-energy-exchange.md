<!-- Stochastic energy exchange | Connect the exact equilibrium distribution to the dynamics of a lazy energy-conserving swap model. -->
**Play first.** Start with all of the energy on one side and let pairs of units swap at random. Will the energy flow evenly to the other side and stop, or will it do something else? Sketch the curve, noise included. Then run the [Monte Carlo exchange](../lab/monte-carlo-exchange.html). Watch what it does after it has "arrived".

## In plain words

Imagine 60 people in two rooms, 20 in room A and 40 in room B. At first 24 people in B hold a card, and nobody in A does. Now blindfolded helpers choose two people at random and swap what they hold. Nobody knows where the cards should go. Will they still spread?

Look at a pair with one person from each room. At the start, someone in B holds a card 24 times out of 40, and nobody in A has one to give back. So every swap that matters carries a card into A. Later A fills up, and cards begin to come back.

When do the two streams match? Count the pairs that move a card from A to B, and those that move one from B to A. With 8 cards in A and 16 in B, they are $8\times24=192$ and $12\times16=192$. The traffic is balanced. It has *not* stopped. Cards still cross in both directions, and the number in A keeps trembling around 8.

A blind rule has produced a direction. That is worth a moment of wonder, because heat flows for the same reason.

## 13. Probability versus dynamics: watching energy redistribute

Our equilibrium distribution says nothing by itself about how the system evolves. An initially atypical configuration does not become typical merely because we calculated a multiplicity.

Introduce a deliberately simplified stochastic dynamics. Select two distinct units uniformly from the combined system, and swap their binary states. If their states agree, nothing changes. If their states differ, an excitation moves from one position to another. The total excitation count remains exactly conserved.

For any distinct connected pair of configurations the transition probability is symmetric. Thus the uniform measure on the fixed-excitation sector satisfies detailed balance. Any two configurations with the same count are connected by a finite sequence of swaps. Use an explicitly lazy update (with probability 1/2, do nothing; otherwise propose the swap) so the chain is aperiodic even for small edge cases. For n=0 or n=M the state space has a single configuration.

This defines a Monte Carlo model sampling the equilibrium distribution. The simulation clock counts attempted updates, not seconds. It is **fictitious time**, not a prediction of molecular relaxation rates. The choice of transition mechanism affects how quickly the distribution is approached, although the specified symmetric ergodic mechanism preserves the same equilibrium distribution.

For intuition, when an unordered cross-system pair is selected, the numbers of eligible excitation transfers from A to B and B to A are

$$
n_A(N_B-n_B),\qquad (N_A-n_A)n_B.
$$

Their difference in the direction B to A is $N_A n_B-N_B n_A=N_A n-Mn_A$. The expected one-step change is therefore

$$
\mathbb E[\Delta n_A\mid n_A]=\frac{N_A n-Mn_A}{2\binom M2},
$$

for the lazy full-pair proposal defined above. The expected drift points toward $N_A n/M$. Individual updates fluctuate in either direction. This drift describes the chosen algorithm, not a universal physical law.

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

At equilibrium there is still microscopic motion under this stochastic model. The subsystem energy fluctuates even though the total energy remains exactly constant. The long-run histogram of allocations should converge toward the analytical hypergeometric distribution, subject to finite sampling and correlations. The instantaneous energy need not equal the mean or the mode; neither the energy of an individual subsystem nor the multiplicity of its allocation must vary monotonically.

{{experiment:monte-carlo-exchange}}

What general physical meaning should we assign to the additive logarithmic measure and its energy derivative? The next theoretical development will address this question.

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
