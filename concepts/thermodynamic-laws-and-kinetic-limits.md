<!-- The four laws and the limits of equilibrium predictions | Test cyclic proposals with energy and entropy balances and distinguish equilibrium from kinetics. -->
## 21. The four laws in a unified physical picture

The zeroth law provides consistent thermal equilibrium and thermometry: equality of inverse temperatures between A and B and between B and C implies equality between A and C, subject to accessibility and stability as discussed in the foundations. The first law accounts for conservation and transfers of total energy (in our stationary closed system $dU=\delta Q+\delta W$). The second law restricts macroscopic feasibility and energy conversion through the entropy balance with nonnegative generation. The third law constrains the absolute-zero equilibrium limit and provides a reference for entropy when its conditions hold. The laws answer complementary questions:

| Law | Question in a refrigerator |
|---|---|
| Zeroth | Are the reservoir temperatures comparable through thermal equilibrium? |
| First | How much heat must be rejected for the specified cooling and work input? |
| Second | Is the specified cooling feasible, and how large can the COP be? |
| Third | What does the absolute-zero limit imply for progressively colder operation? |

See [Refrigeration and heat pumps](engines-refrigeration-and-property-diagrams.html#15-refrigeration-and-heat-pumps) for the first- and second-law bounds on cooling performance, and [The third law](third-law-and-absolute-entropy.html#18-the-third-law-the-low-temperature-limit) for the low-temperature limit.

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

Multiplying both rates by the same positive factor leaves equilibrium unchanged but changes the relaxation time. Equivalently, choose $k_{01}=x_e/\tau$, $k_{10}=(1-x_e)/\tau$. The kinetics lab compares two systems with identical spectrum and equilibrium distribution but prescribed different relaxation times. The units of seconds are meaningful only for the stipulated kinetic rates, not inferred from thermodynamics. Distinguish thermodynamics (equilibrium and feasibility), statistical mechanics (microscopic origin of properties), kinetics (rates), transport (spatial movement of momentum, energy and matter), and molecular dynamics (specified microscopic equations of motion). Reaction barriers, metastability, and kinetic arrest are further examples of why an equilibrium prediction alone does not determine how quickly a system changes.

{{experiment:same-equilibrium-different-rates}}

The rate model also specifies how fast the [ensemble relative entropy](helmholtz-variational-equilibrium.html#negative-and-infinite-temperatures-short-qualification) decreases. For a fixed gap, a positive-temperature bath, and equilibrium probability $q=x_e\in(0,1)$, the Bernoulli relative entropy is

$$
D(x\Vert q)=x\ln\frac{x}{q}+(1-x)\ln\frac{1-x}{1-q}.
$$

For interior $x$, the rate equation gives

$$
\frac{dD}{dt}=-\frac{x-q}{\tau}\ln\frac{x(1-q)}{q(1-x)}\le0.
$$

The logarithm is the difference of the increasing log-odds function at $x$ and $q$, so it has the sign of $x-q$. At fixed gap there is no work. Under the stipulated thermal rates the total entropy production rate per unit, including the bath, is $-k_B\,dD/dt$. The production accumulated by time $t$ is $k_B[D(x_0\Vert q)-D(x(t)\Vert q)]$ and tends to $k_BD(x_0\Vert q)$. Multiply by $N$ for $N$ independent identically prepared units. At $x=0$ or $1$ the entropy has a continuous limit, although an instantaneous derivative can diverge. Changing both rates by a common factor changes the time profile and production rate, while leaving the equilibrium and final integrated production unchanged.

Near equilibrium the leading term is $D(x\Vert q)\simeq (x-q)^2/[2q(1-q)]$. Thus for a nonstationary preparation the deficit falls asymptotically as $e^{-2t/\tau}$, compared with $e^{-t/\tau}$ for the population deviation. This factor of two follows from the quadratic relative entropy and the specified exponential relaxation model. The experiment compares both the remaining deficit and the entropy already produced.

## 23. From two-state units to matter

Part I began with a glass of water whose molecules move, rotate, and interact. We set those complications aside and studied units with two states. That was enough to build entropy, temperature, the partition function, free energy, heat, work, and the four laws. None of those definitions depended on there being only two levels.

The two-state unit left several questions about matter unanswered:

| What Part I assumed | The question it leaves |
|---|---|
| A gap $\epsilon$ chosen by us and changed by an external agent | What sets the energy levels, and what does moving a wall do to them? |
| Two levels per unit | What changes when the ladder of levels has no top? |
| Units labeled by their positions | How do we count identical atoms that share one container? |
| A fixed number of units | What happens when matter can cross the boundary? |
| Independent units | What do forces between molecules change? |

Part II takes these questions in order and keeps the same method: list the states, weight them, sum them, and differentiate the logarithm. It starts with a single atom, because a cold atom in a small box turns out to be a two-state unit.

[Previous: Third law and absolute entropy](third-law-and-absolute-entropy.html)

[Continue to Part II: One atom in a box](particle-in-a-box.html)

[Prepare the tools first: Mathematics for many particles](mathematics-for-many-particles.html)

[Side trail: The crystal that would not warm](the-crystal-that-would-not-warm.html)
