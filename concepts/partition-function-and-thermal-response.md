<!-- Partition functions and thermal response | Derive mean energy, variance, and heat capacity from the partition function and locate the Schottky peak. -->
**Play first.** Heat a crowd of two-state units from very cold to very hot. Sketch how much energy each additional kelvin takes. Does it take more and more, always the same, or something else? Look at the [Schottky peak](../lab/schottky-peak.html) before you read. Explain to yourself why a very hot crowd accepts almost nothing. This one curve will identify molecules, crystals, and [sealed samples](thinking-like-a-researcher.html#a-sealed-box).

## In plain words

The partition function $Z$ looks like a mere sum. Read it as an answer to a question: **how many states can the system afford?**

Take one two-state unit. When it is very cold, only the lower state is within reach, and $Z\approx1$. When it is very hot, both are equally good, and $Z\approx2$. In between, at $k_BT=\epsilon$, it is $1+e^{-1}=1.37$. The upper state counts as about a third of a state. A state far above $k_BT$ counts for nothing.

That is why $Z$ knows so much. If you warm the system and $Z$ hardly changes, no new states came within reach, and the system took up little energy. If $Z$ rises quickly, the system is busy filling new states.

**The second idea is about restlessness.** Suppose that the energy of a system wanders widely while it touches a bath. Then many energies are almost equally good, and a small nudge in temperature moves it easily. If its energy hardly wanders, it also resists the nudge. So by *watching* a system tremble, you can predict how it responds to heating, without heating it.

**How large is the tremble?** A liter of water at room temperature has a heat capacity of about 4200 J/K. The article gives the typical wander as $\sqrt{k_BT^2C}\approx7\times10^{-8}$ J. That is why nobody has ever seen a glass of water change its temperature by itself.

## What the sum remembers {#14-extracting-properties-from-z-mean-and-fluctuations}

$Z$ adds up one term for each state. It looks as if all details were lost in the sum. They are not. Change the temperature a little, and each term shrinks or grows at a rate given by *its own energy*. So the way in which $Z$ responds must tell us about the energies.

Do it. The derivative of $e^{-\beta E_i}$ with respect to $\beta$ is $-E_ie^{-\beta E_i}$. Sum over all states and divide by $Z$:

$$
-\frac1Z\frac{\partial Z}{\partial\beta}=\sum_iE_i\frac{e^{-\beta E_i}}{Z}=\sum_iE_iP_i .
$$

The right side is the average energy $U$. The left side is the derivative of a logarithm:

$$
\boxed{U=-\frac{\partial\ln Z}{\partial\beta}}.
$$

For the crowd of two-state units, $\ln Z=N\ln(1+e^{-\beta\epsilon})$, and we get $U=N\epsilon/(1+e^{\beta\epsilon})$, as expected.

**Differentiate once more.** The same steps produce the average of $E^2$ and the square of the average:

$$
\boxed{\frac{\partial^2\ln Z}{\partial\beta^2}=\langle E^2\rangle-\langle E\rangle^2=\operatorname{Var}(E)}.
$$

The first slope is the average, and the second is the scatter. **The logarithm of $Z$ is a machine: turn the crank once for the mean, twice for the fluctuation.** We will use it for pressure, for the number of molecules, and for magnetization. Only the handle changes.

<details class="scientific-extension">
<summary>Optional: skewness and higher fluctuations from the same function</summary>

To see what the higher derivatives encode, define $G(t)=\langle e^{tE}\rangle$, where $t$ is an auxiliary variable with units of inverse energy. For a fixed Hamiltonian and $t$ in a neighborhood of zero where the partition function is finite,

$$
G(t)=\frac{\sum_i e^{-(\beta-t)E_i}}{Z(\beta)}=\frac{Z(\beta-t)}{Z(\beta)}.
$$

The logarithm $\ln G(t)=\ln Z(\beta-t)-\ln Z(\beta)$ generates cumulants. The $m$th derivative at $t=0$ is

$$
\boxed{\kappa_m(E)=(-1)^m\frac{\partial^m\ln Z}{\partial\beta^m}}.
$$

The first two cumulants are the mean and variance. The third is $\langle(E-U)^3\rangle$, and the fourth is $\langle(E-U)^4\rangle-3\operatorname{Var}(E)^2$. A Gaussian has zero fourth cumulant, but that condition alone cannot establish Gaussianity. For independent contributions the generating functions multiply, so their cumulants add.

For the binary model, $dx/d\beta=-\epsilon x(1-x)$. Differentiating the variance gives

$$
\kappa_3=-\frac{\partial}{\partial\beta}[N\epsilon^2x(1-x)]
=N\epsilon^3x(1-x)(1-2x).
$$

The standardized skewness is $\gamma_1=(1-2x)/\sqrt{Nx(1-x)}$. It is positive below half filling, zero for the symmetric distribution at half filling, and negative under population inversion. At fixed interior $x$, the skewness vanishes as $N$ grows. The central limit theorem for independent units explains the Gaussian limit. Vanishing skewness on its own is insufficient. The partition function thus encodes more about the energy distribution than the mean and variance.

</details>

{{experiment:partition-derivatives}}

## Trembling and responding are the same thing {#15-heat-capacity-and-fluctuation-response}

Put the two results together. The scatter is the second derivative of $\ln Z$, and the energy is the first. So the scatter says how fast $U$ changes with $\beta$. Convert $\beta$ to $T$ with $d\beta=-dT/(k_BT^2)$. The heat capacity $C_V=(\partial U/\partial T)_V$ is then

$$
\boxed{C_V=\frac{\operatorname{Var}(E)}{k_BT^2}}.
$$

Look at the two sides. On the right, nobody touches the system. We watch how its energy trembles by itself at a constant temperature. On the left, we heat it and measure how much it takes. These are two different experiments, and they give the same number.

Why must it be so? A system trembles widely if it has many states at nearly the same price, a little above and a little below its present energy. These are just the states that it moves into when the temperature rises. If it has no such states, it can neither tremble nor respond.

Computer simulations use this every day. To find the heat capacity of a liquid, one simulates it at a *single* temperature and records the trembling. The formula also shows that a heat capacity at constant volume can never be negative in a bath, because a variance cannot.

For the crowd of two-state units, with $b=\epsilon/(k_BT)$,

$$
\boxed{\frac{C_V}{Nk_B}=\frac{b^2e^b}{(1+e^b)^2}}.
$$

{{experiment:schottky-peak}}

## A peak without any drama {#16-a-first-encounter-with-the-schottky-anomaly}

The curve rises, has a peak, and falls again. Read it from left to right.

- **Cold.** The upper state is out of reach. A small rise in temperature changes nothing. The units do not take energy.
- **Around $k_BT\approx0.42\,\epsilon$.** The upper state becomes affordable. Units move up in great numbers and take energy. The peak has a height of $0.44\,k_B$ per unit.
- **Hot.** Half of the units are already up, and heating cannot bring up more than half. The places are taken.

The peak is named after Walter Schottky. It is a fingerprint. Whenever a material shows such a broad bump, you may suspect a small group of levels, and the position of the bump gives their distance: $\epsilon\approx2.4\,k_BT_{\rm peak}$. You learn the size of a quantum gap with a heater and a thermometer.

## Worked example: the odd heat capacity of nitric oxide

Nitrogen gas has a heat capacity of $C_P=29.1\ \mathrm{J/(mol\,K)}$, which is $\tfrac72R$. Nitric oxide, NO, is almost the same molecule. Its [measured values](https://janaf.nist.gov/tables/N-005.html) are higher, and strangely, they rise when the gas is *cooled*: $29.8$ at $298\,\mathrm K$, $30.4$ at $200\,\mathrm K$, and $32.3$ at $100\,\mathrm K$. Why?

1. **Reason.** Something takes up extra energy at low temperature. NO has an unpaired electron, and light shows that this electron has two levels, separated by an energy of $174\,\mathrm K$ times $k_B$. Each level has the same number of states, so the electron is one of our units.
2. **Predict the peak.** It should lie at $0.42\times174\approx73\,\mathrm K$. So on cooling from room temperature we climb the hot side of the bump.
3. **Calculate** the extra heat capacity from the boxed formula, and add it to $29.1$:

| $T$ (K) | $b=174/T$ | Extra (J/(mol K)) | Predicted $C_P$ | Measured $C_P$ |
|---:|---:|---:|---:|---:|
| $100$ | $1.74$ | $3.20$ | $32.3$ | $32.3$ |
| $200$ | $0.87$ | $1.31$ | $30.4$ | $30.4$ |
| $298$ | $0.58$ | $0.65$ | $29.8$ | $29.8$ |

4. **Judge.** One gap, no fitting, and three correct numbers. A crowd of coins with two faces describes the electrons of a real gas. (At $298\,\mathrm K$ the first trace of vibration adds another $0.08$. In Part II we calculate that too.)

## What we have, and what is missing

One sum gives the energy, its trembling, and the response to heating. But we have lost something on the way. Entropy was the logarithm of a number of *equally likely* states. In a bath the states are not equally likely. What is the entropy now?

## Right for the wrong reason?

**You see:** the heat capacity of a solid has a peak at low temperature.

**Your explanation:** something in it melts or orders at that temperature.

**A rival:** nothing special happens. The solid contains independent two-level units, and they simply become affordable around that temperature.

**What would decide?** Look at the shape. The peak of independent units is broad. It rises at $k_BT\approx0.42\,\epsilon$ and has a long tail. If each level is a single state, its height per unit cannot exceed $0.44\,k_B$. A transition of the whole crystal is much sharper, and its neighbors take part. You can also apply a magnetic field. If the units are magnetic moments, their gap grows and the peak moves with it.

## Test your intuition

**Why does a very hot crowd of two-state units accept almost no energy?**

<details><summary>Compare your reasoning</summary>

Its units are already half up and half down. No amount of heating at positive temperature can bring more than half of them up. The crowd has run out of places to put energy.

</details>

**You add the same constant to every energy level. What happens to $Z$, to the probabilities, and to the heat capacity?**

<details><summary>Compare your reasoning</summary>

$Z$ is multiplied by a factor. The probabilities do not change, because only *differences* of energy matter. The heat capacity does not change either. The zero of energy is our choice, and nature does not know it.

</details>

**Two bodies have the same temperature. One has a larger heat capacity. Whose energy trembles more?**

<details><summary>Compare your reasoning</summary>

The one with the larger heat capacity, by $\sqrt{k_BT^2C}$. But compared with its total energy, the larger body is the calmer one.

</details>
