<!-- Equilibrium relations and thermodynamic processes | Distinguish property relations from process balances, derive obtainable work, and compare four ideal trajectories. -->
## 9. The fundamental equilibrium relation is not a process balance

Combining the canonical equilibrium entropy differential with parameter work gives

$$
dU=T dS-Yd\lambda,
$$

or $dU=T dS-\sum_rY_r d\lambda_r$. For a simple compressible equilibrium system of fixed composition,

$$
dU=T dS-PdV,\qquad T=(\partial U/\partial S)_{V,N},\qquad P=-(\partial U/\partial V)_{S,N}.
$$

This relates neighboring equilibrium states; an actual process between equilibrium endpoints may be irreversible. The first-law balance describes actual energy transfers. Applying the relation to a nonequilibrium process requires an internal-equilibrium approximation. For our two-state system,

$$
dU=N\epsilon dx+Nx d\epsilon=T dS+Nx d\epsilon,
$$

so $Y_\epsilon=-Nx$. At fixed gap entropy is not globally one-to-one with energy across positive and negative temperature branches; treat $U(S,\lambda)$ locally on a specified branch. At the entropy maximum use the entropy representation or a regular limit.

For an internally equilibrated simple compressible system with actual boundary work $-P_{\rm ext}dV$, negligible macroscopic kinetic/potential energy and no other work, equate $dU=\delta Q-P_{\rm ext}dV$ to the equilibrium relation:

$$
T dS=\delta Q+(P-P_{\rm ext})dV.
$$

With heat from a reservoir at $T_R$, and an ideal work store, the combined entropy change is

$$
dS_{\rm total}=\delta Q(1/T-1/T_R)+(P-P_{\rm ext})dV/T.
$$

This illustrative internal-equilibrium description identifies thermal and mechanical driving forces. It assumes no additional dissipative energy storage or unaccounted boundaries. In the reversible limit both imbalances vanish. For rapid, spatially nonuniform motion the simple lumped relation need not apply. Pressure and external pressure must not be interchanged by default.

## 10. Natural variables and obtainable work

From $F=U-TS$,

$$
dF=dU-TdS-SdT=-SdT-Yd\lambda.
$$

For simple compression, $dF=-SdT-PdV$ and $S=-(\partial F/\partial T)_{V,N}$, $P=-(\partial F/\partial V)_{T,N}$. $U$ naturally uses $S,V,N$ on a suitable equilibrium branch; $F$ naturally uses $T,V,N$. The transformation replaces a variable with its conjugate. The choice of natural variables matches the experimental controls, such as a temperature imposed by a reservoir.

For a closed process in contact with one constant positive-temperature reservoir and an ideal work store,

$$
\Delta U=Q+W,\qquad \Delta S=Q/T_R+S_{\rm gen}.
$$

Eliminating $Q$ yields

$$
W=\Delta U-T_R\Delta S+T_RS_{\rm gen}.
$$

If both endpoints are equilibrated at $T_R$, this is $W=\Delta F+T_RS_{\rm gen}$. Thus $W\ge\Delta F$ and $W_{\rm out}\le-\Delta F$. Equality is attainable in an appropriate reversible process if such a path is available under the controls. Lost work relative to that reversible reference is $T_RS_{\rm gen}$. This is total work, not necessarily useful non-expansion work in an environment with fixed pressure; defer general exergy. For nonequilibrium endpoints use the reservoir-referenced functional $U-T_RS$ rather than equilibrium $F(T,\lambda)$.

Three interpretations of Helmholtz free energy are now established: $F=-k_BT\ln Z$ at canonical equilibrium; $F[p]\ge F_{\rm eq}$ at positive reservoir temperature; and maximum obtainable isothermal total work $-\Delta F$ under specified conditions.

On a smooth equilibrium branch, equality of mixed derivatives of $F$ gives a Maxwell relation:

$$
\left(\frac{\partial S}{\partial\lambda}\right)_T
=\left(\frac{\partial Y}{\partial T}\right)_\lambda.
$$

For simple compression at fixed composition this becomes $(\partial S/\partial V)_T=(\partial P/\partial T)_V$. A mechanical response to temperature can therefore determine an entropy derivative. Microscopically, at fixed $\lambda$ and with temperature-independent energies and forces, differentiation of the canonical weights gives

