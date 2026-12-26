<!-- Reversible heat and entropy balances | Derive the integrating factor and distinguish reversible transfers from entropy generation. -->
**Play first.** A joule leaves a hot body and enters a cold one. Nothing is lost, since the energy is still there. Has anything happened that cannot be undone? Guess how the answer depends on the two temperatures, then try [heat between two reservoirs](../lab/entropy-production.html#reservoir-entropy-generation).

## In plain words

A thousand joules leave a body at 600 K and arrive in a body at 300 K. The energy account is perfect. Now look at the freedom account.

- The hot body *loses* $1000/600=1.67$ J/K.
- The cold body *gains* $1000/300=3.33$ J/K.

The same energy is worth twice as much freedom in the cold body. The world has gained $1.67$ J/K, and that is why the process cannot be undone. To bring the energy back you would have to destroy that freedom, and the world does not go back to so few arrangements.

**Can you make the transfer gentler?** Let the heat pass through a body at 450 K. The first step creates $0.56$ J/K and the second creates $1.11$ J/K. The sum is $1.67$ again. Stopping on the way does not help if you do nothing with the stop.

What helps is to let the heat *do something* on its way down. An engine placed between the bodies can take part of the energy as work, and then less freedom is created. **Entropy generation is the measure of a missed opportunity.** You will meet it again in every pump, pipe, and distillation column.

## Divide by the temperature {#5-reversible-heat-and-entropy-an-integrating-factor}

Heat depends on the path. Climbing costs little while the rungs are low, and more when they are high. But entropy counts only who stands where. So the same climb brings the same entropy, whatever the height of the rungs. There should be a factor that converts one into the other.

Find it. Change the populations of a system by small amounts $dp_i$. The entropy changes by $dS=-k_B\sum_i\ln p_i\,dp_i$. If the system is at equilibrium with a bath, $\ln p_i=-\beta E_i-\ln Z$. The term with $\ln Z$ drops out, because the $dp_i$ add up to zero, and

$$
dS=k_B\beta\sum_iE_i\,dp_i .
$$

The sum is the heat. So

$$
\boxed{dS=\frac{\delta Q_{\rm rev}}{T}}.
$$

This is how Rudolf Clausius *defined* entropy in 1865, long before anybody counted states. For him it was a strange observation: heat depends on the path, and heat divided by temperature does not. For us it is almost obvious. $1/T$ is the slope of the entropy, so it converts energy into freedom.

Check it with the two paths of the [last article](microscopic-energy-transfer.html#2-different-paths-between-the-same-states). On path B the rungs are twice as high as on path A, and the climb takes twice the heat. But for the same populations the temperature is twice as high too. The ratio is the same.

**The small letters "rev" matter.** The system must be at equilibrium with the body that gives it heat, at each moment. Then both have the same temperature, and there is no doubt about which $T$ to use. If they differ, something else happens.

[See both entropy integrals in the experiment](../lab/energy-transfers-and-paths.html#path-and-cycle-transfers).

## Heat that falls {#6-reversibility-and-driving-forces}

Let the heat $Q$ pass from a body at $T_H$ to a body at $T_C$. The first loses the entropy $Q/T_H$, and the second gains $Q/T_C$. Together:

$$
\boxed{\Delta S_{\rm total}=Q\left(\frac1{T_C}-\frac1{T_H}\right)>0}.
$$

No energy was lost, and yet the world has changed for good. We say that entropy has been **generated**. It did not come from anywhere. The number of ways for the world has grown.

Make the difference in temperature smaller, and less is generated. If the temperatures are equal, nothing is generated, and the heat could just as well go back. This limit is called **reversible**. It has a price. Without any difference, nothing drives the heat, and the transfer takes forever. *A process that wastes nothing never finishes. A process that finishes has wasted something.*

**Three words that are often confused.**

| Word | Meaning | Example |
|---|---|---|
| Slow (quasistatic) | the system stays near equilibrium | heat creeps through a thick wall |
| Adiabatic | no heat crosses the boundary | quick compression in a pump |
| Reversible | nothing is generated, in the system or outside | the ideal limit of both |

The first example is slow and generates entropy all the time, in the wall. An adiabatic process can generate entropy too: let a gas rush into an empty bottle.

{{experiment:reservoir-entropy-generation}}

## Why settling down makes entropy {#7-statistical-origin-of-entropy-production-in-relaxation}

Put a cold unit into a warm bath and wait. It settles, and entropy is generated. How much? Add the change of the unit and the change of the bath. The bath gives the heat $Q$ and so loses $Q/T$:

$$
S_{\rm gen}=\Delta S-\frac{Q}{T}.
$$

Since $Q=\Delta U$ here, the right side is $-\Delta F/T$. In the [article on free energy](helmholtz-variational-equilibrium.html#5-why-helmholtz-free-energy-governs-equilibrium) we found that the excess of $F$ over its lowest value is $k_BT$ times the relative entropy. So for a unit that starts with the populations $p_0$ and settles completely,

$$
\boxed{S_{\rm gen}=k_B\,D(p_0\Vert p_{\rm eq})\ge0}.
$$

This is beautiful. *The entropy generated in settling down is the wrongness of the initial state.* The more a system's populations surprise its bath, the more is lost when it adapts. It also proves that $S_{\rm gen}$ cannot be negative, whether the unit is warmed or cooled.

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

## The entropy account {#8-entropy-balances-and-process-feasibility}

Now we can write a balance for any closed system, in the way an accountant would. Entropy enters and leaves with heat, and some is made inside:

$$
\boxed{\Delta S=\sum_j\frac{Q_j}{T_j}+S_{\rm gen},\qquad S_{\rm gen}\ge0}.
$$

Here $T_j$ is the temperature of the boundary where the heat $Q_j$ crosses. This is the **second law** in its working form. Four remarks make it useful.

- **Work brings no entropy.** It moves levels, and not populations. This is what makes work more valuable than heat.
- **The entropy of the system may fall.** It only needs to send out more with heat than it makes.
- **The generated part never falls.** If your calculation gives a negative $S_{\rm gen}$, either the numbers are wrong or the process is impossible.
- **The boundary decides where the loss appears.** Draw it around the hot body only, and nothing seems to be generated. Draw it around both bodies, and there it is.

## Worked example: quenching steel

A smith drops $1\,\mathrm{kg}$ of steel at $800\,\mathrm K$ into a lake at $300\,\mathrm K$. The heat capacity of steel is about $0.46\ \mathrm{kJ/(kg\,K)}$. How much entropy is generated, and what was missed?

1. **Reason.** The heat leaves the steel at high temperatures and enters the lake at a low one. So the lake gains more entropy than the steel loses.
2. **Heat.** $0.46\times500=230\,\mathrm{kJ}$.
3. **Steel.** Its temperature changes along the way, so add up small steps: $\Delta S=0.46\int dT/T=0.46\ln(300/800)=-0.45\ \mathrm{kJ/K}$.
4. **Lake.** It is so large that it stays at $300\,\mathrm K$: $230/300=+0.77\ \mathrm{kJ/K}$.
5. **Generated.** $0.77-0.45=0.32\ \mathrm{kJ/K}$.
6. **What was missed?** An ideal engine placed between steel and lake could have thrown just $300\times0.45=135\,\mathrm{kJ}$ into the lake. The other $95\,\mathrm{kJ}$ could have been work. Notice that this is $300\,\mathrm K$ times the generated entropy, $300\times0.32$. This is no accident. We will prove it in the next article and use it to find waste in whole factories.

## What we have, and what is missing

Heat divided by temperature is a change of entropy when nothing is wasted. When something is, entropy is generated. We suspect that this has to do with lost work. The free energy will make the connection exact.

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
