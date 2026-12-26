<!-- Third law and absolute entropy | Examine ground-state degeneracy, population-preserving magnetic cooling, and calorimetric entropy. -->
**Play first.** Cool two crowds to absolute zero. In the first, each unit has a single lowest state. In the second, it has two lowest states with the same energy. Does the cooling end in the same way? Guess the final entropy of each, then try [ground states](../lab/low-temperature.html#ground-degeneracy).

## In plain words

Cool something, and its units become poorer and poorer. One state after another becomes unaffordable. In the end each unit sits in the lowest state that it has.

- If there is **one** lowest state, there is nothing left to choose. One arrangement, $\ln1=0$, no entropy.
- If there are **two** equally low states, each unit keeps one yes-or-no choice, even at absolute zero. A mole of them keeps $R\ln2=5.8$ J/(mol K).

This is the heart of the third law. Entropy has a natural zero because counting has one. There cannot be fewer than one arrangement. Energy has no such zero.

**Something practical follows.** If you know that the entropy starts at zero, you can find it at room temperature by adding up small steps: measure the heat for each small rise in temperature, divide by the temperature at that moment, and sum. That is where the entropies in your tables come from. Counting states and measuring heat are completely different activities, and they agree. Few tests of statistical mechanics are as convincing.

**And why is absolute zero so hard to reach?** Cooling needs entropy to be moved out. Near zero, hardly any is left to move, so each step gains less than the one before.

## When nothing is left to choose {#18-the-third-law-the-low-temperature-limit}

Cool a crowd of two-state units at a fixed gap. The excited fraction shrinks as $e^{-\epsilon/(k_BT)}$. Watch the numbers.

| $k_BT/\epsilon$ | Excited fraction | $S/(Nk_B)$ |
|---:|---:|---:|
| $1$ | $0.27$ | $0.58$ |
| $0.5$ | $0.12$ | $0.37$ |
| $0.2$ | $0.0067$ | $0.040$ |
| $0.1$ | $0.000045$ | $0.00050$ |
| $0.05$ | $2\times10^{-9}$ | $4\times10^{-8}$ |

Below about a tenth of the gap, practically everybody is at the bottom, and the entropy is gone. One arrangement is left, and $\ln1=0$. The heat capacity vanishes as well, because no step is affordable.

This is the **third law**, as Max Planck stated it: *the entropy of a perfect crystal with a single lowest state goes to zero at absolute zero.*

How *fast* it goes depends on the levels. With a gap between the lowest state and the next one, everything dies out exponentially, as in the table. In a large crystal the vibrations have levels that lie extremely close together, and the heat capacity falls only as $T^3$. The low-temperature behavior is a direct view of the lowest energy levels.

### When a choice remains {#degenerate-ground-states-and-residual-entropy}

Suppose that each unit has $g_0$ lowest states with the same energy. Then the coldest unit still has $g_0$ ways to be:

$$
\boxed{S(T\to0)=Nk_B\ln g_0}.
$$

This leftover is called **residual entropy**. It appears in real solids. In ice, each oxygen atom has two hydrogen atoms close to it and two farther away, and there are many ways to arrange this in a crystal. In 1935 Linus Pauling counted them with a short argument and found $R\ln\tfrac32=3.37\ \mathrm{J/(mol\,K)}$. William Giauque and John Stout measured [$3.4\pm0.2$](https://arxiv.org/pdf/cond-mat/0609211).

Is this a violation of the third law? No. The arrangements of ice have *nearly* the same energy, but not exactly. Given enough time, the crystal would find the best one. It cannot, because at low temperature the hydrogen atoms are stuck. Residual entropy is the memory of a choice that was frozen before it was made.

{{experiment:ground-degeneracy}}

### Two more ways to say it {#three-third-law-formulations}

- **Walther Nernst (1906):** near absolute zero, a change of pressure, field, or any other control no longer changes the entropy. *All curves of entropy meet at the same point.*
- **Unattainability:** no finite number of steps can bring anything to absolute zero. *Since the curves meet, a step between them moves less and less entropy.*

The two belong together, and the next experiment shows how.

## Cooling with a magnet {#19-adiabatic-demagnetization-and-noncommuting-limits}

How do you cool something that is already colder than any refrigerator? Use the crowd itself. The units are small magnets, and a field $B$ sets their gap: $\epsilon=2\mu B$.

1. **Switch on a strong field while the sample touches a cold bath.** The gap grows, units fall to the lower state, and the heat goes into the bath. *Here the entropy leaves.*
2. **Break the contact.** Nobody can climb or fall now.
3. **Lower the field slowly.** The populations are frozen, so $\epsilon/T$ stays constant, and

$$
\boxed{\frac{T_2}{T_1}=\frac{B_2}{B_1}}.
$$

Reduce the field to a hundredth, and the temperature falls to a hundredth. Starting from $1\,\mathrm K$, you reach ten millikelvins without moving a single part. Peter Debye and Giauque [proposed this independently](https://en.wikipedia.org/wiki/Magnetic_refrigeration) in 1926 and 1927. In 1933 Giauque and Duncan MacDougall reached $0.25\,\mathrm K$ with it.

**So why not reduce the field to zero, and reach $T=0$?** By the formula it seems possible. But the units also feel each other's small magnetic fields. When the outer field is gone, a tiny gap remains, and the temperature stops at a value set by that gap. The entropy is the same as before, only the scale has shrunk. To go lower, use units that feel each other less, such as atomic nuclei. There is always a smaller step, and never a last one.

{{experiment:adiabatic-demagnetization}}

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

## The entropy in your tables {#20-absolute-entropy-and-calorimetry}

If the entropy starts at a known value, we can find it at any temperature by adding up small steps of heat divided by temperature. At a melting or boiling point the heat goes in at a constant temperature, and the step is $\Delta H/T$:

$$
\boxed{S(T)=S(0)+\int_0^T\frac{C_P}{T'}\,dT'+\sum_j\frac{\Delta H_j}{T_j}}.
$$

This needs a heater, a thermometer, and patience. No molecule appears in it. On the other side stands statistical mechanics, which counts states and needs no heater. *These are two completely different roads to one number.* When they agree, we may trust both. When they differ, as for ice, the difference is a discovery.

<details class="scientific-extension">
<summary>Optional: how the heat capacity must vanish</summary>

On a regular fixed-constraint equilibrium branch with $C_\lambda(T)\sim AT^\alpha$, $A>0$ and $\alpha>0$, integrating $C_\lambda/T$ gives

$$
S(T)-S(0)\sim\frac{A}{\alpha}T^\alpha.
$$

A strictly positive limiting heat capacity would give a logarithmically divergent integral and would be inconsistent with finite limiting entropy on this branch. Integrability alone does not force pointwise $C_\lambda\to0$ without regularity. The gapped model has exponential suppression, while gapless excitations can produce power laws with model-dependent exponents.

</details>

## Worked example: the entropy of a two-state solid, measured and counted

A solid contains one mole of units with the gap $\epsilon=k_B\times100\,\mathrm K$. An experimenter measures its extra heat capacity from very low temperature to $1000\,\mathrm K$. Which entropy will they find?

1. **Reason.** At $1000\,\mathrm K$ thermal energy is ten times the gap. Both states are almost equally likely. The entropy must be close to $R\ln2=5.76\ \mathrm{J/(mol\,K)}$.
2. **Count.** $b=0.1$ gives $x=1/(1+e^{0.1})=0.475$, and $S=R\,h(0.475)=5.75$.
3. **Measure.** The [bump](partition-function-and-thermal-response.html#16-a-first-encounter-with-the-schottky-anomaly) of the heat capacity has its peak at $42\,\mathrm K$. Divide it by $T$ and take the area up to $1000\,\mathrm K$. The result is the same $5.75$. The remaining $0.01$ lies in the tail.
4. **Use it backward.** Suppose that a new material shows a bump whose area is $9.1$ instead of $5.8$. Since $9.1=R\ln3$, its units have three states and not two. **The position of a bump tells the gap, and its area counts the states.**
5. **And if some area is missing?** Then the units still had a choice at the lowest temperature of the measurement. Look there.

## What we have, and what is missing

Entropy has a natural zero, because a system cannot have fewer than one arrangement. We now have all four laws. It is time to put them side by side, and to ask what they do *not* tell us.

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
