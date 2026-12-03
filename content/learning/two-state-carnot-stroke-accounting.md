---
{
  "title": "A microscopic Carnot cycle, stroke by stroke",
  "description": "Account for signed stroke work and connect two reversible cycle areas to the same net output.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamic cycles, laws and kinetics",
  "objectives": [
    "Connect the microscopic Carnot stroke balances to reduced temperature–entropy and population–gap areas."
  ],
  "prerequisites": [
    "Binary equilibrium entropy and reversible isothermal and adiabatic paths."
  ],
  "concepts": [
    "engines-refrigeration-and-property-diagrams",
    "equilibrium-relations-and-process-paths"
  ],
  "labs": [
    "two-state-carnot-cycle",
    "coordinated-property-diagrams"
  ],
  "checks": {
    "states": [
      {
        "id": "gap-a",
        "label": "Reduced gap at A (dimensionless) · Absolute tolerance 0.002",
        "target": 6.591673732,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use the hot temperature and the lower excited fraction."
      },
      {
        "id": "gap-b",
        "label": "Reduced gap at B (dimensionless) · Absolute tolerance 0.002",
        "target": 2.541893581,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use the hot temperature and the upper excited fraction."
      },
      {
        "id": "gap-c",
        "label": "Reduced gap at C (dimensionless) · Absolute tolerance 0.002",
        "target": 1.270946791,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "B and C have the same occupation but different temperatures."
      },
      {
        "id": "gap-d",
        "label": "Reduced gap at D (dimensionless) · Absolute tolerance 0.002",
        "target": 3.295836866,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use the cold temperature and the lower occupied fraction."
      }
    ],
    "strokes": [
      {
        "id": "entropy-swing",
        "label": "Hot-isotherm entropy change divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.285781329,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Subtract the binary entropy at the initial hot occupation from its final value."
      },
      {
        "id": "work-ab",
        "label": "Signed work into the unit on A to B divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": -0.753943285,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract reversible isothermal heat from the change in mean energy."
      },
      {
        "id": "work-bc",
        "label": "Signed work into the unit on B to C divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": -0.381284037,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The adiabatic stroke has no heat and its energy decreases."
      },
      {
        "id": "work-cd",
        "label": "Signed work into the unit on C to D divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.376971642,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the signed cold heat in the first-law balance."
      },
      {
        "id": "work-da",
        "label": "Signed work into the unit on D to A divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.329583687,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The gap increases at fixed population and zero heat."
      }
    ],
    "areas": [
      {
        "id": "net-output",
        "label": "Total output work divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.428671993,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use net signed heat into the cyclic system or the directed area."
      },
      {
        "id": "efficiency",
        "label": "Thermal efficiency (decimal) · Absolute tolerance 0.002",
        "target": 0.5,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Divide output work by heat absorbed on the hot isotherm."
      }
    ]
  }
}
---

One binary unit performs a reversible Carnot cycle with reduced temperatures $t_H=3$, $t_C=1.5$ and populations $x_a=0.1$, $x_b=0.3$. Its states A, B, C, D have $(x,t)=(x_a,t_H),(x_b,t_H),(x_b,t_C),(x_a,t_C)$. Use $e=\epsilon/E_*$, $u=U/E_*$, $q=Q/E_*$, $w=W/E_*$, and $s=S/k_B$, with heat and work positive into the unit.

## [states] Locate the four states

Find the gap and mean energy at each state.

### Hint: Invert the canonical occupation

Use $e=t\ln[(1-x)/x]$ and $u=ex$.

### Solution

| State | Reduced gap $e$ | Reduced energy $u$ |
| --- | ---: | ---: |
| A | 6.591673732 | 0.659167373 |
| B | 2.541893581 | 0.762568074 |
| C | 1.270946791 | 0.381284037 |
| D | 3.295836866 | 0.329583687 |

## [strokes] Account for each stroke

Calculate signed heat and work on A to B, B to C, C to D, and D to A.

### Hint: Match the entropy change to the contact temperature

On each reversible isotherm $q=t\,\Delta h$, where $h(x)=-x\ln x-(1-x)\ln(1-x)$. On each adiabat $q=0$.

### Solution

The hot isotherm increases reduced entropy by $h(0.3)-h(0.1)\approx0.285781329$. The cold isotherm removes the same entropy. Work follows from $w=\Delta u-q$.

| Stroke | Signed $q$ | Signed $w$ into the unit |
| --- | ---: | ---: |
| A → B | 0.857343986 | −0.753943285 |
| B → C | 0 | −0.381284037 |
| C → D | −0.428671993 | 0.376971642 |
| D → A | 0 | 0.329583687 |

Summing gives $\sum q\approx0.428671993$, $\sum w\approx-0.428671993$, and $\sum\Delta u=0$.

## [areas] Compare two cycle areas and the Otto boundary

Find the same output work from $\oint e\,dx$ and the reduced temperature–entropy rectangle. Calculate the efficiency. Compare with a fully equilibrating Otto cycle at its zero-throughput efficiency boundary for the same reservoirs.

### Hint: Only the two isotherms contribute to the population integral

Use $h'(x)=\ln[(1-x)/x]$ on both, with opposite integration directions.

### Solution

$$
\oint e\,dx=(t_H-t_C)\int_{x_a}^{x_b}\ln[(1-x)/x]\,dx=(t_H-t_C)\Delta s
\approx0.428671993.
$$

This is the reduced temperature–entropy rectangle area. Since $\oint d(ex)=0$, it also equals $-\oint x\,de$ and the net output. The efficiency is $0.5$, with $s_{\rm gen}=-q_H/t_H-q_C/t_C=0$. At the Otto boundary $e_C/e_H=t_C/t_H$, the equilibrium targets coincide and both population swing and work vanish. The Carnot isotherms permit finite entropy transfer at matching temperatures while the gap changes. Their finite work output per cycle says nothing about a finite reversible power because no cycle duration has been established.
