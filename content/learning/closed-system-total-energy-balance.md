---
{
  "title": "Where did the energy go?",
  "description": "Track internal, translational, and gravitational energy in a closed-system first-law balance.",
  "format": "problem",
  "level": "foundational",
  "audience": "undergraduate",
  "topic": "Work, heat and thermodynamic processes",
  "objectives": [
    "Separate internal energy from macroscopic kinetic and potential energy in the first law."
  ],
  "prerequisites": [
    "Kinetic and gravitational potential energy."
  ],
  "concepts": [
    "microscopic-energy-transfer"
  ],
  "checks": {
    "balance": [
      {
        "id": "kinetic-change",
        "label": "Change in macroscopic kinetic energy (J) · Absolute tolerance 0.05",
        "target": 40,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Use the difference of the squared speeds."
      },
      {
        "id": "potential-change",
        "label": "Change in gravitational potential energy (J) · Absolute tolerance 0.05",
        "target": 58.86,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Use the mass, gravity, and the increase in elevation."
      },
      {
        "id": "internal-change",
        "label": "Change in internal energy (J) · Absolute tolerance 0.05",
        "target": 281.14,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Subtract both macroscopic energy changes from signed heat plus work."
      },
      {
        "id": "omission-error",
        "label": "Overestimate of the internal-energy change if both macroscopic changes are omitted (J) · Absolute tolerance 0.05",
        "target": 98.86,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Compare the energy bookkeeping with and without kinetic and potential terms."
      }
    ],
    "return": [
      {
        "id": "return-sum",
        "label": "Signed return heat plus work into the body (J) · Absolute tolerance 0.05",
        "target": -380,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "The return reverses the change in total energy."
      }
    ]
  }
}
---

A closed $2.00\,\mathrm{kg}$ body absorbs $500\,\mathrm{J}$ of heat and delivers $120\,\mathrm{J}$ of work to an external device. Its center-of-mass speed rises from $3$ to $7\,\mathrm{m/s}$ and elevation from $1$ to $4\,\mathrm{m}$ in uniform gravity $g=9.81\,\mathrm{m/s^2}$. Include gravitational potential energy in the energy of the body. The reported device work excludes gravity, and no other external transfers occur. Use heat and work positive into the body.

## [balance] Account for the full energy change

Calculate $\Delta E_{\rm kin}$, $\Delta E_{\rm pot}$ and $\Delta U$. Quantify the error in $\Delta U$ if motion and elevation are neglected.

### Hint: Write the total-energy balance first

Use $E_{\rm total}=U+mv^2/2+mgz$. Treat work delivered to the device as negative.

### Solution

$\Delta E_{\rm kin}=2(7^2-3^2)/2=40\,\mathrm{J}$ and $\Delta E_{\rm pot}=2(9.81)(4-1)=58.86\,\mathrm{J}$. The total change is $Q+W=500-120=380\,\mathrm{J}$. Thus $\Delta U=380-40-58.86=281.14\,\mathrm{J}$. Omitting both macroscopic terms would overestimate it by $98.86\,\mathrm{J}$. Gravity has already entered the potential energy term, so no separate gravitational work is added.

## [return] Interpret the return process

The body later returns to its original thermodynamic state, speed and elevation. Find the return value of $Q+W$. Can the two transfers be separated or a temperature change inferred from $\Delta U$ alone?

### Hint: Reverse the total energy change

A fixed pair of endpoints fixes the change in total energy but does not specify the path.

### Solution

The sum of the return heat and work is $-380\,\mathrm{J}$, the negative of the outward total-energy change. No separate values of $Q$ or $W$ follow from the endpoints. A measured $\Delta U$ can reflect either kind of transfer and redistribution among energy terms. A temperature change requires constitutive information and any other relevant state constraints.
