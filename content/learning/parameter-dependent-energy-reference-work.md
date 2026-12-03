---
{
  "title": "When the zero of energy changes the work",
  "description": "Compare shifted binary spectra and account for the generalized force and physical work.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Work, heat and thermodynamic processes",
  "objectives": [
    "Distinguish a constant offset from a control-dependent Hamiltonian term."
  ],
  "prerequisites": [
    "Canonical weights, free energy, and reversible isothermal work."
  ],
  "concepts": [
    "microscopic-energy-transfer",
    "reversibility-and-entropy-balances"
  ],
  "labs": [
    "energy-level-and-population-controls"
  ],
  "checks": {
    "transfers": [
      {
        "id": "a-work",
        "label": "Signed work into A divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.264674336,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the change of the unshifted Helmholtz free energy."
      },
      {
        "id": "a-energy-change",
        "label": "A internal-energy change divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": -0.126663802,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the gap times the occupation at the two endpoints."
      },
      {
        "id": "b-work",
        "label": "Signed work into B divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": -0.735325664,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include the change of the common shift in the free energy."
      },
      {
        "id": "b-energy-change",
        "label": "B internal-energy change divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": -1.126663802,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include the change of the common shift in the mean energy."
      },
      {
        "id": "common-heat",
        "label": "Signed heat into either system divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": -0.391338138,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The common shift cancels in the difference between internal-energy change and work."
      }
    ]
  }
}
---

Compare two reduced spectra A with $(0,e)$ and B with $(-e/2,e/2)$ along reversible isothermal changes from $e=1$ to $e=3$ at $t=1$. Here $e=\epsilon/E_*$, $t=k_BT/E_*$, and $E_*>0$ is fixed. Use $u=U/E_*$, $f=F/E_*$ and $s=S/k_B$. Heat and work are positive into the system.

## [weights] Compare the statistical descriptions

Show how the normalized weights, entropy, mean energy and free energy are related at each fixed $e$.

### Hint: Factor a common change out of the partition sum

B subtracts $e/2$ from each reduced energy in A. At fixed $e$, its effect on the probabilities cancels in normalization.

### Solution

At $t=1$, $z_B=exp(e/2)z_A$. Thus the individual weights after normalization coincide, as do the occupations $x=[1+exp(e)]^{-1}$ and the Gibbs entropy $s$. The shifted energies give $u_B=u_A-e/2$ and $f_B=f_A-e/2$.

## [transfers] Compute signed transfers

Find $\Delta u$, $q=Q/E_*$ and $w=W/E_*$ for both spectra.

### Hint: Use the reversible isothermal identity

At this temperature, $w=\Delta f$ and $q=\Delta s$. For A, $f=-\ln(1+\exp(-e))$.

### Solution

The endpoint populations are $x_1\approx0.268941421$ and $x_2\approx0.047425873$. For A, $\Delta u=3x_2-x_1\approx-0.126663802$ and $w=\Delta f\approx0.264674336$. Thus $q=\Delta u-w\approx-0.391338138$, also equal to $\Delta s$. B's shift changes by $-1$. It gives $\Delta u\approx-1.126663802$ and $w\approx-0.735325664$, with exactly the same heat as A.

## [accounting] Relate physical work to the chosen Hamiltonian

For a state-independent dimensional shift $c(\epsilon)$, derive the transformations of $F$ and the generalized force $Y=-\langle\partial E/\partial\epsilon\rangle$. Explain when an offset is irrelevant to work and how to account for a change of convention for one apparatus.

### Hint: Differentiate the shift along the work coordinate

A factor that cancels from the normalized distribution can still have a parameter derivative.

### Solution

$F_{\rm new}=F+c$, $U_{\rm new}=U+c$, $S_{\rm new}=S$, and $Y_{\rm new}=Y-dc/d\epsilon$. Parameter work into the system changes by $dc$, while heat is unchanged. Here $\epsilon$ is an energy control, so $Y$ has units of energy per energy and is dimensionless. With reduced control $e$ the reduced force $-\langle\partial(E/E_*)/\partial e\rangle$ has the same numerical value, and reduced work is minus that force times $de$.

A constant reference offset independent of the control contributes no work. A parameter-dependent physical Hamiltonian term contributes to the force. If the shift is only a reassignment of energy between the unit and its controller, transform the external store consistently; changing just the subsystem's expression midway loses that accounting. The linked lab provides an analogous shifted binary spectrum.
