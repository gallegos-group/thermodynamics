<!-- Microscopic energy transfer and generalized forces | Separate changes of energy levels and populations, compare paths, and derive canonical forces. -->
**Play first.** There are two ways to raise the energy of a crowd on a ladder. You can lift people to higher rungs, or you can stretch the ladder with everybody standing where they are. Which one is heat, and which one is work? Try both in the [first experiment](../lab/energy-transfers-and-paths.html#energy-level-and-population-controls), and watch which of them changes the entropy.

## In plain words

Ten people stand on a ladder with two rungs. Two of them are on the upper rung. There are two ways to raise the total height.

- **Move people up.** Three more climb to the upper rung. The ladder stays the same, but the crowd is arranged differently. This is **heat**.
- **Raise the rung.** Nobody climbs. The upper rung itself is lifted, and the two people on it go up with it. This is **work**.

With a gap of 1, the first way costs 3 units of energy. If you double the gap instead, the second way costs 2.

Now ask what an observer notices who only knows *who stands where*. In the first case the arrangement changed, so the entropy changed. In the second it did not. **Heat changes the populations. Work changes the levels.** This is the microscopic picture behind the first law.

It also explains why nobody can say how much heat a body contains. When the crowd stands at a certain height, you cannot tell whether people climbed or rungs moved. You see it already in the order. Climb first and then stretch, or stretch first and then climb: the end is the same, but the shares of heat and work are not.

**A convention for the rest of the book.** We count energy as positive when it goes **into** the system, so $\Delta U=Q+W$. When we speak about an engine we also use plain amounts, such as "work delivered", and we say so. The experiments measure energies in units of a fixed energy $E_*$: the gap is $e=\epsilon/E_*$ and the temperature is $t=k_BT/E_*$.

## Climb, or lift the rungs {#1-two-mechanisms-for-changing-internal-energy}

So far the energy levels were given, and only the populations changed. But somebody can change the levels too. For small magnets, turn up the magnetic field, and the gap $\epsilon$ grows. For a gas, move a wall. We will see in Part II that this shifts every level.

The energy of $N$ two-state units is $U=N\epsilon x$. It contains two things that can change, so a small change has two parts:

$$
dU=\underbrace{N\epsilon\,dx}_{\text{units climb}}+\underbrace{Nx\,d\epsilon}_{\text{the rung is lifted}} .
$$

The entropy $S=Nk_Bh(x)$ contains only $x$. So the first part changes the entropy, and the second does not.

The same holds for any system. The average energy is a sum of populations times levels, $U=\sum_ip_iE_i$, and therefore

$$
\boxed{dU=\underbrace{\sum_iE_i\,dp_i}_{\delta Q}+\underbrace{\sum_ip_i\,dE_i}_{\delta W}}.
$$

This is the **first law** seen from the inside. *Heat* rearranges the populations among fixed levels. *Work* moves the levels and carries the populations along. From the outside, the first law is simply the conservation of energy:

$$
\boxed{\Delta U=Q+W}.
$$

**A word of care.** This neat division holds when the levels are shifted gently, so that nobody is knocked from one level to another, and when only a thermal contact changes the populations. Friction and stirring are different. They put energy in by work, and the populations change as well. In such cases ask what happens at the *boundary*. Energy that crosses because of a temperature difference is heat. Energy that crosses because something pushes, pulls, or turns is work.

{{experiment:energy-level-and-population-controls}}

## Heat is not something a body has {#2-different-paths-between-the-same-states}

Take one unit from $x=0.2$, $\epsilon=1$ to $x=0.4$, $\epsilon=2$. You need a climb and a lift, and you may choose the order.

| | Heat $\epsilon\,\Delta x$ | Work $x\,\Delta\epsilon$ | Sum |
|---|---:|---:|---:|
| **Path A:** climb first, then lift | $1\times0.2=0.2$ | $0.4\times1=0.4$ | $0.6$ |
| **Path B:** lift first, then climb | $2\times0.2=0.4$ | $0.2\times1=0.2$ | $0.6$ |

Beginning and end are the same, and the sum is the same. But the heat differs by a factor of two. It is cheap to climb while the rungs are low, and it is cheap to lift while few people stand on top.

So energy is a property of the state, and heat and work are not. Nobody can look at the final state and say how much heat it contains. The question makes as much sense as asking how much of the water in a lake came as rain and how much came by river. The lake knows only its level.

### How the notation says it {#exact-and-inexact-differentials}

We write $dU$ for the small change of a property, and $\delta Q$ and $\delta W$ for small transfers. A property has a value at each point of a map, like the altitude in the mountains. The difference in altitude does not depend on your route. A transfer is like the length of your walk, and that depends on the route.

There is a test. Suppose that a small quantity is $M\,dx+L\,d\epsilon$. If it is the change of some property, the order of two small steps must not matter, and this requires $\partial M/\partial\epsilon=\partial L/\partial x$. For $dU=\epsilon\,dx+x\,d\epsilon$ both derivatives are $1$. For $\delta Q=\epsilon\,dx$ alone they are $1$ and $0$. So $U$ is a property, and $Q$ is not.

{{experiment:path-and-cycle-transfers}}

## Go around, and something is left over {#3-cycles-and-the-geometrical-meaning-of-work}

Walk along path B from the start to the end, and return along path A. You are back where you began, so the energy has not changed. But on the way out you took in $0.4$ of heat, and on the way back you gave away only $0.2$. The balance of $0.2$ has left as work.

**A closed loop can turn heat into work.** This is the idea of every engine. In a diagram with $x$ and $\epsilon$ on the axes, the loop is a rectangle, and the work per unit is its area, $\Delta x\,\Delta\epsilon=0.2\times1$. Go around in the opposite direction, and the machine takes in work and pumps heat.

The first law permits any loop. It does not say who provides the heat, or whether a hot and a cold body are needed. We come back to this when we build an [engine](engines-refrigeration-and-property-diagrams.html#12-a-microscopic-heat-engine-the-two-level-otto-cycle).

## Forces come from levels {#4-generalized-forces-and-the-meaning-of-free-energy-derivatives}

If lifting a level costs work, something must be pushing back. That push is a force. Let $\lambda$ be the quantity that we control, such as a volume, a length, or a field. When it changes by $d\lambda$, the work is $\sum_ip_i(\partial E_i/\partial\lambda)\,d\lambda$. Define the force $Y$ with which the system pushes *outward*, in the direction of growing $\lambda$:

$$
\boxed{Y=-\left\langle\frac{\partial E}{\partial\lambda}\right\rangle,\qquad\delta W=-Y\,d\lambda}.
$$

| You control | The system pushes with | Work done on the system |
|---|---|---|
| Volume $V$ | pressure $P$ | $-P\,dV$ |
| Length $L$ of a wire or a chain | minus the tension $f$ | $+f\,dL$ |
| Area of a liquid surface | minus the surface tension $\gamma$ | $+\gamma\,dA$ |
| Gap $\epsilon$ of $N$ units | $-Nx$ | $+Nx\,d\epsilon$ |

**Pressure is an average of slopes of energy levels.** Do we have to calculate this average each time? No. Look at the partition function. Its terms $e^{-\beta E_i}$ also change when the levels move, and the derivative produces exactly this average:

$$
\frac{\partial\ln Z}{\partial\lambda}=-\beta\left\langle\frac{\partial E}{\partial\lambda}\right\rangle=\beta Y .
$$

With $F=-k_BT\ln Z$ this becomes

$$
\boxed{Y=-\left(\frac{\partial F}{\partial\lambda}\right)_T\qquad\text{and for a gas}\qquad P=-\left(\frac{\partial F}{\partial V}\right)_T}.
$$

A system at constant temperature pushes toward lower free energy. Since $F$ contains entropy, such a force can exist even if the energy does not change at all. A stretched rubber band pulls in this way.

This is the third handle of the machine. Differentiate $\ln Z$ by $\beta$ for the energy, and by volume for the pressure. In Part II the pressure of a gas will take one line.

<details class="scientific-extension">
<summary>Optional: how a force responds, and what its trembling tells</summary>

With fixed state labels and measure, differentiate the canonical weights at fixed $T$. Write $E_i'=\partial_\lambda E_i$ for a differentiable, temperature-independent spectrum. For any differentiable microscopic observable $A_i(\lambda)$,

$$
\partial_\lambda p_i=-\beta p_i(E_i'-\langle E'\rangle),\qquad
\partial_\lambda\langle A\rangle=\langle A'\rangle-\beta\operatorname{Cov}(A,E').
$$

The first term in the mean response comes from changes to the observable at a given state. The covariance term comes from changes in the populations. For the microscopic force $y_i=-E_i'$ with mean $Y$, this gives

$$
\left(\frac{\partial Y}{\partial\lambda}\right)_T
=\langle y'\rangle+\beta\operatorname{Var}(y),\qquad
\left(\frac{\partial^2F}{\partial\lambda^2}\right)_T
=\langle E''\rangle-\beta\operatorname{Var}(E').
$$

The explicit and fluctuation terms need not give a total response of either fixed sign. For $N$ independent binary units with $E=\epsilon n$, the force conjugate to the gap is $y=-n$ and $Y=-Nx$. The explicit force derivative vanishes, so $(\partial Y/\partial\epsilon)_T=N\beta x(1-x)$. This is the parameter-response counterpart of the [canonical thermal fluctuation relation](partition-function-and-thermal-response.html#15-heat-capacity-and-fluctuation-response). The fixed-measure calculation does not by itself account for a changing volume domain.

</details>

## Worked example: warming air with a pump

Close the end of a bicycle pump and push the piston quickly, so that no heat can escape. One mole of air is compressed from $1$ to $2$ bar. How much work does it take, and how much warmer does the air get?

1. **Reason.** No heat, so all the work becomes energy of the molecules. The populations stay on their rungs while the rungs move up. The temperature must rise.
2. **Take a result from Part II.** For such a compression of air, $T$ grows as $P^{2/7}$. From $293\,\mathrm K$ it rises by the factor $2^{2/7}=1.22$, to $357\,\mathrm K$.
3. **Energy.** Air stores $\tfrac52R=20.8\ \mathrm{J/(mol\,K)}$ at constant volume. So $W=\Delta U=20.8\times64=1.3\ \mathrm{kJ}$.
4. **The other path.** Reach the same final state by heating: warm the air at constant volume, and then compress it slowly while a bath keeps it at $357\,\mathrm K$. The final state is identical. The work and the heat are completely different.
5. **Judge.** The hot pump feels exactly like a pump that was held over a candle. Only somebody who watched the boundary can tell.

## What we have, and what is missing

Energy is a property. Heat and work are two ways to change it, and they depend on the route. That seems to make heat a hopeless quantity for bookkeeping. But there is a surprise. Divide each bit of heat by the temperature at which it enters, and the dependence on the route disappears.

## Right for the wrong reason?

**You see:** a gas has become warmer.

**Your explanation:** somebody heated it.

**A rival:** somebody pushed a piston. In an insulated cylinder the temperature rises, although no heat has entered.

**What would decide?** The final state cannot tell you. Heat and work leave no label on the energy. You must watch the *boundary* during the process. Was there a temperature difference across it, or did a wall move against a force? A bicycle pump becomes warm for the second reason.

## Test your intuition

**You rub your hands, and they become warm. Heat or work?**

<details><summary>Compare your reasoning</summary>

Work. Your muscles move one surface against the other. No hotter body touched your hands. Friction then spreads the energy over many molecules, and that is where the entropy rises.

</details>

**A system goes around a loop and returns to its starting point. Is the total work zero?**

<details><summary>Compare your reasoning</summary>

Not in general. Only the change of its *energy* is zero. The loop can take in heat and give out the same amount of work. Every engine lives from this.

</details>

**The energy of a system stays exactly the same. Can its entropy change?**

<details><summary>Compare your reasoning</summary>

Yes. Let people climb while you lower the rungs by just enough. Heat comes in and work goes out. The energy is the same, but the arrangement is freer.

</details>
