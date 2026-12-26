---
{
  "title": "Sorting plastics",
  "description": "Decide what dissolves in what, and why long molecules are unsociable.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Estimate an interaction parameter.",
    "Use the critical condition for mixtures of chains."
  ],
  "prerequisites": [
    "Regular solution and Flory–Huggins theory."
  ],
  "concepts": [
    "regular-solution",
    "flory-huggins"
  ],
  "labs": [
    "mixing-on-a-lattice"
  ],
  "checks": {
    "critical": [
      {
        "id": "chi",
        "label": "Critical χ for two chains of 1000 units · Absolute tolerance 0.0001",
        "target": 0.002,
        "abs_tol": 0.0001,
        "rel_tol": 0,
        "feedback": "With both species long, the critical value is 2/n."
      }
    ]
  }
}
---

A recycling plant receives a mixture of polyethylene and polystyrene, both with about $1000$ units per chain.

## [critical] How much dislike is allowed?

Above which value of $\chi$ per unit do the two polymers separate?

### Solution

$\chi_c=2/n=0.002$. The measured values for unlike polymers are typically ten or more times larger.

## [heat] Try heating

An engineer proposes to melt the mixture and stir it well, since heating lowers $\chi$. Will this give a good material?

### Solution

$\chi$ falls roughly as $1/T$. Going from $450$ to $550\,\mathrm K$ lowers it by about $20$ percent, which is far too little. Stirring breaks the material into small droplets that separate again and leave weak surfaces when the plastic cools.

## [bridge] Improve it

Someone suggests adding a small amount of a chain whose first half is polyethylene and whose second half is polystyrene. Predict where these chains go and what they do.

### Solution

Each half is comfortable in its own polymer. The chains collect at the surfaces of the droplets with one half on each side. They lower the cost of the surface, keep the droplets small, and tie the two materials together. The approach is used in industry and is called compatibilization.
