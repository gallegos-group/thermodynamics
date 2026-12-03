---
{
  "title": "Same equilibrium, different activation barriers",
  "description": "Use detailed balance and prescribed activated kinetics to compare rates and total entropy generation.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Thermodynamic cycles, laws and kinetics",
  "objectives": [
    "Relate a kinetic timescale to entropy production without inferring rates from equilibrium alone."
  ],
  "prerequisites": [
    "Two-state master equations, detailed balance, and Bernoulli relative entropy."
  ],
  "concepts": [
    "thermodynamic-laws-and-kinetic-limits",
    "helmholtz-variational-equilibrium"
  ],
  "labs": [
    "same-equilibrium-different-rates"
  ],
  "checks": {
    "rates": [
      {
        "id": "equilibrium",
        "label": "Stationary excited fraction (decimal) · Absolute tolerance 0.001",
        "target": 0.2,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Balance the two stationary probability fluxes."
      },
      {
        "id": "tau-a",
        "label": "Relaxation time for system A (s) · Absolute tolerance 0.005",
        "target": 0.4,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Take the reciprocal of the sum of the two A rates."
      },
      {
        "id": "tau-b",
        "label": "Relaxation time for system B (s) · Absolute tolerance 0.005",
        "target": 4,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "The higher barrier multiplies both rates by the same factor."
      },
      {
        "id": "threshold-a",
        "label": "Elapsed time for A to reach p = 0.21 (s) · Absolute tolerance 0.01",
        "target": 1.637737825,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Use the ratio of initial to final deviations from the stationary fraction."
      },
      {
        "id": "threshold-b",
        "label": "Elapsed time for B to reach p = 0.21 (s) · Absolute tolerance 0.01",
        "target": 16.377378249,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Multiply the same logarithmic deviation ratio by the B relaxation time."
      }
    ],
    "entropy": [
      {
        "id": "initial-rate-a",
        "label": "Initial total entropy-production rate divided by the Boltzmann constant for A (s⁻¹) · Absolute tolerance 0.005",
        "target": 4.158883083,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Use the initial population difference and log-odds difference with the A time constant."
      },
      {
        "id": "initial-rate-b",
        "label": "Initial total entropy-production rate divided by the Boltzmann constant for B (s⁻¹) · Absolute tolerance 0.005",
        "target": 0.415888308,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "The initial populations are identical; only the rate scale changes."
      },
      {
        "id": "generation-threshold",
        "label": "Cumulative entropy generation at p = 0.21 divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.83146792,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Subtract the remaining divergence from the initial divergence."
      },
      {
        "id": "generation-equilibrium",
        "label": "Cumulative entropy generation at complete relaxation divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.831776617,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "At complete relaxation the remaining divergence is zero."
      }
    ]
  }
}
---

A binary unit with reduced gap $e=\ln4$ contacts a bath at reduced temperature $t=1$. Stipulate rates $k_{01}=\nu\exp(-B/t)$ and $k_{10}=\nu\exp[-(B-e)/t]$, where $B>e$ is the reduced barrier from the ground state and $\nu=10\,\mathrm{s^{-1}}$. Systems A and B have barriers $\ln20$ and $\ln200$, respectively. Both start at excited fraction $p_0=0.8$. No work occurs, and the Hamiltonian remains fixed. Let $\theta$ be elapsed time in seconds.

## [rates] Derive equilibrium and timescales

Show detailed balance for both systems and find their common stationary fraction, relaxation times, and times to reach $p=0.21$.

### Hint: Separate the ratio from the sum

The ratio fixes the stationary flux balance and the sum fixes exponential relaxation.

### Solution

$k_{01}/k_{10}=\exp(-e/t)=1/4$, so $q=1/5$ gives $(1-q)k_{01}=qk_{10}$. A has rates $(0.5,2)\,\mathrm{s^{-1}}$, B has $(0.05,0.2)\,\mathrm{s^{-1}}$, and $\tau=1/(k_{01}+k_{10})$ gives $0.4\,\mathrm s$ and $4\,\mathrm s$. The master equation is $\dot p=-(p-q)/\tau$, so $p(\theta)-q=0.6\exp(-\theta/\tau)$. At $p=0.21$ the time is $\tau\ln60$, or about $1.637737825\,\mathrm s$ and $16.377378249\,\mathrm s$, respectively.

## [entropy] Find total entropy production, including the bath

Derive its rate using Bernoulli relative entropy, evaluate the initial rates, and calculate the cumulative generation both at $p=0.21$ and at equilibrium.

### Hint: Add the reservoir contribution to the unit's Gibbs entropy change

At fixed gap the reduced heat into the unit is $e\,dp$. The equilibrium log-odds are $\ln[q/(1-q)]=-e/t$.

### Solution

Total entropy production per $k_B$ has derivative $[\ln((1-p)/p)-e/t]\,dp/d\theta$. This equals

$$
-\frac{d}{d\theta}D(p\Vert q)
=\frac{p-q}{\tau}\ln\frac{p(1-q)}{q(1-p)}\ge0.
$$

The sign follows because the log-odds increase with $p$. Initially the logarithm is $\ln16$, so the rates divided by $k_B$ are $4.158883083\,\mathrm{s^{-1}}$ for A and $0.415888308\,\mathrm{s^{-1}}$ for B. Along either path, $s_{\rm gen}=D(p_0\Vert q)-D(p\Vert q)$. The initial divergence is approximately $0.831776617$ and the value at $p=0.21$ is $0.000308697$, giving $s_{\rm gen}\approx0.831467920$ there and $0.831776617$ at complete relaxation. These are total entropy generations, not just changes of the unit's Gibbs entropy.

## [asymptotic] Explain what the barrier changes

Derive the asymptotic decay of the remaining relative entropy near equilibrium. Explain why the barrier changes the rate but not the net entropy generation in this protocol.

### Hint: Expand around the stationary law

The divergence has zero first derivative at $p=q$, so its leading term is quadratic in the remaining population deviation.

### Solution

For $p$ near $q$, $D(p\Vert q)\simeq(p-q)^2/[2q(1-q)]$. Since the population deviation decays as $\exp(-\theta/\tau)$, its remaining entropy deficit decays asymptotically as $\exp(-2\theta/\tau)$. The barrier rescales both rates and leaves their ratio unchanged. The same endpoints and Hamiltonian yield the same cumulative generation, while the rates in physical seconds depend on the stipulated barrier and prefactor. The example assumes that any transition state does not contribute appreciably to the retained equilibrium probabilities. The linked lab compares prescribed relaxation rates without an explicit activation barrier.
