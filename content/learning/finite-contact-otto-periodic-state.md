---
{
  "title": "An Otto cycle without complete equilibration",
  "description": "Find the periodic state and compare work per cycle with power in a prescribed finite-contact model.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Thermodynamic cycles, laws and kinetics",
  "objectives": [
    "Derive the contracting cycle map and distinguish model power from physical attainability."
  ],
  "prerequisites": [
    "Binary equilibrium populations, exponential relaxation, and cyclic energy and entropy balances."
  ],
  "concepts": [
    "engines-refrigeration-and-property-diagrams",
    "thermodynamic-laws-and-kinetic-limits"
  ],
  "labs": [
    "two-level-otto-cycle",
    "same-equilibrium-different-rates"
  ],
  "checks": {
    "periodic": [
      {
        "id": "hot-endpoint",
        "label": "Actual periodic hot-contact endpoint population (decimal) · Absolute tolerance 0.0005",
        "target": 0.238459146,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Use the previous cold endpoint in the hot contact map."
      },
      {
        "id": "cold-endpoint",
        "label": "Actual periodic cold-contact endpoint population (decimal) · Absolute tolerance 0.0005",
        "target": 0.20797687,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Solve for the fixed point of the full-cycle map."
      }
    ],
    "balance": [
      {
        "id": "hot-heat",
        "label": "Signed hot-contact heat divided by the reference energy (dimensionless) · Absolute tolerance 0.0002",
        "target": 0.060964551,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Multiply the actual periodic population swing by the hot gap."
      },
      {
        "id": "cold-heat",
        "label": "Signed cold-contact heat divided by the reference energy (dimensionless) · Absolute tolerance 0.0002",
        "target": -0.042675186,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Population falls on cold contact, so heat into the unit is negative."
      },
      {
        "id": "output-work",
        "label": "Periodic output work divided by the reference energy (dimensionless) · Absolute tolerance 0.0002",
        "target": 0.018289365,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Use the actual population swing or sum the signed heats."
      },
      {
        "id": "entropy-generation",
        "label": "Periodic entropy generation divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.0002",
        "target": 0.01219291,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Use both signed heats and the temperatures of their respective reservoirs."
      },
      {
        "id": "efficiency",
        "label": "Periodic thermal efficiency (decimal) · Absolute tolerance 0.002",
        "target": 0.3,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Divide output work by hot-contact heat."
      }
    ],
    "timing": [
      {
        "id": "full-contact-output",
        "label": "Complete-contact output work divided by the reference energy (dimensionless) · Absolute tolerance 0.0002",
        "target": 0.042675186,
        "abs_tol": 0.0002,
        "rel_tol": 0,
        "feedback": "Use the swing between the two equilibrium targets."
      },
      {
        "id": "average-power",
        "label": "Periodic average output power divided by the reference energy per second (dimensionless) · Absolute tolerance 0.00005",
        "target": 0.005277195,
        "abs_tol": 0.00005,
        "rel_tol": 0,
        "feedback": "Divide the reduced output per cycle by the sum of the two physical durations in seconds."
      }
    ]
  }
}
---

A binary unit alternates between fixed-gap hot and cold contacts at $(e_H,t_H)=(2,2)$ and $(e_C,t_C)=(1.4,1)$, where $e=\epsilon/E_*$ and $t=k_BT/E_*$. Isolated gap-changing strokes preserve populations and include the associated parameter work. For this timing model those strokes take zero time and have no auxiliary work costs. Let $x(b)=(1+\exp b)^{-1}$ and $X_H=x(e_H/t_H)$, $X_C=x(e_C/t_C)$. Relaxation times are $\tau_H=1\,\mathrm s$, $\tau_C=2\,\mathrm s$ and durations are $d_H=(\ln2)\,\mathrm s$, $d_C=2\ln4\,\mathrm s$. Use heat and work positive into the unit.

## [periodic] Derive the periodic endpoint populations

