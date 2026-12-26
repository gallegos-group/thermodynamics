<!-- Statistical information and correlated fluctuations | Use relative entropy to distinguish statistical preparations and connect correlations to energy fluctuations. -->
**Play first.** Two coins lie in two closed boxes. Whenever you open one box, it shows heads half of the time. Does that tell you that the coins are independent? Guess how you could find out. Then try [correlated pairs](../lab/joint-correlations-and-entropy.html) and look at which quantity gives the secret away.

## In plain words

Think of twins who always vote alike. Ask one of them, and you are uncertain: yes or no, one full choice. Ask the other alone, and it is the same. But ask both together, and there is still only *one* choice. The pair has less freedom than two strangers, although each twin looks perfectly free.

This is the message of the article: **you cannot see correlation by looking at one member. You must look at the pair.** The missing freedom, two choices minus one, measures how much the two know about each other.

**Why should an engineer care?** Averaging works only because errors cancel. A hundred independent coins give a fraction that scatters by 5 percentage points. Now let every two coins share a correlation of only $0.1$. The scatter becomes 17 points. And it hardly improves with more coins, because the shared part never cancels. The same thing happens in a fluid near its critical point, where molecules begin to move in concert.

To measure this we need a way to compare two distributions. It is called relative entropy. Read it as the *extra surprise* that you suffer when you believe one distribution and the world follows another.

## 3. Information and relative entropy: a focused supporting development

An observation of an event with probability $p$ has logarithmic information $-\ln p$ in nats. Independent observations have multiplicative probabilities and additive information, motivating the logarithm under continuity and monotonicity, just as in our earlier multiplicity argument. A certain event has zero surprisal. The mean surprisal is Shannon entropy $H[p]$, whose dimensionless form is the same as discrete Gibbs entropy divided by $k_B$. This is a mathematical connection, not a claim that all Shannon entropy is a thermodynamic entropy.

For actual probabilities $p_i$ and reference probabilities $q_i$, the average logarithmic information assigned using the reference is $-\sum_i p_i\ln q_i$. Subtract the average using the actual distribution to obtain the relative entropy (KL divergence):

$$
D(p\Vert q)=\sum_i p_i\ln\frac{p_i}{q_i}.
$$

It is generally asymmetric because the averaging distribution matters; it is not a metric. For Bernoulli probabilities $p=0.5$ and $q=0.05$, the expression $p\ln(p/q)+(1-p)\ln[(1-p)/(1-q)]$ gives $D(p\Vert q)\simeq0.8304$ nats. Interchanging the probabilities gives $D(q\Vert p)\simeq0.4946$ nats.

The key result for thermodynamics is Gibbs' inequality. Concavity of the logarithm gives $\ln y\le y-1$ for $y>0$. Setting $y=q_i/p_i$ and multiplying by $-p_i$ gives

$$
p_i\ln(p_i/q_i)\ge p_i-q_i.
$$

Summing over $p_i>0$ yields $D(p\Vert q)\ge 1-\sum_{p_i>0}q_i\ge0$. Equality requires $p=q$. Zero-probability terms are zero by convention; if $p_i>0$ and $q_i=0$, the divergence is infinite.

For a uniform reference over $m$ states, $D(p\Vert q)=\ln m-H[p]$. Therefore the uniform distribution maximizes unconstrained entropy. This provides a second proof and ties relative entropy to the previous maximum-entropy argument.

<details class="scientific-extension">
<summary>Optional: nonuniform reference and degeneracy</summary>

For a strictly positive reference $q_i$, minimizing $D(p\Vert q)$ subject to normalization and a feasible interior mean energy gives

$$
\partial_{p_i}\mathcal L=\ln(p_i/q_i)+1+\alpha+\lambda E_i=0,
$$
$$
p_i=\frac{q_i e^{-\lambda E_i}}{\sum_j q_j e^{-\lambda E_j}}.
$$

