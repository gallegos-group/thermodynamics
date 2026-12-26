---
{
  "title": "Fill the tank with methane",
  "description": "A workbook that takes one tank from the ideal gas to an engineering equation.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Judge when the ideal gas law fails.",
    "Compare models with reference data."
  ],
  "prerequisites": [
    "Equations of state."
  ],
  "concepts": [
    "cubic-equations-of-state",
    "second-virial-coefficient"
  ],
  "labs": [
    "compressibility-of-real-gases"
  ],
  "checks": {
    "ideal": [
      {
        "id": "mass",
        "label": "Mass from the ideal gas law (kg) · Absolute tolerance 0.05",
        "target": 6.58,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "n = PV/RT, then multiply by 0.01604 kg/mol."
      }
    ],
    "cubic": [
      {
        "id": "mass-real",
        "label": "Mass from Peng–Robinson (kg) · Absolute tolerance 0.08",
        "target": 8.28,
        "abs_tol": 0.08,
        "rel_tol": 0,
        "feedback": "Divide the ideal result by the compressibility factor."
      }
    ]
  }
}
---

A car stores natural gas in a tank of $50\,\mathrm L$ at $200\,\mathrm{bar}$ and $293\,\mathrm K$. Treat it as methane, with $T_c=190.6\,\mathrm K$ and $P_c=46.0\,\mathrm{bar}$. How much fuel is inside?

## [feel] Get a feeling

Estimate the distance between molecule centers in the tank and compare it with the size of a methane molecule, about $0.38\,\mathrm{nm}$. Do you expect attraction, crowding, or both to matter?

### Hint: Room per molecule

Use the ideal gas law for the volume per molecule, and take the cube root.

### Solution

$k_BT/P=4.05\times10^{-21}/2\times10^7=2.0\times10^{-28}\,\mathrm{m^3}$. The cube root is $0.59\,\mathrm{nm}$, one and a half diameters. The molecules are inside each other's attraction and close to touching. Both matter.

## [ideal] The first guess

Calculate the mass with the ideal gas law.

### Solution

$n=2\times10^7\times0.050/(8.314\times293.15)=410\,\mathrm{mol}$, or $6.6\,\mathrm{kg}$.

## [direction] Too much or too little?

The temperature is $1.54\,T_c$. Is the Boyle temperature, near $2.7\,T_c$, above or below? What does this say about the true mass?

### Solution

The gas is below its Boyle temperature. Attraction wins at moderate density and pulls the gas together. The tank holds more than the ideal estimate.

## [cubic] The engineering answer

The Peng–Robinson equation gives $\mathcal Z=0.795$. Find the mass. The reference equation gives $8.11\,\mathrm{kg}$. How large is the error?

### Solution

$6.58/0.795=8.28\,\mathrm{kg}$, about $2$ percent too much. The ideal gas law misses by $19$ percent.

## [press] Would more pressure help?

The tank could be built for $600\,\mathrm{bar}$. Use the experiment to look at $\mathcal Z$ along the isotherm. Will three times the pressure store three times the gas?

### Solution

No. At high pressure crowding takes over, $\mathcal Z$ rises above one, and each additional molecule costs more pressure. The mass grows much less than the pressure, and so does the benefit of a heavier tank.