With $A=\exp(-d_H/\tau_H)$ and $B=\exp(-d_C/\tau_C)$, derive the one-cycle map, its fixed point and the population swing for $0\le A,B<1$. Evaluate the actual endpoints $p_H,p_C$.

### Hint: Use the preceding contact's actual endpoint

The map for a single contact is $p_{\rm out}=X+(p_{\rm in}-X)\exp(-d/\tau)$.

### Hint: Compose the two maps

Start at a cold endpoint and compute the next cold endpoint by first applying hot relaxation.

### Solution

The two contact relations in the periodic state are $p_H=(1-A)X_H+A p_C$ and $p_C=(1-B)X_C+Bp_H$. The map to the next cold endpoint is $p_C'=(1-B)X_C+B(1-A)X_H+ABp_C$. The multiplier $AB<1$ gives convergence to the unique fixed point. Solving,

$$
p_C=\frac{(1-B)X_C+B(1-A)X_H}{1-AB},\qquad
p_H=\frac{(1-A)X_H+A(1-B)X_C}{1-AB}.
$$

The swing is $\Delta p=(1-A)(1-B)(X_H-X_C)/(1-AB)$. Here $A=1/2$, $B=1/4$ and the swing is $3/7$ of full contact. The targets are $X_H\approx0.268941421$ and $X_C\approx0.197816111$. The actual endpoints are $p_H\approx0.238459146$ and $p_C\approx0.207976870$, giving $\Delta p\approx0.030482276$.

## [balance] Calculate the periodic energy and entropy balances

Find both signed heats, net output work, entropy generation and efficiency.

### Hint: Use the periodic distribution

The unit's energy and entropy return to their initial values after a full cycle. Do not apply that condition to a transient cycle.

### Solution

$q_H=e_H\Delta p\approx0.060964551$ and $q_C=-e_C\Delta p\approx-0.042675186$. The isolated strokes do the parameter work at frozen populations. Net reduced work output is $w_{\rm out}=(e_H-e_C)\Delta p\approx0.018289365$. Since the unit returns to its initial entropy, total entropy generation equals the net entropy increase of both reservoirs: $s_{\rm gen}=-q_H/t_H-q_C/t_C\approx0.012192910$, in units of $k_B$ per unit. For this nonzero engine throughput the common $\Delta p$ cancels in $w_{\rm out}/q_H$, giving $\eta=1-e_C/e_H=0.30$, irrespective of contact duration in this model.

## [timing] Compare work per cycle and power

Find the complete-contact work and actual average output power. For equal contact times $d$ and relaxation times $\tau$, derive the swing and short-contact power limit under the stated zero-overhead timing.

### Hint: Keep the physical duration in the denominator

For equal contacts, put $A=B=r=\exp(-d/\tau)$ and factor $1-r^2$.

### Solution

Full contact gives work $0.042675186$, or $7/3$ times the actual work per cycle. Reaching the exact targets by this exponential law requires infinite contact durations, giving zero average power in the full-contact limit. The stipulated finite period is $3.465735903\,\mathrm s$, so power divided by $E_*/\mathrm s$ is $0.005277195$.

For equal contacts, the swing is $(1-r)(X_H-X_C)/(1+r)=\tanh[d/(2\tau)](X_H-X_C)$. With period $2d$ the power divided by $E_*$ is

$$
\frac{(e_H-e_C)(X_H-X_C)}{2d}\tanh\!\left(\frac{d}{2\tau}\right)
\longrightarrow \frac{(e_H-e_C)(X_H-X_C)}{4\tau}.
$$

The limit holds as $d\to0^+$ while work and heat per cycle vanish. At exactly zero durations the cycle map is identity, no unique periodic state is selected, and the power ratio is undefined. The limiting model assumes prescribed rates, instantaneous strokes and no auxiliary costs at arbitrary repetition rates. It does not predict attainable power with finite controls or overhead and does not approach the reversible mismatch boundary. The linked Otto and relaxation labs illustrate separate aspects of the model, not the finite-contact cycle.
