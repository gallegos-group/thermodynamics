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

## 5. Why Helmholtz free energy governs equilibrium

For a fixed Hamiltonian in contact with a reservoir at fixed finite inverse temperature $\beta$, the canonical distribution is $q_i=e^{-\beta E_i}/Z$. For an arbitrary normalized trial distribution $p$, define

$$
U[p]=\sum_i p_i E_i,\qquad S[p]=-k_B\sum_i p_i\ln p_i,
$$
$$
F_T[p]=U[p]-TS[p].
$$

The temperature here is the reservoir temperature, not a temperature assigned to an arbitrary nonequilibrium trial distribution. From $\ln q_i=-\beta E_i-\ln Z$,

$$
D(p\Vert q)=-S[p]/k_B+\beta U[p]+\ln Z.
$$

The equilibrium free energy is $F_{\rm eq}=-k_BT\ln Z$ as derived from the [canonical entropy](gibbs-entropy-and-helmholtz-identity.html#18-canonical-entropy-and-the-emergence-of-a-new-thermodynamic-quantity). At finite nonzero $T$,

$$
F_T[p]-F_{\rm eq}=k_BT D(p\Vert q).
$$

For positive $T$, Gibbs' inequality proves a unique global minimum at the equilibrium distribution. This is a variational principle on probability distributions at fixed spectrum, temperature, volume and particle number where applicable. It is not yet a statement about maximum work or monotonic relaxation under arbitrary dynamics.

If only a family $\mathcal P$ of normalized trial distributions is tractable, then at positive temperature

$$
\inf_{p\in\mathcal P} F_T[p]\ge F_{\rm eq}.
$$

Enlarging the family cannot raise this infimum. For a chosen trial, the exact gap is the relative-entropy term above. Factorized distributions are one possible trial family. The [fixed-marginal comparison for a binary pair](information-and-correlated-fluctuations.html#4-correlations-entropy-and-collective-fluctuations) does not establish that the product of the exact marginals minimizes $D(p\Vert q)$ over all factorized trials.

### The physical reservoir interpretation

For an energy-conserving composite with weak coupling, changing a system's mean energy by $\Delta U$ changes the reservoir's energy by $-\Delta U$. For a large reservoir of essentially constant $T$, its thermodynamic entropy change is approximately $-\Delta U/T$. In a description where system and reservoir entropy can be added (neglect mutual information changes),

$$
\Delta S_{\rm total}\simeq\Delta S-\Delta U/T=-\Delta F_T/T.
$$

At positive temperature the tendency toward greater total entropy is the tendency toward lower system free energy. The exact canonical KL identity above does not require this approximate entropy accounting. The [reservoir construction](finite-reservoir-and-canonical-ensemble.html#10-counting-the-environment-for-a-specified-microstate) gives the physical reason to use the canonical reference in the first place.

### Single two-state unit

For excited-state trial probability $x$, $U=\epsilon x$, $S=-k_B[x\ln x+(1-x)\ln(1-x)]$, and

$$
F_T(x)=\epsilon x+k_BT[x\ln x+(1-x)\ln(1-x)].
$$

At positive temperature, energy favors the lower state and the entropy term favors a broad distribution. Differentiate:

$$
F_T'(x)=\epsilon+k_BT\ln[x/(1-x)],\qquad F_T''(x)=\frac{k_BT}{x(1-x)}.
$$

The stationary probability is $x_{\rm eq}=1/(1+e^{\beta\epsilon})$. Positive curvature proves the minimum. Low positive temperature favors the lower state; high temperature approaches equal populations. Compare these two contributions in the free-energy landscape.

{{experiment:free-energy-landscape}}

### Negative and infinite temperatures (short qualification)

For a bounded finite spectrum, negative $T$ reverses the sign of $k_BT D$, so equilibrium maximizes $F_T[p]$ rather than minimizing it. The dimensionless functional

$$
\Phi_\beta[p]=\beta U[p]-S[p]/k_B
$$

obeys $\Phi_\beta[p]+\ln Z=D(p\Vert q)\ge0$ at any finite $\beta$, including zero. Thus it always has a unique minimum for the finite canonical model. At $\beta=0$ it is just negative dimensionless entropy; the temperature representation is singular. Negative temperature requires an appropriate bounded spectrum and realizable thermal constraints. The generalized mode of the experiment shows the dimensionless functional across both signs of inverse temperature.

<details class="scientific-extension">
<summary>Optional: other signs of temperature, and updates that never raise the free energy</summary>

At negative $T$, the corresponding restricted-family bound is $\sup_{p\in\mathcal P}F_T[p]\le F_{\rm eq}$. Minimizing $\Phi_\beta$ gives the same sign-independent variational procedure for either sign of $\beta$ and at zero.

Suppose a stochastic update $K$ acts on a column vector of ensemble probabilities and preserves the canonical distribution, $Kq=q$. The data-processing inequality gives

$$
D(Kp\Vert q)=D(Kp\Vert Kq)\le D(p\Vert q).
$$

For each output state $i$, the log-sum inequality applied to $K_{ij}p_j$ and $K_{ij}q_j$ bounds its contribution by the sum over inputs $j$. Summing over outputs uses the unit column sums. This is the same relative-entropy contraction discussed for the [uniform shell](entropy-of-coarse-graining.html#deterministic-motion-stochastic-motion-and-coarse-graining), now with a canonical stationary reference. The dimensionless functional is nonincreasing at any finite $\beta$. At fixed positive $T$ the trial free energy is nonincreasing, while at fixed negative $T$ it is nondecreasing. Stationarity alone gives neither strict decrease of the divergence nor convergence to $q$. These are statements about ensemble distributions after updates. A physical kinetic model is needed to connect update counts to elapsed time or to study individual trajectories.

</details>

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
