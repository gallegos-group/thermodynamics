<!-- Logarithmic multiplicity and entropy | Develop entropy from the additivity of logarithmic multiplicity and compare exact and limiting shell counts. -->
**Play first.** You double a system. What happens to the number of arrangements, and what happens to its logarithm? Guess, then add units one by one in the [first experiment](../lab/logarithmic-multiplicity.html). If you want to see how entropy measures freedom before you meet the formulas, spend ten minutes [bending a distribution](playing-with-probability.html#bend-it).

## 1. A more useful measure of multiplicity

We began with coins to understand why a macroscopic description can be predictable despite microscopic uncertainty. Then we gave the states physical energies, constrained the energy, and allowed two systems to exchange excitations. We found that the probability of an energy allocation in two weakly coupled isolated systems is

$$
P(E_A)=\frac{\Omega_A(E_A)\Omega_B(E-E_A)}{\Omega_{AB}(E)}.
$$

Here the denominator counts the complete accessible composite energy shell, assuming equiprobable compatible microstates and sufficiently weak coupling that energies add. At a specified allocation the counts multiply; the complete shell count is the sum over all allocations. For two compatible macrostates I and II of this same equilibrium shell,

$$
\frac{P_{II}}{P_I}=\frac{\Omega_{II}}{\Omega_I}.
$$

Nothing here strictly requires a new physical quantity. We could continue counting configurations. But counts become unwieldy, and the multiplication rule makes them inconvenient for additive macroscopic reasoning. For N independent binary subsystems, each with both configurations allowed, $\Omega=2^N$ while $\ln\Omega=N\ln2$. This example counts all binary configurations without imposing a shared energy constraint. The logarithm grows linearly rather than exponentially. The [multiplicity lab](../lab/logarithmic-multiplicity.html) visualizes this distinction.

Suppose we seek a measure $L$ of multiplicity that preserves ordering, is additive for independent collections of states, and is zero when only one state is possible. The functional equation is

$$
L(xy)=L(x)+L(y),\qquad L(1)=0.
$$

Assume a differentiable extension to positive real arguments. Differentiate with respect to y:

$$
xL'(xy)=L'(y).
$$

At $y=1$, $xL'(x)=L'(1)=C$. Hence $L'(x)=C/x$, and integrating yields $L(x)=C\ln x+D$. The reference condition sets $D=0$ and strict monotonicity requires $C>0$. Thus the logarithm is the unique form under these regularity and additivity requirements. The requirements are deliberate physical/mathematical choices, not consequences of probability theory alone.

{{experiment:logarithmic-multiplicity}}

## 2. Entropy and statistical preference

We introduce the shell-counting (Boltzmann) entropy

$$
S=k_B\ln\Omega,\qquad k_B=1.380649\times10^{-23}\ \mathrm{J\,K^{-1}}.
$$

The constant sets conventional physical units; for now $S/k_B$ is a useful dimensionless quantity. Entropy is an additive logarithmic measure of the number of microscopic configurations compatible with a specified macroscopic description when those configurations have equal statistical weight. The count refers to a specified macrostate and its compatible microstates. Additivity here requires a product of independent state sets or a fixed allocation in the weak-coupling approximation; it does not say that the entropy of the complete composite shell is the sum at an arbitrary allocation. Extensivity is a separate property, exemplified by independent identical units and later by appropriate thermodynamic limits.

Using $\Omega=e^{S/k_B}$ gives

$$
\frac{P_{II}}{P_I}=e^{(S_{II}-S_I)/k_B}=e^{\Delta S/k_B}.
$$

This is a ratio of equilibrium macrostate probabilities in the same accessible shell, not a universal ratio of transition rates. A difference of $1,5,10,100,1000$ in $S/k_B$ corresponds to ratios of about $2.72,148,22026,2.69\times10^{43},1.97\times10^{434}$. A lower entropy macrostate is not necessarily forbidden, just less statistically favored. The [entropy and probability lab](../lab/entropy-probability-ratio.html) lets readers vary the difference and interpret conditional probabilities if only the two macrostates are considered.

{{experiment:entropy-probability-ratio}}

## 3. Entropy of the two-state system

Consider N distinguishable, noninteracting units with lower energy zero and upper energy $\epsilon>0$. A macrostate containing n excitations has $E=n\epsilon$ and

$$
\frac{S_N(n)}{k_B}=\ln\binom{N}{n}=\ln N!-\ln n!-\ln(N-n)!.
$$

For large N and both populations large, use $\ln m!\simeq m\ln m-m$. Then

$$
\frac{S_N(n)}{k_B}\simeq N\ln N-n\ln n-(N-n)\ln(N-n).
$$

Writing $x=n/N=E/(N\epsilon)$ and canceling the terms proportional to $\ln N$ gives

$$
\boxed{\frac{S}{Nk_B}\simeq h(x)=-x\ln x-(1-x)\ln(1-x)}.
$$

Use the continuous limiting convention $0\ln0=0$. The [finite shell entropy lab](../lab/finite-shell-entropy.html) compares exact finite-system values at discrete populations with the smooth leading extensive approximation. At x=0 and x=1 there is only one microstate and entropy is zero. Near x=1/2 the multiplicity is maximal (two tied populations for odd N); the limiting entropy per unit is $k_B\ln2$. The exact entropy at the maximum is generally smaller than $Nk_B\ln2$: the latter counts the entire unconstrained state space. The entropy of a bounded energy shell need not increase with energy. Energy and entropy are fundamentally different properties.

{{experiment:finite-shell-entropy}}

[Previous: Stochastic energy exchange](stochastic-energy-exchange.html)

[Continue: Entropy fluctuations and statistical irreversibility](entropy-and-statistical-irreversibility.html)