If a reference has zero weights, restrict the admissible support for finite divergence. This is useful physically when grouping equiprobable microstates into energy levels with degeneracies $g_j$: the reference on levels is proportional to $g_j$, not uniform. The resulting weights are $g_j e^{-\beta E_j}/\sum_k g_k e^{-\beta E_k}$. [Compare state and level weights in the degeneracy experiment](../lab/canonical-degeneracy.html).

</details>

## 4. Correlations, entropy, and collective fluctuations

For a joint distribution $p_{AB}(i,j)$, define marginals $p_A(i)=\sum_j p_{AB}(i,j)$ and $p_B(j)=\sum_i p_{AB}(i,j)$. The independent reference with the same marginals is $p_Ap_B$. Average the log ratio under the actual joint distribution to measure its divergence from the independent reference:

$$
I(A;B)=D(p_{AB}\Vert p_Ap_B)=\sum_{ij}p_{AB}(i,j)\ln\frac{p_{AB}(i,j)}{p_A(i)p_B(j)}.
$$

Expand the logarithm and sum over the other index in each marginal term:

$$
I(A;B)=H_A+H_B-H_{AB},\qquad S_{AB}=S_A+S_B-k_B I(A;B).
$$

Nonnegativity gives $S_{AB}\le S_A+S_B$, with equality exactly for independence. Interactions can induce correlations, but constraints can also correlate noninteracting units (our fixed-total-energy composite is an example). Entropy additivity for independent distributions is distinct from extensivity in the thermodynamic limit.

For two units $s_A,s_B\in\{0,1\}$ with $E=\epsilon(s_A+s_B)$, consider joint probabilities in order $(00,01,10,11)$:

$$
( (1+c)/4,(1-c)/4,(1-c)/4,(1+c)/4 ),\qquad -1\le c\le1.
$$

Each marginal is fair and $c$ is the Pearson correlation of the two binary variables. Thus $U=\epsilon$ and $S_A=S_B=k_B\ln2$ throughout. At $c=0$, $S_{AB}=2k_B\ln2$; at $c=\pm1$, $S_{AB}=k_B\ln2$. The energy probabilities are $( (1+c)/4,(1-c)/2,(1+c)/4 )$ for energies $0,\epsilon,2\epsilon$, so

$$
\operatorname{Var}(E)=\epsilon^2(1+c)/2.
$$

Perfect correlation and anticorrelation have the same joint entropy and mean energy but very different energy fluctuations. The three distributions are not all canonical equilibria of the same additive Hamiltonian; they illustrate arbitrary statistical preparations or constraints. The [joint correlations lab](../lab/joint-correlations-and-entropy.html) lets you compare these preparations directly.

The product of the fair marginals gives probability $1/4$ to each configuration. In the relative-entropy sum the two equal-bit states each contribute $(1+c)\ln(1+c)/4$, and the two unequal-bit states each contribute $(1-c)\ln(1-c)/4$. Thus

$$
I(A;B)=\frac{1+c}{2}\ln(1+c)+\frac{1-c}{2}\ln(1-c).
$$

Use $0\ln0=0$ at the endpoints. The result is even in $c$, vanishes at $c=0$, and reaches $\ln 2$ at $c=\pm1$. Near independence, $I(A;B)=c^2/2+O(c^4)$, while the energy variance changes linearly with $c$. The entropy loss gives the strength of dependence without determining the sign of the covariance or the direction of the change in energy variance.

{{experiment:joint-correlations-and-entropy}}

