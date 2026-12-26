<!-- Thermal equilibrium and temperature | Use entropy slopes to predict energy transfer, develop temperature, and examine stability and population inversion. -->
**Play first.** A small cup of boiling water touches a swimming pool of cold water. The pool contains far more energy. Which way does the energy flow, and *why* does it not flow from more to less? Write your reason down. Then open [thermal contact](../lab/thermal-contact.html) and look at the two slopes. The rest of the article turns that picture into the definition of temperature.

## In plain words

Temperature is not an amount of energy. It tells how *hungry* a body is for more.

Take a small, poor crowd A: 100 units, 10 of them excited. And a large, rich crowd B: 1000 units, 50 of them excited. B owns five times as much energy. Should it give some to A?

Ask what one portion does to the number of arrangements.

- **From B to A:** A's arrangements grow by the factor $90/11=8.2$. B's shrink by $50/951=0.053$. Together: $8.2\times0.053=0.43$. The world has *fewer* arrangements.
- **From A to B:** A's shrink by $10/91=0.11$. B's grow by $950/51=18.6$. Together: $2.05$. The world has *twice as many*.

So the energy flows from the poor crowd to the rich one. What counts is how much new freedom one more portion would buy. In B it buys a factor of 19, and in A only a factor of 8. B is hungrier, and we call the hungrier body *colder*.

**That is the whole definition.** Temperature tells how much energy a body needs to gain one unit of entropy. A cold body gains a lot of freedom from a little energy. A hot body barely notices it.

At room temperature, one joule multiplies the arrangements of any large body by about $10^{10^{20}}$, whatever it is made of. When two bodies touch, a difference between such numbers decides which way the heat goes.

## Follow one small portion {#6-energy-exchange-is-governed-by-an-entropy-slope}

Two bodies A and B touch, and their total energy is fixed. A small amount $\delta E$ moves from B to A. What happens to the total entropy? A gains, B loses, and each change is the slope of its entropy curve times $\delta E$:

$$
dS_{\rm total}=\left(\frac{\partial S_A}{\partial E_A}-\frac{\partial S_B}{\partial E_B}\right)\delta E .
$$

Read it as a trade. The slope says how much entropy a body gets for one unit of energy. If A gets more for it than B loses, the total rises, and there are more ways after the transfer than before. **Energy goes to the body with the steeper entropy curve.** It does not matter who has more energy, who is larger, or what the bodies are made of. When the slopes are equal, the trade is over.

So the slope is the property that decides about thermal contact. Give it a name. Physicists use two versions, which contain the same information:

$$
\boxed{\frac1T=\left(\frac{\partial S}{\partial E}\right)_{V,N},\qquad \beta=\frac{1}{k_BT}=\left(\frac{\partial\ln\Omega}{\partial E}\right)_{V,N}} .
$$

The letters outside the bracket say that nothing else changes meanwhile, such as the volume or the number of units.

Why one over $T$, and not $T$? Because we want "hot" to be a large number. A cold body has a steep curve and is greedy for energy. A hot body has a flat curve and barely profits. Turn the slope over, and the greedy body gets the small number.

**Does this agree with a thermometer on the wall?** Yes. The Kelvin scale was fixed long before anybody counted states. In Part II we will count the states of a gas and find $PV=Nk_BT$ with exactly this $T$. The constant $k_B$ was chosen to make the two scales the same.

<figure class="thermal-figure">
<svg viewBox="0 0 560 245" role="img" aria-label="Identical entropy curves at different populations. At x A equals 0.2 the tangent is positive. At x B equals 0.8 it is negative. Energy transfer is favored from B to A.">
<g transform="translate(0 0)">
  <text x="145" y="23" text-anchor="middle">System A</text>
  <path d="M48 43V152H243" fill="none" stroke="#5b6170"/>
  <text x="42" y="53" text-anchor="end">h(x)</text>
  <text x="145" y="174" text-anchor="middle">Excitation fraction x</text>
  <text x="48" y="171" text-anchor="middle">0</text><text x="243" y="171" text-anchor="middle">1</text>
  <polyline points="48.00,152.00 52.88,137.39 57.75,127.19 62.63,118.70 67.50,111.36 72.38,104.90 77.25,99.16 82.13,94.03 87.00,89.45 91.88,85.35 96.75,81.71 101.63,78.48 106.50,75.64 111.38,73.18 116.25,71.07 121.13,69.30 126.00,67.87 130.88,66.77 135.75,65.98 140.63,65.51 145.50,65.36 150.38,65.51 155.25,65.98 160.13,66.77 165.00,67.87 169.88,69.30 174.75,71.07 179.63,73.18 184.50,75.64 189.38,78.48 194.25,81.71 199.13,85.35 204.00,89.45 208.88,94.03 213.75,99.16 218.63,104.90 223.50,111.36 228.38,118.70 233.25,127.19 238.13,137.39 243.00,152.00" fill="none" stroke="#6d6970" stroke-width="2"/>
  <polyline points="57.75,115.44 116.25,63.46" fill="none" stroke="#8c0b42" stroke-width="2.5" stroke-dasharray="6 4"/>
  <circle cx="87" cy="89.44969705772652" r="4.5" fill="#8c0b42"/>
  <text x="145" y="197" text-anchor="middle">Positive slope at x = 0.20</text>
