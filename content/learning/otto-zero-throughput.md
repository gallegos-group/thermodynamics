---
{
  "title": "Otto efficiency at zero throughput",
  "description": "Track signed heats and work, then explain why an efficiency limit can coexist with vanishing output.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Cycles and entropy balances",
  "objectives": [
    "Compute the cycle balance and distinguish an efficiency limit from a physical output."
  ],
  "prerequisites": [
    "First-law cycle balances, canonical populations and first-order Taylor expansion."
  ],
  "concepts": [
    "engines-refrigeration-and-property-diagrams",
    "reversibility-and-entropy-balances"
  ],
  "labs": [
    "two-level-otto-cycle"
  ],
  "checks": {
    "balance": [
      {
        "id": "hot-heat",
        "label": "Signed hot heat per unit divided by the reference energy (dimensionless)",
        "target": 0.074932409738,
        "abs_tol": 0.00005,
        "rel_tol": 0,
        "feedback": "Hot contact raises the excitation probability. Heat into the substance is positive."
      },
      {
        "id": "cold-heat",
        "label": "Signed cold heat per unit divided by the reference energy (dimensionless)",
        "target": -0.044959445843,
        "abs_tol": 0.00005,
        "rel_tol": 0,
        "feedback": "Use the cold gap and the decrease in population. Heat leaving the substance is negative."
      },
      {
        "id": "net-output",
        "label": "Net output work per unit divided by the reference energy (dimensionless)",
        "target": 0.029972963895,
        "abs_tol": 0.00005,
        "rel_tol": 0,
        "feedback": "Internal energy returns to its initial value. Add the two signed heats to get work out."
      },
      {
        "id": "generated-entropy",
        "label": "Entropy generated per unit divided by the Boltzmann constant (dimensionless)",
        "target": 0.007493240974,
        "abs_tol": 0.00005,
        "rel_tol": 0,
        "feedback": "Compute the reservoirs’ combined entropy change using each signed heat and its own reduced temperature."
      },
      {
        "id": "efficiency",
        "label": "Thermal efficiency (decimal)",
        "target": 0.4,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide net work out by heat absorbed from the hot reservoir."
      }
    ],
    "boundary": [
      {
        "id": "boundary-work",
        "label": "Boundary net output work per unit divided by the reference energy (dimensionless)",
        "target": 0,
        "abs_tol": 1e-8,
        "rel_tol": 0,
        "feedback": "Add the contributions of both gap-changing strokes, even if each stroke does nonzero work."
      }
    ]
  }
}
---

For independently equilibrating two-state units, define $e=\epsilon/E_*$ and $t=k_BT/E_*$ with $E_*>0$. The Otto cycle contacts reservoirs at $t_H=2$ and $t_C=1$ with gaps $e_H=2$ and $e_C=1.2$, respectively. Thermal strokes fully equilibrate, and the isolated gap changes preserve populations. Take heat and work as positive into the substance. Use $w_{\rm out}$ for signed net work delivered by the substance.

## [balance] Evaluate the working engine

Find the contact populations $x_H$ and $x_C$, the signed heats $q_H$ and $q_C$, and $w_{\rm out}$ per unit divided by $E_*$. Calculate the entropy generated per unit divided by $k_B$. Compare the efficiency with the Carnot efficiency.

### Hint: Find the populations

Use $x(b)=(1+\exp b)^{-1}$ with $b=e/t$ at each contact.

### Hint: Close the balances

Use $q_H=e_H(x_H-x_C)$ and $q_C=e_C(x_C-x_H)$. The working substance returns to its initial energy and entropy.

### Solution

The populations are $x_H\approx0.26894142$ and $x_C\approx0.23147522$. Then $q_H\approx+0.07493241$, $q_C\approx-0.04495945$ and $w_{\rm out}=q_H+q_C\approx0.02997296$. The net signed work into the substance is $-w_{\rm out}$.
$$
s_{\rm gen}=-q_H/t_H-q_C/t_C\approx0.00749324.
$$
The efficiency is $w_{\rm out}/q_H=0.40$, compared with $1-t_C/t_H=0.50$ for Carnot.

## [boundary] Evaluate the zero-throughput boundary

Set $e_C=1$ while holding the other parameters fixed. What happens to both heats, net work, entropy generation and actual efficiency? What does the one-sided efficiency limit reveal about output and power?

### Hint: Distinguish a limit from a ratio at the limit

Compare the populations exactly at the boundary before canceling their difference.

### Solution

At $e_C=1$, the reduced gaps are equal and $x_H=x_C$. Both heats, the net work and entropy generation vanish. The isolated strokes still have equal and opposite work. The efficiency at the boundary is the undefined ratio $0/0$. The one-sided engine limit of $1-e_C/e_H$ is $0.50$, with vanishing work per cycle. These cycle balances give no physical power without a duration. A reversible Carnot protocol can transfer nonzero entropy and deliver finite work per cycle.

## [scaling] Derive how the output vanishes

Write $a=e_C/t_C-e_H/t_H$ and find the leading dependence of $w_{\rm out}$ and $s_{\rm gen}$ as $a\to0^+$ at fixed $e_H,t_H,t_C$.

### Hint: Expand the cold population

Differentiate $x(b)$ at $b_H=e_H/t_H$ and compare $x(b_H+a)$ with $x_H$.

### Solution

Since $dx/db=-x(1-x)$, the population difference is $x_H-x_C=x_H(1-x_H)a+O(a^2)$. In this problem $e_H-e_C=1-a$. Multiplying the population difference by the gap difference or by $a$ gives
$$
w_{\rm out}=x_H(1-x_H)a+O(a^2),\qquad
s_{\rm gen}=x_H(1-x_H)a^2+O(a^3).
$$
Output vanishes linearly in the mismatch and entropy generation vanishes quadratically.
