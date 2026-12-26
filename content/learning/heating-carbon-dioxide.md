---
{
  "title": "Heating carbon dioxide with molecular data",
  "description": "Predict the heat needed for a carbon dioxide stream from four vibrational modes and judge a constant heat-capacity estimate.",
  "format": "problem",
  "level": "intermediate",
  "audience": "undergraduate",
  "topic": "Gases and molecular states",
  "objectives": [
    "Calculate an enthalpy change from vibrational frequencies.",
    "Evaluate the error of a constant heat capacity."
  ],
  "prerequisites": [
    "Vibrational heat capacity, enthalpy, and rate calculations."
  ],
  "concepts": [
    "ideal-gas-heat-capacity"
  ],
  "labs": [
    "molecular-heat-capacity"
  ],
  "checks": {
    "cp": [
      {
        "id": "inlet-cp",
        "label": "Molar heat capacity at constant pressure at 298.15 K (J/(mol K)) · Absolute tolerance 0.05",
        "target": 37.15,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Count the bending mode twice."
      }
    ],
    "enthalpy": [
      {
        "id": "delta",
        "label": "Molar enthalpy change (kJ/mol) · Absolute tolerance 0.05",
        "target": 33.38,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Subtract the vibrational energies at the two temperatures and add the constant part."
      },
      {
        "id": "rate",
        "label": "Heating rate (kW) · Absolute tolerance 0.15",
        "target": 66.75,
        "abs_tol": 0.15,
        "rel_tol": 0,
        "feedback": "One kilowatt is one kilojoule per second."
      }
    ],
    "error": [
      {
        "id": "percent",
        "label": "Error of the constant heat-capacity estimate (percent, negative if low) · Absolute tolerance 0.3",
        "target": -21.9,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "Compare the estimate with the molecular result."
      }
    ]
  }
}
---

A stream of $2.00\,\mathrm{mol/s}$ of carbon dioxide at low pressure is heated from $298.15$ to $1000\,\mathrm K$ at constant pressure. The molecule is linear. Its vibrational temperatures are $\theta_v=960\,\mathrm K$ (twice), $1918\,\mathrm K$, and $3380\,\mathrm K$. Use $R=8.31446\,\mathrm{J/(mol\,K)}$. For steady flow with no shaft work and negligible changes in kinetic and potential energy, the heating rate equals the molar flow rate times $\Delta H$.

## [cp] Predict the inlet heat capacity

Calculate $C_P$ at $298.15\,\mathrm K$. Which mode contributes most, and why?

### Hint: Start with the frozen molecule

Without vibration a linear molecule has $C_P=\tfrac72R$. Then add each mode.

### Solution

The two bending modes contribute $0.450R$ each. The mode at $1918\,\mathrm K$ contributes $0.067R$ and the one at $3380\,\mathrm K$ only $0.0015R$. The sum is $C_P=(3.5+0.968)R=37.15\,\mathrm{J/(mol\,K)}$. The bending modes dominate because their energy step is the smallest compared with $k_BT$, and because there are two of them.

## [enthalpy] Calculate the heating rate

Find $\Delta H$ per mole and the heating rate.

### Hint: Integrate each contribution exactly

The energy of a mode is $R\theta_v/(e^{\theta_v/T}-1)$ per mole, so no numerical integration is needed.

### Solution

The constant part gives $\tfrac72R(701.85\,\mathrm K)=20.42\,\mathrm{kJ/mol}$. The vibrational energy rises from $0.69$ to $13.64\,\mathrm{kJ/mol}$, which adds $12.95\,\mathrm{kJ/mol}$. The total is $\Delta H=33.38\,\mathrm{kJ/mol}$, compared with $33.397\,\mathrm{kJ/mol}$ in the JANAF tables. The heating rate is $(2.00)(33.38)=66.8\,\mathrm{kW}$.

## [error] Test a constant heat capacity

Estimate the heat with $C_P$ fixed at its inlet value. Find the percentage error. Would the same shortcut be as poor for nitrogen or argon?

### Hint: Ask which modes open

The shortcut fails when new modes open between the two temperatures.

### Solution

The estimate is $(37.15)(701.85)=26.07\,\mathrm{kJ/mol}$, which is $21.9$ percent low. Over this range the bending modes open almost completely and the other modes open partly. For nitrogen the error is about five percent because its single stiff mode has barely opened by $1000\,\mathrm K$. For argon there is no error, since it has no internal modes to open.
