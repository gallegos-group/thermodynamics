---
{
  "title": "How large is a reservoir?",
  "description": "Predict, calculate and measure the effect of reservoir size on the allocation distribution.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Finite reservoirs",
  "objectives": [
    "Derive the finite-environment variance correction and compare it with full distribution agreement."
  ],
  "prerequisites": [
    "Fixed-count probability distributions and covariance of binary indicators."
  ],
  "concepts": [
    "finite-reservoir-and-canonical-ensemble",
    "size-and-ensemble-limits"
  ],
  "labs": [
    "finite-environment",
    "reservoir-approximation"
  ],
  "checks": {
    "derive": [
      {
        "id": "variance-forty",
        "label": "Exact variance for environment size 40 divided by the squared gap (dimensionless)",
        "target": 3.25423728814,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Multiply the canonical variance, 4.8 in reduced units, by the finite-environment factor."
      },
      {
        "id": "ratio-forty",
        "label": "Finite-to-canonical variance ratio for environment size 40 (decimal)",
        "target": 0.677966101695,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The denominator counts the total number of units minus one."
      },
      {
        "id": "ratio-hundred",
        "label": "Finite-to-canonical variance ratio for environment size 100 (decimal)",
        "target": 0.840336134454,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Substitute 100 for the environment size and keep system A fixed at 20."
      }
    ],
    "criterion": [
      {
        "id": "ratio-threshold",
        "label": "Smallest environment meeting the variance criterion before imposing the excited fraction (units)",
        "target": 361,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Solve the inequality for the integer environment size before imposing the divisibility constraint."
      },
      {
        "id": "compatible-threshold",
        "label": "Smallest environment satisfying both the criterion and the exact excited fraction (units)",
        "target": 365,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Starting at the variance threshold, find the first total size divisible by five."
      }
    ]
  }
}
---

Two weakly coupled systems of labeled binary units share a positive excitation gap $\epsilon$. The total excitation count $n$ is fixed and the accessible shell is uniform. System A has $N_A=20$ units. The environment has $N_B$ units. There is no particle exchange. Match the total excitation fraction $x=0.40$ wherever it is compatible with integer counts. The canonical comparison uses independent Bernoulli units at the same $x$.

## [predict] Predict the effect of a larger environment

At fixed $x$, predict how the mean and variance of the excitation count $K$ in A change with $N_B$. Explain the effect of the fixed total count.

### Hint: Think about sampling without replacement

If one unit is excited, what happens to the chance that a second unit is excited?

### Solution

Each unit has the same excitation probability, so the mean stays $N_Ax=8$. The fixed total creates negative correlations between distinct units. Larger environments reduce that constraint and increase the reduced variance toward the canonical value $N_Ax(1-x)=4.8$.

## [derive] Derive and calculate the variance

Derive the probability mass of $K=k$ and the resulting variance using the covariances of binary indicators. Compare the exact and canonical variances at $N_B=40$ and $N_B=100$. Report the finite-to-canonical variance ratio as a decimal.

### Hint: Count configurations at fixed total excitation

Choose $k$ excited units in A and $n-k$ in the environment. For the covariance, the joint excitation probability for two distinct units is $n(n-1)/[(N_A+N_B)(N_A+N_B-1)]$.

### Solution

On feasible integer counts, the probability mass is
$$
P(K=k)=\frac{\binom{N_A}{k}\binom{N_B}{n-k}}{\binom{N_A+N_B}{n}}.
$$
Each indicator has variance $x(1-x)$. Each ordered pair of distinct indicators has covariance $-x(1-x)/(N_A+N_B-1)$. Summing both terms gives
$$
\operatorname{Var}(K)=N_Ax(1-x)\frac{N_B}{N_A+N_B-1}.
$$
The variance of $E_A$ is $\epsilon^2\operatorname{Var}(K)$. For $N_B=40$, $n=24$, the reduced variance is $3.2542373$ and the ratio is $40/59\approx0.6779661$. For $N_B=100$, $n=48$, the reduced variance is $4.0336134$ and the ratio is $100/119\approx0.8403361$. The canonical reduced variance is $4.8$ in both cases.

## [criterion] Define an accuracy criterion

Require the variance ratio $R$ to be at least $0.95$. Find the threshold on $N_B$ before imposing the integer excitation constraint. Then find the smallest admissible $N_B$ with exactly $x=0.40$.

### Hint: Keep the two constraints separate

First solve $N_B/(N_B+19)\ge0.95$. Then use $x=2/5$ to constrain the total system size.

### Solution

The ratio alone requires $N_B\ge361$. Exact $x=2/5$ requires $20+N_B$ divisible by five, giving the first admissible environment at $N_B=365$. Then $n=154$, $R=365/384\approx0.9505208$, and the reduced variance is $4.5625$.

## [observe] Observe and interpret the distribution

Open the **Finite environment** laboratory linked above. Set **Units in A** to 20, **Target excitation fraction** to 0.40 and **Binomial comparison** to Show. The environment-to-system size ratios 2 and 5 reproduce $N_B=40$ and 100. Use ratios 10 and 50 to bracket the analytical threshold with $N_B=200$ and 1000. The lab cannot select 365 with A fixed at 20, so mark that row as theoretical.

Copy this table into your notes. Record the actual fraction displayed by the lab and use it for the variance comparison. For a distribution feature, compare the exact and binomial masses at the same count using the numerical data table, or compare their tails.

| Source | $N_B$ | $n$ | Actual $x$ | Exact variance / $\epsilon^2$ | Canonical variance / $\epsilon^2$ | Ratio | Distribution feature |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Lab, ratio 2 | 40 | | | | | | |
| Lab, ratio 5 | 100 | | | | | | |
| Lab, ratio 10 | 200 | | | | | | |
| Theory at threshold | 365 | | | | | | |
| Lab, ratio 50 | 1000 | | | | | | |

Does 95% variance agreement guarantee comparable agreement in the probability mass function? As an extension, compare the lab's total variation distance with the relative variance error $1-R$.

### Hint: Compare more than the second moment

Equal means and variances do not uniquely specify a distribution. When both models allow the same counts, inspect differences in their masses rather than only their supports.

### Solution

For the selectable cases, $x=0.40$ gives $n=24,48,88,408$ for $N_B=40,100,200,1000$ respectively. The first two match the calculated results. The last two give ratios $200/219\approx0.91324$ and $1000/1019\approx0.98135$, which bracket the threshold. The canonical reduced variance is $4.8$ throughout.

The 95% criterion concerns only the second moment. Even equal support does not ensure similar tails. The lab computes the exact probability mass functions. The total variation distance $\tfrac12\sum_k|P_{\rm fin}(k)-P_{\rm can}(k)|$ compares all masses at once, whereas $1-R$ compares only the variance. The convergence here holds with A fixed and increasing environment size at matched interior fraction. These distributions do not specify elapsed time or kinetics.
