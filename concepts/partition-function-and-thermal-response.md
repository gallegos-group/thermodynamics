<!-- Partition functions and thermal response | Derive mean energy, variance, and heat capacity from the partition function and locate the Schottky peak. -->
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

The variance is largest at beta zero, where populations are equal. Experiment 13a synchronizes the three curves and compares total and per-unit values.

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

The beta derivative is well defined at beta zero; use limits for the T formula there. This is a fluctuation-response relationship. It shows how a macroscopic response property can be predicted from microscopic equilibrium fluctuations. Later compressibility, susceptibility and particle-number fluctuations will exhibit similar structure. This canonical nonnegative heat capacity does not establish the same result for arbitrary isolated systems. Explicitly temperature-dependent effective Hamiltonians require a different derivation.

For the independent units, $\operatorname{Var}(E)=N\epsilon^2x(1-x)$, so

$$
\boxed{\frac{C_V}{Nk_B}=b^2\frac{e^b}{(1+e^b)^2}=\frac{b^2}{4\cosh^2(b/2)}}.
$$

At low positive T the upper state is almost empty; both variance and heat capacity approach zero. At intermediate T the population responds strongly. At high positive T the populations saturate at one half: variance approaches $N\epsilon^2/4$, while heat capacity tends to zero. Large variance does not imply large heat capacity when comparing different temperatures, because the factor $T^2$ matters. On the negative-temperature branch the same dimensionless heat capacity is even in b, with corresponding mirrored behavior and inverted populations. Experiment 13b compares mean energy, variance and heat capacity on the positive T branch, with an optional beta/negative-temperature view.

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

This is not a phase transition; a smooth finite-level population redistribution suffices to produce the peak. It offers an optional connection to experiments on materials with discrete internal levels. A full experimental or historical excursion is deferred rather than inventing citations or claiming a particular real material has exactly this model.

[Previous: Finite reservoirs and the canonical ensemble](finite-reservoir-and-canonical-ensemble.html)

[Continue: Gibbs entropy and the Helmholtz identity](gibbs-entropy-and-helmholtz-identity.html)
