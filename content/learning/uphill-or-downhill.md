---
{
  "title": "Uphill or downhill?",
  "description": "Predict the direction of flow from chemical potential.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Diffusion, interfaces, and the critical point",
  "objectives": [
    "Calculate the thermodynamic factor.",
    "Distinguish concentration from chemical potential."
  ],
  "prerequisites": [
    "Regular solutions and diffusion."
  ],
  "concepts": [
    "chemical-potential-gradient",
    "spinodal-decomposition"
  ],
  "labs": [
    "fade-or-grow"
  ],
  "checks": {
    "factor": [
      {
        "id": "slowing",
        "label": "Factor 1 − 2χx(1−x) · Absolute tolerance 0.01",
        "target": 0.16,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Insert χ = 2 and x = 0.3."
      }
    ]
  }
}
---

A regular solution has $\chi=2.0$ and composition $x=0.30$.

## [factor] How much slower?

By which factor is diffusion slowed compared with an ideal mixture?

### Solution

$1-2(2.0)(0.30)(0.70)=0.16$. Diffusion is six times slower, although each molecule is as mobile as before.

## [zero] The point of no return

At which $\chi$ does diffusion stop at this composition? What happens beyond it?

### Solution

At $\chi=1/(2x(1-x))=2.38$. Beyond this value small waves grow and the mixture unmixes.

## [between] In between

At $\chi=2.2$ the two coexisting compositions are about $0.25$ and $0.75$. Is a mixture with $x=0.30$ stable? What do you expect to see?

### Solution

It lies between the coexisting compositions, so two phases would have a lower free energy. But $1-2(2.2)(0.21)=0.08>0$. Small waves fade. The mixture waits for a rare nucleus.

## [law] Which law was broken?

A friend says that uphill diffusion violates the second law. Reply in two sentences.

### Solution

The second law asks for a falling free energy, not for a falling concentration. Molecules move toward lower chemical potential, and entropy is created at every step.
