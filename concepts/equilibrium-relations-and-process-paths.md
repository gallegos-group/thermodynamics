<!-- Equilibrium relations and thermodynamic processes | Distinguish property relations from process balances, derive obtainable work, and compare four ideal trajectories. -->
**Play first.** You want to stretch the gap of a crowd of two-state units to twice its size. You may keep the crowd in contact with a bath, or isolate it. Which way costs less work? Guess, and then compare the [process paths](../lab/processes-and-diagrams.html#two-state-process-paths).

## In plain words

Take one unit with the gap $\epsilon$ in a bath with $k_BT=\epsilon$. At first it is excited 27% of the time. You double the gap. What does it cost, in units of $\epsilon$?

- **In one jerk.** The unit has no time to react. You lift 27% of a unit by one $\epsilon$, so you pay $0.27$.
- **Slowly, in contact with the bath.** While the rung rises, the unit gives energy to the bath and drops down more and more often. You lift less and less. You pay $0.19$.

Both ways end at the same state, once the unit has settled. The jerk cost $0.08$ more, and that energy has gone into the bath as heat.

**The free energy knew the answer in advance.** The slow cost, $0.19$, is exactly the change of $F$ between the two states. Nobody can do it for less. And if you let the gap shrink back, $F$ also tells you the most work that you can get out. That is why the energy is called *free*: it is the part that can be used. The rest, $TS$, has to stay in the form of heat.

So $F$ has now appeared three times: as the logarithm of $Z$, as the bargain between energy and freedom, and as the limit on work. It is worth asking why these should be the same thing.

## One equation for properties {#9-the-fundamental-equilibrium-relation-is-not-a-process-balance}

For a gentle process, heat is $T\,dS$ and work is $-Y\,d\lambda$. Put them into the first law. For a fluid, where the control is the volume,

$$
\boxed{dU=T\,dS-P\,dV}.
$$

This is often called the **fundamental equation**. We derived it for a reversible process, but look at what is left in it. $U$, $T$, $S$, $P$, and $V$ are all properties. The equation compares two neighboring states of equilibrium, and it does not matter how you get from one to the other.

So two statements must be kept apart.

| | Always true | True only if reversible |
|---|---|---|
| Energy | $dU=\delta Q+\delta W$ | |
| Properties | $dU=T\,dS-P\,dV$ | |
| Terms one by one | | $\delta Q=T\,dS$ and $\delta W=-P\,dV$ |

Let a gas rush into an empty chamber. No heat enters and no work is done, so $\delta Q=\delta W=0$. Yet $T\,dS$ and $P\,dV$ are both large. They cancel. **To calculate the change of a property, invent the most convenient path. To calculate heat and work, use the real one.**

## The part of energy that you can use {#10-natural-variables-and-obtainable-work}

A system at the temperature of its surroundings can exchange heat with them freely. How much work can you get from it when it changes from one state to another? Write down two accounts, one for energy and one for entropy:

$$
\Delta U=Q+W,\qquad\Delta S=\frac QT+S_{\rm gen}.
$$

We are not interested in the heat. Take $Q$ from the second and insert it into the first:

$$
\boxed{W=\Delta F+T\,S_{\rm gen}}.
$$

Everything is in this line.

- **The least work** to bring about a change is $\Delta F$. Any real process costs more.
- **The most work** that you can gain is $-\Delta F$. Any real process yields less.
- **The difference is always $T$ times the generated entropy.** This is what the smith has missed.

That is the reason for the name *free* energy. Of the energy $U$, the part $TS$ is tied to the freedom of the system and must stay as heat. The rest is free to become work.

We have now met $F$ three times: as $-k_BT\ln Z$, as the quantity that equilibrium minimizes, and as the limit of work. They are one thing, because all three say how many ways the system and its surroundings have together.

### What to hold fixed {#what-to-hold-fixed}

$U$ is at its best when you control $S$ and $V$. But nobody can turn a knob for entropy. $F$ is made for people with a thermostat. Subtract $d(TS)$ from the fundamental equation:

$$
\boxed{dF=-S\,dT-P\,dV}.
$$

So the slopes of $F$ are the entropy and the pressure:

$$
S=-\left(\frac{\partial F}{\partial T}\right)_V,\qquad P=-\left(\frac{\partial F}{\partial V}\right)_T .
$$

Since both come from one function, they cannot be independent. Differentiate the first by $V$ and the second by $T$. The order does not matter, and we get

$$
\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial P}{\partial T}\right)_V .
$$

This is a **Maxwell relation**. The left side asks how much freedom a gas gains when it gets more room. No instrument can read this. The right side asks how fast the pressure rises when you heat a closed bottle, and any pressure gauge can tell. [Part V](choosing-what-to-hold-fixed.html) makes more use of this trick.

## Four ways to stretch a gap {#11-thermodynamic-processes-as-constrained-trajectories}

To see the ideas at work, change the gap of a two-state unit from $\epsilon_1$ to $\epsilon_2$ in four different ways. The three quantities $x$, $\epsilon$, and $T$ are tied by $x=1/(1+e^{\epsilon/k_BT})$. So each rule for the process fixes a path.

### Isothermal: a bath holds the temperature {#isothermal}

As the gap grows, units drop down and give heat to the bath. The work is the sum of small lifts, each with fewer units on the upper rung:

