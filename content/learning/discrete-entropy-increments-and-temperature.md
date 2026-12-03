---
{
  "title": "What is temperature in a finite system?",
  "description": "Compare exact finite entropy increments with a smooth inverse-temperature estimate.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Distinguish forward and backward increments from a thermodynamic derivative."
  ],
  "prerequisites": [
    "Binomial coefficients and derivatives of binary entropy."
  ],
  "concepts": [
    "thermal-equilibrium-and-temperature",
    "logarithmic-multiplicity-and-entropy"
  ],
  "labs": [
    "entropy-slope",
    "finite-shell-entropy"
  ],
  "checks": {
    "forward": [
      {
        "id": "forward-three",
        "label": "Forward reduced entropy slope at n = 3 (dimensionless)",
        "target": 0.4054651081081644,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the ratio of the n + 1 multiplicity to the n multiplicity."
      },
      {
        "id": "forward-four",
        "label": "Forward reduced entropy slope at n = 4 (dimensionless)",
        "target": 0,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Compare the neighboring multiplicities at counts four and five."
      },
      {
        "id": "forward-five",
        "label": "Forward reduced entropy slope at n = 5 (dimensionless)",
        "target": -0.40546510810816444,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Keep the order of the forward multiplicity ratio so the sign is correct."
      }
    ],
    "smooth": [
      {
        "id": "smooth-four",
        "label": "Smooth reduced entropy slope at n = 4 (dimensionless)",
        "target": 0.22314355131420976,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the interior fraction n/N and the derivative of the smooth entropy."
      }
    ]
  }
}
---

Nine labeled binary units have gap $\epsilon>0$ and entropy $S(n)=k_B\ln\binom9n$. Let $\beta$ denote an entropy slope divided by $k_B$, with units of inverse energy.

## [forward] Compute exact forward increments

Derive the forward slope $\beta_{\rm f}(n)=[S(n+1)-S(n)]/(k_B\epsilon)$. Evaluate the dimensionless quantity $\epsilon\beta_{\rm f}$ at $n=3,4,5$.

### Hint: Cancel factorials

Take the ratio of the multiplicities of two consecutive shells before taking its logarithm.

### Solution

For $0\le n<9$,

$$
\epsilon\beta_{\rm f}(n)=\ln\frac{\binom9{n+1}}{\binom9n}=\ln\frac{9-n}{n+1}.
$$

The three slopes are $\ln(6/4)\approx0.405465$, $\ln(5/5)=0$, and $\ln(4/6)\approx-0.405465$.

## [smooth] Compare with an infinitesimal slope

At $n=4$, calculate the backward slope and the leading smooth slope at $x=4/9$. Explain what the tied maximum of the exact multiplicity does and does not imply about temperature.

### Hint: Use the neighboring interval

The backward slope at 4 is the forward slope at 3. In the smooth approximation use $h'(x)=\ln[(1-x)/x]$.

### Solution

The backward reduced slope is $\ln(6/4)\approx0.405465$ and the forward one is zero. The smooth result $\ln(5/4)\approx0.223144$ lies between them. The equal multiplicities at $n=4$ and $n=5$ mark a tied discrete maximum. An infinitesimal derivative is not determined by that tie alone, and finite-system temperature conventions can differ. For large $N$ at a fixed interior fraction the increments approach the leading smooth result. In the smooth model $\beta=0$ is the infinite-temperature boundary, distinct from absolute zero.
