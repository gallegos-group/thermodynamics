<!-- Entropy under coarse-graining | Derive the microscopic entropy chain rule and apply it to the fluctuating allocation of a fixed energy shell. -->
## Conditioning on a macrostate

The allocation of excitations can change while the number of available full-shell microstates remains fixed. To identify what changes, distinguish the ensemble, the macrostate of one observation, and the shell.

Partition the microstates into disjoint macrostates $M$. Define $P_M=\sum_{i\in M}p_i$ and $p_{i|M}=p_i/P_M$ for each $P_M>0$. Thus $p_i=P_Mp_{i|M}$ and $\sum_{i\in M}p_{i|M}=1$. Expanding the logarithm of the product and summing first within each macrostate yields

$$
\begin{aligned}
S_{\mathrm{Gibbs}}
&=-k_B\sum_M\sum_{i\in M}P_Mp_{i|M}
       (\ln P_M+\ln p_{i|M})\\
&=-k_B\sum_M P_M\ln P_M+
       \sum_M P_M S_{\mathrm{conditional},M},\\
S_{\mathrm{conditional},M}
&=-k_B\sum_{i\in M}p_{i|M}\ln p_{i|M}.
\end{aligned}
$$

Terms of zero probability contribute zero. The first term measures uncertainty about the macrostate label. The second measures the average uncertainty remaining after that label is known. An observer who records only the macrostate has a distribution described by the first term.

Uniform conditional probabilities give $S_{\mathrm{conditional},M}=k_B\ln\Omega_M$, so

$$
S_{\mathrm{Gibbs}}=-k_B\sum_M P_M\ln P_M+
\sum_M P_M k_B\ln\Omega_M.
$$

Uniformity within each macrostate is an additional assumption. At fixed $P_M$, any nonuniform conditional distribution has conditional entropy no larger than the logarithmic count. One specified microstate can have zero conditional entropy even inside a macrostate whose multiplicity is large.

## Allocation entropy and full-shell entropy

For $k=n_A$, define $\Omega_k=\binom{N_A}{k}\binom{N_B}{n-k}$ and $\Omega_{\mathrm{shell}}=\binom{N_A+N_B}{n}$. Under uniform full-shell weights, $P_k=\Omega_k/\Omega_{\mathrm{shell}}$. Hence

$$
-k_B\sum_k P_k\ln P_k
=k_B\ln\Omega_{\mathrm{shell}}-\sum_k P_k k_B\ln\Omega_k.
$$

The uncertainty in the allocation exactly fills the difference between the shell entropy and the mean allocation entropy. With $N_A=N_B=n=6$, the shell count is 924. The balanced allocation has count 400 and either extreme has count 1. A trajectory that moves from $k=6$ to $k=3$ changes its instantaneous allocation entropy from zero to $k_B\ln400$. The fixed shell entropy is still $k_B\ln924$.

An ensemble uniform within one allocation has zero allocation uncertainty and Gibbs entropy $k_B\ln\Omega_k$. A preparation specifying one microstate of that same allocation has zero Gibbs entropy. All three preparations can give the same observed population. The population alone does not determine the ensemble.

{{experiment:entropy-decomposition}}

## Deterministic motion, stochastic motion, and coarse-graining

An invertible deterministic evolution that preserves phase-space measure conserves fine-grained Gibbs entropy relative to that measure. A finite permutation illustrates why: it rearranges the same probabilities. Replacing the microscopic description with probabilities on cells is a different operation. Making the probabilities uniform inside each cell discards conditional structure.

On a finite accessible shell of $\Omega$ microstates, the equilibrium probabilities are $q_i=1/\Omega$. For a preparation with probabilities $p_i$ supported on that shell, the [relative entropy](information-and-correlated-fluctuations.html#3-information-and-relative-entropy-a-focused-supporting-development) gives the deficit from the shell entropy:

$$
D(p\Vert q)=\sum_i p_i\ln\frac{p_i}{q_i}=\ln\Omega+\sum_i p_i\ln p_i,\qquad
\boxed{S_{\mathrm{shell}}-S_{\mathrm{Gibbs}}=k_BD(p\Vert q)}.
$$

Terms with $p_i=0$ contribute zero. Applying $\ln y\le y-1$ to $y=q_i/p_i$ on the positive support of $p$ gives $D(p\Vert q)\ge 1-\sum_{i:p_i>0}q_i\ge0$, with equality only for $p=q$. The preparation changes the distribution of statistical weight while the shell count stays fixed. With eight accessible states, one specified microstate has zero Gibbs entropy and deficit $k_B\ln8$. Uniform equilibrium has zero deficit.

In a stochastic update, $p'_i=\sum_j K_{ij}p_j$, where $K_{ij}$ is the probability of moving from $j$ to $i$. The columns sum to one by probability conservation. In the lazy swap model, the uniform distribution is stationary, so the rows also sum to one. Concavity of $f(u)=-u\ln u$ then gives

$$
f(p'_i)\ge\sum_j K_{ij}f(p_j).
$$

Summing over $i$ and using the column sums gives $S_{\mathrm{Gibbs}}(p')\ge S_{\mathrm{Gibbs}}(p)$. Equivalently, the entropy deficit cannot increase. This is a special case of relative entropy contraction under stochastic maps. Equality can hold away from equilibrium, as with a permutation of the microstates. Convergence of the lazy swap model follows separately from irreducibility and aperiodicity on the finite accessible shell. The instantaneous allocation entropy can rise or fall along a single trajectory. The [shell entropy comparison](entropy-and-statistical-irreversibility.html#4-three-entropy-descriptions-during-energy-exchange) and the [Gibbs entropy construction](gibbs-entropy-and-helmholtz-identity.html#17-generalizing-entropy-beyond-equal-probabilities) concern different descriptions of the same model.
