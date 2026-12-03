---
{
  "title": "How much work does cooling toward absolute zero require?",
  "description": "Separate finite integrated refrigeration work from divergent instantaneous work per unit cooling.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Thermodynamic cycles, laws and kinetics",
  "objectives": [
    "Compare an integrated reversible cooling bound, a fixed-duty power ratio, and physical attainment."
  ],
  "prerequisites": [
    "Differential Carnot refrigerator performance and heat-capacity integrals."
  ],
  "concepts": [
    "third-law-and-absolute-entropy",
    "engines-refrigeration-and-property-diagrams"
  ],
  "labs": [
    "refrigerator-heat-pump"
  ],
  "checks": {
    "integrated": [
      {
        "id": "cold-heat",
        "label": "Total heat extracted to reach 1 K (J) · Absolute tolerance 0.01",
        "target": 49.995,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Integrate the body heat capacity over the temperature drop."
      },
      {
        "id": "entropy-removed",
        "label": "Entropy removed from the body to reach 1 K (J/K) · Absolute tolerance 0.002",
        "target": 6.66,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Integrate heat capacity divided by the instantaneous body temperature."
      },
      {
        "id": "hot-rejection",
        "label": "Reversible heat rejection to the sink to reach 1 K (J) · Absolute tolerance 0.5",
        "target": 1998,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Multiply the entropy removed by the hot reservoir temperature."
      },
      {
        "id": "minimum-work",
        "label": "Minimum work input to reach 1 K (J) · Absolute tolerance 0.5",
        "target": 1948.005,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Subtract extracted heat from reversible heat rejected."
      }
    ],
    "limit": [
      {
        "id": "limiting-work",
        "label": "Formal limiting minimum work input as final temperature tends to zero (J) · Absolute tolerance 0.5",
        "target": 1950,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Evaluate the limit of the integrated work expression."
      },
      {
        "id": "fixed-duty-power",
        "label": "Reversible work input power for 1 W cooling at 1 K (W) · Absolute tolerance 0.5",
        "target": 299,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Multiply the fixed extraction rate by the instantaneous work-to-heat ratio."
      }
    ]
  }
}
---

A finite body has constant external parameters and total heat capacity $C(T)=AT^3$ with $A=0.020\,\mathrm{J\,K^{-4}}$ for $0<T\le10\,\mathrm K$. It cools reversibly from $T_i=10\,\mathrm K$ to $T_f=1\,\mathrm K$ by an ideal refrigerator rejecting to $T_0=300\,\mathrm K$. There is no heat leak or auxiliary work. Use extracted and rejected heats and work input as positive magnitudes.

## [integrated] Integrate the reversible work

Find the heat extracted, entropy removed, sink rejection and minimum work as functions of $T_f$, then evaluate at $1\,\mathrm K$.

### Hint: Apply the reversible ratio instantaneously

On cooling, $dQ_C=-AT^3\,dT>0$ and $dW_{\rm in}=(T_0/T-1)dQ_C$.

### Solution

$$
Q_C=\frac{A}{4}(T_i^4-T_f^4),\quad
S_{\rm removed}=\frac{A}{3}(T_i^3-T_f^3),\quad
Q_H=T_0 S_{\rm removed},\quad
W_{\min}=Q_H-Q_C.
$$

Thus $Q_C=49.995\,\mathrm J$, $S_{\rm removed}=6.66\,\mathrm{J/K}$, $Q_H=1998\,\mathrm J$, and $W_{\min}=1948.005\,\mathrm J$.

## [limit] Compare an integrated cost with a fixed duty

Evaluate the formal limits as $T_f\to0^+$. At $1\,\mathrm K$ calculate the reversible work rate for a fixed extraction rate of $1\,\mathrm W$. Compare the low-temperature limits of integrated work and instantaneous work per unit extraction.

### Hint: Keep the heat remaining in the body separate from the duty

The instantaneous COP depends on temperature; integrating also weights by how much heat remains to remove.

### Solution

As $T_f\to0^+$ the extracted heat tends to $50\,\mathrm J$, entropy removed to $20/3\,\mathrm{J/K}$, rejection to $2000\,\mathrm J$, and minimum work to $1950\,\mathrm J$. At $1\,\mathrm K$, the fixed-duty power input is $(300/1-1)(1\,\mathrm W)=299\,\mathrm W$. The instantaneous work per unit cooling diverges as temperature tends to zero, or equivalently $\mathrm{COP}_R=T/(300-T)\to0$. The finite integrated work is compatible with this limit because the heat left to extract decreases sufficiently rapidly.

## [attainability] Assess what the bound establishes

Does finite formal work show that zero temperature is attainable? Does the given equilibrium heat capacity determine cooling time?

### Hint: Identify which inputs describe rates

The heat capacity relates temperature to energy, but there is no prescribed achievable temperature-dependent extraction rate.

### Solution

The finite integrated work is a reversible extrapolation of the stipulated model, not a proof of an attainable process or its duration. No conductance, leakage constraint or kinetic rate law determines how fast heat can be removed. The model alone proves neither attainment nor unattainability. The linked lab gives the fixed-temperature refrigerator comparison.
