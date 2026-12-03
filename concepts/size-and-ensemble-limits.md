<!-- System size and ensemble limits | Derive finite-size entropy corrections and distinguish thermodynamic equivalence, local marginals, and global energy fluctuations. -->
## Additivity and extensivity

Independent sets of states that can be paired freely at fixed subsystem constraints have multiplicative counts and additive logarithmic entropies. If only the composite energy is fixed, one must first sum the products over allocations and then take the logarithm. Interactions across the boundary may also invalidate a product description.

Extensivity is a scaling property. Doubling the amount of matter at fixed density, composition, and energy per particle doubles an extensive quantity to leading order along a suitable large-system sequence. An intensive quantity, such as the energy per particle or the equilibrium temperature of homogeneous copies, stays fixed. Additivity at a specified allocation need not give exact linear scaling as the size and constraint both change.

## The leading finite-size correction

For $N$ two-state units with $x=n/N$, start from $S_N/k_B=\ln N!-\ln n!-\ln(N-n)!$. Insert the expansion $\ln m!=m\ln m-m+\tfrac12\ln(2\pi m)+1/(12m)+O(m^{-3})$. The terms proportional to $N\ln N$ cancel. The half-logarithms combine as

$$
\tfrac12[\ln(2\pi N)-\ln(2\pi Nx)-\ln(2\pi N(1-x))]
=-\tfrac12\ln[2\pi Nx(1-x)].
$$

At the actual integer population, with $x$ bounded away from 0 and 1 as $N$ increases,

$$
\frac{S_N}{k_B}
=Nh(x)-\frac12\ln[2\pi Nx(1-x)]
+\frac{1}{12N}\left(1-\frac1x-\frac1{1-x}\right)+O(N^{-3}).
$$

Here $h(x)=-x\ln x-(1-x)\ln(1-x)$. The leading term is extensive and the logarithmic correction is subextensive. The correction per unit vanishes. At the endpoints the exact entropy is zero and Stirling expansion of both populations is inapplicable. Fixed small $n$ as $N$ increases is a different limit from fixed interior $x$.

{{experiment:finite-size-scaling}}

## Absolute and relative fluctuations

In the canonical independent-unit model, $\operatorname{Var}(n)=Np(1-p)$. Energy has standard deviation $\epsilon\sqrt{Np(1-p)}$, while the standard deviation of the fraction $n/N$ is $\sqrt{p(1-p)/N}$. At fixed interior $p$, absolute fluctuations grow and fluctuations per unit shrink. The relative standard deviation $\sigma_E/\langle E\rangle=\sqrt{(1-p)/(Np)}$ requires a nonzero mean and depends on the chosen energy origin.

For correlated units the variance includes covariances. If the sum of the absolute covariances associated with each site is bounded uniformly in system size, the total variance is at most of order $N$. Near criticality the bound can fail. Short-range interactions across suitably regular boundaries can give subextensive surface contributions. Unscreened long-range interactions can be nonadditive and need not give conventional extensive scaling. Independence gives a benchmark for comparison.

## Thermodynamic and reservoir limits

A thermodynamic limit grows the system itself, typically increasing $N$ and $V$ at fixed density and with energy per particle or an intensive control specified. A reservoir limit holds the subsystem fixed and enlarges its surroundings so that the bath changes negligibly over a relevant exchange. The subsystem can contain just two units even in an infinite-reservoir limit.

In the microcanonical description total energy is fixed and an inverse temperature can be derived from a smooth entropy slope. In the canonical description inverse temperature is prescribed and energy fluctuates. For the independent units with $p=1/(1+e^{\beta\epsilon})$, the mean count is $Np$. The adjacent mass ratio

$$
\frac{P(n+1)}{P(n)}=\frac{N-n}{n+1}\frac{p}{1-p}
$$

crosses unity at the mode boundary. The mode is $\lfloor(N+1)p\rfloor$, with a tie between that integer and its predecessor if $(N+1)p$ is an integer in the interior. The mean can be noninteger. Mean and modal energy per unit differ by order $1/N$, whereas typical fluctuations per unit scale as $N^{-1/2}$. A shell with $n/N\to p$ shares the limiting energy per unit despite having zero total-energy variance.

## Local equivalence and global differences

For a specified ordered pattern of $m$ labeled sites containing $k$ excitations, there are $\binom{N-m}{n-k}$ compatible completions. Thus

$$
P_{\mathrm{mc}}(\text{pattern})
=\frac{\binom{N-m}{n-k}}{\binom Nn}
=\frac{(n)_k(N-n)_{m-k}}{(N)_m}
\longrightarrow p^k(1-p)^{m-k}
$$

for fixed $m$ and $n/N\to p$, with $(n)_k=n(n-1)\cdots(n-k+1)$. Divide each factor by $N$ to obtain the limit. The right side is the canonical probability of the same ordered pattern. With finitely many patterns in a fixed block, this gives agreement of limiting averages for every bounded observable of that block. Multiplying by $\binom mk$ gives the count convergence explored in the [finite environment lab](../lab/finite-environment.html). Two distinct microcanonical sites have covariance $-p(1-p)/(N-1)$ at $p=n/N$, whereas canonical sites are independent. A block growing with the full system can retain a substantial finite-population variance correction.

{{experiment:local-ensemble-equivalence}}

Even with $p=n/N$, the canonical probability of the single shell $n$ is the binomial mass $q_n$, which tends to zero at fixed interior $p$. Conditional on that shell, the canonical distribution is uniformly microcanonical. Thus the total variation distance between the full microscopic distributions is exactly $1-q_n$. It tends to one while local marginals converge, since the global event “the count is exactly $n$” distinguishes the ensembles. Canonical concentration refers to a narrow range of energy densities.

Equivalence concerns specified observables and limits. For additive systems with appropriate regularity and concavity, ensembles can agree at matching controls. If the limiting entropy at an isolated energy lies strictly below its concave envelope, there is no supporting line there to select it as an equilibrium energy at any canonical slope. A linear entropy segment can also make one slope compatible with multiple energies. Nonadditive interactions and unusual entropy curvature call for separate analysis. [Touchette, “Equivalence and nonequivalence of ensembles”](https://arxiv.org/abs/1403.6608)
