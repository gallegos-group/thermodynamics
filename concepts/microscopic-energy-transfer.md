<!-- Microscopic energy transfer and generalized forces | Separate changes of energy levels and populations, compare paths, and derive canonical forces. -->
**Play first.** There are two ways to raise the energy of a crowd on a ladder. You can lift people to higher rungs, or you can stretch the ladder with everybody standing where they are. Which one is heat, and which one is work? Try both in the [first experiment](../lab/energy-transfers-and-paths.html#energy-level-and-population-controls), and watch which of them changes the entropy.

## In plain words

Ten people stand on a ladder with two rungs. Two of them are on the upper rung. There are two ways to raise the total height.

- **Move people up.** Three more climb to the upper rung. The ladder stays the same, but the crowd is arranged differently. This is **heat**.
- **Raise the rung.** Nobody climbs. The upper rung itself is lifted, and the two people on it go up with it. This is **work**.

With a gap of 1, the first way costs 3 units of energy. If you double the gap instead, the second way costs 2.

Now ask what an observer notices who only knows *who stands where*. In the first case the arrangement changed, so the entropy changed. In the second it did not. **Heat changes the populations. Work changes the levels.** This is the microscopic picture behind the first law.

It also explains why nobody can say how much heat a body contains. When the crowd stands at a certain height, you cannot tell whether people climbed or rungs moved. You see it already in the order. Climb first and then stretch, or stretch first and then climb: the end is the same, but the shares of heat and work are not.

Heat and work are positive **into** the system, so $\Delta U=Q+W$. Symbols $W_{\rm out}$, $W_{\rm in}$, $Q_H$ and $Q_C$ denote positive magnitudes when explicitly identified. Unless stated otherwise, the model is a stationary closed system of fixed composition with weak thermal coupling and positive absolute temperature. We use $F$ for Helmholtz free energy (also denoted $A$ in engineering texts). Laboratory quantities use a fixed energy reference $E_*$: $e=\epsilon/E_*$, $t=k_BT/E_*$, $u=U/(NE_*)$, $s=S/(Nk_B)$, $q=Q/(NE_*)$, and $w=W/(NE_*)$. At fixed gap some labs instead use $\tau=k_BT/\epsilon$. The binary entropy is $h(x)=-x\ln x-(1-x)\ln(1-x)$, with $0\ln0=0$.

## 1. Two mechanisms for changing internal energy

We have so far allowed probabilities to change, but generally kept the microscopic energy spectrum fixed. What happens if an external agent can alter that spectrum? A magnetic moment in an applied field is a concrete example: changing the field changes the energy splitting. The energy reference must be specified consistently when calculating work; a field-dependent shift of all levels changes parameter work, even though it leaves probabilities unchanged.

For our familiar two-state unit, take the model Hamiltonian with levels $0,\epsilon$. Then $U=N\epsilon x$ and $S=Nk_Bh(x)$. The product rule gives

$$
dU=N\epsilon\,dx+Nx\,d\epsilon.
$$

Changing populations at fixed gap changes energy and generally entropy. Changing the gap at fixed populations changes energy without changing statistical entropy. The latter does not require heat. Try changing each control independently in the laboratory.

For an arbitrary discrete system with fixed state labels and energies $E_i(\lambda)$,

$$
U=\sum_i p_iE_i,\qquad dU=\sum_i E_i\,dp_i+\sum_i p_i\,dE_i.
$$

This is an exact mathematical identity. In our idealized process model, externally changing levels at fixed labels accounts for parameter work, and probability changes produced by thermal exchange account for heat:

$$
\delta Q=\sum_i E_i\,dp_i,\qquad \delta W=\sum_i p_i\,dE_i.
$$

Then $dU=\delta Q+\delta W$. The product rule is a mathematical decomposition. The interpretation of each contribution depends on the mechanism of energy transfer. Work-driven transitions, internal relaxation, strong coupling and changing quantum eigenstates can require a different accounting. The physical first law is energy conservation; the statistical decomposition illustrates its mechanisms under specified conditions.

For a general closed system the first law includes macroscopic kinetic and potential energy, $d(U+E_{\rm kin}+E_{\rm pot})=\delta Q+\delta W$. We neglect those additional terms in the current model. Heat and work are transfers, not quantities stored in the system. Internal energy is a property of the system. Thermal exchange is energy transfer due to a thermal driving force; work is energy transfer through other mechanisms such as an externally controlled generalized force. A temperature change alone does not identify the transfer mechanism.

{{experiment:energy-level-and-population-controls}}

## 2. Different paths between the same states

Take one unit from $(x_1,\epsilon_1)$ to $(x_2,\epsilon_2)$. Path A first changes populations at fixed $\epsilon_1$ through appropriate thermal contacts, then changes the gap with populations frozen. Path B reverses the order.

$$
Q_A=\epsilon_1(x_2-x_1),\qquad W_A=x_2(\epsilon_2-\epsilon_1),
$$
$$
W_B=x_1(\epsilon_2-\epsilon_1),\qquad Q_B=\epsilon_2(x_2-x_1).
$$

For both paths, expand the sum to show

$$
Q_A+W_A=Q_B+W_B=\epsilon_2x_2-\epsilon_1x_1=\Delta U.
$$

Generally $Q_A\ne Q_B$ and $W_A\ne W_B$. Their differences are equal and opposite: $Q_B-Q_A=W_A-W_B=(x_2-x_1)(\epsilon_2-\epsilon_1)$. For $x_1=0.2,x_2=0.7,\epsilon_1=1,\epsilon_2=2$, A gives $Q=0.5,W=0.7$ and B gives $Q=1,W=0.2$, both $\Delta U=1.2$. This algebraic example includes negative-temperature states; negative absolute temperature requires suitable bounded equilibrating degrees of freedom. The laboratory uses the positive-temperature branch. Frozen populations are a model-specific ideal adiabatic work stroke. A general adiabatic process does not freeze populations.

### Exact and inexact differentials

For a smooth one-form $M(x,y)dx+L(x,y)dy$ on a simply connected domain, equality of cross partials is the exactness condition. For $dU=\epsilon dx+x d\epsilon$ the two cross derivatives are both 1. For $\delta Q=\epsilon dx+0d\epsilon$ they are 1 and 0; for $\delta W=0dx+x d\epsilon$ they are 0 and 1. Thus $dU$ is exact, while the individual transfers are path-dependent. Use $d$ for a state differential and $\delta$ for inexact process transfers. For finite paths use integrals, not merely endpoint differences of heat or work.

{{experiment:path-and-cycle-transfers}}

## 3. Cycles and the geometrical meaning of work

Follow A forward and B backward. The system returns to the same state, so $\oint dU=0$, while

$$
\oint\delta Q=-(x_2-x_1)(\epsilon_2-\epsilon_1),\qquad \oint\delta W=(x_2-x_1)(\epsilon_2-\epsilon_1).
$$

The magnitude of net work per unit is the rectangular area in the $x,\epsilon$ plane. Reversing the orientation reverses the signs. The first law allows net energy conversion in a cycle but does not establish that a particular arrangement of reservoirs is physically admissible. The rectangle requires appropriately matched thermal contacts. The path lab shows both orientations and accumulated signed transfers. Compare it with the [two-reservoir Otto cycle](engines-refrigeration-and-property-diagrams.html#12-a-microscopic-heat-engine-the-two-level-otto-cycle).

[Compare the reversible entropy integrals and cycle totals](../lab/energy-transfers-and-paths.html#path-and-cycle-transfers).

## 4. Generalized forces and the meaning of free-energy derivatives

A physically controllable external parameter $\lambda$ changes the microscopic energies $E_i(\lambda)$. At fixed labels,

$$
dE_i=(\partial_\lambda E_i)d\lambda,\qquad \delta W=\sum_i p_i(\partial_\lambda E_i)d\lambda.
$$

Define the force exerted by the system conjugate to the external displacement,

$$
Y=-\langle\partial_\lambda E\rangle,\qquad \delta W=-Yd\lambda.
$$

For several parameters, $\delta W=-\sum_r Y_r d\lambda_r$. Examples: volume and pressure ($-P dV$ for reversible compression/expansion), extension and tensile force ($+f dL$ for stretching), area and surface tension ($+\gamma dA$), and applied magnetic field and moment ($-M dB$ for a Hamiltonian with coupling $-MB$). These are defined relative to appropriate boundaries and sign conventions; magnetic field energy conventions vary. In mechanical nonequilibrium, external boundary forces determine actual work, not automatically equilibrium system pressure.

For a canonical partition function with fixed state labels and measure,

$$
Z(\beta,\lambda)=\sum_i e^{-\beta E_i(\lambda)},
$$
$$
\partial_\lambda Z=-\beta\sum_i (\partial_\lambda E_i)e^{-\beta E_i},
$$
$$
\partial_\lambda\ln Z=-\beta\langle\partial_\lambda E\rangle=\beta Y.
$$

At finite nonzero $T$, $Y=k_BT(\partial\ln Z/\partial\lambda)_T=-(\partial F/\partial\lambda)_T$. This supplements the earlier statistical interpretation of $F=-k_BT\ln Z$: its derivatives predict physical forces. For $\lambda=V$ this previews $P=-(\partial F/\partial V)_{T,N}$. A changing integration domain or measure in continuous phase space needs a separate treatment. [One atom in a box](particle-in-a-box.html#moving-a-wall-is-work) shows how quantum levels avoid the difficulty.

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
