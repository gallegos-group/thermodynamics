<!-- From crowding and attraction to an equation of state | Replace many neighbors by an average, derive the van der Waals equation, and find the temperature below which a uniform fluid gives up. -->
## Too many neighbors to count

In a dilute gas we could follow one pair at a time. In a dense fluid every molecule is surrounded, and its neighbors come and go constantly. Here the crowd becomes an advantage. With many neighbors, the push and pull that a molecule feels is nearly the same from moment to moment. Part I used the same idea when large numbers made averages predictable.

So stop asking where each neighbor is. Ask two simpler questions. How much room is left? How strong is the average pull?

## Two physical ideas

**Room.** The cores of the other molecules deny space. If each mole of molecules denies a volume $b$, a mole confined to volume $v$ really moves in $v-b$. Each molecule behaves as an ideal-gas molecule in the smaller volume.

**Pull.** Each molecule sits in the combined attraction of its neighbors. The number of neighbors is proportional to the density. Its energy is therefore lowered by an amount proportional to $1/v$. For one mole write the total as $-a/v$. This assumes that the neighbors are spread evenly, which is called a mean-field approximation.

Put both ideas into the partition function. For $n$ moles, each molecule has the volume $V-nb$, and the total attractive energy is $U=-an^2/V$:

$$
Z=\frac{1}{N!}\left(\frac{V-nb}{\Lambda^3}\right)^{N}\exp\!\left(\frac{an^2}{Vk_BT}\right).
$$

Compare this with the ideal gas. One factor has less room and the other has a lower energy. If the molecules have internal states, their factor $q_{\rm int}^N$ multiplies $Z$ and does not affect the pressure.

## The van der Waals equation

Differentiate $\ln Z$ with respect to volume and express the result per mole:

$$
\boxed{P=\frac{RT}{v-b}-\frac{a}{v^2}}.
$$

Read it aloud. The first term is thermal motion in the room that remains. The second is the pull of the neighbors. The first grows with temperature, and the second does not depend on temperature at all.

