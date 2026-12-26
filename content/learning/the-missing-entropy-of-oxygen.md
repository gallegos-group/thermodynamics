---
{
  "title": "The missing entropy of oxygen",
  "description": "Build oxygen from the ground up and discover what was left out.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Assemble entropy from separate motions.",
    "Use a mismatch as evidence for hidden states."
  ],
  "prerequisites": [
    "Translation, rotation, and vibration."
  ],
  "concepts": [
    "molecular-entropy",
    "sackur-tetrode-entropy"
  ],
  "labs": [
    "molecular-heat-capacity"
  ],
  "checks": {
    "turn": [
      {
        "id": "rotation",
        "label": "Rotational entropy (J/(mol K)) · Absolute tolerance 0.3",
        "target": 43.8,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "Use R[ln(T/(2θ))+1] with θ = 2.08 K."
      }
    ],
    "gap": [
      {
        "id": "states",
        "label": "Number of hidden states · Absolute tolerance 0.1",
        "target": 3.0,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "Set the missing entropy equal to R ln W."
      }
    ]
  }
}
---

Work through the parts with paper and a calculator. You will find something that no part of the model contains.

## [fly] Let it fly

Argon has a molar entropy of $154.8\,\mathrm{J/(mol\,K)}$ at $298\,\mathrm K$ and $1\,\mathrm{bar}$, all from flight. Its molar mass is $39.95$, and that of oxygen is $32.00\,\mathrm{g/mol}$. What does the flight of oxygen contribute? Decide first whether it is more or less.

### Solution

A lighter molecule has a longer thermal wavelength and fewer distinguishable places, so less. The difference is $\tfrac32R\ln(39.95/32.00)=2.8$, which gives $152.1\,\mathrm{J/(mol\,K)}$.

## [turn] Let it turn

The rotational temperature of oxygen is $\theta=2.08\,\mathrm K$. Half a turn brings the molecule back to itself. Find the entropy of rotation.

### Solution

$R\left[\ln\frac{298.15}{2\times2.08}+1\right]=8.314\times5.27=43.8\,\mathrm{J/(mol\,K)}$.

## [shake] Let it shake

The vibrational temperature is about $2270\,\mathrm K$. Is this motion important at $298\,\mathrm K$? Judge without calculating.

### Solution

No. The gap is more than seven times $k_BT$. Fewer than one molecule in a thousand vibrates. The entropy is about $0.04\,\mathrm{J/(mol\,K)}$.

## [gap] Compare with experiment

Measurements give $205.15\,\mathrm{J/(mol\,K)}$. How much is missing? If it comes from a number $W$ of additional states of equal energy, what is $W$?

### Solution

The sum is $152.1+43.8=195.9$, so $9.2$ is missing. $W=e^{9.2/8.314}=3.0$.

## [hidden] What is hidden?

Liquid oxygen is drawn to a magnet, and liquid nitrogen is not. What could the three states be? Would you expect the same gap for nitrogen?

### Solution

Two electrons of oxygen have parallel spins and form a tiny magnet with three possible orientations. Without a field all three have nearly the same energy, and they contribute $R\ln3=9.13$. Nitrogen has no such magnet and no gap. A measurement of heat has found the orientation of electrons.
