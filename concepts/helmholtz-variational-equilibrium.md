<!-- Helmholtz free energy and variational equilibrium | Derive the canonical variational principle and its sign qualifications from relative entropy. -->
**Play first.** A ball in a valley wants low energy. A gas wants many states. A molecule in contact with a warm room wants both. Guess what happens to the balance when the room becomes warmer, then move the point in the [free-energy landscape](../lab/free-energy-landscape.html). The lowest place of the curve is where nature will be found.

## In plain words

Every system in a warm room bargains between two wishes. It wants low energy. It wants many arrangements. The free energy $F=U-TS$ puts both into one number, and the lowest number wins.

Try it for one two-state unit with $k_BT=\epsilon$. Let $x$ be the probability that it is excited.

| $x$ | $U/\epsilon$ | $S/k_B$ | $F/\epsilon$ |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 0.50 | 0.50 | 0.693 | −0.193 |
| 0.27 | 0.27 | 0.582 | **−0.313** |

Pure thrift, $x=0$, loses. Pure freedom, half and half, does better. The compromise at $0.27$ wins. If the room becomes warmer, freedom counts more, and $x$ moves toward one half. If it becomes colder, thrift wins.

**But who enforces the bargain?** Nobody inside the system. Energy that the system takes comes out of the room, and the room loses freedom $U/T$. So "lowest $F$" is only a short way to say "most arrangements for system *and* room together". The free energy lets you forget the room without making a mistake.

You will use this again and again. Ice melts, rubber pulls, polymers fold, and mixtures separate by the same bargain.

## Any guess is too high {#5-why-helmholtz-free-energy-governs-equilibrium}

A system sits in a bath at the temperature $T$. We know the true distribution: $q_i=e^{-\beta E_i}/Z$. Now take *any other* distribution $p$. Perhaps the system has just been prepared and has not settled yet. Perhaps we simply made a guess. Give it a free energy as well, with the temperature of the bath:

$$
F[p]=\sum_ip_iE_i+k_BT\sum_ip_i\ln p_i=U[p]-T\,S[p].
$$

How does it compare with the true value $F_{\rm eq}=-k_BT\ln Z$? Measure how wrong $p$ is with the relative entropy, and insert $\ln q_i=-\beta E_i-\ln Z$:

$$
D(p\Vert q)=\sum_ip_i\ln p_i+\beta\sum_ip_iE_i+\ln Z .
$$

Multiply by $k_BT$. The first two terms are $F[p]$, and the last is $-F_{\rm eq}$:

$$
\boxed{F[p]-F_{\rm eq}=k_BT\,D(p\Vert q)\ge0}.
$$

This is one of the most useful lines in the book. Read it in three ways.

- **As a principle.** At fixed temperature and volume, equilibrium is the state with the lowest free energy, and there is only one.
- **As a measure.** The excess free energy says how far a system is from equilibrium, in joules.
- **As a method.** Any guess gives a value that is too high. So among several guesses, the lowest is the best. When a problem is too hard to solve, invent a simple distribution with a few adjustable numbers and make $F$ as low as you can. Theories of magnets, polymers, and liquids are made in this way.

### Why the bath makes it so {#the-physical-reservoir-interpretation}

The mathematics is short, but where is the physics? Nothing inside the system wants a low $F$. Look at the whole. When the system takes the energy $\Delta U$, the bath loses it, and with it the entropy $\Delta U/T$. The change for both together is

$$
\boxed{\Delta S_{\rm total}=\Delta S-\frac{\Delta U}{T}=-\frac{\Delta F}{T}}.
$$

So "$F$ falls" and "the total entropy rises" are the same sentence. We have one principle and not two. $F$ is the total entropy, seen by somebody who can only observe the system.

### Watch the bargain {#single-two-state-unit}

For one two-state unit that is excited with the probability $x$,

$$
F(x)=\underbrace{\epsilon x}_{\text{energy}}+\underbrace{k_BT\,[x\ln x+(1-x)\ln(1-x)]}_{-T\times\text{entropy}} .
$$

The first term is a straight ramp that pushes $x$ to zero. The second is a bowl with its lowest point at one half. Their sum is a tilted bowl. The slope is zero where

$$
\epsilon=k_BT\ln\frac{1-x}{x},
$$

which is Boltzmann's ratio once more. Heating deepens the bowl, so the ramp matters less, and the minimum slides toward one half.

Look at the slope near $x=0$. The logarithm is infinite there. However high the energy, *a few* units will always be excited. It is the same reason why nothing is perfectly pure.

{{experiment:free-energy-landscape}}

### Negative and infinite temperatures (short qualification)

