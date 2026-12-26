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

## 6. Energy exchange is governed by an entropy slope

Let the total energy be fixed, with $E_B=E-E_A$. At fixed other external constraints,

$$
S_{AB}(E_A)=S_A(E_A)+S_B(E-E_A).
$$

For an infinitesimal energy transfer $\delta E$ from B to A,

$$
dE_A=\delta E,\qquad dE_B=-\delta E,
$$

$$
dS_{AB}=\left(\frac{\partial S_A}{\partial E_A}-\frac{\partial S_B}{\partial E_B}\right)\delta E.
$$

The amount of entropy in either system is not what determines the local statistical preference for transfer; it is the rate at which entropy changes with energy. If the slope in A is greater than in B, the entropy gained in A exceeds the entropy lost in B. The tangent lines in the [thermal contact figure](#8-what-does-hotter-mean-thermal-equilibrium-and-stability) show the local statistical preference. Introduce the statistical parameter

$$
\boxed{\beta=\left(\frac{\partial\ln\Omega}{\partial E}\right)_{\mathrm{constraints}}=\frac{1}{k_B}\left(\frac{\partial S}{\partial E}\right)_{\mathrm{constraints}}}.
$$

Its units are inverse energy. Therefore

$$
\frac{dS_{AB}}{k_B}=(\beta_A-\beta_B)\delta E.
$$

Energy transfer from smaller beta to larger beta is locally entropy-favored. A smooth stable interior equilibrium requires equal beta, plus stability. A finite discrete system does not literally have an infinitesimal derivative; finite energy increments and exact multiplicity ratios are the appropriate starting point there. The slope criterion concerns statistical preference, not a microscopic rate law or guaranteed direction of each event.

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

## 7. Temperature emerges from the two-state entropy

Using $S\simeq Nk_Bh(x)$ and $x=E/(N\epsilon)$,

$$
\frac{\partial S}{\partial x}=Nk_B[-\ln x-1+\ln(1-x)+1]=Nk_B\ln\frac{1-x}{x},
$$

$$
\frac{\partial x}{\partial E}=\frac{1}{N\epsilon},\qquad
\boxed{\beta=\frac{1}{\epsilon}\ln\frac{1-x}{x}}.
$$

The slope is positive, zero or negative.

{{experiment:entropy-slope}}

Define the conventional absolute temperature by

$$
\boxed{\beta=\frac{1}{k_BT}},\qquad \frac{1}{T}=\left(\frac{\partial S}{\partial E}\right)_{\mathrm{constraints}}.
$$

This identifies the statistical equilibrium parameter with the thermodynamic temperature scale (the eventual macroscopic calibration and zeroth law can be explored later). It is not a derivation of the numerical SI value of Boltzmann's constant. For the model,

$$
T=\frac{\epsilon}{k_B\ln[(1-x)/x]}.
$$

When $0<x<1/2$, beta is positive and T positive. At x=1/2, beta=0, the temperature has divergent one-sided limits $+\infty$ and $-\infty$ rather than a finite temperature. When $1/2<x<1$, beta is negative and T negative, a population inversion. The low and high energy endpoints give the limits $0^+$ and $0^-$ respectively. The [negative-temperature lab](../lab/negative-temperature.html) displays this ordering using inverse temperature as the continuous coordinate. Example values:

| x | beta epsilon | k_B T/epsilon |
|---:|---:|---:|
| .01 | 4.595 | .218 |
| .10 | 2.197 | .455 |
| .25 | 1.099 | .910 |
| .50 | 0 | divergent |
| .75 | -1.099 | -.910 |
| .90 | -2.197 | -.455 |
| .99 | -4.595 | -.218 |

{{experiment:negative-temperature}}

Negative temperature is not colder than absolute zero. It is a consequence of the decreasing shell multiplicity at high energy in this bounded spectrum. A normal ideal gas has unbounded kinetic energy and cannot have a normalizable negative-beta canonical distribution. Negative-temperature equilibrium requires suitable bounded, internally equilibrating degrees of freedom sufficiently isolated from unbounded modes. Boundedness alone is not a guarantee that every model realizes negative temperature. We use shell-counting entropy throughout this development, not cumulative state-count entropy; alternative finite-system conventions are a future topic.

## 8. What does hotter mean? Thermal equilibrium and stability

The transfer equation already answers the question: smaller beta is hotter in the sense of the entropy-favored direction of energy transfer. A negative-beta system is hotter in this sense than any positive-beta system. For two large two-state systems with identical gaps, vary x_A and x_B independently, inspect their slopes and reduced temperatures, predict transfer and compare. The figure below compares the two tangent slopes. If both systems can exchange energy, their equilibrium beta equalizes at a stable interior maximum. Their energies need not be equal, and equal excitation fractions for identical gaps are a feature of this specific model, not a general law. A system with a different spectrum or gap has a different energy-beta relationship.

Stationarity does not prove stability. The combined curvature is

$$
\frac{d^2S_{AB}}{dE_A^2}=\frac{\partial^2S_A}{\partial E_A^2}+\frac{\partial^2S_B}{\partial E_B^2}.
$$

A negative curvature at a stationary point is sufficient for a strict local maximum. For our model,

$$
\frac{\partial\beta}{\partial E}=-\frac{1}{N\epsilon^2}\left(\frac1x+\frac1{1-x}\right),
$$

$$
\boxed{\frac{\partial^2S}{\partial E^2}=-\frac{k_B}{N\epsilon^2x(1-x)}}.
$$

The smooth entropy is strictly concave in the interior; the combined entropy then has a unique interior maximum if the stationary allocation is accessible. Boundary cases must be considered separately. This is an example of testing thermodynamic stability through entropy curvature.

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

For the identical two-state model, rearrange the population equation:

$$
e^{\beta\epsilon}=\frac{1-x}{x},\qquad
\boxed{x=\frac{1}{1+e^{\beta\epsilon}}},\qquad \frac{x}{1-x}=e^{-\beta\epsilon}.
$$

We have recovered a Boltzmann population ratio from the large-system entropy without assuming the canonical distribution. This result concerns this specific independent two-state model. Now generalize it to arbitrary microscopic spectra.

{{experiment:thermal-contact}}

## Three systems and the zeroth law

Suppose A is in thermal equilibrium with B and B with C, with no material exchange and other macroscopic constraints held fixed. In the smooth entropy description, their measured equilibrium states obey

$$
\beta_A=\beta_B,\qquad\beta_B=\beta_C
\quad\Longrightarrow\quad\beta_A=\beta_C.
$$

For a small transfer $\delta E$ from C to A, $dS_{AC}/k_B=(\beta_A-\beta_C)\delta E=0$ in those states. Equality establishes stationarity for accessible transfers. Mutual equilibrium also requires compatible constraints and stability. If the combined entropy is strictly concave in the accessible allocation, an interior stationary point is the unique maximum. With a nonconcave entropy, compare maxima and boundaries before concluding that two states are in stable contact equilibrium. A contact that forbids energy exchange is not a test of temperature equality.

For three large two-state systems of sizes $N_A,N_B,N_C$ with a shared gap, $\beta\epsilon=\ln[(1-x)/x]$ decreases strictly as the excitation fraction increases in the interior. Equal slopes give equal fractions, not equal total energies. If all three can redistribute excitations while their sum is conserved, the entropy maximum has

$$
x_A=x_B=x_C=\frac{N_A x_{A,0}+N_B x_{B,0}+N_C x_{C,0}}{N_A+N_B+N_C}.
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

The zeroth law expresses the transitivity of mutual thermal equilibrium. It allows a calibrated thermometer B to compare A and C without placing them in direct contact, provided each thermal contact exchanges energy, permits equilibration, and perturbs the measured state negligibly. Its calibrated readout must vary reproducibly with the equilibrium parameter. For two-state populations with identical gaps this can be an excitation fraction. Equality across differently sized copies explains why temperature is intensive in this homogeneous model.

The inverse parameter $\beta$ orders thermal states through the direction of the entropy-favored transfer: smaller $\beta$ is hotter in this sense. For stable bounded systems supporting population inversion, $\beta<0$ can occur. It is hotter by this criterion than positive $\beta$. Across $\beta=0$, the absolute-temperature formula has divergent one-sided limits. An ordinary ideal-gas thermometer, with an unbounded energy spectrum, cannot equilibrate at negative inverse temperature. Probing those states requires a suitable bounded thermometer and compatible weak contact.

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
