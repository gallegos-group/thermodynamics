---
{
  "title": "How many states does a helium atom have?",
  "description": "Estimate the states available to helium atoms and judge when the dilute-gas count can be trusted.",
  "format": "problem",
  "level": "foundational",
  "audience": "undergraduate",
  "topic": "Gases and molecular states",
  "objectives": [
    "Calculate a thermal wavelength and use it to test the dilute-gas approximation."
  ],
  "prerequisites": [
    "Ideal-gas law, SI unit conversion, and the thermal wavelength."
  ],
  "concepts": [
    "thermal-wavelength",
    "indistinguishable-particles"
  ],
  "labs": [
    "translational-states-and-entropy"
  ],
  "checks": {
    "room": [
      {
        "id": "wavelength",
        "label": "Thermal wavelength at 300 K (pm) · Absolute tolerance 0.1",
        "target": 50.381,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "Convert the atomic mass to kilograms and keep h in joule seconds."
      },
      {
        "id": "states",
        "label": "Accessible states per atom at 300 K, in units of 100000 · Absolute tolerance 0.02",
        "target": 3.2389,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Divide the volume per atom by the cube of the wavelength in cubic meters."
      }
    ],
    "cold": [
      {
        "id": "ratio",
        "label": "Accessible states per atom at 4.22 K · Absolute tolerance 0.05",
        "target": 7.6,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "At fixed pressure both the volume per atom and the wavelength change with temperature."
      }
    ],
    "limit": [
      {
        "id": "temperature",
        "label": "Temperature for 100 accessible states per atom (K) · Absolute tolerance 0.05",
        "target": 11.83,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Invert the power law from the previous part."
      }
    ]
  }
}
---

Treat helium as a monatomic gas with atomic mass $4.0026\,\mathrm u$ at a pressure of $1\,\mathrm{bar}$. Use $h=6.62607\times10^{-34}\,\mathrm{J\,s}$, $k_B=1.38065\times10^{-23}\,\mathrm{J/K}$, and $1\,\mathrm u=1.66054\times10^{-27}\,\mathrm{kg}$.

## [room] Count states at room temperature

Calculate the thermal wavelength at $300\,\mathrm K$. Then find the volume per atom and the number of accessible states per atom, $V/(N\Lambda^3)$. Is the $1/N!$ correction justified?

### Hint: Work in SI units

Use $\Lambda=h/\sqrt{2\pi mk_BT}$ and $V/N=k_BT/P$ with the pressure in pascals.

### Solution

The mass is $m=6.6465\times10^{-27}\,\mathrm{kg}$, so $\Lambda=5.038\times10^{-11}\,\mathrm m=50.38\,\mathrm{pm}$. The volume per atom is $4.142\times10^{-26}\,\mathrm{m^3}$. Dividing by $\Lambda^3=1.279\times10^{-31}\,\mathrm{m^3}$ gives $3.24\times10^5$ states per atom. Two atoms rarely share a state, so the correction is justified.

## [cold] Cool the gas at constant pressure

Show that the number of accessible states per atom scales as $T^{5/2}$ at constant pressure. Use the scaling to find its value at $4.22\,\mathrm K$, close to the boiling point.

### Hint: Collect the powers of temperature

The volume per atom is proportional to $T$ and $\Lambda^{-3}$ is proportional to $T^{3/2}$.

### Solution

The two factors multiply to $T\cdot T^{3/2}=T^{5/2}$. The result is $3.239\times10^5\,(4.22/300)^{5/2}=7.60$. With so few states per atom, two atoms compete for the same state often enough to matter. The model gives only a rough estimate here.

## [limit] Choose a temperature limit

Suppose you accept the dilute-gas count when there are at least $100$ accessible states per atom. What is the lowest acceptable temperature at $1\,\mathrm{bar}$? Would the limit be higher or lower for argon? Explain whether this limit or condensation matters more in practice for argon.

### Hint: Use the mass dependence

At fixed temperature and pressure the number of states is proportional to $m^{3/2}$.

### Solution

$T=4.22\,\mathrm K\,(100/7.60)^{2/5}=11.8\,\mathrm K$. The number of states varies as $m^{3/2}T^{5/2}$, so the limiting temperature varies as $m^{-3/5}$. For argon it is lower by $(39.95/4.0026)^{3/5}\approx4.0$, or about $3\,\mathrm K$. Argon boils near $87\,\mathrm K$ at this pressure. Attractive forces end the usefulness of the ideal-gas model long before state counting does.
