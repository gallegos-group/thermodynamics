---
{
  "title": "Does population inversion always mean negative temperature?",
  "description": "Distinguish total level occupation from per-state occupation for a degenerate excited level.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Entropy and thermal equilibrium",
  "objectives": [
    "Derive the degeneracy-weighted entropy slope and its finite-count counterpart."
  ],
  "prerequisites": [
    "Binary entropy, binomial coefficients, and degeneracy."
  ],
  "concepts": [
    "thermal-equilibrium-and-temperature",
    "logarithmic-multiplicity-and-entropy"
  ],
  "labs": [
    "negative-temperature"
  ],
  "checks": {
    "slope": [
      {
        "id": "zero-slope-fraction",
        "label": "Excited-level fraction at zero smooth slope (decimal)",
        "target": 0.75,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "At zero slope the individual microscopic states have equal weight."
      },
      {
        "id": "slope-sixty",
        "label": "Smooth reduced slope at x = 0.60 (dimensionless)",
        "target": 0.6931471805599453,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include the multiplicity of the excited level before evaluating the logarithm."
      },
      {
        "id": "slope-ninety",
        "label": "Smooth reduced slope at x = 0.90 (dimensionless)",
        "target": -1.0986122886681098,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Compare the occupation of one excited state with the ground state."
      }
    ],
    "finite": [
      {
        "id": "degenerate-multiplicity",
        "label": "Multiplicity at N = 10, n = 6 (count)",
        "target": 153090,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Multiply the binomial count by three choices for each excited label."
      },
      {
        "id": "degenerate-increment",
        "label": "Exact forward reduced entropy slope at N = 10, n = 6 (dimensionless)",
        "target": 0.5389965007326869,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide the count at seven excitations by the count at six before taking the logarithm."
      }
    ]
  }
}
---

Each labeled unit has one ground microstate of energy zero and three distinct excited microstates of the same energy $\epsilon>0$. Uniform weighting applies to the shell at a specified number $n$ of excited units. Here a majority excited population refers to the total occupation of the excited level.

## [slope] Derive the smooth entropy and inversion threshold

Derive the multiplicity, the leading entropy per unit at large $N$ and the smooth slope $\epsilon\beta$. Find the fraction where the slope vanishes, evaluate it at $x=0.60$ and $0.90$, and explain whether $x>1/2$ guarantees negative temperature.

### Hint: Count the internal choices

After selecting which units are excited, choose one of the three excited states for each selected label.

### Hint: Differentiate the additional entropy term

The excited-state choices add $n\ln3$ to the log count.

### Solution

The count is $\Omega(N,n)=\binom{N}{n}3^n$. At fixed interior fraction $x=n/N$, the leading result is $S/(Nk_B)\simeq h(x)+x\ln3$. With $E=Nx\epsilon$,

$$
\epsilon\beta=\frac{d}{dx}[h(x)+x\ln3]=\ln\frac{3(1-x)}{x}.
$$

The zero-slope fraction is $3/4$, where all four one-unit states have equal marginal probability. At $x=0.60$ the slope is $\ln2\approx0.693147$ (positive temperature), and at $x=0.90$ it is $\ln(1/3)\approx-1.098612$ (negative temperature). A single excited microstate has marginal probability $x/3$, while the ground state has probability $1-x$. Negative smooth slope requires $x/3>1-x$; total excited occupation exceeding one half is insufficient.

## [finite] Compare with a finite-shell increment

For ten units and six excitations find $\Omega$ and the exact forward reduced increment for adding one excitation.

### Hint: Form the ratio of successive counts

One additional occupied excited level introduces one additional factor of three.

### Solution

$\Omega(10,6)=210\cdot729=153090$. The forward multiplicity ratio is $3(10-6)/(6+1)=12/7$, so $\epsilon\beta_{\rm f}=\ln(12/7)\approx0.538997$. This is a discrete increment and differs from the smooth estimate at the same fraction. The linked negative-temperature lab is an equal-degeneracy comparison. The threefold excited level here is an analytical extension.
