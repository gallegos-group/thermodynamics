---
{
  "title": "A sponge for methane",
  "description": "Design a porous carbon for a fuel tank, and discover which question the design must answer.",
  "format": "workbook",
  "level": "advanced",
  "audience": "shared",
  "topic": "Surfaces and confinement",
  "objectives": [
    "Estimate adsorption from an energy and a volume.",
    "Optimize the delivered amount and not the stored amount."
  ],
  "prerequisites": ["Boltzmann factors.", "The Langmuir curve."],
  "concepts": ["capillary-condensation", "external-potential", "langmuir-isotherm"],
  "labs": ["a-tank-full-of-holes", "a-gas-in-a-field"],
  "checks": {
    "best": [
      {
        "id": "half-pressure",
        "label": "Best half-filling pressure for 65 and 5 bar (bar) · Absolute tolerance 0.3",
        "target": 18.03,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "The best value is the geometric mean of the two pressures."
      }
    ],
    "limit": [
      {
        "id": "share",
        "label": "Largest share of the sites that can be delivered · Absolute tolerance 0.01",
        "target": 0.566,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Insert the best half-filling pressure in both filled fractions and subtract."
      }
    ]
  }
}
---

A car should run on natural gas. A tank at $250\,\mathrm{bar}$ is heavy. You want the same methane at $65\,\mathrm{bar}$, with a carbon sponge inside. The engine needs at least $5\,\mathrm{bar}$.

## [expect] What do you expect?

Would you look for the strongest attraction? Write down your answer and a reason.

### Solution

Many people do. Strong attraction fills the sponge. But then it is also full at $5\,\mathrm{bar}$. Keep your answer in mind and test it.

## [best] A model with one number

Describe the sponge by Langmuir's curve with the half-filling pressure $P_{1/2}$. For which $P_{1/2}$ is the difference between the filled fractions at $65$ and $5\,\mathrm{bar}$ largest?

### Hint: Symmetry

The Langmuir curve is symmetric on a logarithmic pressure axis.

### Solution

On a logarithmic axis the two pressures should lie at equal distances on both sides of half filling. So $P_{1/2}=\sqrt{65\times5}=18.0\,\mathrm{bar}$.

## [limit] The best that independent sites can do

Which share of the sites is delivered in this best case?

### Solution

$\theta(65)=65/83.03=0.783$ and $\theta(5)=5/23.03=0.217$. The difference is $0.566$. No sponge with independent sites can deliver more than $57$ percent of its capacity between these pressures.

## [energy] Translate into an energy

An open tank at $298\,\mathrm K$ holds $0.040\,\mathrm{mol/L}$ of methane per bar. Suppose a full pore holds about $13\,\mathrm{mol/L}$. By which factor must the pore crowd the methane at low pressure so that $P_{1/2}=18\,\mathrm{bar}$? Which average energy in $k_BT$ does this suggest?

### Hint: The low-pressure slope

At low pressure Langmuir's curve is $\theta\approx P/P_{1/2}$.

### Solution

The slope is $13/18=0.72\,\mathrm{mol/L}$ per bar, which is $18$ times that of the free gas. $\ln18=2.9$. So an average gain of about $3\,k_BT$, or $7\,\mathrm{kJ/mol}$, over the pore is best. That is much less than the $9\,k_BT$ of the narrowest slit.

## [test] Test it with the detailed theory

Use the experiment with the tank. Find the width that delivers most between $65$ and $5\,\mathrm{bar}$. Does its crowding at low pressure agree with your estimate?

### Solution

Among the listed widths, $1.5\,\mathrm{nm}$ delivers most, $9.2\,\mathrm{mmol/cm^3}$. The laboratory on a gas in a field gives an average crowding of about $13$ for this width at $298\,\mathrm K$, close to $18$. The simple model found the right region. The delivered share, $9.2$ of about $13$, is higher than the Langmuir limit, because molecules in a pore attract each other. Their curve is steeper than that of independent sites.

## [rival] What else could decide?

Your sponge fails in practice: a quick filling stores only two thirds of the predicted amount. Suggest two different causes and a measurement for each.

### Solution

Adsorption gives off heat. A warm sponge holds less. Measure the temperature during filling, or fill slowly and compare. Another cause: the space between the grains is not pore, so the volume was overestimated. Measure the uptake after hours at constant temperature. If it still falls short, heat is not the reason.
