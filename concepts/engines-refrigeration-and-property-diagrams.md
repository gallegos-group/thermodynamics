<!-- Engines, refrigeration, and property diagrams | Analyze Otto and Carnot cycles, cooling performance, the classical second law, and coordinated state diagrams. -->
**Play first.** Can you build an engine whose working substance is a set of tiny switches? You may heat them, cool them, and stretch or shrink the step between their two positions. Plan four strokes on paper. Then run the [two-level engine](../lab/microscopic-cycles.html#two-level-otto-cycle), and find settings where it gives work and settings where it swallows it.

## In plain words

Why can we not turn heat completely into work? Energy would be conserved. The obstacle is the *freedom* that comes with the heat.

Take 1000 J from a reservoir at 600 K. With it come $1000/600=1.67$ J/K of entropy. Work carries no entropy. So if everything left as work, the entropy would have nowhere to go, and the engine could not return to its starting state.

It must be thrown out with some heat. At 300 K, carrying away $1.67$ J/K takes $300\times1.67=500$ J. So at least 500 J have to be given up, and at most 500 J can become work. **The cold side is not a design fault. It is the drain for the entropy.** A colder drain is a better one, because each joule carries more entropy away.

This argument did not mention steam, pistons, or molecules. That is why the limit holds for every engine, including one that is built from tiny switches. We now build exactly that engine, because in it you can watch every stroke.

**And backward?** A refrigerator uses work to pump entropy uphill. The kitchen has to receive the heat from the food *and* the work of the compressor. Put your hand behind your refrigerator and feel both.

## 12. A microscopic heat engine: the two-level Otto cycle

Consider a cyclic working substance of $N$ independent two-state units whose gap can be controlled externally. It exchanges heat with two reservoirs, $T_H>T_C>0$, at fixed gaps $\epsilon_H>\epsilon_C>0$ respectively. Thermal strokes completely equilibrate the units; adiabatic strokes preserve their populations. Define

$$
x_H=(1+e^{\epsilon_H/(k_BT_H)})^{-1},\qquad x_C=(1+e^{\epsilon_C/(k_BT_C)})^{-1}.
$$

Start at $(x_C,\epsilon_H)$. Four strokes:

1. Hot contact at fixed $\epsilon_H$: $x_C\to x_H$, heat into the system $Q_H^{\rm signed}=N\epsilon_H(x_H-x_C)$; $W=0$.
2. Isolated gap reduction: $\epsilon_H\to\epsilon_C$ at $x_H$; $Q=0$, $W=Nx_H(\epsilon_C-\epsilon_H)$.
3. Cold contact at fixed $\epsilon_C$: $x_H\to x_C$; signed heat into the system $Q_C^{\rm signed}=N\epsilon_C(x_C-x_H)$; $W=0$.
4. Isolated gap increase: $\epsilon_C\to\epsilon_H$ at $x_C$; $Q=0$, $W=Nx_C(\epsilon_H-\epsilon_C)$.

The cycle returns to its initial state. Thus $\Delta U_{\rm cycle}=0$ and

$$
W_{\rm out}=N(\epsilon_H-\epsilon_C)(x_H-x_C).
$$

Positive output requires $x_H>x_C$, equivalently $\epsilon_H/T_H<\epsilon_C/T_C$ or $T_H/T_C>\epsilon_H/\epsilon_C$. Simply having two reservoirs at different temperatures does not guarantee that a given cycle produces work. In engine mode define positive heat input $Q_H=N\epsilon_H(x_H-x_C)$ and rejected heat magnitude $Q_C=N\epsilon_C(x_H-x_C)$. Then

$$
\eta=\frac{W_{\rm out}}{Q_H}=1-\frac{\epsilon_C}{\epsilon_H}.
$$

For the engine condition $\epsilon_C/\epsilon_H>T_C/T_H$, so $\eta<1-T_C/T_H$. At equality populations are identical, the rectangle collapses and both heat and net work vanish. The expression for efficiency has a limiting value, but the actual ratio at the zero-output state is undefined. For $x_H<x_C$, the same prescribed contact sequence runs as a refrigerator with positive input work $N(\epsilon_H-\epsilon_C)(x_C-x_H)$ and cold heat extraction $N\epsilon_C(x_C-x_H)$, hence $\mathrm{COP}_R=\epsilon_C/(\epsilon_H-\epsilon_C)$. This is not obtained by reversing irreversible thermal strokes in time; it is a different parameter regime in which the heat-flow directions change. The model has no predicted cycle duration or power.

### Entropy production of the Otto cycle

The working substance has zero net entropy change. The net reservoir entropy change, valid using signed system heats in either operating mode, is

$$
S_{\rm gen}=-\frac{Q_H^{\rm signed}}{T_H}-\frac{Q_C^{\rm signed}}{T_C}=N(x_H-x_C)\left(\frac{\epsilon_C}{T_C}-\frac{\epsilon_H}{T_H}\right)\ge0.
$$

The two factors always have the same sign, since the excitation probability decreases monotonically with the gap divided by temperature. Furthermore, the fixed-gap relaxation result gives

$$
S_{\rm gen}=Nk_B[D(x_C\Vert x_H)+D(x_H\Vert x_C)],
$$

where each divergence is between Bernoulli distributions. This identifies the irreversibility with the statistical mismatch at thermal contact. Adiabatic strokes preserve entropy in the ideal model. Inspect each stroke and compare the three operating regimes in the Otto lab.

{{experiment:two-level-otto-cycle}}

The rectangle expresses the cycle balance geometrically. Since $U=N\epsilon x$, this protocol separates $dU=N\epsilon\,dx+Nx\,d\epsilon$ into heat and work into the system. Hence the signed area is

$$
W_{\rm out}=N\oint\epsilon\,dx=-N\oint x\,d\epsilon.
$$

<details class="scientific-extension">
<summary>Optional: close to the edge where the engine stops</summary>

To approach the zero-output boundary from the engine side, hold $b_H=\epsilon_H/(k_BT_H)>0$ and both reservoir temperatures fixed. Vary $\epsilon_C=k_BT_C(b_H+a)$, with $a=b_C-b_H$. The engine regime has $0<a<b_H(T_H/T_C-1)$ so the gap ordering is preserved. With $x_H$ fixed, $x_H-x_C=x_H(1-x_H)a+O(a^2)$, giving

$$
\frac{S_{\rm gen}}{Nk_B}=a(x_H-x_C)=x_H(1-x_H)a^2+O(a^3),
$$

$$
W_{\rm out}=Nk_B[(T_H-T_C)b_H-T_Ca](x_H-x_C)
=Nk_B(T_H-T_C)b_H\,x_H(1-x_H)a+O(a^2).
$$

The exact efficiency deficit on this engine branch is $\eta_{\rm Carnot}-\eta_{\rm Otto}=(T_C/T_H)a/b_H$. Near $a=0$ the work per cycle vanishes linearly, while entropy generation vanishes quadratically. Both heats and work are zero at the boundary itself, so the efficiency ratio is undefined there. A power prediction would also require a cycle duration.

</details>

## 13. Carnot's bound for arbitrary working substances

A heat engine absorbs positive heat $Q_H$ from a hot reservoir, delivers positive net work $W_{\rm out}$, rejects positive heat $Q_C$ to the cold reservoir and returns to its initial state. These are magnitudes in engine mode. For cyclic operation with exactly these two constant positive-temperature reservoirs, no matter exchange and no other net effects,

$$
W_{\rm out}=Q_H-Q_C,\qquad S_{\rm gen}=Q_C/T_C-Q_H/T_H\ge0.
$$

Therefore

$$
\eta=1-Q_C/Q_H\le1-T_C/T_H=\eta_{\rm Carnot}.
$$

Equality holds for a reversible engine. This bound is independent of microscopic energy levels, the equation of state, or the working substance. Rearrange the entropy balance:

$$
Q_C=(T_C/T_H)Q_H+T_CS_{\rm gen},
$$
$$
W_{\rm out}=Q_H(1-T_C/T_H)-T_CS_{\rm gen},
$$
$$
\eta=\eta_{\rm Carnot}-T_CS_{\rm gen}/Q_H.
$$

At fixed heat input and reservoir temperatures, lost work compared with the reversible reference is $T_CS_{\rm gen}$. Energy is not destroyed; additional energy must be rejected as heat. The energy-budget lab compares useful work, minimum rejected heat, and the extra rejection due to irreversibility. The irreversibility slider prescribes a fraction of reversible work lost; it is not a microscopic prediction of engine performance.

{{experiment:engine-irreversibility-budget}}

## 14. A reversible two-state Carnot cycle

The Otto cycle approaches Carnot efficiency only as its population difference, net work and heat input vanish. To obtain a reversible cycle with finite work **per cycle**, replace fixed-gap thermal equilibration with reversible isothermal strokes. Choose $0<x_a<x_b<1/2$ and $T_H>T_C>0$, with $S_a=Nk_Bh(x_a)$, $S_b=Nk_Bh(x_b)$ and $\Delta S=S_b-S_a>0$.

The equilibrium gap at any point is $\epsilon=k_BT\ln[(1-x)/x]$. Four states:

| State | Population | Temperature | Energy gap |
|---|---|---|---|
| A | $x_a$ | $T_H$ | $k_BT_H\ln[(1-x_a)/x_a]$ |
| B | $x_b$ | $T_H$ | $k_BT_H\ln[(1-x_b)/x_b]$ |
| C | $x_b$ | $T_C$ | $k_BT_C\ln[(1-x_b)/x_b]$ |
| D | $x_a$ | $T_C$ | $k_BT_C\ln[(1-x_a)/x_a]$ |

A to B: reversible isothermal gap reduction at $T_H$, absorbs $Q_H=T_H\Delta S$. B to C: reversible adiabatic cooling at fixed population. C to D: reversible isothermal gap increase at $T_C$, rejects $Q_C=T_C\Delta S$. D to A: reversible adiabatic heating at fixed population. Evaluate stroke work by $W=\Delta U-Q$ (or integrate $Nx d\epsilon$). Then

$$
W_{\rm out}=(T_H-T_C)\Delta S,\qquad \eta=1-T_C/T_H,\qquad S_{\rm gen}=0.
$$

The Carnot cycle encloses a rectangle in $T,S$ space because $\delta Q_{\rm rev}=T dS$. The signed integral $\oint T dS$ equals net output work. Finite work per cycle does not imply finite power in a reversible quasistatic limit. The Carnot lab shows the rectangle, the four microscopic states, and linked population–gap coordinates with curved isotherms. This is the same cycle in two coordinate systems, not two different cycles.

{{experiment:two-state-carnot-cycle}}

## 15. Refrigeration and heat pumps

A refrigerator extracts heat $Q_C>0$ from the cold environment, requires work $W_{\rm in}>0$, and rejects heat $Q_H>0$ to the hot environment. First law and entropy balance:

$$
Q_H=Q_C+W_{\rm in},\qquad Q_H/T_H-Q_C/T_C=S_{\rm gen}\ge0.
$$

The performance metric is a coefficient of performance, not a heat-engine efficiency:

$$
\mathrm{COP}_R=Q_C/W_{\rm in},\qquad W_{\rm in}\ge Q_C(T_H/T_C-1),
$$
$$
\mathrm{COP}_R\le T_C/(T_H-T_C).
$$

For a heat pump the desired output is heat supplied to the hot environment:

$$
\mathrm{COP}_{HP}=Q_H/W_{\rm in}=1+\mathrm{COP}_R\le T_H/(T_H-T_C).
$$

COP greater than one does not violate conservation of energy because heat is moved from one environment to another, not created entirely from work. For fixed cold temperature and cooling duty, increasing the hot temperature raises minimum required work. The cooling lab varies temperature lift and an assumed fraction of reversible performance. Compare the Otto refrigerator regime and the reversed reversible Carnot cycle.

{{experiment:refrigerator-heat-pump}}

## 16. Classical statements of the second law and cyclic inequality

The Kelvin–Planck statement rules out a cyclic device whose sole effect is extracting heat from one positive-temperature reservoir and converting it completely into work. Energy conservation alone would permit $W_{\rm out}=Q_H$, but $\Delta S_{\rm total}=-Q_H/T_H<0$. The Clausius statement rules out a cyclic device whose sole effect is transferring heat from a colder to a hotter body. Without compensating work or another effect, the entropy change would be $Q(1/T_H-1/T_C)<0$. Both follow from the macroscopic entropy balance in the stated setting. This argument concerns positive-temperature reservoirs.

For a cyclic working substance, $\Delta S=0$. With signed heats into the system and appropriate reservoir or boundary temperatures,

$$
0=\sum_j Q_j/T_j+S_{\rm gen},\qquad \sum_j Q_j/T_j\le0,
$$

or $\oint\delta Q/T_b\le0$. Equality holds when the relevant total entropy production vanishes. This is the Clausius inequality for cycles. Distinguish it from the finite-process entropy inequality and the reversible integrating-factor equality.

## 17. Property diagrams: one state space, many descriptions

At fixed $N$, our two-state equilibrium model uses two independent coordinates, for example $(x,\epsilon)$, $(T,\epsilon)$, $(U,\epsilon)$ or $(S,\epsilon)$ on a specified temperature branch. At $x=1/2$ the temperature diverges; entropy is not globally invertible across both branches. Restrict this discussion to positive temperatures. The state does not change when the coordinates change.

In the property-diagram lab, the gap varies from $0.5E_*$ to $3E_*$ starting at a specified positive reduced temperature. For isothermal changes compute $x=(1+e^{e/t})^{-1}$; for reversible adiabatic changes freeze the initial population and scale $t$ with $e$. Compare the same point and trajectory in four coordinated plots: $(x,e)$, $(s,t)$, $(s,u)$, and $(e,Y_\epsilon/N)$ where $Y_\epsilon/N=-x$. The $T,S$ view makes isothermal and isentropic trajectories horizontal and vertical respectively. The slopes of $U(S,\lambda)$ yield $T$ and $-Y$; slopes of $F(T,\lambda)$ yield $-S$ and $-Y$. Areas have a process interpretation: $Q_{\rm rev}=\int T dS$, $W_{\rm rev}=-\int Y d\lambda$. Likewise, the area $\int P dV$ gives reversible pressure-volume work output. For irreversible processes the area under an equilibrium $T,S$ path is not necessarily actual heat; actual mechanical boundary work uses the relevant external force. 

{{experiment:coordinated-property-diagrams}}

For a reversible equilibrium cycle, the signed work output can be read either as $\oint Y\,d\lambda$ or as the net reversible heat $\oint T\,dS$. These are two representations of the same cycle balance.

## Right for the wrong reason?

**You see:** a careful engine reaches 35%, although Carnot allows 50%.

**Your explanation:** friction ate the rest.

**A rival:** the engine has no friction at all, but its heat falls across a temperature difference when it enters and leaves. Our two-level Otto engine is of this kind. Its missing work was lost at the contacts.

**What would decide?** Make an entropy account for each stroke. Friction shows up in the strokes that do work. The other loss shows up in the strokes that exchange heat. The remedy is different too: one needs oil, and the other needs a better match between the temperatures.

## Test your intuition

**You leave the refrigerator door open to cool the kitchen. What happens?**

<details><summary>Compare your reasoning</summary>

The kitchen becomes warmer. All heat taken from the front is given back behind, together with the work of the compressor.

</details>

**An electric heater turns 100% of its electricity into heat. How can a heat pump do better?**

<details><summary>Compare your reasoning</summary>

It does not make heat but moves it. Between 0 °C and 20 °C an ideal pump could deliver $293/20\approx15$ joules for each joule of work. Real ones deliver perhaps 3 to 5. The heater wastes the ability of electricity to move heat.

</details>

**Which helps an engine more, a hot side that is 50 K hotter, or a cold side that is 50 K colder?**

<details><summary>Compare your reasoning</summary>

The colder drain, for the ideal limit. From 600 K and 300 K, the limit rises from 50% to 58% with a colder drain and to 54% with a hotter source. In practice the river has the temperature that it has, so engineers push the hot side.

</details>
