<!-- Logarithmic multiplicity and entropy | Develop entropy from the additivity of logarithmic multiplicity and compare exact and limiting shell counts. -->
**Play first.** You double a system. What happens to the number of arrangements, and what happens to its logarithm? Guess, then add units one by one in the [first experiment](../lab/logarithmic-multiplicity.html). If you want to see how entropy measures freedom before you meet the formulas, spend ten minutes [bending a distribution](playing-with-probability.html#bend-it).

## In plain words

A bicycle lock with three dials has 1000 codes. Put two such locks on one bicycle, and there are $1000\times1000$, or a million, combinations. The codes *multiplied*, but the dials simply *added*: $3+3=6$.

Entropy counts dials. The number of arrangements $\Omega$ is the number of codes. Its logarithm tells how many independent choices are still open. That is why we take the logarithm: two systems side by side should have twice the entropy of one, just as they have twice the mass.

**Get a feeling for the size.** Ten coins have $2^{10}\approx10^3$ arrangements, so ten coins are worth about three decimal dials. A mole of two-state units has $10^{1.8\times10^{23}}$ arrangements. Nobody can picture that number. Its logarithm, multiplied by Boltzmann's constant, is only $5.8\ \mathrm{J\,K^{-1}}$. A hopeless count has become something that fits on a data sheet.

You may have heard that entropy is disorder. Freedom is the better picture. **Entropy measures how much a system can still do without your noticing.**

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

## Right for the wrong reason?

**You see:** you add energy to a crowd of two-state units, and its entropy rises.

**Your explanation:** more energy means more entropy.

**A rival:** the energy only opened more arrangements. If there were fewer arrangements at a higher energy, the entropy would fall.

**What would decide?** Keep adding energy. Once more than half of the units are excited, there are fewer and fewer ways to place the remaining unexcited ones. The entropy *falls* while the energy rises. With all units excited, one arrangement is left and the entropy is zero. For a gas, whose energy has no upper limit, you would never have noticed the difference.

## Test your intuition

**The number of arrangements of a huge system doubles. How much does its entropy rise?**

<details><summary>Compare your reasoning</summary>

By $k_B\ln2\approx10^{-23}\ \mathrm{J\,K^{-1}}$, whatever the size. It is one more yes-or-no choice. You could never measure it in a glass of water.

</details>

**A hundred coins: does it make much difference for the entropy whether you know that exactly 50 show heads?**

<details><summary>Compare your reasoning</summary>

Surprisingly little. With no knowledge, $S/k_B=100\ln2=69.3$. With 50 heads it is $\ln\binom{100}{50}=66.8$. You learned the total, but almost all of the freedom is in *which* coins show heads. This is why different ways to fix the energy agree for large systems.

</details>

**Is a shuffled deck of cards higher in entropy than a sorted one?**

<details><summary>Compare your reasoning</summary>

The question is not complete. Each single order is one arrangement. "Sorted" names one order, and "shuffled" names nearly all of them. The entropy belongs to the description, and not to the pile of cards on the table.

</details>
