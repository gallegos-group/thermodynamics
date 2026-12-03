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

In the stochastic exchange model, the transition matrix within the accessible sector is doubly stochastic. Concavity of $-p\ln p$ implies that its action cannot decrease the finite-state ensemble entropy: use Jensen's inequality at each output probability and sum, using both unit row and column sums. This follows from that particular rule, whereas the instantaneous allocation entropy can rise or fall within a trajectory. The [shell entropy comparison](entropy-and-statistical-irreversibility.html#4-three-entropy-descriptions-during-energy-exchange) and the [Gibbs entropy construction](gibbs-entropy-and-helmholtz-identity.html#17-generalizing-entropy-beyond-equal-probabilities) concern different descriptions of the same model.
