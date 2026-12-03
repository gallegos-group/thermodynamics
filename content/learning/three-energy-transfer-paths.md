---
{
  "title": "Three paths between the same states",
  "description": "Compare heat and work along two rectangular paths and one straight path between common equilibrium states.",
  "format": "problem",
  "level": "foundational",
  "audience": "shared",
  "topic": "Work, heat and thermodynamic processes",
  "objectives": [
    "Distinguish state changes from process transfers by evaluating path integrals."
  ],
  "prerequisites": [
    "Binary occupation probabilities and single-variable integration."
  ],
  "concepts": [
    "microscopic-energy-transfer",
    "equilibrium-relations-and-process-paths"
  ],
  "labs": [
    "path-and-cycle-transfers"
  ],
  "checks": {
    "paths": [
      {
        "id": "delta-u",
        "label": "Internal-energy change divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 1.3,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the product of gap and occupation at each endpoint."
      },
      {
        "id": "a-heat",
        "label": "Signed heat into the unit along A divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.4,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Occupation changes at the initial gap on path A."
      },
      {
        "id": "a-work",
        "label": "Signed work into the unit along A divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.9,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The gap changes at the final occupation on path A."
      },
      {
        "id": "b-heat",
        "label": "Signed heat into the unit along B divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 1,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Occupation changes at the final gap on path B."
      },
      {
        "id": "b-work",
        "label": "Signed work into the unit along B divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.3,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "The gap changes at the initial occupation on path B."
      },
      {
        "id": "c-heat",
        "label": "Signed heat into the unit along C divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.7,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the average gap on the straight path."
      },
      {
        "id": "c-work",
        "label": "Signed work into the unit along C divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.6,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use the average occupation on the straight path."
      }
    ],
    "cycle": [
      {
        "id": "cycle-work",
        "label": "Net signed work into the unit for A forward and B backward divided by the reference energy (dimensionless) · Absolute tolerance 0.001",
        "target": 0.6,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Reverse the sign of B's work when closing the cycle."
      }
    ]
  }
}
---

A binary unit has reduced levels $(0,e)$, with $e=\epsilon/E_*$ and fixed $E_*>0$. The excited-state occupation is $x$. It moves from $(x,e)=(0.1,2)$ to $(0.3,5)$ with only parameter work and heat. Take both transfers as positive into the unit, and assume reversible thermal contacts matched to the unit wherever heat is exchanged.

- **A** changes $x$ at the initial gap and then changes $e$ at the final occupation.
- **B** changes $e$ at the initial occupation and then changes $x$ at the final gap.
- **C** follows the straight line in $(x,e)$.

## [paths] Compare the transfers

Find $\Delta u=\Delta U/E_*$, $q=Q/E_*$ and $w=W/E_*$ for all three paths.

### Hint: Differentiate the mean energy

Use $u=ex$. A population change at fixed gap transfers heat, and a level shift at fixed occupation transfers work.

### Hint: Parameterize C linearly

With a common parameter from zero to one, each varying coefficient can be averaged over its two endpoints.

### Solution

$\Delta u=5(0.3)-2(0.1)=1.3$. On A, $q=2(0.2)=0.4$ and $w=0.3(3)=0.9$. On B, $w=0.1(3)=0.3$ and $q=5(0.2)=1.0$. For C use $x=0.1+0.2r$, $e=2+3r$ with $0\le r\le1$. The integral of $x\,de$ is $\tfrac12(0.1+0.3)3=0.6$, and that of $e\,dx$ is $\tfrac12(2+5)0.2=0.7$. Each pair satisfies $\Delta u=q+w$.

## [cycle] Close the cycle and test exactness

Follow A forward and B backward. Find the net heat, work into the unit and work output. Then use cross derivatives in $(x,e)$ to establish which differentials describe state functions.

### Hint: Reverse the transfers on B

Think of closing the rectangle in the $(x,e)$ plane. For a differential $a\,dx+b\,de$, compare $\partial_e a$ with $\partial_x b$.

### Solution

$\Delta u=0$, $q=0.4-1.0=-0.6$ and $w=0.9-0.3=+0.6$, so the signed work output $-w$ is $-0.6$. The magnitude is the rectangle area $3(0.2)$. For $du=e\,dx+x\,de$ the cross derivatives are $(1,1)$, consistent with an exact differential. For $\delta q=e\,dx$ they are $(1,0)$, and for $\delta w=x\,de$ they are $(0,1)$. These process transfers are path dependent.

## [endpoints] Compare temperatures and entropies

Give the endpoint equilibrium temperatures and entropies as expressions. Explain how the transfers can differ despite those common endpoints.

### Hint: Infer temperature from the equilibrium occupation

Use the canonical ratio $(1-x)/x$ and evaluate the binary entropy at each endpoint.

### Solution

With $t=k_BT/E_*$ and $h(x)=-x\ln x-(1-x)\ln(1-x)$, the endpoints have $t_1=2/\ln9$, $t_2=5/\ln(7/3)$, $S_1/k_B=h(0.1)$ and $S_2/k_B=h(0.3)$ on every path. The matching temperatures along heat-exchanging portions can vary and need not be the same for the different paths. The cycle is not a fixed two-reservoir engine. The linked lab illustrates the rectangular paths; C is the analytical comparison.
