---
{
  "title": "A sorbent that lets go",
  "description": "Judge a material by what it releases, not by what it holds.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Reactions and binding",
  "objectives": [
    "Use the Langmuir curve for a cycle.",
    "Weigh binding against release."
  ],
  "prerequisites": [
    "Adsorption and binding."
  ],
  "concepts": [
    "langmuir-isotherm",
    "cooperative-binding"
  ],
  "labs": [
    "filling-sites-together"
  ],
  "checks": {
    "swing": [
      {
        "id": "capacity",
        "label": "Working capacity (fraction of sites) · Absolute tolerance 0.01",
        "target": 0.381,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Subtract the filled fraction at the low pressure from that at the high pressure."
      }
    ]
  }
}
---

A solid stores a gas between $1$ and $5\,\mathrm{bar}$. Its sites are half full at $P_{1/2}=2.0\,\mathrm{bar}$.

## [swing] What does it deliver?

Which fraction of the sites is emptied when the pressure falls from $5$ to $1\,\mathrm{bar}$?

### Solution

$5/7-1/3=0.714-0.333=0.38$.

## [optimum] Choose the bond

If you could choose $P_{1/2}$, which value would deliver the most between these pressures? Reason with symmetry on a logarithmic scale before you calculate.

### Solution

The Langmuir curve is symmetric about $P_{1/2}$ on a logarithmic axis. The largest difference lies where both pressures are equally far from it: $P_{1/2}=\sqrt{1\times5}=2.24\,\mathrm{bar}$. A bond that is stronger or weaker is worse.

## [team] A flexible material

A new material opens its pores suddenly at $3\,\mathrm{bar}$. Below that pressure it holds almost nothing. Compare it with a Langmuir solid of the same total capacity. Which molecule in your blood uses the same idea?

### Solution

It takes up and releases nearly its whole capacity between $1$ and $5\,\mathrm{bar}$. Its sites act together, which makes the curve steep. Hemoglobin does the same with a team of four.