Compare the joint trial distribution $p$ with $r=p_Ap_B$, the independent trial with the same marginals. The entropy difference is $S[r]-S[p]=k_B I(A;B)$. For an additive Hamiltonian the mean energy is the same in both trials, so at positive $T$ the independent trial lowers the free energy by $k_BT I(A;B)$. If the Hamiltonian includes an interaction $V(i,j)$, the additive terms still cancel and the [trial free energies](helmholtz-variational-equilibrium.html#5-why-helmholtz-free-energy-governs-equilibrium) satisfy

$$
F_T[p]-F_T[r]=\langle V\rangle_p-\langle V\rangle_r+k_BT I(A;B).
$$

This comparison at fixed marginals leaves open which distribution is equilibrium. As a separate model, take the pair Hamiltonian to be $V=-J(2s_A-1)(2s_B-1)$, with $J>0$ and no additive excitation terms. For the fair-marginal trials above, $\langle V\rangle_p=-Jc$ and $\langle V\rangle_r=0$. At positive temperature,

$$
F_T[p]-F_T[r]=-Jc+k_BT I(c),\qquad
\frac{d}{dc}\big(F_T[p]-F_T[r]\big)=-J+k_BT\operatorname{atanh}(c).
$$

The second derivative is $k_BT/(1-c^2)>0$ in the interior, giving $c_{\mathrm{eq}}=\tanh(\beta J)$. The entire canonical distribution belongs to this family: simultaneous reversal of both bits preserves the interaction energy and makes each marginal fair. This optimum is therefore also the unrestricted canonical equilibrium of the interacting pair. The gain in interaction energy competes with the entropy cost of correlation.

For an additive observable $A=\sum_i a_i$, expand the centered square to obtain

$$
\operatorname{Var}(A)=\sum_i\operatorname{Var}(a_i)+2\sum_{i<j}\operatorname{Cov}(a_i,a_j).
$$

Means are additive regardless of independence; variances are not. For identical variances $\sigma^2$ and constant common correlation $c$,

$$
\operatorname{Var}(A/N)=\sigma^2[1/N+(N-1)c/N].
$$

Independent fluctuations vanish as $N^{-1/2}$ in standard deviation; persistent positive correlation gives a nonzero limiting standard deviation $\sigma\sqrt c$. For arbitrary $N$, a fixed negative common correlation is not admissible: covariance positivity requires $c\ge-1/(N-1)$, and particular marginal distributions can restrict it further. The [collective fluctuations lab](../lab/collective-fluctuations.html) restricts $c$ to $[0,1]$. Persistent common correlation is an idealization. A concrete realization for binary states is to give every unit the same fair random bit with probability $c$, and independent fair bits otherwise. Every pair then has correlation $c$, while all individual marginals remain fair. If the sum of absolute covariances per constituent stays uniformly bounded, the variance of the average is at most order $1/N$. This is the bounded-covariance condition discussed in [finite-size fluctuation scaling](size-and-ensemble-limits.html#absolute-and-relative-fluctuations).

{{experiment:collective-fluctuations}}

## Right for the wrong reason?

**You see:** the average of a hundred sensors scatters by 17%, although you expected 5%.

**Your explanation:** each sensor is noisier than the data sheet says.

**A rival:** each sensor is fine, but all of them stand in the same draft of air. Their errors are correlated.

**What would decide?** Look at one sensor alone, which tests its own noise. Then double the number of sensors. Independent noise falls by $\sqrt2$. A shared error stays. More data of the same kind cannot repair a common cause.

## Test your intuition

**Two units always do the same, and two others always do the opposite. Which pair has more entropy?**

<details><summary>Compare your reasoning</summary>

Neither. In both cases one choice settles everything. But their energies differ. The first pair swings between nothing and two portions, and the second always has exactly one. Entropy tells you how much they are tied, not how.

</details>

**Can three coins all be perfectly opposite to each other?**

<details><summary>Compare your reasoning</summary>

No. If A is opposite to B, and B to C, then A equals C. A crowd cannot all disagree. For three fair coins the common correlation cannot go below $-1/2$ from the variance bound, and with two faces only $-1/3$ can really be reached.

</details>

**Why is relative entropy not a distance?**

<details><summary>Compare your reasoning</summary>

Because it depends on who is surprised. If you expect a fair coin and get a biased one, you suffer a different surprise than somebody who expects the biased coin and gets the fair one.

</details>
