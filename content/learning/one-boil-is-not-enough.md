---
{
  "title": "One boil is not enough",
  "description": "A workbook that builds a distillation column from single steps.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Calculate one equilibrium stage.",
    "Explain why stages multiply."
  ],
  "prerequisites": [
    "Boiling diagrams and the lever rule."
  ],
  "concepts": [
    "modified-raoult",
    "flash-calculation"
  ],
  "labs": [
    "boiling-diagram"
  ],
  "checks": {
    "stage": [
      {
        "id": "liquid",
        "label": "Benzene in the liquid · Absolute tolerance 0.006",
        "target": 0.404,
        "abs_tol": 0.006,
        "rel_tol": 0,
        "feedback": "Set the sum of the partial pressures equal to 1.013 bar."
      },
      {
        "id": "vapor",
        "label": "Benzene in the vapor · Absolute tolerance 0.008",
        "target": 0.626,
        "abs_tol": 0.008,
        "rel_tol": 0,
        "feedback": "Divide the partial pressure of benzene by the total."
      }
    ],
    "count": [
      {
        "id": "number",
        "label": "Number of stages at least · Absolute tolerance 0.2",
        "target": 5.1,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Each stage multiplies the ratio by the relative volatility."
      }
    ]
  }
}
---

Benzene and toluene are nearly ideal neighbors. At $95\,^\circ\mathrm C$ their vapor pressures are $1.570$ and $0.636\,\mathrm{bar}$. Your task is to make benzene of $99$ percent from an equal mixture.

## [stage] One stage

The mixture is held at $95\,^\circ\mathrm C$ and $1.013\,\mathrm{bar}$. Find the composition of liquid and vapor.

### Solution

$x=\dfrac{1.013-0.636}{1.570-0.636}=0.404$ and $y=0.404\times1.570/1.013=0.626$.

## [amount] How much of each?

Which share of the feed is vapor?

### Solution

The lever rule gives $(0.500-0.404)/(0.626-0.404)=0.43$.

## [ratio] Think in ratios

Write the ratio of benzene to toluene in the vapor and in the liquid. By which factor do they differ? Where does this factor come from?

### Solution

$0.626/0.374=1.67$ and $0.404/0.596=0.678$. The factor is $2.47$, the ratio of the vapor pressures. It is called the relative volatility. It hardly depends on the composition.

## [count] Repeat it

Condense the vapor and boil a little of it again, and so on. Each step multiplies the ratio by $2.47$. How many steps lead from an equal mixture to $99$ percent?

### Solution

$2.47^n=99$, so $n=\ln99/\ln2.47=5.1$.

## [column] Build the column

If each step boils only a little of the liquid, almost nothing reaches the top. How does a real column solve this? What price does it pay?

### Solution

It sends the liquid from each stage down to the one below, where rising vapor boils it again. Nothing is thrown away. The price is heat: the same molecules are evaporated many times, and part of the product must flow back from the top. In practice more than the minimum number of stages is needed.

## [ethanol] Where it fails

Try the same with ethanol and water in the experiment. Why does the recipe stop working near $90$ percent?

### Solution

The two dislike each other, and the relative volatility falls to one at the azeotrope. A factor of one, repeated any number of times, changes nothing.