</g>
<g transform="translate(270 0)">
  <text x="145" y="23" text-anchor="middle">System B</text>
  <path d="M48 43V152H243" fill="none" stroke="#5b6170"/>
  <text x="42" y="53" text-anchor="end">h(x)</text>
  <text x="145" y="174" text-anchor="middle">Excitation fraction x</text>
  <text x="48" y="171" text-anchor="middle">0</text><text x="243" y="171" text-anchor="middle">1</text>
  <polyline points="48.00,152.00 52.88,137.39 57.75,127.19 62.63,118.70 67.50,111.36 72.38,104.90 77.25,99.16 82.13,94.03 87.00,89.45 91.88,85.35 96.75,81.71 101.63,78.48 106.50,75.64 111.38,73.18 116.25,71.07 121.13,69.30 126.00,67.87 130.88,66.77 135.75,65.98 140.63,65.51 145.50,65.36 150.38,65.51 155.25,65.98 160.13,66.77 165.00,67.87 169.88,69.30 174.75,71.07 179.63,73.18 184.50,75.64 189.38,78.48 194.25,81.71 199.13,85.35 204.00,89.45 208.88,94.03 213.75,99.16 218.63,104.90 223.50,111.36 228.38,118.70 233.25,127.19 238.13,137.39 243.00,152.00" fill="none" stroke="#6d6970" stroke-width="2"/>
  <polyline points="174.75,63.46 233.25,115.44" fill="none" stroke="#2f5d8a" stroke-width="2.5" stroke-dasharray="6 4"/>
  <circle cx="204" cy="89.44969705772652" r="4.5" fill="#2f5d8a"/>
  <text x="145" y="197" text-anchor="middle">Negative slope at x = 0.80</text>
</g>
<path d="M415 215H145m0 0 8-5m-8 5 8 5" fill="none" stroke="#1d2230" stroke-width="2"/>
<text x="280" y="238" text-anchor="middle">Locally favored energy transfer</text>
</svg>
<figcaption>For identical gaps and the populations shown, transferring energy from B to A increases the entropy of both systems. A gains energy along a positive slope, while B loses energy along a negative slope.</figcaption>
</figure>

<details class="scientific-extension">
<summary>Optional: exact steps in a small system</summary>

For completeness, exact forward increments for our model give

$$
\frac{S_N(n+1)-S_N(n)}{k_B\epsilon}=\frac{1}{\epsilon}\ln\frac{N-n}{n+1}.
$$

These are defined for $0\le n<N$. They approach the smooth derivative away from the endpoints as the system becomes large. The exact log probability ratio for a transfer of one excitation from B to A is

$$
\ln\frac{P(k+1)}{P(k)}=\ln\frac{N_A-k}{k+1}+\ln\frac{n-k}{N_B-n+k+1},
$$

when both allocations are allowed. At a discrete mode, neither neighboring allowed allocation has a greater probability; there need not be an exact equality of finite-difference slopes. This is a useful qualification to the smooth treatment, not a new definition of temperature for all finite systems.

</details>

## The temperature of our crowd {#7-temperature-emerges-from-the-two-state-entropy}

Apply the definition to $N$ two-state units, with $S=Nk_Bh(x)$ and $E=N\epsilon x$. The slope of $h$ is $\ln[(1-x)/x]$. So

$$
\boxed{\frac{\epsilon}{k_BT}=\ln\frac{1-x}{x}}\qquad\text{or}\qquad \boxed{\frac{x}{1-x}=e^{-\epsilon/(k_BT)}}.
$$

Stop at the second form. It gives the ratio of excited to unexcited units, and it contains the famous exponential. Boltzmann's factor came out of nothing but counting. Remember the ratio $(N-n)/(n+1)$ from the coins. It was temperature all along.

