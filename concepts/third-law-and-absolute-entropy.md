<!-- Third law and absolute entropy | Examine ground-state degeneracy, population-preserving magnetic cooling, and calorimetric entropy. -->
**Play first.** Cool two crowds to absolute zero. In the first, each unit has a single lowest state. In the second, it has two lowest states with the same energy. Does the cooling end in the same way? Guess the final entropy of each, then try [ground states](../lab/low-temperature.html#ground-degeneracy).

## In plain words

Cool something, and its units become poorer and poorer. One state after another becomes unaffordable. In the end each unit sits in the lowest state that it has.

- If there is **one** lowest state, there is nothing left to choose. One arrangement, $\ln1=0$, no entropy.
- If there are **two** equally low states, each unit keeps one yes-or-no choice, even at absolute zero. A mole of them keeps $R\ln2=5.8$ J/(mol K).

This is the heart of the third law. Entropy has a natural zero because counting has one. There cannot be fewer than one arrangement. Energy has no such zero.

**Something practical follows.** If you know that the entropy starts at zero, you can find it at room temperature by adding up small steps: measure the heat for each small rise in temperature, divide by the temperature at that moment, and sum. That is where the entropies in your tables come from. Counting states and measuring heat are completely different activities, and they agree. Few tests of statistical mechanics are as convincing.

**And why is absolute zero so hard to reach?** Cooling needs entropy to be moved out. Near zero, hardly any is left to move, so each step gains less than the one before.

## 18. The third law: the low-temperature limit

At fixed positive gap, define $b=\epsilon/(k_BT)$. The independent two-state model has

$$
Z=(1+e^{-b})^N,\quad U=N\epsilon/(1+e^b),
$$
$$
S/(Nk_B)=\ln(1+e^{-b})+b/(1+e^b).
$$

As $T\to0^+$, $b\to\infty$, the excited population vanishes, $U\to0$ (with our energy reference), and $S\to0$. There is one ground configuration, so $k_B\ln\Omega_0=0$. At low temperature $x\sim e^{-b}$ and

$$
U\sim N\epsilon e^{-b},\quad S\sim Nk_B(1+b)e^{-b},\quad C_\epsilon\sim Nk_B b^2e^{-b}.
$$

These exponential asymptotics are properties of this gapped model, not universal laws. Gapless excitations can yield power laws. The low-energy spectrum determines low-temperature response.

### Degenerate ground states and residual entropy

Let one unit possess $g_0$ ground microstates at energy 0 and $g_1$ excited microstates at $\epsilon$. Then

$$
z=g_0+g_1e^{-b},\quad x=g_1e^{-b}/z,
$$
$$
S/(Nk_B)=\ln z+bx,\quad C_\epsilon/(Nk_B)=b^2x(1-x).
$$

Each ground microstate has probability $1/z$ and each excited microstate $e^{-b}/z$. As $T\to0^+$, $z\to g_0$, the total ground-level population approaches one, and individual ground probabilities approach $1/g_0$. Thus $S(0)=Nk_B\ln g_0$ for independent units. More generally, a uniform ensemble over $\Omega_0$ exactly degenerate ground configurations has $S(0)=k_B\ln\Omega_0$. A selected pure ground configuration is not that uniform ensemble. A finite total degeneracy need not give extensive residual entropy. The ground-degeneracy lab compares probabilities, entropy, energy, and heat capacity, including their analytic endpoint limits. An independently orientable two-state solid with equal energy orientations would have molar residual entropy $R\ln2\simeq5.76$ J mol$^{-1}$ K$^{-1}$. Real ice has correlated proton configurations; glasses can retain configurational uncertainty due to kinetic arrest. The independent-orientation estimate is a model value. Ice and glasses require material-specific models.

{{experiment:ground-degeneracy}}

### Three third-law formulations

Planck: the entropy of a pure perfect crystal with a unique equilibrium ground state tends to zero at absolute zero. Nernst: for appropriate equilibrium changes between external constraints the entropy difference tends to zero as $T\to0^+$, e.g. $S(T,\lambda_2)-S(T,\lambda_1)\to0$. Our fixed positive-gap model illustrates this, since both limiting entropies vanish. Ground-state degeneracy that changes with the control parameter, singular limits and kinetic freezing require care. Unattainability: absolute zero cannot be attained by a finite physical cooling procedure under the usual thermodynamic assumptions. The finite-state partition function illustrates equilibrium limits; it does not independently prove unattainability or universal equivalence of these formulations.

## 19. Adiabatic demagnetization and noncommuting limits

For independent magnetic moments aligned or opposed to a field, the splitting is $\epsilon=2\mu B$ for $B>0$. Under a population-preserving isolated scaling, $\epsilon/T$ is constant, so $T_2/T_1=B_2/B_1$. An idealized cooling protocol first equilibrates the spin system in a strong field with a thermal bath, then isolates and decreases the field. Its spin temperature falls without heat transfer. At fixed nonzero $B$, taking $T\to0^+$ gives the unique ground population; along the adiabatic path with $B,T\to0$ together, the population and entropy remain constant. At $B=0$ the spectrum collapses; nonuniform frozen populations cannot be assigned a unique canonical temperature by this model. This is not a physically achieved absolute-zero thermal equilibrium. Residual interactions and other degrees of freedom limit real cooling.

<details class="scientific-extension">
<summary>Optional: energy references, and why the order of two limits matters</summary>

Important energy-reference distinction: the model levels $(0,2\mu B)$ differ from the physical Zeeman levels $(-\mu B,+\mu B)$ by a field-dependent offset. For the model with $E_0=0$, work on one unit is $2\mu x(B_2-B_1)$ and the corresponding work output on field reduction is positive. For the physical Zeeman Hamiltonian $U=\mu B(2x-1)$, work on one unit is $\mu(2x-1)(B_2-B_1)$; for $x<1/2$ and decreasing $B$ it is positive. The entropy and temperature scaling are unchanged. The demagnetization lab reports the physical Zeeman work first and keeps the shifted result visible for comparison. Field-energy accounting of an actual apparatus is beyond this model.

For one nondegenerate two-state unit the dimensionless canonical entropy is $h(b)=\ln(1+e^{-b})+b/(1+e^b)$, with $b=\epsilon/(k_BT)$. At fixed positive gap, cooling sends $b$ to infinity and $h$ to zero. At fixed positive temperature, closing the gap sends $b$ to zero and $h$ to $\ln 2$. The two iterated limits are therefore

$$
\lim_{\epsilon\to0^+}\lim_{T\to0^+}h=0,\qquad
\lim_{T\to0^+}\lim_{\epsilon\to0^+}h=\ln 2.
$$

Along $\epsilon=bk_BT$ at fixed positive $b$, the entropy instead stays at $h(b)$. At exactly zero field and positive temperature the canonical ensemble is uniform, while the isolated scaling experiment keeps its prepared population. These equilibrium limits do not establish physical attainability.

</details>

{{experiment:adiabatic-demagnetization}}

## 20. Absolute entropy and calorimetry

For reversible heating at fixed external parameters and composition, $\delta Q_{\rm rev}=C_\lambda dT$. Thus

$$
S(T)=S(0)+\int_0^T C_\lambda(T')/T'\,dT'.
$$

A unique ground state provides $S(0)=0$ under the third-law conditions. This connects statistical entropy with experimentally accessible heat capacities. For the gapped model, substituting $b=\epsilon/(k_BT)$ gives $(S(T)-S(0))/(Nk_B)=\int_b^\infty b' x(b')[1-x(b')]\,db'$, which recovers the canonical entropy above the residual value.

<details class="scientific-extension">
<summary>Optional: how the heat capacity must vanish</summary>

On a regular fixed-constraint equilibrium branch with $C_\lambda(T)\sim AT^\alpha$, $A>0$ and $\alpha>0$, integrating $C_\lambda/T$ gives

$$
S(T)-S(0)\sim\frac{A}{\alpha}T^\alpha.
$$

A strictly positive limiting heat capacity would give a logarithmically divergent integral and would be inconsistent with finite limiting entropy on this branch. Integrability alone does not force pointwise $C_\lambda\to0$ without regularity. The gapped model has exponential suppression, while gapless excitations can produce power laws with model-dependent exponents.

</details>

At constant pressure, an equilibrium phase transition contributes a separate entropy jump:

$$
S(T)=S(0)+\int_{\rm single-phase\ regions}C_P(T')/T'\,dT'+\sum_j \Delta H_{{\rm tr},j}/T_{{\rm tr},j}.
$$

This applies to a specified equilibrium heating path and fixed composition. The single-phase integral excludes the latent heat already included in the sum. Shell counting specifies the entropy of a uniform accessible set, Gibbs entropy uses an ensemble distribution, and calorimetry determines equilibrium entropy changes along a reversible path.

## Right for the wrong reason?

**You see:** the entropy of a solid from careful heat measurements is a little smaller than the entropy from counting states.

**Your explanation:** some heat was missed in the experiment.

**A rival:** nothing was missed. The molecules froze in random orientations before they could find the best one. The solid still had entropy at the lowest temperature, and heat measurements can only see *changes*.

**What would decide?** Repeat the cooling much more slowly, or keep the solid warm enough to rearrange for a while. A measurement error does not care. Frozen disorder may shrink. Look at the size as well. If the gap is close to $R\ln2$ or $R\ln(3/2)$, somebody is counting choices.

## Test your intuition

**Does everything stand still at absolute zero?**

<details><summary>Compare your reasoning</summary>

No. The system is in its lowest quantum state, and an atom in a box still has kinetic energy there. Zero entropy means that there is no *choice* left, and not that there is no motion.

</details>

**A glass is cooled almost to absolute zero. Is its entropy zero?**

<details><summary>Compare your reasoning</summary>

Not in the way that the law describes. Its molecules were trapped in one of many irregular arrangements before they could reach the best one. The third law speaks about equilibrium, and a glass never got there.

</details>

**In magnetic cooling you isolate the spins and lower the field. The temperature falls, but the entropy does not. When did the entropy leave?**

<details><summary>Compare your reasoning</summary>

Before. It left as heat while the strong field was switched on and the sample touched the bath. The second step only turns the low entropy into a low temperature.

</details>
