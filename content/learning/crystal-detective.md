---
{
  "title": "Crystal detective",
  "description": "Find out what a gray piece of solid is from four cold measurements.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Side trails",
  "objectives": [
    "Separate two contributions with a plot.",
    "Use a prediction as a test."
  ],
  "prerequisites": [
    "Heat capacity of crystals."
  ],
  "concepts": [
    "debye-waves",
    "electron-heat-capacity"
  ],
  "labs": [
    "which-model-of-a-crystal"
  ],
  "checks": {
    "electrons": [
      {
        "id": "gamma",
        "label": "γ (mJ/(mol K²)) · Absolute tolerance 0.01",
        "target": 0.646,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Divide by T and extend the line to T² = 0."
      }
    ],
    "waves": [
      {
        "id": "theta",
        "label": "θ (K) · Absolute tolerance 3",
        "target": 225,
        "abs_tol": 3,
        "rel_tol": 0,
        "feedback": "The slope is 1944/θ³ in J/(mol K⁴). Watch the factor 1000."
      }
    ],
    "cross": [
      {
        "id": "equal",
        "label": "Temperature of equal shares (K) · Absolute tolerance 0.05",
        "target": 1.95,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Set γT equal to AT³."
      }
    ]
  }
}
---

An unlabeled gray solid was cooled with liquid helium. For this exercise the values were calculated from a model and rounded.

| $T$ (K) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $C$ (mJ/(mol K)) | 0.817 | 2.66 | 6.55 | 13.5 |

## [guess] First look

Does the solid contain free electrons? Decide from the table without a plot.

### Hint: Double the temperature

If there were only waves, by which factor would $C$ grow from $1$ to $2\,\mathrm K$?

### Solution

By $8$ for waves only and by $2$ for electrons only. The factor is $3.3$, so both are present. It is a metal.

## [electrons] The silent sea

Find $\gamma$ from $C/T$ against $T^2$.

### Solution

$C/T$ is $0.817$, $1.33$, $2.18$, and $3.38$ at $T^2=1,4,9,16$. The slope is $0.171$, and the line meets the axis at $\gamma=0.646\,\mathrm{mJ/(mol\,K^2)}$.

## [waves] The springs

Find $\theta$.

### Solution

$\theta=(1944/1.71\times10^{-4})^{1/3}=225\,\mathrm K$.

## [cross] Who carries the heat?

At which temperature do electrons and waves contribute equally?

### Solution

$T=\sqrt{\gamma/A}=\sqrt{0.646/0.171}=1.95\,\mathrm K$.

## [name] Name the suspect

Copper has $\gamma=0.695\,\mathrm{mJ/(mol\,K^2)}$ and $\theta=345\,\mathrm K$. The suspect has a similar $\gamma$ but softer or heavier vibrations. Atomic masses are $63.5$ for copper, $107.9$ for silver, and $196.9$ for gold. If the springs were equal, which $\theta$ would you predict for silver and gold?

### Solution

The frequency goes as $1/\sqrt m$. Silver gives $345\sqrt{63.5/107.9}=265\,\mathrm K$ and gold $196\,\mathrm K$. The suspect, with $225\,\mathrm K$, lies between them, so this argument alone cannot name it. The springs need not be equal. The values were made from those of silver. Its density would settle the question in a minute. Sometimes the best next experiment is a different kind of experiment.