| Excited fraction $x$ | $k_BT/\epsilon$ | In words |
|---:|---:|---|
| $0.01$ | $0.22$ | cold, energy is precious |
| $0.10$ | $0.46$ | |
| $0.25$ | $0.91$ | thermal energy is close to the gap |
| $0.45$ | $5.0$ | hot, both states are almost equal |
| $0.50$ | infinite | one more portion brings no new freedom |

{{experiment:entropy-slope}}

### Beyond infinitely hot

What if more than half of the units are excited? Then each further portion *reduces* the number of ways. The slope is negative, and so is $T$. This sounds absurd, but the definition is clear: such a crowd gains entropy by *giving energy away*. It will do so to any body that you bring near it. **A negative temperature is not colder than zero. It is hotter than infinity.**

The scale looks less strange if you use $\beta$. From cold to hot it runs through $+\infty\to0\to-\infty$ without a jump. Only $T=1/(k_B\beta)$ makes a leap at $\beta=0$.

Can such a crowd exist? It needs an *upper limit* to its energy, and it must be well shielded from bodies without one. Magnetic nuclei in a crystal can do it for minutes, and the light of a laser comes from atoms prepared in this way. A gas cannot. Its molecules can always move faster, so its number of ways never falls.

{{experiment:negative-temperature}}

## Why is the balance stable? {#8-what-does-hotter-mean-thermal-equilibrium-and-stability}

Equal slopes mean that the trade has stopped. But a pencil on its tip has also stopped. Is thermal balance like the pencil, or like a ball in a bowl?

Suppose that A accidentally gets a little too much energy. If its temperature rises, energy flows back out, and the balance repairs itself. This requires that the entropy curve bends downward, so that each portion is worth less than the one before. For our crowd it does:

$$
\frac{\partial^2S}{\partial E^2}=-\frac{k_B}{N\epsilon^2\,x(1-x)}<0 .
$$

For any body the same condition says that its heat capacity $C=\partial E/\partial T$ is positive. **Matter warms up when it receives energy, and this is what makes temperature a useful idea.** Stars are an exception. When a star radiates energy, gravity pulls it together and it gets hotter. Two such bodies in contact would run away from balance.

The bend also tells how strongly the energy trembles around the balance. A gentle bend permits wide swings. The box below shows that the swing is set by the heat capacities.

<details class="scientific-extension">
<summary>Optional: stability, heat capacity, and the size of the fluctuations</summary>

More generally, at fixed particle number and external controls, define the heat capacity $C=(\partial E/\partial T)$ along a smooth isolated equilibrium branch. Where $T$ and $C$ are finite and nonzero and the relation is locally invertible,

$$
\frac{\partial^2S}{\partial E^2}=\frac{\partial(1/T)}{\partial E}=-\frac{1}{T^2C}.
$$

At an interior stationary allocation $E_A^*$ with common temperature $T$, the combined curvature is

$$
S_{AB}''(E_A^*)=-\frac{1}{T^2}\left(\frac{1}{C_A}+\frac{1}{C_B}\right).
$$

A positive sum of inverse heat capacities gives a strict local maximum. Zero curvature requires higher-order analysis, and a local maximum need not be global. Two positive heat capacities suffice, but an isolated branch can have negative heat capacity. The criterion applies at finite negative temperature as well, since $T$ enters squared.

For weakly coupled systems with smooth shell entropies and a common energy bin width, the allocation probability is proportional to $\exp(S_{AB}/k_B)$. Near a dominant, stable interior maximum,

$$
S_{AB}(E_A)\simeq S_{AB}(E_A^*)-\frac{(E_A-E_A^*)^2}{2T^2}\left(\frac{1}{C_A}+\frac{1}{C_B}\right).
$$

If the probability is concentrated where the quadratic expansion is accurate, and the energy spacing is small compared with the fluctuation width, the resulting Gaussian has variance

$$
\boxed{\operatorname{Var}(E_A)\simeq\frac{k_BT^2}{1/C_A+1/C_B}}.
$$

