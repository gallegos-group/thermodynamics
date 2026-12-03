---
{
  "title": "Can heat drive a refrigerator?",
  "description": "Apply component and composite bounds when engine work is entirely internal.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamic cycles, laws and kinetics",
  "objectives": [
    "Use first- and second-law balances for a heat-driven composite refrigerator."
  ],
  "prerequisites": [
    "Reversible engine efficiency and refrigerator performance."
  ],
  "concepts": [
    "engines-refrigeration-and-property-diagrams",
    "thermodynamic-laws-and-kinetic-limits"
  ],
  "labs": [
    "refrigerator-heat-pump",
    "engine-irreversibility-budget"
  ],
  "checks": {
    "bound": [
      {
        "id": "maximum-cooling",
        "label": "Maximum cold-reservoir heat extraction (J) · Absolute tolerance 1",
        "target": 2500,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "Multiply the maximum engine work by the reversible refrigerator COP."
      },
      {
        "id": "reversible-rejection",
        "label": "Total middle-reservoir rejection at the reversible limit (J) · Absolute tolerance 1",
        "target": 3500,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "Add both external heat inputs because the composite has zero external work."
      }
    ],
    "actual": [
      {
        "id": "internal-work",
        "label": "Internal work transferred from engine to refrigerator (J) · Absolute tolerance 0.5",
        "target": 400,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Multiply the engine efficiency by its heat input."
      },
      {
        "id": "cooling-duty",
        "label": "Actual heat extracted from the cold reservoir (J) · Absolute tolerance 1",
        "target": 1200,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "Multiply the refrigerator COP by internal work."
      },
      {
        "id": "total-rejection",
        "label": "Actual total middle-reservoir heat rejection (J) · Absolute tolerance 1",
        "target": 2200,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "Sum both device rejections to the same reservoir."
      },
      {
        "id": "engine-generation",
        "label": "Engine entropy generation (J/K) · Absolute tolerance 0.002",
        "target": 0.333333333,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use the engine's two reservoirs and its own rejection."
      },
      {
        "id": "refrigerator-generation",
        "label": "Refrigerator entropy generation (J/K) · Absolute tolerance 0.002",
        "target": 0.533333333,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use cold extraction and the refrigerator's rejection."
      },
      {
        "id": "total-generation",
        "label": "Composite entropy generation (J/K) · Absolute tolerance 0.002",
        "target": 0.866666667,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Sum the component generations or use all three external heats."
      }
    ]
  }
}
---

An engine takes $Q_H=1000\,\mathrm J$ from $T_H=600\,\mathrm K$ and rejects to $T_M=300\,\mathrm K$. Its entire output drives a refrigerator that absorbs $Q_C$ at $T_C=250\,\mathrm K$ and rejects to the same $T_M$. Both devices operate cyclically. Net external work is zero. The heat and work symbols below represent positive magnitudes.

## [bound] Bound the cooling duty two ways

Use the reversible limits on component performance to bound $Q_C/Q_H$. Derive the same bound from the composite entropy balance and find the rejection at that limit.

### Hint: Cancel the internal work

The engine output equals refrigerator work input. For the composite, only the three external heat transfers enter.

### Solution

The available work is at most $Q_H(1-T_M/T_H)=500\,\mathrm J$. The refrigerator can extract at most $WT_C/(T_M-T_C)=5W$. Therefore $Q_C/Q_H\le2.5$. The composite rejects $Q_M=Q_H+Q_C$, and

$$
S_{\rm gen}=\frac{Q_H+Q_C}{T_M}-\frac{Q_H}{T_H}-\frac{Q_C}{T_C}\ge0.
$$

Rearrangement gives $Q_C/Q_H\le(1-T_M/T_H)T_C/(T_M-T_C)$, the same bound. At equality, $Q_C=2500\,\mathrm J$ and $Q_M=3500\,\mathrm J$.

## [actual] Evaluate actual components

Suppose the engine efficiency is 0.4 and the refrigerator COP is 3. Find internal work, cooling, total rejection, and entropy generation of each device and the composite.

### Hint: Split the shared sink load

The middle reservoir receives both the engine rejection and the refrigerator rejection.

### Solution

The engine outputs $400\,\mathrm J$ and rejects $600\,\mathrm J$. The refrigerator takes the $400\,\mathrm J$ and extracts $1200\,\mathrm J$, so it rejects $1600\,\mathrm J$. Thus $Q_M=2200\,\mathrm J$.

The engine generates $600/300-1000/600=1/3\,\mathrm{J/K}$ and the refrigerator generates $1600/300-1200/250=8/15\,\mathrm{J/K}$. Their sum is $13/15\,\mathrm{J/K}$, consistent with the composite balance. Internal work has no entropy transfer.

## [interpret] Account for the other effects

Why does the device not violate the Clausius statement even though external work is zero?

### Hint: Inspect the three heat flows

Ask whether transfer from the cold reservoir to the middle reservoir is the sole effect.

### Solution

Cooling is accompanied by heat flowing from the high-temperature source to the middle-temperature sink. The composite does not simply transfer heat from a colder body to a hotter one as its sole effect. This is an idealized coupling of devices; the linked labs demonstrate separate components, rather than a composite working-fluid model.
