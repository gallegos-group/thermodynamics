<!-- The four laws and the limits of equilibrium predictions | Test cyclic proposals with energy and entropy balances and distinguish equilibrium from kinetics. -->
## 21. The four laws in a unified physical picture

The zeroth law provides consistent thermal equilibrium and thermometry: equality of inverse temperatures between A and B and between B and C implies equality between A and C, subject to accessibility and stability as discussed in the foundations. The first law accounts for conservation and transfers of total energy (in our stationary closed system $dU=\delta Q+\delta W$). The second law restricts macroscopic feasibility and energy conversion through the entropy balance with nonnegative generation. The third law constrains the absolute-zero equilibrium limit and provides a reference for entropy when its conditions hold. The laws answer complementary questions:

| Law | Question in a refrigerator |
|---|---|
| Zeroth | Are the reservoir temperatures comparable through thermal equilibrium? |
| First | How much heat must be rejected for the specified cooling and work input? |
| Second | Is the specified cooling feasible, and how large can the COP be? |
| Third | What does the absolute-zero limit imply for progressively colder operation? |
 For a refrigerator, the zeroth establishes the meaning of temperatures; first relates heat and work; second bounds COP; third addresses extreme cooling. Cross-reference rather than duplicate earlier derivations.

### Engineering feasibility test

A proposed cyclic engine receives 1000 J from 600 K, rejects 300 J to 300 K and produces 700 J work. Energy residual $1000-300-700=0$ but reservoir entropy change $300/300-1000/600=-2/3$ J/K; the process is forbidden under the specified assumptions. An irreversible admissible example has $W_{\rm out}=350$ J and $Q_C=650$ J, generation $0.5$ J/K. A reversible benchmark has $W_{\rm out}=Q_C=500$ J and zero generation. In the feasibility lab, test the energy and entropy conditions independently. If the energy balance fails, the reservoir entropy change is only a calculation on the proposed transfers. Passing both tests does not establish existence of a practical device or predict its rate.

{{experiment:cyclic-engine-feasibility}}

## 22. Equilibrium thermodynamics does not determine kinetics

Our equilibrium probabilities and partition function predict thermodynamic properties, not an actual relaxation time. Monte Carlo samples a distribution in fictitious sampling time. To demonstrate the additional information required for physical time evolution, introduce a simple two-state rate model with positive transition rates $k_{01},k_{10}$:

$$
dx/dt=k_{01}(1-x)-k_{10}x.
$$

At stationarity $x_e/(1-x_e)=k_{01}/k_{10}$. For rates consistent with a thermal canonical distribution, this ratio equals $e^{-\beta\epsilon}$. The rate sum sets the time scale:

$$
dx/dt=-(k_{01}+k_{10})(x-x_e),\quad \tau=1/(k_{01}+k_{10}),
$$
$$
x(t)=x_e+(x_0-x_e)e^{-t/\tau}.
$$

Multiplying both rates by the same positive factor leaves equilibrium unchanged but changes the relaxation time. Equivalently, choose $k_{01}=x_e/\tau$, $k_{10}=(1-x_e)/\tau$. The kinetics lab compares two systems with identical spectrum and equilibrium distribution but prescribed different relaxation times. The units of seconds are meaningful only for the stipulated kinetic rates, not inferred from thermodynamics. Distinguish thermodynamics (equilibrium and feasibility), statistical mechanics (microscopic origin of properties), kinetics (rates), transport (spatial movement of momentum, energy and matter), and molecular dynamics (specified microscopic equations of motion). Relate to reaction barriers, metastability and kinetic arrest without developing their theories.

{{experiment:same-equilibrium-different-rates}}

[Previous: Third law and absolute entropy](third-law-and-absolute-entropy.html)