Johannes van der Waals proposed this form in 1873 and [later described](https://nobelprize.org/prizes/physics/1910/waals/lecture) how the idea of molecules with size and attraction guided him. At the time, many scientists still doubted that molecules existed.

### The constants come from molecules

Expand the equation for a dilute gas:

$$
\mathcal Z=\frac{v}{v-b}-\frac{a}{RTv}\approx1+\frac{1}{v}\left(b-\frac{a}{RT}\right).
$$

This is the warm-gas form of the [second virial coefficient](pairs-and-the-virial-expansion.html), so $a$ and $b$ can be calculated from the pair energy. For argon the Lennard-Jones curve gives $a=0.132\,\mathrm{Pa\,m^6/mol^2}$ and $b=50\,\mathrm{cm^3/mol}$.

There is a second route. The equation predicts a critical point, found below, and the measured critical temperature and pressure of argon require $a=0.136\,\mathrm{Pa\,m^6/mol^2}$ and $b=32\,\mathrm{cm^3/mol}$. The attraction agrees within a few percent. The room does not. This is a clue about which of the two ideas is weaker.

### Which idea is weaker?

Two isolated molecules exclude eight molecular volumes, or four each, so $b$ equals four molecular volumes for a dilute gas. In a dense fluid the excluded regions of neighboring molecules overlap, and the same space is not denied twice. A fixed $b$ of four molecular volumes would make the pressure infinite when molecules fill a quarter of the space. Real spheres can be packed to fill $74$ percent.

Simulations of hard spheres are described closely by the Carnahan–Starling formula,

$$
\frac{P}{\rho k_BT}=\frac{1+\eta+\eta^2-\eta^3}{(1-\eta)^3},
$$

where $\rho$ is the number density and $\eta$ is the fraction of space filled by molecules. At $\eta=0.2$ it gives $2.4$, while the van der Waals room term with four molecular volumes gives $5$. The average pull is a good idea for a dense fluid. The simple estimate of room is a rough one.

## Cool it down and it becomes soft

Now cool a dense fluid. The thermal term shrinks and the attraction stays. Think about squeezing the fluid slightly. Crowding pushes back, but the molecules also gain attraction by moving closer. At high temperature the push wins easily. As the fluid cools, the two approach balance and the fluid becomes soft.

There is a temperature at which the push and the gain just cancel at one density. Below it, squeezing would lower the pressure. That limit is the critical point. The isotherm there has zero slope and zero curvature:

$$
\left(\frac{\partial P}{\partial v}\right)_T=0,\qquad\left(\frac{\partial^2P}{\partial v^2}\right)_T=0 .
$$

Solving these two conditions with the van der Waals equation gives

$$
\boxed{v_c=3b,\qquad RT_c=\frac{8a}{27b},\qquad P_c=\frac{a}{27b^2}}.
$$

The middle result is what physical reasoning suggests. The ratio $a/b$ measures the attraction between molecules packed closely together, and $T_c$ is the temperature at which thermal energy becomes a definite fraction of it.

{{experiment:room-and-attraction}}

### Softness means large fluctuations

The [open-box result](matter-crossing-a-boundary.html#a-small-system-open-to-a-reservoir) connects this softness to something visible. At fixed temperature $dP=\rho\,d\mu$, so the variance of the number of molecules in an open region becomes

$$
\frac{\operatorname{Var}(N)}{\langle N\rangle}=k_BT\left(\frac{\partial\rho}{\partial P}\right)_T .
$$

For the ideal gas the right side is one, which is the Poisson result. Near the critical point $\partial P/\partial\rho$ approaches zero and the fluctuations grow without limit in this theory. Dense and thin patches become large enough to scatter light, and a clear fluid turns milky. A soft fluid is a restless fluid.

## One equation for many fluids

Measure temperature, pressure, and volume in units of their critical values: $T_r=T/T_c$, $P_r=P/P_c$, $v_r=v/v_c$. The constants $a$ and $b$ disappear:

$$
\boxed{P_r=\frac{8T_r}{3v_r-1}-\frac{3}{v_r^2}}.
$$

Every van der Waals fluid is the same fluid seen at a different scale. The reason goes deeper than this equation. If the pair energies of two substances have the same shape and differ only in $\varepsilon$ and $\sigma$, then measuring energy in units of $\varepsilon$ and length in units of $\sigma$ makes them identical. Every property, however hard to calculate, must agree. This is the principle of corresponding states.

Test the principle with reference values of $\mathcal Z$ for four real fluids:

| State | Argon | Nitrogen | Methane | Carbon dioxide |
|---|---:|---:|---:|---:|
| $T_r=1.1,\;P_r=1$ | $0.692$ | $0.696$ | $0.692$ | $0.702$ |
| $T_r=1.2,\;P_r=2$ | $0.560$ | $0.573$ | $0.562$ | $0.603$ |
| $T_r=1.5,\;P_r=2$ | $0.830$ | $0.841$ | $0.833$ | $0.863$ |
| $T_r=2,\;P_r=5$ | $0.969$ | $0.986$ | $0.972$ | $1.015$ |

The first three have small, nearly round molecules, and their values agree within about two and a half percent. Their critical temperatures range from $126$ to $191\,\mathrm K$. Carbon dioxide is long and has uneven charge, so its pair energy has a different shape, and it stands apart. The pattern of agreement and disagreement follows the molecules.

The principle holds better than the van der Waals equation does. That equation predicts $\mathcal Z_c=3/8=0.375$ for every fluid. The same three gases have values near $0.29$. They agree with each other but not with the equation. The simple averages capture the right physics with the wrong numbers.

## Where the uniform fluid ends

Below $T_c$ the equation has a range of densities in which squeezing lowers the pressure. No uniform fluid can survive there. Any small region that becomes denser pulls in more molecules and grows. The equation has told us that something else must happen, without telling us what.

You already know the answer from boiling water. Working out exactly when it happens and what each part contains is the subject of phase equilibrium. First we will make the equation of state good enough to use.

## Test your intuition

Answer each question in words before opening the reply.

**Molecules in the middle of a fluid are pulled equally in all directions. Then why does attraction lower the pressure on the wall?**

<details><summary>Compare your reasoning</summary>

Think of volume, not of force on one molecule. Expanding the fluid pulls molecules apart, and that costs energy. The fluid therefore pushes outward less eagerly. At the wall the same effect appears as a net inward pull, because a molecule there has neighbors on one side only.

</details>

**You heat a dense fluid at constant volume. Which of the two terms in the van der Waals pressure changes?**

<details><summary>Compare your reasoning</summary>

Only the thermal term $RT/(v-b)$. The attraction term depends on how close the molecules are, and that has not changed. The pressure therefore rises faster than the ideal-gas law predicts, by the factor $v/(v-b)$.

</details>

**Two different gases have the same reduced temperature and reduced density. One has much stronger attraction. How can they have the same compressibility factor?**

<details><summary>Compare your reasoning</summary>

The gas with the stronger attraction is also at a higher actual temperature. What matters is the ratio of thermal energy to attraction, and that ratio is the same for both.

</details>

**In the shaded band of the experiment, what would happen to a small region that became slightly denser than its surroundings?**

<details><summary>Compare your reasoning</summary>

Its pressure would fall below that of its surroundings, so they would push more molecules into it. The dense region would grow. A uniform fluid cannot last there.

</details>

[Previous: Pairs of molecules and the first correction](pairs-and-the-virial-expansion.html)

[Continue: Equations of state for real fluids](equations-of-state-for-real-fluids.html)
