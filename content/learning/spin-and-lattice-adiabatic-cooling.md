---
{
  "title": "Magnetic cooling with additional thermal degrees of freedom",
  "description": "Follow a composite equilibrium isentrope and compare work for shifted and Zeeman spectra.",
  "format": "problem",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Thermodynamic cycles, laws and kinetics",
  "objectives": [
    "Distinguish total entropy conservation from frozen spin populations and account for the Hamiltonian reference in work."
  ],
  "prerequisites": [
    "Binary canonical entropy, heat capacity, and implicit differentiation."
  ],
  "concepts": [
    "third-law-and-absolute-entropy",
    "equilibrium-relations-and-process-paths"
  ],
  "labs": [
    "adiabatic-demagnetization"
  ],
  "checks": {
    "slope": [
      {
        "id": "initial-entropy",
        "label": "Initial total entropy divided by the Boltzmann constant per magnetic unit (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.465333855,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Add spin and lattice entropy."
      },
      {
        "id": "initial-slope",
        "label": "Initial isentropic derivative of reduced temperature with respect to reduced gap (dimensionless) · Absolute tolerance 0.001",
        "target": 0.291659242,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Include both heat capacities in the denominator."
      }
    ],
    "endpoint": [
      {
        "id": "final-temperature",
        "label": "Final reduced temperature of the composite (dimensionless) · Absolute tolerance 0.0005",
        "target": 0.320887847,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Solve for the temperature giving the initial total entropy at the final gap."
      },
      {
        "id": "final-population",
        "label": "Final excited fraction (decimal) · Absolute tolerance 0.0005",
        "target": 0.17390842,
        "abs_tol": 0.0005,
        "rel_tol": 0,
        "feedback": "Use the final gap divided by the composite's final temperature."
      },
      {
        "id": "final-lattice-entropy",
        "label": "Final lattice entropy divided by the Boltzmann constant per magnetic unit (dimensionless) · Absolute tolerance 0.00005",
        "target": 0.00330415,
        "abs_tol": 0.00005,
        "rel_tol": 0,
        "feedback": "Evaluate alpha times the final temperature cubed divided by three."
      }
    ],
    "work": [
      {
        "id": "shifted-work",
        "label": "Signed work into the composite for shifted levels divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": -0.225656438,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the initial total reduced energy from the final value; the composite exchanges no external heat."
      },
      {
        "id": "zeeman-work",
        "label": "Signed work into the composite for Zeeman levels divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.524343562,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Add the endpoint difference of the common −e/2 shift."
      }
    ]
  }
}
---

An isolated composite has one binary magnetic unit with reduced levels $(0,e)$ and a weakly coupled lattice. They equilibrate internally at common $t=k_BT/E_*$. Per magnetic unit the lattice has reduced heat capacity $c_L=\alpha t^3$, $\alpha=0.3$, zero residual entropy and reduced energy $u_L=\alpha t^4/4$ with a fixed zero. Only the magnetic gap $e=\epsilon/E_*$ is externally controlled. It decreases reversibly from $(e,t)=(2,1)$ to $e=0.5$. Heat and work are positive into the composite.

## [slope] Derive the composite equilibrium isentrope

Find total entropy divided by $k_B$ and derive $dt/de$ at fixed total entropy. Evaluate both initially.

### Hint: Compose the spin entropy with the gap ratio

With $b=e/t$, $x=(1+\exp b)^{-1}$ and $h(x)=-x\ln x-(1-x)\ln(1-x)$, one has $dh/db=-b x(1-x)$. Find lattice entropy by integrating $c_L/t$.

### Solution

$s=h(x)+\alpha t^3/3$. At fixed $t$, $s_e=-b x(1-x)/t$; at fixed $e$, $s_t=(c_{\rm spin}+c_L)/t$ with $c_{\rm spin}=b^2x(1-x)$. Thus

$$
\left.\frac{dt}{de}\right|_s=\frac{b x(1-x)}{b^2x(1-x)+\alpha t^3}
=\frac{t}{e}\frac{c_{\rm spin}}{c_{\rm spin}+c_L}.
$$

The slope is positive and smaller than the spin-only slope $t/e$ for $e,t,\alpha>0$. Initially $x\approx0.119202922$, the spin entropy is $0.365333855$, lattice entropy is $0.1$, and total entropy is $0.465333855$. The initial slope is approximately $0.291659242$.

## [endpoint] Find the final temperature and occupations

Solve for the final composite temperature and magnetic occupation. Compare with the spin-only endpoint $t=0.25$ at unchanged $x$. Explain the entropy redistribution.

### Hint: Solve one monotone equation in temperature

Keep the composite entropy fixed and bracket the final root between 0.25 and 1. Its temperature derivative is positive.

### Solution

Solve $h(x(0.5/t))+\alpha t^3/3=s_0$. The root is $t_f\approx0.320887847$ with $x_f\approx0.173908420$. The final spin entropy is $0.462029705$ and lattice entropy $0.003304150$. The spin entropy increases and lattice entropy falls by the same amount. At the spin-only endpoint, unchanged $x$ would give unchanged spin entropy, but the lattice entropy would have fallen, violating the composite isentrope. Internal energy exchange lets the composite stay equilibrated, so the spin population changes.

## [work] Compare work for the two energy references

Find work into the isolated composite for the shifted levels $(0,e)$ and verify it by integrating $x\,de$. What is the work for the physical Zeeman levels $(-e/2,+e/2)$? Does this calculation establish physical attainment of zero temperature?

### Hint: Use the fixed energy zero of the lattice

For the shifted spectrum, $u=e x+\alpha t^4/4$. The spin gap work acts on $x$ while the lattice levels do not depend on it.

### Solution

The composite has $q=0$, so $w=u_f-u_i\approx-0.225656438$. Along the reversible isentrope $du=t\,ds+x\,de=x\,de$, and integrating from $2$ to $0.5$ gives the same reduced work. The Zeeman energies subtract $e/2$ from the total, changing the work by $-(e_f-e_i)/2=+0.75$. Thus $w_Z\approx+0.524343562$. Occupation, entropy and temperature agree, while external-field energy accounting must use the physical Hamiltonian consistently.

This model describes an equilibrium path without kinetics, leaks, residual interactions, or a low-field experimental limit. It cannot establish attainment of absolute zero. The linked demagnetization lab illustrates independent spins rather than the composite.
