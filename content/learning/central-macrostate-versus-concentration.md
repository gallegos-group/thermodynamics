---
{
  "title": "Why the most probable macrostate becomes less probable",
  "description": "Distinguish the mass of one exact population count from concentration in a fixed fractional interval.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Compare an exact binomial mass, its Stirling approximation, and concentration of the fraction."
  ],
  "prerequisites": [
    "Binomial coefficients, Stirling's approximation, and Chebyshev's inequality."
  ],
  "concepts": [
    "counting-and-fluctuations",
    "size-and-ensemble-limits"
  ],
  "labs": [
    "macroscopic-predictability",
    "finite-size-scaling"
  ],
  "checks": {
    "central": [
      {
        "id": "central-twenty",
        "label": "Exact central probability for N = 20 (decimal)",
        "target": 0.176197052,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Multiply the central binomial coefficient by the probability of one configuration."
      },
      {
        "id": "central-eighty",
        "label": "Exact central probability for N = 80 (decimal)",
        "target": 0.08892787877,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Use an exact binomial mass for the larger system."
      },
      {
        "id": "stirling-twenty",
        "label": "Stirling estimate for the central probability at N = 20 (decimal)",
        "target": 0.1784124116,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Apply Stirling's formula to both denominator factorials as well as the numerator."
      },
      {
        "id": "stirling-eighty",
        "label": "Stirling estimate for the central probability at N = 80 (decimal)",
        "target": 0.08920620581,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Use the large-even-N central mass approximation."
      }
    ],
    "concentration": [
      {
        "id": "fraction-sd-twenty",
        "label": "Fraction standard deviation for N = 20 (dimensionless)",
        "target": 0.1118033989,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Divide the count standard deviation by the system size."
      },
      {
        "id": "fraction-sd-eighty",
        "label": "Fraction standard deviation for N = 80 (dimensionless)",
        "target": 0.05590169944,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Use the variance of the fraction, not of the count."
      }
    ]
  }
}
---

Compare $N=20$ and $N=80$ independent fair binary units. Let $K$ be the excitation count and $X=K/N$.

## [central] Calculate the central mass

Calculate the exact probability of $K=N/2$ for each size. Use Stirling's formula $N!\sim\sqrt{2\pi N}(N/e)^N$ to derive the large-even-$N$ approximation and evaluate it at both sizes.

### Hint: Separate multiplicity and individual weight

Every configuration has weight $2^{-N}$. The central count has a binomial multiplicity.

### Solution

The exact central mass is $\binom{N}{N/2}2^{-N}$, giving $0.17619705$ at 20 and $0.08892788$ at 80. Applying Stirling to the numerator and both denominator factorials,

$$
\frac{N!}{[(N/2)!]^2}2^{-N}
\sim
\frac{\sqrt{2\pi N}(N/e)^N}{\pi N\, (N/(2e))^N}2^{-N}
=\sqrt{\frac{2}{\pi N}}.
$$

The estimates are $0.17841241$ and $0.08920621$. They are close here and still approximate.

## [concentration] Compare a point with a neighborhood

Find the fraction standard deviation for each size. For fixed $\delta>0$, prove that $P(|X-1/2|<\delta)\to1$ although the exact central mass tends to zero along the even sizes. Explain why there is no contradiction.

### Hint: Bound the outside event

Use Chebyshev's inequality for the complement of the fixed-width interval.

### Solution

$\operatorname{SD}(X)=1/(2\sqrt N)$, giving $0.11180340$ and $0.05590170$. The complement obeys

$$
P(|X-1/2|\ge\delta)\le\frac{1}{4N\delta^2}\longrightarrow 0.
$$

The Stirling result sends the central point mass to zero. On the count axis $\operatorname{SD}(K)=\sqrt N/2$ grows, distributing weight across more counts. On the fraction axis neighboring counts are separated by $1/N$, and the width shrinks. A fixed fractional interval can therefore collect almost all the mass while the central count represents just one shrinking bin. A continuous density must be multiplied by an appropriate bin width to approximate a probability mass.

**Optional laboratory comparison.** The exact-distribution selector in Macroscopic predictability supports 20 and 100, rather than 80. Compare the count and fraction views there and keep the 80-unit mass as an analytical result.