$$
W=N\int_{\epsilon_1}^{\epsilon_2}x\,d\epsilon=-Nk_BT\ln\frac{1+e^{-\epsilon_2/k_BT}}{1+e^{-\epsilon_1/k_BT}}=\Delta F .
$$

The integral of the force gives exactly the change of $F$, as it must.

### Adiabatic: nobody can climb or fall {#reversible-adiabatic}

Without a bath, the populations are frozen. If $x$ is constant, so is $\epsilon/T$:

$$
\boxed{\frac{T_2}{T_1}=\frac{\epsilon_2}{\epsilon_1}},\qquad W=Nx(\epsilon_2-\epsilon_1).
$$

Double the gap, and the temperature doubles, without any heat. The other way round, the crowd cools when you shrink the gap. This is how the coldest solids are made, as we will see. (The simple proportion belongs to two-state units. Other materials follow other rules, but the idea is the same.)

<details class="scientific-extension">
<summary>Optional: the same slope for any material</summary>

At fixed composition and any other external controls, write $C_\lambda=T(\partial S/\partial T)_\lambda$. The Maxwell relation gives

$$
dS=\frac{C_\lambda}{T}\,dT+\left(\frac{\partial Y}{\partial T}\right)_\lambda d\lambda,\qquad
\left(\frac{\partial T}{\partial\lambda}\right)_S=-\frac{T}{C_\lambda}\left(\frac{\partial Y}{\partial T}\right)_\lambda.
$$

The quotient applies at regular equilibrium points with nonzero heat capacity. For simple compression it gives $(\partial T/\partial V)_S=-(T/C_V)(\partial P/\partial T)_V$. For the binary branch $C_\epsilon=N\epsilon^2x(1-x)/(k_BT^2)$, so the isentropic slope is $dT/d\epsilon=T/\epsilon$. Integrating at positive gaps recovers the population-preserving result below. The quotient does not apply at zero gap or zero heat capacity, and an equilibrium isentrope does not describe an arbitrary irreversible trajectory.

</details>

### Fixed gap, and fixed energy {#fixed-gap-and-isoenergetic}

If the gap is fixed, there is no work, and all heat becomes energy: $Q=N\epsilon\,\Delta x$. If the *energy* is held fixed at $u_0$ per unit while the gap grows, then $x=u_0/\epsilon$. Work goes in and the same amount of heat comes out:

$$
W=Nu_0\ln\frac{\epsilon_2}{\epsilon_1}=-Q .
$$

Here is a process with much work, much heat, and no change of energy at all.

{{experiment:two-state-process-paths}}

## Worked example: what is a bottle of compressed air worth?

One mole of air at $10\,\mathrm{bar}$ and $298\,\mathrm K$ expands to $1\,\mathrm{bar}$ at the same temperature. How much work can it do? Use $PV=RT$, and that the energy of a dilute gas does not depend on its volume.

1. **Reason.** $\Delta U=0$. So the work comes entirely from heat that the air takes from the room. What makes it possible is the freedom that the gas gains when it gets more space.
2. **The limit.** The gas pushes with $P=RT/V$. Add up small steps: $-\Delta F=\int P\,dV=RT\ln10=5.7\,\mathrm{kJ}$.
3. **In one go.** Open the valve and let the air push back the atmosphere at $1\,\mathrm{bar}$. The work is $P_{\rm out}\Delta V=RT(1-0.1)=2.2\,\mathrm{kJ}$.
4. **What was lost?** $3.5\,\mathrm{kJ}$. Check it with the entropy: the gas gains $R\ln10=19.1\ \mathrm{J/K}$, and the room loses $2230/298=7.5$. So $11.7\ \mathrm{J/K}$ is generated, and $298\times11.7=3.5\,\mathrm{kJ}$. The accounts agree.
5. **Judge.** Most of the value was lost through haste. This is why compressed air is a convenient but expensive way to store energy, and why engineers expand gases in several steps with warming in between.

## What we have, and what is missing

The change of $F$ limits the work at one temperature. But with a single bath, a machine that returns to its starting point has $\Delta F=0$ and gives no work at all. To get work again and again from heat, we need two temperatures.

## Right for the wrong reason?

**You see:** the temperature stays constant during a process.

**Your explanation:** no heat was exchanged.

**A rival:** a lot of heat was exchanged. The bath replaced or removed energy at every moment, and *that* is why the temperature stayed constant.

**What would decide?** Compare the work with the change of energy. If they differ, heat made up the difference. Or insulate the system and repeat the process. If the temperature now changes, the bath had been busy all the time.

## Test your intuition

**An equation such as $dU=T\,dS-P\,dV$ is derived for slow, reversible steps. May you use it to compare two states joined by an explosion?**

<details><summary>Compare your reasoning</summary>

Yes, if both ends are equilibrium states. It relates properties, and properties do not remember the journey. But $T\,dS$ is then not the heat, and $P\,dV$ is not the work of the explosion.

</details>

**Which variable do you want to control, temperature or entropy? Why does the answer lead to $F$?**

<details><summary>Compare your reasoning</summary>

Temperature. You can buy a thermostat, but nobody sells an entropy-stat. $F$ is the energy rewritten for people who hold $T$ fixed.

</details>

**Can work be done on a system at constant energy?**

<details><summary>Compare your reasoning</summary>

Yes, if the same amount leaves as heat. The energy is the same before and after, but the crowd stands on higher rungs in smaller numbers.

</details>
