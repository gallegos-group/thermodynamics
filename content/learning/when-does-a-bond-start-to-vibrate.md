---
{
  "title": "When does a bond start to vibrate?",
  "description": "Turn a spectroscopic frequency into a temperature and predict when nitrogen begins to store vibrational energy.",
  "format": "problem",
  "level": "foundational",
  "audience": "undergraduate",
  "topic": "Gases and molecular states",
  "objectives": [
    "Convert a vibrational frequency into an occupation and a heat capacity."
  ],
  "prerequisites": [
    "Boltzmann weights and geometric series."
  ],
  "concepts": [
    "vibrational-states"
  ],
  "labs": [
    "level-ladders-and-heat-capacity",
    "molecular-heat-capacity"
  ],
  "checks": {
    "temperature": [
      {
        "id": "theta",
        "label": "Vibrational temperature of nitrogen (K) · Absolute tolerance 3",
        "target": 3352,
        "abs_tol": 3,
        "rel_tol": 0,
        "feedback": "Multiply the wavenumber by hc/kB."
      }
    ],
    "occupation": [
      {
        "id": "excited",
        "label": "Percentage of molecules excited at 1500 K · Absolute tolerance 0.05",
        "target": 10.7,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Sum every level above the lowest one."
      }
    ],
    "capacity": [
      {
        "id": "cv",
        "label": "Vibrational heat capacity at 1500 K divided by R · Absolute tolerance 0.003",
        "target": 0.67,
        "abs_tol": 0.003,
        "rel_tol": 0,
        "feedback": "Evaluate the oscillator formula at the reduced temperature."
      },
      {
        "id": "cp",
        "label": "Molar heat capacity at constant pressure at 1500 K (J/(mol K)) · Absolute tolerance 0.05",
        "target": 34.67,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Add translation, rotation, vibration, and expansion."
      }
    ]
  }
}
---

The nitrogen molecule absorbs one vibrational quantum of wavenumber $\tilde\nu=2330\,\mathrm{cm^{-1}}$. Treat the vibration as harmonic. Use $hc/k_B=1.4388\,\mathrm{cm\,K}$ and $R=8.31446\,\mathrm{J/(mol\,K)}$.

## [temperature] Find the vibrational temperature

Calculate $\theta_v=hc\tilde\nu/k_B$. Predict whether vibration matters at $300\,\mathrm K$ before doing any further calculation.

### Hint: Compare two energies

The ratio $\theta_v/T$ compares the first energy step with $k_BT$.

### Solution

$\theta_v=(1.4388\,\mathrm{cm\,K})(2330\,\mathrm{cm^{-1}})=3352\,\mathrm K$. At $300\,\mathrm K$ the first step is about eleven times $k_BT$, so nearly every molecule stays in the lowest level.

## [occupation] Count the excited molecules

Show that the fraction of molecules above the lowest level is exactly $e^{-\theta_v/T}$. Evaluate it at $1500\,\mathrm K$.

### Hint: Use the partition function

The probability of the lowest level is $1/q_{\rm vib}$.

### Solution

The lowest level has weight one, so its probability is $1/q_{\rm vib}=1-e^{-\theta_v/T}$. The remainder is $e^{-\theta_v/T}$. At $1500\,\mathrm K$ this is $e^{-2.235}=0.107$, or $10.7$ percent.

## [capacity] Predict the heat capacity

Find the vibrational contribution to the heat capacity at $1500\,\mathrm K$, and then the total $C_P$. Compare with the JANAF value of $34.843\,\mathrm{J/(mol\,K)}$ and explain the sign of the difference.

### Hint: List every contribution

Translation gives $\tfrac32R$, rotation of a linear molecule gives $R$, and expansion at constant pressure gives $R$.

### Solution

With $x=2.235$, $x^2e^x/(e^x-1)^2=0.670$. Then $C_P=(3.5+0.670)R=34.67\,\mathrm{J/(mol\,K)}$. The table value is higher by $0.5$ percent. Real vibrational levels crowd together as the energy rises, and the molecule stretches as it rotates. Both effects make more states accessible than the simple model allows.
