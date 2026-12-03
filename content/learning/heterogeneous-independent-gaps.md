---
{
  "title": "A material with two excitation energies",
  "description": "Compare a mixture of excitation gaps with an equal-average-gap surrogate.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Derive additive energy moments with separate gaps and compare their response against averaging the spectrum."
  ],
  "prerequisites": [
    "Factorization of probabilities and variance of independent sums."
  ],
  "concepts": [
    "partition-function-and-thermal-response",
    "finite-reservoir-and-canonical-ensemble"
  ],
  "labs": [
    "partition-derivatives"
  ],
  "checks": {
    "pair": [
      {
        "id": "pair-z",
        "label": "Two-unit partition function (dimensionless) · Absolute tolerance 0.001",
        "target": 1.679852,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Multiply the two partition factors for their own gaps."
      },
      {
        "id": "pair-energy",
        "label": "Total two-unit mean energy divided by epsilon (dimensionless) · Absolute tolerance 0.001",
        "target": 0.659103,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Weight each excitation by its own gap."
      },
      {
        "id": "pair-variance",
        "label": "Total two-unit variance divided by epsilon squared (dimensionless) · Absolute tolerance 0.001",
        "target": 1.096465,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Add independent variances with the square of each reduced gap."
      },
      {
        "id": "pair-capacity",
        "label": "Total two-unit heat capacity divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": 0.537268,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Multiply the total reduced variance by b squared."
      }
    ],
    "surrogate": [
      {
        "id": "surrogate-energy",
        "label": "Total surrogate mean energy divided by epsilon (dimensionless) · Absolute tolerance 0.001",
        "target": 0.791264,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Both surrogate units have Boltzmann exponent −2b when excited."
      },
      {
        "id": "surrogate-capacity",
        "label": "Total surrogate heat capacity divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": 0.622045,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use two contributions from gap 2 epsilon and evaluate the population without early rounding."
      }
    ]
  }
}
---

Two labeled independent binary units have zero ground energies and gaps $\epsilon$ and $3\epsilon$, with $\epsilon>0$ and $b=\beta\epsilon=0.7$. All energies and variances below are totals, with $u=U/\epsilon$, $v=\operatorname{Var}(E)/\epsilon^2$ and $c=C/k_B$.

## [pair] Evaluate the heterogeneous pair

Enumerate its microstate energies. Factor the partition function, find both excitation probabilities, and calculate $u$, $v$ and $c$.

### Hint: Use the two excitation factors

The doubly occupied state contributes the product of both excited-state weights.

### Solution

The reduced energies are $0,1,3,4$. Thus $z=(1+e^{-b})(1+e^{-3b})\approx1.679852$. With $p_j=(1+e^{jb})^{-1}$ we have $p_1\approx0.331812$ and $p_3\approx0.109097$. The mean is $u=p_1+3p_3\approx0.659103$. Independence gives $v=p_1(1-p_1)+9p_3(1-p_3)\approx1.096465$, and $c=b^2v\approx0.537268$.

## [generalize] Generalize to both populations

Derive the log partition function and the same response quantities for $N_1$ and $N_2$ independent units of the respective types.

### Hint: Add log partition factors

Use separate contributions from each species. There is no cross covariance in the stipulated model.

### Solution

$$
\begin{aligned}
\ln Z&=N_1\ln(1+e^{-b})+N_2\ln(1+e^{-3b}),\\
u&=N_1p_1+3N_2p_3,\\
v&=N_1p_1(1-p_1)+9N_2p_3(1-p_3),\qquad c=b^2v.
\end{aligned}
$$

Equivalently $u=-\partial_b\ln Z$ and $v=\partial_b^2\ln Z$ for these fixed spectra.

## [surrogate] Compare the equal-average-gap surrogate

Replace the pair by two independent units of gap $2\epsilon$. Compare the responses at the stated $b$ and the energy variance at $b=0$. Why does averaging gaps fail?

### Hint: Change both the exponent and the variance coefficient

For the surrogate each excitation contributes two reduced energy units.

### Solution

$u_s=4p_2\approx0.791264$ and $c_s=b^2[8p_2(1-p_2)]\approx0.622045$. At $b=0$ all occupations are one half. The means match there, but the original variance is $(1+9)/4=2.5$, versus $(4+4)/4=2$ for the surrogate. Populations depend nonlinearly on the gap, and variance weights each gap squared. The linked partition-derivatives lab compares identical units; the heterogeneous system is analytical.
