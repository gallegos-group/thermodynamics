---
{
  "title": "A surface you already know",
  "description": "Test a famous measuring method on a surface whose area is known, and find out why it can succeed for the wrong reason.",
  "format": "investigation",
  "level": "advanced",
  "audience": "shared",
  "topic": "Surfaces and confinement",
  "objectives": [
    "Test a method of analysis on synthetic data with a known answer.",
    "Separate a good fit from a correct mechanism."
  ],
  "prerequisites": ["The BET equation."],
  "concepts": ["bet-isotherm"],
  "labs": ["is-the-area-true"],
  "checks": {
    "area": [
      {
        "id": "layer-area",
        "label": "Area from 9.26 molecules per nm² at 0.162 nm² each, over the true area · Absolute tolerance 0.02",
        "target": 1.5,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Multiply the fitted number of molecules per nm² of true surface by the area per molecule."
      }
    ]
  }
}
---

You are asked to certify a method that thousands of laboratories use. You have one advantage: a surface of known area, built on a computer.

## [predict] Predict before you run

The surface is flat, smooth graphite. Nitrogen forms one layer after another. Sketch the uptake against $P/P_0$. Then sketch the curve of the BET equation. Where should the two differ?

### Solution

On a smooth surface all places are alike and neighbors help each other. Each layer should form within a narrow range of pressure, so the curve should have steps. BET piles do not help their neighbors, and the curve is smooth. The difference should be largest between the first and second layer.

## [area] Certify the usual procedure

Choose smooth graphite with strength $1$ and no patchiness. Use the usual range from $0.05$ to $0.30$. The fit gives about $9.26$ molecules per nm² as one full layer. What is the ratio of the reported area to the true one?

### Hint: Units

The uptake is given per nm² of true surface.

### Solution

$9.26\times0.162=1.50$. The method reports an area $50$ percent too large. The step of the second layer lies inside the range of the fit.

## [repair] Repair it

Find a range that works better for smooth graphite. State a reason that would let you choose this range *without* knowing the true area.

### Solution

The range from $0.01$ to $0.10$ gives $1.02$. The curve there is almost flat, which shows a finished first layer. The laboratory plot is straight in this range and bends beyond it. Both can be seen without knowing the area.

## [rough] Make it rough

Set the strength to $0.8$ and the patchiness to $0.2$, and return to the usual range. The area comes out nearly right. Give two explanations. Then find a setting that decides between them.

### Hint: Vary one thing

Change the patchiness in steps and watch the ratio. A correct method should not depend on it.

### Solution

One explanation: the BET mechanism holds for rough surfaces. The other: two errors cancel. Weak patches are not yet covered, which lowers the count, and strong patches already carry a second layer, which raises it. With a strength of $0.7$ or $1.2$ at the same patchiness, the ratio moves away from one. A correct mechanism would not do this. The errors cancel only for some mixtures of patches.

## [doubt] Doubt the judge

We judged BET with another theory. Name one weakness of the judge that could change the verdict, and propose a test.

### Solution

The theory treats attraction on average, which sharpens the steps. In reality fluctuations round them off, so BET may do better on smooth surfaces than we found. A molecular simulation of the same surface would test this. So would a measurement on graphite whose area is known from microscopy.