At negative temperature the factor $k_BT$ changes its sign, and equilibrium has the *highest* $F$. A form without this trap is $\beta U-S/k_B$. It is lowest at equilibrium for every $\beta$, also at zero. You will only need it for systems such as inverted spins.

<details class="scientific-extension">
<summary>Optional: other signs of temperature, and updates that never raise the free energy</summary>

At negative $T$, the corresponding restricted-family bound is $\sup_{p\in\mathcal P}F_T[p]\le F_{\rm eq}$. Minimizing $\Phi_\beta$ gives the same sign-independent variational procedure for either sign of $\beta$ and at zero.

Suppose a stochastic update $K$ acts on a column vector of ensemble probabilities and preserves the canonical distribution, $Kq=q$. The data-processing inequality gives

$$
D(Kp\Vert q)=D(Kp\Vert Kq)\le D(p\Vert q).
$$

For each output state $i$, the log-sum inequality applied to $K_{ij}p_j$ and $K_{ij}q_j$ bounds its contribution by the sum over inputs $j$. Summing over outputs uses the unit column sums. This is the same relative-entropy contraction discussed for the [uniform shell](entropy-of-coarse-graining.html#deterministic-motion-stochastic-motion-and-coarse-graining), now with a canonical stationary reference. The dimensionless functional is nonincreasing at any finite $\beta$. At fixed positive $T$ the trial free energy is nonincreasing, while at fixed negative $T$ it is nondecreasing. Stationarity alone gives neither strict decrease of the divergence nor convergence to $q$. These are statements about ensemble distributions after updates. A physical kinetic model is needed to connect update counts to elapsed time or to study individual trajectories.

</details>

## Worked example: when does a protein unfold?

A small protein has a folded state and an unfolded one. Unfolding breaks bonds and costs $200\ \mathrm{kJ/mol}$. It also frees the chain, which gains $610\ \mathrm{J/(mol\,K)}$. At which temperature does it unfold, and how sharp is the change?

1. **Reason.** Cold favors the bonds and heat favors the freedom. The balance lies where the two sides are worth the same: $\Delta U=T\Delta S$.
2. **Midpoint.** $T=200{,}000/610=328\,\mathrm K$, or $55\,^\circ\mathrm C$.
3. **Ten degrees below.** At $318\,\mathrm K$, $\Delta F=200-318\times0.610=6.0\ \mathrm{kJ/mol}$. The ratio of unfolded to folded is $e^{-6020/(8.314\times318)}=0.10$, so $9$ percent are unfolded.
4. **Ten degrees above.** At $338\,\mathrm K$, $90$ percent are unfolded.
5. **Judge.** Both sides of the bargain are more than seventy times larger than $RT$, and they nearly cancel. So a small change in temperature tips the balance. That is why an egg stays liquid at $50\,^\circ\mathrm C$ and is firm at $80$, and why a fever of a few degrees is dangerous. **Sharp changes come from large quantities that almost balance.** (We used $\Delta U$ where a chemist would write $\Delta H$. In water at normal pressure the difference is negligible.)

## What we have, and what is missing

A system in a bath minimizes $F=U-TS$, because this maximizes the entropy of the whole. We know where the system ends up. We have not asked what it costs, or yields, to move it there. For this we need to look closely at how energy enters.

## Right for the wrong reason?

**You see:** a system in a warm bath moves to the state with the lowest $F$.

**Your explanation:** $F$ is like the height of a hill, and a force pulls the system down.

**A rival:** no force exists. The total number of arrangements of the system and the bath grows, and $F$ is only the bookkeeping of that growth.

**What would decide?** Take the bath away. A ball on a hill would still roll. But an isolated system does not care about its $F$. It moves toward the largest entropy at fixed energy, and its $F$ may go up or down on the way, because its temperature changes. The rule "lowest $F$" belongs to the contact with the bath.

## Test your intuition

**Can $F$ fall while the energy of the system rises?**

<details><summary>Compare your reasoning</summary>

Yes, if the gain in $TS$ is larger. Ice melts on a warm table. Its energy goes up, and its freedom goes up more. In open air the pressure also takes part, but for ice the difference is tiny.

</details>

**Why does the same substance choose order when cold and disorder when hot?**

<details><summary>Compare your reasoning</summary>

The energies and the numbers of arrangements hardly change. The exchange rate $T$ does. At low temperature freedom is cheap in joules, so low energy wins.

</details>

**You guess a distribution that is not quite right and calculate its $F$. Is it too high or too low?**

<details><summary>Compare your reasoning</summary>

Too high, at positive temperature. The true equilibrium is the lowest. This makes guessing useful. Among several guesses, the lowest $F$ is always the best estimate. Theories of liquids will use this trick.

</details>
