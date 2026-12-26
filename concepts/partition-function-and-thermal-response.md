<!-- Partition functions and thermal response | Derive mean energy, variance, and heat capacity from the partition function and locate the Schottky peak. -->
**Play first.** Heat a crowd of two-state units from very cold to very hot. Sketch how much energy each additional kelvin takes. Does it take more and more, always the same, or something else? Look at the [Schottky peak](../lab/schottky-peak.html) before you read. Explain to yourself why a very hot crowd accepts almost nothing. This one curve will identify molecules, crystals, and [sealed samples](thinking-like-a-researcher.html#a-sealed-box).

## In plain words

The partition function $Z$ looks like a mere sum. Read it as an answer to a question: **how many states can the system afford?**

Take one two-state unit. When it is very cold, only the lower state is within reach, and $Z\approx1$. When it is very hot, both are equally good, and $Z\approx2$. In between, at $k_BT=\epsilon$, it is $1+e^{-1}=1.37$. The upper state counts as about a third of a state. A state far above $k_BT$ counts for nothing.

That is why $Z$ knows so much. If you warm the system and $Z$ hardly changes, no new states came within reach, and the system took up little energy. If $Z$ rises quickly, the system is busy filling new states.

**The second idea is about restlessness.** Suppose that the energy of a system wanders widely while it touches a bath. Then many energies are almost equally good, and a small nudge in temperature moves it easily. If its energy hardly wanders, it also resists the nudge. So by *watching* a system tremble, you can predict how it responds to heating, without heating it.

**How large is the tremble?** A liter of water at room temperature has a heat capacity of about 4200 J/K. The article gives the typical wander as $\sqrt{k_BT^2C}\approx7\times10^{-8}$ J. That is why nobody has ever seen a glass of water change its temperature by itself.

## 14. Extracting properties from Z: mean and fluctuations

Knowing all microscopic probabilities would seem to contradict our original goal of describing matter without resolving every configuration. Can we obtain collective properties directly from Z? Define internal energy $U=\langle E\rangle=\sum_i p_i E_i$. At fixed spectrum and constraints, assuming derivatives and sums can be interchanged,

$$
\frac{\partial Z}{\partial\beta}=-\sum_i E_i e^{-\beta E_i},\qquad
U=\frac{1}{Z}\sum_i E_i e^{-\beta E_i},
$$

$$
\boxed{U=-\frac{\partial\ln Z}{\partial\beta}}.
$$

For N independent two-state units, $\ln Z=N\ln(1+e^{-\beta\epsilon})$ so

$$
U=\frac{N\epsilon}{1+e^{\beta\epsilon}}=N\epsilon x.
$$

Differentiate again:

$$
\frac{\partial^2\ln Z}{\partial\beta^2}=\frac{1}{Z}\frac{\partial^2Z}{\partial\beta^2}-\frac{1}{Z^2}\left(\frac{\partial Z}{\partial\beta}\right)^2.
$$

Since $\partial^2Z/\partial\beta^2=\sum_i E_i^2e^{-\beta E_i}$, this becomes

$$
\boxed{\frac{\partial^2\ln Z}{\partial\beta^2}=\langle E^2\rangle-\langle E\rangle^2=\operatorname{Var}(E)},
$$

$$
\boxed{\frac{\partial U}{\partial\beta}=-\operatorname{Var}(E)\le0}.
$$

The logarithmic partition function is convex in beta; average energy cannot increase with beta for a fixed Hamiltonian. The response of mean energy to beta is precisely the negative of the energy variance. We have returned to the mathematical variance introduced with coins, now as a physical fluctuation. For two-state units with $b=\beta\epsilon$,

$$
\frac{\ln Z}{N}=\ln(1+e^{-b}),\quad \frac{U}{N\epsilon}=\frac{1}{1+e^b},\quad \frac{\sigma_E^2}{N\epsilon^2}=x(1-x).
$$

The variance is largest at beta zero, where populations are equal. The [partition-function derivatives lab](../lab/partition-derivatives.html) synchronizes the three curves and compares total and per-unit values.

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

## 15. Heat capacity and fluctuation-response

Use $\beta=1/(k_BT)$, so $d\beta/dT=-1/(k_BT^2)$. The chain rule gives

$$
\left(\frac{\partial U}{\partial T}\right)_{V,N}=\frac{\operatorname{Var}(E)}{k_BT^2}.
$$

Define the constant-volume heat capacity $C_V=(\partial U/\partial T)_{V,N}$ (all other relevant external controls also fixed). For a temperature-independent microscopic Hamiltonian in the canonical ensemble,

$$
\boxed{C_V=\frac{\langle E^2\rangle-\langle E\rangle^2}{k_BT^2}},\qquad \boxed{\operatorname{Var}(E)=k_BT^2 C_V}.
$$

The beta derivative is well defined at beta zero; use limits for the T formula there. This fluctuation-response identity is exact under the fixed-Hamiltonian canonical assumptions. The [finite-system entropy curvature calculation](thermal-equilibrium-and-temperature.html#8-what-does-hotter-mean-thermal-equilibrium-and-stability) instead estimates fluctuations around a stable interior allocation by a Gaussian. Later compressibility, susceptibility and particle-number fluctuations will exhibit similar structure. This canonical nonnegative heat capacity does not establish the same result for arbitrary isolated systems. Explicitly temperature-dependent effective Hamiltonians require a different derivation.

For the independent units, $\operatorname{Var}(E)=N\epsilon^2x(1-x)$, so

$$
\boxed{\frac{C_V}{Nk_B}=b^2\frac{e^b}{(1+e^b)^2}=\frac{b^2}{4\cosh^2(b/2)}}.
$$

At low positive T the upper state is almost empty; both variance and heat capacity approach zero. At intermediate T the population responds strongly. At high positive T the populations saturate at one half: variance approaches $N\epsilon^2/4$, while heat capacity tends to zero. Large variance does not imply large heat capacity when comparing different temperatures, because the factor $T^2$ matters. On the negative-temperature branch the same dimensionless heat capacity is even in b, with corresponding mirrored behavior and inverted populations. The [Schottky peak lab](../lab/schottky-peak.html) compares mean energy, variance, and heat capacity on the positive-temperature branch. The [partition-function derivatives lab](../lab/partition-derivatives.html) compares mean energy and variance at positive, zero, and negative inverse temperature.

{{experiment:schottky-peak}}

## 16. A first encounter with the Schottky anomaly

The broad heat-capacity peak of the two-level model is the Schottky anomaly. Locate it by setting the logarithmic derivative of $c(b)=b^2/[4\cosh^2(b/2)]$ to zero for positive b:

$$
\frac{d\ln c}{db}=\frac2b-\tanh(b/2)=0,
\qquad b\tanh(b/2)=2.
$$

Numerically $b_{\max}=2.39936$ and

$$
\boxed{k_BT_{\max}/\epsilon=0.41678},\qquad \boxed{C_{V,\max}/(Nk_B)=0.43923}.
$$

The peak occurs between low-temperature activation and high-temperature saturation, both limits where the population responds weakly to temperature. A smooth redistribution of population between discrete levels suffices to produce the peak without a phase transition. It offers an optional connection to experiments on materials with discrete internal levels. A full experimental or historical excursion is deferred rather than inventing citations or claiming a particular real material has exactly this model.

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
