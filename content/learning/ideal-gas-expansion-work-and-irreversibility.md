---
{
  "title": "Three ways to expand an ideal gas",
  "description": "Compare reversible, constant-external-pressure, and free expansions between the same endpoints.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Work, heat and thermodynamic processes",
  "objectives": [
    "Use external pressure for actual boundary work and calculate lost total work relative to a specified reversible path."
  ],
  "prerequisites": [
    "Ideal-gas equation of state, first law, and entropy balance."
  ],
  "concepts": [
    "ideal-gas",
    "isothermal-work",
    "equilibrium-relations-and-process-paths"
  ],
  "labs": [
    "isotherm"
  ],
  "checks": {
    "entropy": [
      {
        "id": "entropy-change",
        "label": "Common gas entropy change (J/K) · Absolute tolerance 0.002",
        "target": 5.763146322,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Integrate the ideal-gas entropy derivative at fixed temperature."
      }
    ],
    "work": [
      {
        "id": "work-a",
        "label": "Signed reversible work into the gas (J) · Absolute tolerance 0.5",
        "target": -1728.943896,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Integrate the equilibrium pressure on the reversible reference path and use the expansion sign."
      },
      {
        "id": "work-b",
        "label": "Signed constant-external-pressure work into the gas (J) · Absolute tolerance 0.5",
        "target": -1247.169393,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Use the specified external pressure times the SI volume change with the expansion sign."
      },
      {
        "id": "work-c",
        "label": "Signed work into the gas in free expansion (J) · Absolute tolerance 0.01",
        "target": 0,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "The gas expands into vacuum and the outer boundary is rigid."
      },
      {
        "id": "generation-b",
        "label": "Entropy generated for constant-external-pressure expansion (J/K) · Absolute tolerance 0.002",
        "target": 1.605915013,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Subtract the entropy transferred into the gas from the endpoint entropy change."
      },
      {
        "id": "generation-c",
        "label": "Entropy generated for free expansion (J/K) · Absolute tolerance 0.002",
        "target": 5.763146322,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "There is no entropy transfer by heat at the insulated boundary."
      }
    ],
    "loss": [
      {
        "id": "lost-work-b",
        "label": "Total work output lost in B relative to A (J) · Absolute tolerance 0.5",
        "target": 481.774504,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Subtract the signed reversible work into the gas from the signed actual work into it."
      }
    ]
  }
}
---

One mole of ideal gas initially at $300\,\mathrm K$ and $10\,\mathrm L$ expands to $20\,\mathrm L$ and finally equilibrates at $300\,\mathrm K$. Assume $U=U(T)$, $R=8.314462618\,\mathrm{J/(mol\cdot K)}$, and negligible endpoint macroscopic energy changes. Work and heat are positive into the gas. Compare:

- **A** reversible isothermal expansion in a $300\,\mathrm K$ bath.
- **B** irreversible expansion in the same bath against constant $P_{\rm ext}=nRT/V_2$, with no other work or stored piston energy at the endpoints.
- **C** free expansion into vacuum inside an insulated rigid container.

## [entropy] Determine the common state change

Use the Maxwell relation or a reversible path to derive $\Delta S$ for these endpoints.

### Hint: Differentiate the equilibrium pressure at fixed volume

Use $(\partial S/\partial V)_T=(\partial P/\partial T)_V$ along a reversible reference.

### Solution

$P=nRT/V$ gives $(\partial S/\partial V)_T=nR/V$. Since entropy is a state function, its change for each process is $nR\ln(V_2/V_1)=nR\ln2\approx5.763146322\,\mathrm{J/K}$.

## [work] Compare signed transfers and entropy generation

Calculate $W$, $Q$, and $S_{\rm gen}$ for the three paths. Explain when the equilibrium gas pressure can be used in a boundary-work integral.

### Hint: Separate equilibrium from the imposed pressure

Use equilibrium pressure along A. In B convert liters to cubic meters and use the stated external pressure. In C there is no resisting external pressure at the freely expanding surface and no moving outer boundary.

### Solution

Since both endpoints have the same temperature and $U=U(T)$, $\Delta U=0$ and $Q=-W$. In A, the external pressure matches the gas pressure in the reversible limit and $W=-nRT\ln2$. In B, $P_{\rm ext}=124716.93927\,\mathrm{Pa}$ and $W=-P_{\rm ext}(0.020-0.010)\,\mathrm{m^3}$. The equilibrium gas pressure generally does not describe the intermediate irreversible process. In C no mechanical work crosses the insulated rigid outer boundary.

| Path | $W$ (J) | $Q$ (J) | $S_{\rm gen}$ (J/K) |
| --- | ---: | ---: | ---: |
| A | −1728.943896 | +1728.943896 | 0 |
| B | −1247.169393 | +1247.169393 | 1.605915013 |
| C | 0 | 0 | 5.763146322 |

For A and B use $S_{\rm gen}=\Delta S-Q/(300\,\mathrm K)$, including the bath in the total entropy balance. For C there is no entropy transfer and the generation is $\Delta S$.

## [loss] Compare with reversible work output

Derive the lost-work identity relative to the specified reversible path at $T_R=300\,\mathrm K$ and evaluate it for B and C.

### Hint: Eliminate heat from the two balances

For C the heat term is zero, so the same reference temperature can be used for the comparison.

### Solution

Combining the balances gives $W=\Delta U-T_R\Delta S+T_R S_{\rm gen}$. The common endpoints give $\Delta F=\Delta U-T_R\Delta S=-1728.943896\,\mathrm J$ and $W_{\rm rev}=\Delta F$. The reduction in total work output is $(-W_{\rm rev})-(-W)=W-W_{\rm rev}=T_R S_{\rm gen}$. It is approximately $481.774504\,\mathrm J$ for B and $1728.943896\,\mathrm J$ for C. These values compare total work for the specified reference path; they do not calculate nonexpansion useful work in a fixed-pressure environment. The linked isotherm illustrates the reversible path only.
