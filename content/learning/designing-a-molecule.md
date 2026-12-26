---
{
  "title": "Designing a molecule",
  "description": "Choose beads and sticky spots to obtain a liquid with a wanted volatility.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Liquid state",
  "objectives": [
    "Predict trends from chain length and bonding.",
    "Use mass action for sticky spots."
  ],
  "prerequisites": [
    "Chain and bonding terms."
  ],
  "concepts": [
    "chain-free-energy",
    "association",
    "saft"
  ],
  "labs": [
    "build-a-molecule",
    "test-a-molecular-equation-of-state"
  ],
  "checks": {
    "bonded": [
      {
        "id": "free",
        "label": "Fraction of free spots · Absolute tolerance 0.01",
        "target": 0.27,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Solve the mass-action equation with ρΔ = 10."
      }
    ]
  }
}
---

You need a solvent that is liquid at room temperature and has a low vapor pressure.

## [choose] Two routes

You may double the length of a small alkane or add an OH group to it. Compare the effect on the vapor pressure, on the energy needed to recover the solvent by distillation, and on how both respond to temperature.

### Solution

Both raise the energy of evaporation and lower the vapor pressure. The long chain pays with the attraction of many beads. The alcohol pays by breaking bonds. Recovery by distillation costs more in either case. The bonds break on heating, so the vapor pressure of the alcohol rises more steeply with temperature than that of an alkane with the same boiling point.

## [bonded] How sticky is it?

At some temperature $\rho\Delta=10$. What fraction of the spots is free?

### Solution

$X=2/(1+\sqrt{41})=0.27$. Nearly three quarters are bonded.

## [dilute] Dilute it

You dissolve a little of the alcohol in much hexane, so that $\rho$ falls by a factor of $100$. What happens to the bonds? How would an infrared spectrum show it?

### Solution

$\rho\Delta=0.1$ and $X=0.92$. Most spots become free because partners are rare. The stretching frequency of a free OH group differs from that of a bonded one. The spectrum therefore shows a new peak growing as the solution is diluted.

## [trust] Trust the model?

A fit of SAFT to vapor pressures of your new alcohol returns $\sigma=1.2\,\text{Å}$ and $m=30$. The fit is excellent. Do you accept it?

### Solution

No. A bead smaller than a hydrogen atom has no molecular meaning, and $30$ of them do not describe a small alcohol. Several sets of parameters can reproduce one property. Include liquid densities in the fit, or fix $\sigma$ near the values of similar molecules.
