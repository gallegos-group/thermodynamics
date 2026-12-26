---
{
  "title": "Sharing a house",
  "description": "Reason about partial molar volumes, knobs, and the cost of purity.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Interpret partial molar properties.",
    "Apply the phase rule and the entropy of mixing."
  ],
  "prerequisites": [
    "Partial molar properties and ideal mixing."
  ],
  "concepts": [
    "partial-molar-properties",
    "phase-rule",
    "ideal-mixing"
  ],
  "labs": [
    "reading-tangent-intercepts"
  ],
  "checks": {
    "work": [
      {
        "id": "least",
        "label": "Least work (kJ per mole of carbon dioxide) · Absolute tolerance 0.3",
        "target": 19.4,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "For a trace the least work is close to RT ln(1/x)."
      }
    ]
  }
}
---

## [negative] A negative volume

Adding a little magnesium sulfate to water makes the total volume *smaller*. The partial molar volume of the salt is therefore negative. How can a substance have a negative volume?

### Solution

The number belongs to the change of the whole mixture. The strongly charged ions pull water molecules close and destroy part of the open structure of water. The shrinking of the water exceeds the space taken by the ions.

## [knobs] Count the knobs

A sealed vessel contains liquid water, water vapor, solid table salt, and a saturated solution. How many variables can you choose? What use could this have in a laboratory?

### Solution

There are two components and three phases: solid salt, solution, and vapor. So $F=2-3+2=1$. At a given temperature the vapor pressure, and thus the humidity, is fixed whatever the amounts are. Saturated salt solutions are used to calibrate humidity sensors.

## [work] Take carbon dioxide from the air

The mole fraction of carbon dioxide in air is about $4\times10^{-4}$. Estimate the least work to remove one mole at $298\,\mathrm K$, taking only a small part of what the air contains. Compare with flue gas that contains $10$ percent.

### Solution

$RT\ln(1/x)=2.48\times7.82=19.4\,\mathrm{kJ/mol}$ for air. For flue gas it is $5.7\,\mathrm{kJ/mol}$. The gas is $250$ times more dilute, but the least work is only about three times larger. In practice the difference is greater, because $250$ times more gas must be moved.
