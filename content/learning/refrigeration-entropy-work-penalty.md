---
{
  "title": "The cost of imperfect refrigeration",
  "description": "Compare actual and reversible work at a fixed cooling duty and test a proposed COP.",
  "format": "problem",
  "level": "intermediate",
  "audience": "undergraduate",
  "topic": "Thermodynamic cycles, laws and kinetics",
  "objectives": [
    "Relate excess refrigeration work at fixed cooling duty to entropy generation."
  ],
  "prerequisites": [
    "Cyclic balances and reservoir entropy changes."
  ],
  "concepts": [
    "engines-refrigeration-and-property-diagrams"
  ],
  "labs": [
    "refrigerator-heat-pump"
  ],
  "checks": {
    "performance": [
      {
        "id": "hot-rejection",
        "label": "Heat rejection magnitude to the hot reservoir per cycle (J) · Absolute tolerance 0.5",
        "target": 1080,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Add the work input to the extracted cold heat."
      },
      {
        "id": "refrigerator-cop",
        "label": "Refrigerator COP (dimensionless) · Absolute tolerance 0.01",
        "target": 5,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Use heat extracted divided by work input."
      },
      {
        "id": "heat-pump-cop",
        "label": "Heat pump COP (dimensionless) · Absolute tolerance 0.01",
        "target": 6,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Use heat rejected divided by work input."
      },
      {
        "id": "generation",
        "label": "Actual entropy generation per cycle (J/K) · Absolute tolerance 0.002",
        "target": 0.266666667,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Subtract entropy lost by the cold reservoir from entropy gained by the hot one."
      }
    ],
    "reference": [
      {
        "id": "reversible-work",
        "label": "Minimum reversible input work per cycle (J) · Absolute tolerance 0.5",
        "target": 100,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Hold the cooling duty fixed and set entropy generation to zero."
      },
      {
        "id": "work-penalty",
        "label": "Work input above the reversible reference per cycle (J) · Absolute tolerance 0.5",
        "target": 80,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "The input difference also equals the hot temperature times the entropy generated."
      }
    ],
    "claim": [
      {
        "id": "claimed-generation",
        "label": "Entropy generation implied by refrigerator COP 12 (J/K) · Absolute tolerance 0.002",
        "target": -0.083333333,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use the work and heat rejection implied by COP 12."
      }
    ]
  }
}
---

A cyclic refrigerator extracts $Q_C=900\,\mathrm J$ from a $270\,\mathrm K$ reservoir per cycle and rejects heat to a $300\,\mathrm K$ reservoir. Its work input is $180\,\mathrm J$. Use $Q_C,Q_H,W_{\rm in}$ as positive magnitudes; the signed heat into the working substance at the hot contact is $-Q_H$.

## [performance] Evaluate the actual cycle

Find the heat rejection, refrigerator COP, heat-pump COP and entropy generation.

### Hint: Keep the performance numerators distinct

The refrigerator is credited with heat removed from the cold reservoir. The heat pump is credited with heat delivered to the hot one.

### Solution

$Q_H=Q_C+W_{\rm in}=1080\,\mathrm J$. Thus $\mathrm{COP}_R=900/180=5$ and $\mathrm{COP}_{\rm HP}=1080/180=6$. The cyclic substance has no net entropy change and the reservoirs give $S_{\rm gen}=1080/300-900/270=4/15\,\mathrm{J/K}$.

## [reference] Derive the work penalty

At fixed $Q_C$ derive the reversible work, compare the two reversible COPs with the actual COPs, and express excess work in terms of entropy generation.

### Hint: Substitute the energy balance before comparing

Write hot rejection as cold extraction plus input work in the entropy balance.

### Solution

Reversibility gives $Q_{H,\rm rev}/T_H=Q_C/T_C$ and

$$
W_{\rm rev}=Q_C(T_H/T_C-1)=100\,\mathrm J,\qquad
W_{\rm in}-W_{\rm rev}=T_H S_{\rm gen}=80\,\mathrm J.
$$

The penalty follows from $S_{\rm gen}=(Q_C+W_{\rm in})/T_H-Q_C/T_C$. The reversible refrigerator COP is 9 and the heat-pump COP is 10, above the actual values 5 and 6.

## [claim] Test a proposed COP of 12

At the same temperatures and duty, test the claim quantitatively. Explain why COP exceeding one is compatible with energy conservation.

### Hint: Infer the claimed work first

Use $W_{\rm in}=Q_C/\mathrm{COP}_R$, then find the corresponding rejection.

### Solution

COP 12 implies $W_{\rm in}=75\,\mathrm J$ and $Q_H=975\,\mathrm J$, hence $S_{\rm gen}=975/300-900/270=-1/12\,\mathrm{J/K}$. It violates the second law under the stipulated conditions. A feasible COP can exceed one because the device transports heat as well as consuming work. These energies and performance ratios refer to a cycle and supply no rate.