The Gaussian mean and maximum coincide, although the exact distribution can have different values. For positive capacities the result is $k_BT^2C_AC_B/(C_A+C_B)$. At fixed $T$ and $C_A$, letting $C_B\to+\infty$ recovers the canonical variance in this Gaussian regime. The [canonical fluctuation identity](partition-function-and-thermal-response.html#15-heat-capacity-and-fluctuation-response) follows exactly from canonical probabilities under a fixed Hamiltonian. At $\beta=0$, use entropy curvature directly since the temperature parametrization is singular.

</details>

{{experiment:thermal-contact}}

## Three bodies, and why a thermometer works {#three-systems-and-the-zeroth-law}

If A has the same slope as B, and B the same as C, then A has the same slope as C. In mathematics this is trivial. In physics it is remarkable: you know what will happen when A meets C, although they have never touched. This is the **zeroth law**. It got its number because it was recognized as a law only after the first and second had been counted.

It is the license for thermometers. A thermometer is a body B that you carry from A to C. It must be small, so that it does not disturb them. And something about it must change visibly with its temperature, such as the length of a mercury column, or in our model the fraction of excited units.

If three crowds with the same gap share their energy, they settle at the common fraction

$$
x=\frac{N_Ax_A+N_Bx_B+N_Cx_C}{N_A+N_B+N_C}.
$$

<details class="scientific-extension">
<summary>Optional: three small systems, exactly</summary>

At finite size the exact full-shell allocation weights are

$$
P(a,b,c)=\frac{\binom{N_A}{a}\binom{N_B}{b}\binom{N_C}{c}}
{\binom{N_A+N_B+N_C}{a+b+c}}
$$

on the allowed fixed-total allocations. This predicts equal *mean* fractions; actual fractions fluctuate and the modal integer allocation can differ from the smooth maximum. For an allowed transfer of one excitation from C to A, the exact neighboring weight ratio is

$$
\frac{P(a+1,b,c-1)}{P(a,b,c)}
=\frac{N_A-a}{a+1}\,\frac{c}{N_C-c+1}.
$$

At a finite-system mode, no allowed neighboring allocation has larger weight. Individual finite differences need not match exactly, and a pairwise absence of a favorable integer move need not be used as a transitive thermometer criterion. The smooth equality is recovered under the appropriate large-system conditions.

</details>

{{experiment:three-system-contact}}

## Worked example: the small hot crowd and the large cold one

Return to the crowds from the beginning. A has $100$ units with $10$ portions, and B has $1000$ units with $50$. Where does the exchange end?

1. **Temperatures.** $x_A=0.10$ gives $k_BT_A=0.455\,\epsilon$. $x_B=0.05$ gives $k_BT_B=0.340\,\epsilon$. A is hotter, although B has five times more energy.
2. **End.** Both reach $x=60/1100=0.0545$. A keeps $5.5$ portions and gives away $4.5$.
3. **Common temperature.** $0.351\,\epsilon/k_B$. It lies close to the start of B, because B is larger. A cup of hot water does not warm a swimming pool.
4. **Entropy account.** A goes from $32.5$ to $21.2$ in units of $k_B$, a loss of $11.3$. B goes from $198.5$ to $211.7$, a gain of $13.2$. The total rises by $1.8$.
5. **Judge.** The number of ways has grown by the factor $e^{1.8}\approx6$. That is not much. With crowds this small you would sometimes see the energy go back. Make both $10^{20}$ times larger, and the $1.8$ grows by the same factor. Then the hot body never gets hotter again.

## What we have, and what is missing

Temperature is the exchange rate between energy and freedom. Bodies trade until their rates agree. We also met $e^{-\epsilon/(k_BT)}$, but only for one kind of unit. Real molecules have many levels. What if we do not know anything about a system, except that it touches something large and warm?

## Right for the wrong reason?

**You see:** two identical crowds touch, and energy flows until each unit has the same energy.

**Your explanation:** temperature is just the energy per unit.

**A rival:** temperature is the slope of the entropy. For identical crowds, equal slopes and equal energies are the same thing.

**What would decide?** Bring two *different* materials together. In a hot drink, the metal spoon and the tea reach one temperature, but their energies per kilogram change by very different amounts. Water takes up about nine times as much energy as steel for each degree. The slope is what they share.

## Test your intuition

**Can you heat something without raising its temperature?**

<details><summary>Compare your reasoning</summary>

Yes. Boiling water stays at 100 °C while you heat it at 1 atm. Each joule turns some liquid into vapor and buys the same amount of entropy as the joule before. The slope stays the same, so the temperature does too.

</details>

**Three crowds: A is in balance with B, and B with C. You have never brought A and C together. What do you know?**

<details><summary>Compare your reasoning</summary>

If energy may flow between them, nothing will happen on average. All three have the same slope. That is why a thermometer works. It is the crowd B that you carry from one to the other.

</details>

**A crowd has 80% of its units excited. It touches your hand. Which way does energy flow?**

<details><summary>Compare your reasoning</summary>

Into your hand. By losing energy the crowd *gains* arrangements, and so does your hand. Both want the same transfer. Nothing with a positive temperature can be hotter than that.

</details>
