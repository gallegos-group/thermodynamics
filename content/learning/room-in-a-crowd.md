---
{
  "title": "Room in a crowd",
  "description": "Use hard spheres to judge an equation, a suspension, and a claim about order.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Liquid state",
  "objectives": [
    "Compare estimates of crowding.",
    "Explain order caused by entropy."
  ],
  "prerequisites": [
    "The Carnahan–Starling equation."
  ],
  "concepts": [
    "carnahan-starling"
  ],
  "labs": [
    "hard-spheres-under-pressure"
  ],
  "checks": {
    "pressure": [
      {
        "id": "ratio",
        "label": "Compressibility factor at η = 0.30 · Absolute tolerance 0.03",
        "target": 3.97,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Use the Carnahan–Starling equation."
      }
    ]
  }
}
---

A suspension contains plastic spheres of diameter $400\,\mathrm{nm}$ that do not attract each other. They fill $30$ percent of the volume.

## [pressure] How much does crowding matter?

By what factor is the pressure of the spheres larger than that of an ideal gas with the same number of spheres?

### Solution

$\mathcal Z=(1+0.3+0.09-0.027)/0.7^3=3.97$. The van der Waals expression cannot even be used, because $1-4\eta$ is negative.

## [size] Is that pressure large?

The spheres have a number density of about $9\times10^{18}\,\mathrm{m^{-3}}$. Estimate their pressure at room temperature. Why is it so small although $\mathcal Z$ is large?

### Solution

$P=3.97\times9\times10^{18}\times4.1\times10^{-21}\,\mathrm J\approx0.15\,\mathrm{Pa}$. Pressure counts movers, and there are very few large spheres in a cubic meter. The value of $\mathcal Z$ depends on the filled fraction and not on the size.

## [order] Order without attraction

The suspension is concentrated slowly to $55$ percent and becomes a crystal. A classmate concludes that the spheres must attract each other. Propose another explanation and a way to decide.

### Solution

At this density an orderly arrangement gives every sphere more room to move, so entropy favors the crystal. If the spheres attracted, the crystals would also appear at low concentration and would melt on heating. With hard spheres, the boundary depends only on the filled fraction and hardly on temperature.
