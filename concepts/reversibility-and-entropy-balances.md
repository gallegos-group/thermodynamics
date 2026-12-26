<!-- Reversible heat and entropy balances | Derive the integrating factor and distinguish reversible transfers from entropy generation. -->
**Play first.** A joule leaves a hot body and enters a cold one. Nothing is lost, since the energy is still there. Has anything happened that cannot be undone? Guess how the answer depends on the two temperatures, then try [heat between two reservoirs](../lab/entropy-production.html#reservoir-entropy-generation).

## In plain words

A thousand joules leave a body at 600 K and arrive in a body at 300 K. The energy account is perfect. Now look at the freedom account.

- The hot body *loses* $1000/600=1.67$ J/K.
- The cold body *gains* $1000/300=3.33$ J/K.

The same energy is worth twice as much freedom in the cold body. The world has gained $1.67$ J/K, and that is why the process cannot be undone. To bring the energy back you would have to destroy that freedom, and the world does not go back to so few arrangements.

**Can you make the transfer gentler?** Let the heat pass through a body at 450 K. The first step creates $0.56$ J/K and the second creates $1.11$ J/K. The sum is $1.67$ again. Stopping on the way does not help if you do nothing with the stop.

What helps is to let the heat *do something* on its way down. An engine placed between the bodies can take part of the energy as work, and then less freedom is created. **Entropy generation is the measure of a missed opportunity.** You will meet it again in every pump, pipe, and distillation column.

## 5. Reversible heat and entropy: an integrating factor

Differentiate Gibbs entropy for a smooth positive probability distribution:

$$
dS=-k_B\sum_i(\ln p_i+1)dp_i=-k_B\sum_i\ln p_i\,dp_i,
$$

where normalization implies $\sum_i dp_i=0$. For a sequence of canonical equilibrium states, insert $\ln p_i=-\beta E_i-\ln Z$:

$$
dS=k_B\beta\sum_i E_i dp_i+k_B\ln Z\sum_i dp_i=k_B\beta\sum_i E_i dp_i.
$$

Under reversible thermal contact with the matching reservoir and reversible parameter work, the population contribution is heat. Thus

$$
\delta Q_{\rm rev}=T dS,\qquad dS=\delta Q_{\rm rev}/T.
$$

The identity is not a general equality for irreversible heat. A path through internal equilibrium states alone does not prove that thermal contact is reversible. For the two-state model on the positive branch,

$$
dS=Nk_B\ln[(1-x)/x]dx,\qquad 1/T=(k_B/\epsilon)\ln[(1-x)/x].
$$

Hence $1/T$ is an integrating factor for the reversible heat form $N\epsilon dx$. Although heat is inexact, its temperature-weighted reversible integral depends only on endpoints. Revisit paths A and B for $0<x_1,x_2<1/2$; continuously adjust the reservoir temperature during each population-changing stroke. Along the fixed-population strokes, $dS=0$; along either heat stroke, $\int\delta Q_{\rm rev}/T=Nk_B[h(x_2)-h(x_1)]$. The entropy overlay in the path lab compares the two reversible integrals. At zero inverse temperature, use the entropy differential directly rather than numerical multiplication by divergent $T$.

[Open the integrating-factor overlay](../lab/energy-transfers-and-paths.html#path-and-cycle-transfers).

## 6. Reversibility and driving forces

Consider two internally equilibrated positive-temperature bodies, with $T_A>T_B$. Transfer an infinitesimal quantity of heat $\delta Q>0$ from A to B. Their entropy changes are $-\delta Q/T_A$ and $+\delta Q/T_B$, giving

$$
dS_{\rm total}=\delta Q(1/T_B-1/T_A)>0.
$$

For ideal constant-temperature reservoirs this holds exactly for finite $Q$. If 1000 J moves from 600 K to 300 K, the changes are -1.666667 and +3.333333 J/K; total +1.666667 J/K. Energy is conserved while entropy is generated. In the limit of infinitesimal thermal driving force the entropy generated per transferred energy vanishes. This is a reversible idealization, not spontaneous finite-rate conduction at exactly equal temperatures.

A reversible process can be reversed with no net change left in either system or surroundings. A quasistatic process keeps the system arbitrarily near internal equilibrium, but can still involve friction, finite thermal differences or other dissipation. Slowing a fixed amount of heat transfer between fixed-temperature reservoirs does not change its total entropy generation. Examples: frictionless quasistatic compression with matched forces can be reversible; slow frictional motion and slow heat transfer across a finite temperature difference need not be; free expansion is irreversible and generally not quasistatic. Distinguish restoring only the working system from restoring its entire surroundings. The reservoir lab compares the signed entropy changes and the equal-temperature limit.

{{experiment:reservoir-entropy-generation}}

## 7. Statistical origin of entropy production in relaxation

Apply the [canonical variational identity](helmholtz-variational-equilibrium.html#5-why-helmholtz-free-energy-governs-equilibrium) to a single two-state unit initially at probability $x_0$. Hold the gap fixed and bring it into weak contact with an ideal reservoir at $T_R>0$. The final equilibrium probability is $x_e=1/(1+e^{\epsilon/(k_BT_R)})$. For a current probability $x$,

$$
Q=\epsilon(x-x_0),\quad \Delta S_{\rm sys}=k_B[h(x)-h(x_0)],\quad \Delta S_R=-Q/T_R.
$$

The thermodynamic entropy production accounting (neglecting coupling/correlation changes with the ideal reservoir) gives

$$
S_{\rm gen}=\Delta S_{\rm sys}-Q/T_R.
$$

With $F_{T_R}[p]=U[p]-T_RS[p]$, $T_RS_{\rm gen}=F_{T_R}[p_0]-F_{T_R}[p]$. Using the exact canonical identity at fixed spectrum,

$$
S_{\rm gen}=k_B[D(p_0\Vert p_e)-D(p\Vert p_e)].
$$

For complete relaxation, $S_{\rm gen}=k_BD(p_0\Vert p_e)\ge0$. For $N$ independent identically distributed units multiply by $N$. For an illustrative intermediate path $x=(1-a)x_0+ax_e$, $0\le a\le1$, convexity of KL ensures it decreases monotonically along the segment. This path is not a prediction of physical time; see the final kinetic example for a model with explicit rates. The monotonicity argument applies to this interpolation. An arbitrary probability path need not decrease KL, and actual dynamics must be consistent with the specified thermal contact.

A cooling example begins at $x_0=1/2$ with $k_BT_R/\epsilon=0.3$; the system entropy decreases but the reservoir gains more. A heating example begins at $x_0=0$ with $k_BT_R/\epsilon=1$. At equilibrium no net changes occur. The relaxation lab compares the signed entropy changes with an independently calculated relative-entropy difference. The ensemble thermodynamic entropy in this balance is a different description from the [instantaneous allocation entropy](entropy-and-statistical-irreversibility.html#4-three-entropy-descriptions-during-energy-exchange) in a fluctuating composite.

{{experiment:thermal-relaxation-entropy}}

<details class="scientific-extension">
<summary>Optional: the price of a sudden change</summary>

One way to prepare a nonequilibrium population is to change the gap suddenly. Start with one canonical binary unit at positive reservoir temperature $T$ and gap $\epsilon_0$, with excited probability $x_0$. An ideal sudden change to $\epsilon_1$ keeps the labels fixed and induces no transitions, so the population is unchanged during the work stroke. Therefore $W_{\rm sudden}=x_0(\epsilon_1-\epsilon_0)$ and $Q=0$ during the stroke. The unit then relaxes at fixed gap in contact with the same reservoir, with no further work.

The [reversible isothermal reference](equilibrium-relations-and-process-paths.html#isothermal) between those same equilibrium endpoints has $W_{\rm rev}=F_1-F_0$, where $F_j=-k_BT\ln(1+e^{-\beta\epsilon_j})$. At fixed population, the change in trial free energy during the stroke is exactly the work, since the ensemble entropy is unchanged. The initial trial free energy is $F_0$. Evaluating the [canonical variational gap](helmholtz-variational-equilibrium.html#5-why-helmholtz-free-energy-governs-equilibrium) at the final gap thus gives

$$
W_{\rm sudden}-W_{\rm rev}=k_BT D(p_0\Vert p_1)\ge0,
$$

where $p_1$ is the equilibrium distribution at $\epsilon_1$. Equivalently, the excess work is the signed integral of $x_0-x_{\rm eq}(\epsilon)$ from $\epsilon_0$ to $\epsilon_1$. The equilibrium population decreases with gap at positive $T$, so the integral is nonnegative for either direction.

The relaxation heat is $Q_{\rm relax}=\epsilon_1(x_1-x_0)$, so $W_{\rm sudden}+Q_{\rm relax}=\epsilon_1x_1-\epsilon_0x_0=\Delta U$. The entropy balance for the full process is

$$
S_{\rm gen}=\Delta S_{\rm sys}-Q_{\rm relax}/T=k_BD(p_0\Vert p_1).
$$

The ideal work stroke preserves ensemble entropy. The entropy generation arises during relaxation as the system exchanges heat with the reservoir. For $N$ independent identically prepared units, the work, heat, and entropy generation each scale by $N$.

</details>

## 8. Entropy balances and process feasibility

For a closed system exchanging heat at boundary temperatures $T_{b,j}$,

$$
dS=\sum_j\frac{\delta Q_j}{T_{b,j}}+dS_{\rm gen},\qquad dS_{\rm gen}\ge0.
$$

Entropy can cross a boundary with heat and can be generated by irreversible processes; work carries no entropy in this macroscopic bookkeeping. If reservoir temperatures are used instead of actual boundary temperatures, generation must include the intervening thermal irreversibilities. The definition of the boundary matters. For a single constant ideal reservoir, $\Delta S=Q/T_R+S_{\rm gen}$ with this inclusive accounting. For a finite process, $\Delta S\ge\int\sum_j\delta Q_j/T_{b,j}$. These are macroscopic thermodynamic balances, not trajectory-wise laws for finite stochastic systems. The statistical arguments motivate the second law under their stated assumptions; they do not derive its unrestricted validity for every physical model.

A closed adiabatic system has $Q=0$; entropy can still increase due to internal irreversibility. Reversible + adiabatic implies isentropic. Isentropic by itself does not imply adiabatic: outward entropy transfer may compensate generation. For a reversible process at nonzero temperature, isentropic implies no heat transfer. The distinction matters whenever an isentropic reference is used to compare actual equipment performance.

## Right for the wrong reason?

**You see:** a process runs extremely slowly, and the system is smooth and uniform at every moment.

**Your explanation:** it is reversible.

**A rival:** it is slow only because the wall is thick. The temperature jump across the wall is as large as ever, and every joule that passes creates the same entropy.

**What would decide?** Change the driving difference by a tiny amount and see whether the process turns around. A reversible process obeys. Heat that crawls from 600 K to 300 K through a thick wall does not care about one degree more or less. Slow is not the same as balanced.

## Test your intuition

**A cup of coffee cools on the table. Its entropy falls. Where is the second law?**

<details><summary>Compare your reasoning</summary>

In the room. The coffee is hotter than the room, so each joule costs the coffee less entropy than the room gains.

</details>

**Does stirring your coffee change its entropy, if the cup is perfectly insulated?**

<details><summary>Compare your reasoning</summary>

Yes, it rises, although no heat entered. Friction turned ordered motion into the motion of many molecules. This entropy did not cross the boundary. It was made inside.

</details>

**In a process entropy is generated. Does the entropy of the system have to rise?**

<details><summary>Compare your reasoning</summary>

No. It can send out more with the heat than it makes. Living things do this all the time. Generation is a statement about what is *made*, and not about what is left.

</details>
