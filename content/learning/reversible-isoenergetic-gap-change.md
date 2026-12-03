---
{
  "title": "Changing temperature without changing internal energy",
  "description": "Calculate heat, work and entropy along a constant-energy path and compare an isolated process.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Work, heat and thermodynamic processes",
  "objectives": [
    "Distinguish isoenergetic, isothermal, isentropic and adiabatic processes."
  ],
  "prerequisites": [
    "Binary canonical populations and reversible heat integrals."
  ],
  "concepts": [
    "equilibrium-relations-and-process-paths"
  ],
  "labs": [
    "two-state-process-paths"
  ],
  "checks": {
    "path": [
      {
        "id": "final-x",
        "label": "Final excited-state probability on the isoenergetic path (decimal) · Absolute tolerance 0.001",
        "target": 0.2,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Divide the fixed reduced energy by the final gap."
      },
      {
        "id": "initial-t",
        "label": "Initial temperature in units of the reference energy divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.002",
        "target": 2.466303462,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use the initial occupation and gap to infer the equilibrium temperature."
      },
      {
        "id": "final-t",
        "label": "Final isoenergetic temperature in reduced units (dimensionless) · Absolute tolerance 0.002",
        "target": 1.442695041,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use the final occupation on the isoenergetic path."
      }
    ],
    "transfers": [
      {
        "id": "path-work",
        "label": "Signed work into the unit on the isoenergetic path divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.277258872,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Integrate occupation against the increasing gap."
      },
      {
        "id": "path-heat",
        "label": "Signed heat into the unit on the isoenergetic path divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": -0.277258872,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The heat must offset the work at fixed internal energy."
      },
      {
        "id": "entropy-change",
        "label": "Isoenergetic entropy change divided by the Boltzmann constant (dimensionless) · Absolute tolerance 0.001",
        "target": -0.172609243,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Subtract the initial binary entropy from the final one."
      }
    ],
    "isolated": [
      {
        "id": "isolated-work",
        "label": "Signed isolated work into the unit divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.4,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the frozen initial population throughout the gap change."
      }
    ]
  }
}
---

A binary unit has initial reduced gap $e=\epsilon/E_*=1$ and excited fraction $x=0.4$. Increase the gap reversibly to $e=2$ while holding $u=U/E_*=0.4$. Take heat and work positive into the unit and use $t=k_BT/E_*$ and $s=S/k_B$.

## [path] Determine the equilibrium path

Find $x(e)$ and $t(e)$ and give both endpoint temperatures.

### Hint: Solve the product constraint

Use $u=ex$ and the canonical occupation relation at each point.

### Solution

$x=u/e$ decreases from $0.4$ to $0.2$. The path temperature is $t=e/\ln[(e-u)/u]$. Thus $t_1=1/\ln(1.5)\approx2.466303462$, while $t_2=2/\ln4\approx1.442695041$.

## [transfers] Integrate heat, work, and entropy

Calculate the transfers and verify $\Delta s=\int\delta q/t$ for the reversible path.

### Hint: Use the matching temperature at each point

$\delta w=x\,de$ and $\delta q=e\,dx$. Dividing the latter by $t$ gives the derivative of binary entropy times $dx$.

### Solution

$w=\int_1^2 (0.4/e)\,de=0.4\ln2\approx0.277258872$, and $q=-w$ because $\Delta u=0$. With $h(x)$ the binary entropy, $h'(x)=\ln[(1-x)/x]=e/t$. Therefore

$$
\int\frac{\delta q}{t}=\int_{0.4}^{0.2}h'(x)\,dx=h(0.2)-h(0.4)\approx-0.172609243.
$$

A succession of matching temperatures yields zero combined entropy generation for this reversible transfer. Dividing the entire heat by either endpoint temperature would give a different number.

## [isolated] Compare an isolated gap change

Change the same gap values with frozen populations and no heat exchange instead. Find the final occupation, energy change, temperature, and transfers. What does this say about constant internal energy?

### Hint: Keep the probability fixed in the comparison process

Only the gap changes the mean energy during the isolated process.

### Solution

The population stays at $0.4$, so $t_2=2t_1$ when assigned the corresponding positive-temperature equilibrium description at the new gap. Here $q=0$, $w=\Delta u=0.4$ and $\Delta s=0$. The two paths reach different final states. The isoenergetic constraint fixes the sum of heat and work, and it does not require either one to vanish or temperature to stay constant.
