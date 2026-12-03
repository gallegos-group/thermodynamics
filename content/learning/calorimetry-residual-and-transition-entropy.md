---
{
  "title": "Measuring absolute entropy",
  "description": "Combine heat capacity, a latent entropy jump, and two stipulated ground-state references.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamic cycles, laws and kinetics",
  "objectives": [
    "Separate calorimetric entropy increments from an absolute entropy reference."
  ],
  "prerequisites": [
    "Constant-pressure heat capacity and reversible entropy changes."
  ],
  "concepts": [
    "third-law-and-absolute-entropy"
  ],
  "checks": {
    "increments": [
      {
        "id": "low-increment",
        "label": "Low-phase molar entropy increment (J mol⁻¹ K⁻¹) · Absolute tolerance 0.005",
        "target": 6.666666667,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Integrate the low-phase heat capacity divided by temperature."
      },
      {
        "id": "transition-increment",
        "label": "Molar entropy jump at the equilibrium transition (J mol⁻¹ K⁻¹) · Absolute tolerance 0.005",
        "target": 10,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Divide the molar latent enthalpy by the transition temperature."
      },
      {
        "id": "high-increment",
        "label": "High-phase molar entropy increment (J mol⁻¹ K⁻¹) · Absolute tolerance 0.005",
        "target": 13.862943611,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Use the logarithmic integral of constant heat capacity divided by temperature."
      }
    ],
    "references": [
      {
        "id": "unique-total",
        "label": "Molar entropy at 20 K for a unique ground state (J mol⁻¹ K⁻¹) · Absolute tolerance 0.01",
        "target": 30.529610278,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Add the two single-phase integrals and the latent entropy jump."
      },
      {
        "id": "residual",
        "label": "Equilibrium residual molar entropy for the stipulated ground manifold (J mol⁻¹ K⁻¹) · Absolute tolerance 0.005",
        "target": 5.763146322,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Convert the logarithmic degeneracy per molecule to molar entropy."
      },
      {
        "id": "degenerate-total",
        "label": "Molar entropy at 20 K with the stipulated residual term (J mol⁻¹ K⁻¹) · Absolute tolerance 0.01",
        "target": 36.292756599,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Add the residual term to the same heating increments."
      }
    ]
  }
}
---

A hypothetical one-mole material follows an equilibrium constant-pressure heating path from zero to $20\,\mathrm K$. For $0<T<10\,\mathrm K$, $C_{P,m}=AT^3$ with $A=0.020\,\mathrm{J\,mol^{-1}\,K^{-4}}$. There is a reversible first-order transition at $10\,\mathrm K$ with latent enthalpy $100\,\mathrm{J/mol}$. For $10<T\le20\,\mathrm K$, $C_{P,m}=20\,\mathrm{J\,mol^{-1}\,K^{-1}}$.

Compare two stipulated models with these same heating increments: one has a unique ground state under the third-law reference conditions. The other has $2^N$ equally weighted ground configurations for $N$ molecules. Use $R=8.314462618\,\mathrm{J\,mol^{-1}\,K^{-1}}$.

## [increments] Calculate the calorimetric increments

Derive and evaluate the contributions from each phase and the transition. How large is the error if the transition is omitted?

### Hint: Separate the single-phase integrals from the jump

At equilibrium coexistence the latent entropy is $\Delta H_{\rm tr}/T_{\rm tr}$.

### Solution

The low-phase integral of $AT^2$ gives $A(10\,\mathrm K)^3/3=6.666666667\,\mathrm{J\,mol^{-1}\,K^{-1}}$. The transition adds $100/10=10\,\mathrm{J\,mol^{-1}\,K^{-1}}$. The high-phase term is $20\ln(20/10)\approx13.862943611\,\mathrm{J\,mol^{-1}\,K^{-1}}$. Their sum is $30.529610278\,\mathrm{J\,mol^{-1}\,K^{-1}}$ to the shown precision. Leaving out the latent jump underestimates the total by $10\,\mathrm{J\,mol^{-1}\,K^{-1}}$. The single-phase integrals do not count that jump.

## [references] Compare absolute entropy in the two models

Calculate $S_m(0)$ and $S_m(20\,\mathrm K)$ for both models. Explain what calorimetry alone determines and why history-dependent freezing is not automatically an equilibrium residual entropy.

### Hint: Convert the ground-state count to a molar value

Use $k_B\ln(2^N)$ before converting the result per molecule to per mole.

### Solution

The unique-ground-state model has $S_m(0)=0$ and $S_m(20\,\mathrm K)\approx30.529610278\,\mathrm{J\,mol^{-1}\,K^{-1}}$. The stipulated manifold gives $S_m(0)=R\ln2\approx5.763146322\,\mathrm{J\,mol^{-1}\,K^{-1}}$ and a total of $36.292756599\,\mathrm{J\,mol^{-1}\,K^{-1}}$. Heating increments determine an entropy difference; the zero-temperature equilibrium model supplies the reference. These are two hypothetical models, not independent choices of offset for one material. A frozen population can depend on preparation and need not sample an equilibrium ground ensemble.

## [limit] Test a different low-temperature hypothesis

Would a strictly positive constant $C_{P,m}$ extending to zero temperature permit finite limiting entropy?

### Hint: Inspect the lower end of the integral

Ask whether dividing a positive constant by $T$ is integrable at zero.

### Solution

The integral diverges logarithmically as its lower limit approaches zero, which conflicts with finite limiting entropy under the stated regular branch assumptions. This result alone does not prove pointwise convergence of an arbitrary integrable heat capacity or the unattainability of zero temperature.
