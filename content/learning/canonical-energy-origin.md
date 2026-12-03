---
{
  "title": "Does the zero of energy matter?",
  "description": "Compare canonical properties under a fixed shift and identify what changes if a control moves the reference.",
  "format": "problem",
  "level": "foundational",
  "audience": "shared",
  "topic": "Canonical statistics and thermal response",
  "objectives": [
    "Distinguish physical predictions from quantities that depend on the energy reference."
  ],
  "prerequisites": [
    "Boltzmann probabilities and the canonical free energy."
  ],
  "concepts": [
    "finite-reservoir-and-canonical-ensemble",
    "gibbs-entropy-and-helmholtz-identity",
    "partition-function-and-thermal-response"
  ],
  "labs": [
    "partition-derivatives"
  ],
  "checks": {
    "weights": [
      {
        "id": "original-z",
        "label": "Original partition function (dimensionless) · Absolute tolerance 0.0001",
        "target": 1.301194,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Sum the Boltzmann weights for reduced energies zero and one."
      },
      {
        "id": "excited-state",
        "label": "Excited-state probability in either description (decimal) · Absolute tolerance 0.0001",
        "target": 0.231475,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "The common shift cancels when normalizing the weights."
      }
    ],
    "properties": [
      {
        "id": "shifted-energy",
        "label": "Shifted mean energy divided by epsilon (dimensionless) · Absolute tolerance 0.0001",
        "target": 5.231475,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Add the common shift to the original mean."
      },
      {
        "id": "variance",
        "label": "Energy variance divided by epsilon squared (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.177894,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Use deviations from the mean, which are unchanged by a fixed shift."
      },
      {
        "id": "capacity",
        "label": "Heat capacity divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.256168,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Multiply the reduced variance by b squared."
      },
      {
        "id": "entropy",
        "label": "Entropy divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.0001",
        "target": 0.541053,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Use both normalized probabilities in Gibbs entropy."
      },
      {
        "id": "shifted-free-energy",
        "label": "Shifted Helmholtz free energy divided by epsilon (dimensionless) · Absolute tolerance 0.0001",
        "target": 4.780598,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "Include the fixed shift in the free energy, too."
      }
    ]
  }
}
---

A single unit has microscopic energies $0$ and $\epsilon>0$ at $b=\beta\epsilon=1.2$. A second description assigns $5\epsilon$ and $6\epsilon$ to the same two states. Use $u=U/\epsilon$, $v=\operatorname{Var}(E)/\epsilon^2$, $c=C/k_B$, and $f=F/\epsilon$.

## [weights] Compare the canonical weights

Calculate both partition functions and both excited-state probabilities.

### Hint: Factor out the common shift

Normalize the Boltzmann weights only after factoring out their common multiplier.

### Solution

$z=1+\exp(-1.2)\approx1.301194$ and $z'=\exp(-6)z\approx0.0032253$. Both have $p_{\rm exc}=1/[1+\exp(1.2)]\approx0.231475$.

## [properties] Calculate the properties

For both descriptions, calculate $u$, $v$, $c$, $S/k_B$, and $f$ at the specified temperature.

### Hint: Compare deviations from the mean

A common shift moves every state and the mean by the same amount. For free energy use $f=-\ln z/b$.

### Solution

| Quantity | Original | Shifted |
| --- | ---: | ---: |
| $u$ | 0.231475 | 5.231475 |
| $v$ | 0.177894 | 0.177894 |
| $c$ | 0.256168 | 0.256168 |
| $S/k_B$ | 0.541053 | 0.541053 |
| $f$ | −0.219402 | 4.780598 |

Writing $p=p_{\rm exc}$, the variance is $p(1-p)$ and the fixed-spectrum heat capacity is $b^2p(1-p)$. The entropy is $-p\ln p-(1-p)\ln(1-p)$ in units of $k_B$. The linked lab benchmarks the unshifted binary spectrum.

## [reference] Generalize and interpret work

Prove how $Z,U,F,S,C$ transform under any common constant energy shift $E_0$. Explain what changes if the shift depends on an externally varied parameter $\lambda$.

### Hint: Track the derivative of the spectrum

In the work-on-system term, vary the energies at fixed probabilities.

### Solution

$Z'=e^{-\beta E_0}Z$ and the factor cancels from each probability. Accordingly $U'=U+E_0$ and $F'=F+E_0$. In $S/k_B=\ln Z+\beta U$, the two shift terms cancel. The variance is invariant, and the temperature derivative at fixed spectrum gives $C'=C$. If the shift depends on the control, the term $\sum_i p_i\,dE_i$ in the energy balance changes by $dE_0(\lambda)$. A change of reference and a physical change of all levels require explicit work and energy accounting; their identical normalized probabilities alone do not establish identical protocols.