$$
\partial_T p_i=\frac{p_i(E_i-U)}{k_BT^2},\qquad
\left(\frac{\partial Y}{\partial T}\right)_\lambda=\frac{\operatorname{Cov}(y,E)}{k_BT^2}.
$$

For the binary system $y=-n$ and $E=\epsilon n$, so both sides of the Maxwell relation are $-N\epsilon x(1-x)/(k_BT^2)$.

## 11. Thermodynamic processes as constrained trajectories

At equilibrium on the positive-temperature branch, $x=(1+e^{\epsilon/(k_BT)})^{-1}$. Only two of $x,\epsilon,T$ are independent. Each process constraint determines a trajectory in this state space. Below, all processes are ideal reversible paths unless indicated; suitable continuously adjusted thermal contacts are required where populations change.

### Isothermal

At fixed $T$, $dx=-\beta x(1-x)d\epsilon$. Hence

$$
dU=N[x-\beta\epsilon x(1-x)]d\epsilon.
$$

Increasing the gap raises each excited state's energy but reduces its population; the net change in $U$ can have either sign. Integrate the work:

$$
W=N\int_{\epsilon_1}^{\epsilon_2}\frac{d\epsilon}{1+e^{\beta\epsilon}}=-Nk_BT\ln\frac{1+e^{-\beta\epsilon_2}}{1+e^{-\beta\epsilon_1}}=\Delta F.
$$

Then $Q=T\Delta S$ and $\Delta U=Q+W$. This explicitly realizes the reversible isothermal work relationship.

### Reversible adiabatic

At fixed composition and any other external controls, write $C_\lambda=T(\partial S/\partial T)_\lambda$. The Maxwell relation gives

$$
dS=\frac{C_\lambda}{T}\,dT+\left(\frac{\partial Y}{\partial T}\right)_\lambda d\lambda,\qquad
\left(\frac{\partial T}{\partial\lambda}\right)_S=-\frac{T}{C_\lambda}\left(\frac{\partial Y}{\partial T}\right)_\lambda.
$$

The quotient applies at regular equilibrium points with nonzero heat capacity. For simple compression it gives $(\partial T/\partial V)_S=-(T/C_V)(\partial P/\partial T)_V$. For the binary branch $C_\epsilon=N\epsilon^2x(1-x)/(k_BT^2)$, so the isentropic slope is $dT/d\epsilon=T/\epsilon$. Integrating at positive gaps recovers the population-preserving result below. The quotient does not apply at zero gap or zero heat capacity, and an equilibrium isentrope does not describe an arbitrary irreversible trajectory.

For a thermally isolated, population-preserving gap change, $dx=0$ and $dS=0$. The population ratio fixes $\epsilon/T$, so

$$
T_2/T_1=\epsilon_2/\epsilon_1,\qquad Q=0,\qquad W=Nx(\epsilon_2-\epsilon_1)=\Delta U.
$$

Temperature can change without heat transfer. This result is specific to the two-state spectrum being scaled with no population-changing transitions; do not generalize its gap ratio to arbitrary materials.

### Fixed gap and isoenergetic

At fixed gap, $W=0$ and $Q=N\epsilon(x_2-x_1)=\Delta U$. For an isoenergetic process $x\epsilon=u_0$ (where $u_0=U/N$), $x=u_0/\epsilon$. Thus

$$
W=Nu_0\ln(\epsilon_2/\epsilon_1),\qquad Q=-W,\qquad \Delta U=0.
$$

These processes are not automatically isothermal or adiabatic. The process lab compares all four constraints on the positive-temperature branch. A continuously matched reservoir temperature is an idealization for making a path reversible when neither temperature nor entropy is fixed.

In isothermal mode, compare the reversible work to the work for a [sudden gap change followed by relaxation](reversibility-and-entropy-balances.html#7-statistical-origin-of-entropy-production-in-relaxation) between the same equilibrium states. The comparison uses the initial state and selected point on the path as endpoints.

{{experiment:two-state-process-paths}}

[Previous: Reversible heat and entropy balances](reversibility-and-entropy-balances.html)

[Continue: Engines, refrigeration, and property diagrams](engines-refrigeration-and-property-diagrams.html)
