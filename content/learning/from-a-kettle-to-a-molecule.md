---
{
  "title": "From a kettle to a molecule",
  "description": "A workbook that starts with a thermometer and ends with a hydrogen bond.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Liquid state",
  "objectives": [
    "Use the Clapeyron equation on data.",
    "Translate a measured heat into molecular energies."
  ],
  "prerequisites": [
    "Vapor pressure and association."
  ],
  "concepts": [
    "vapor-pressure",
    "association"
  ],
  "labs": [
    "vapor-pressure-from-an-equation-of-state"
  ],
  "checks": {
    "slope": [
      {
        "id": "heat",
        "label": "Heat of vaporization (kJ/mol) · Absolute tolerance 0.5",
        "target": 41.4,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Use ln(P2/P1) = (Δh/R)(1/T1 − 1/T2)."
      }
    ]
  }
}
---

A kettle on a mountain boils at $90\,^\circ\mathrm C$ where the air pressure is $0.702\,\mathrm{bar}$. At sea level, at $1.014\,\mathrm{bar}$, it boils at $100\,^\circ\mathrm C$. These two numbers are enough to say something about one molecule.

## [why] Why lower?

Explain with two sentences and no formula why water boils at a lower temperature on a mountain.

### Solution

A bubble can grow only when the vapor inside pushes as hard as the air outside. On the mountain the air pushes less, so fewer molecules need to escape, and a lower temperature is enough.

## [slope] From two points to a heat

Find the heat of vaporization.

### Solution

$\Delta h=8.314\,\dfrac{\ln(1.014/0.702)}{1/363.15-1/373.15}=8.314\,\dfrac{0.368}{7.38\times10^{-5}}=41.4\,\mathrm{kJ/mol}$.

## [bond] From a heat to a bond

Each water molecule in the liquid takes part in nearly four hydrogen bonds. Each bond belongs to two molecules. Estimate the energy of one bond. Compare it with $RT$ at room temperature, $2.5\,\mathrm{kJ/mol}$.

### Hint: What else does the heat contain?

About $3\,\mathrm{kJ/mol}$ is the work of pushing the air away.

### Solution

$(41.4-3)/2\approx19\,\mathrm{kJ/mol}$, nearly eight times $RT$. A bond holds for a while and then breaks. This gives water both its cohesion and its flow.

## [argon] Compare with argon

Argon boils at $87\,\mathrm K$ and needs $6.4\,\mathrm{kJ/mol}$. Its atoms have about twelve neighbors. Estimate the energy per pair and compare it with the well depth $\varepsilon/k_B=120\,\mathrm K$, or $1.0\,\mathrm{kJ/mol}$.

### Solution

After subtracting $RT=0.7$, $5.7/6=0.95\,\mathrm{kJ/mol}$ per pair. It agrees with the well found from the gas. Twelve weak friends hold argon, and four strong ones hold water.

## [predict] Turn it around

The two boiling points gave you a heat. Which other property of water could you now estimate without a new measurement?

### Solution

The surface tension, because molecules at the surface miss part of these bonds. Also the boiling temperature on any other mountain, or in a pressure cooker.
