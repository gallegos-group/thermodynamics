---
{
  "title": "A crack that collects chains",
  "description": "Turn an analogy between nitrogen and charged polymers into a prediction that could fail.",
  "format": "investigation",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Charges in solution",
  "objectives": [
    "Use an analogy to make a quantitative prediction.",
    "Design a test that separates a layer from a phase transition."
  ],
  "prerequisites": ["Capillary condensation.", "Complex coacervation."],
  "concepts": ["confined-coacervate", "capillary-condensation"],
  "labs": ["a-coacervate-in-a-crack", "fill-a-pore"],
  "checks": {
    "length": [
      {
        "id": "ratio",
        "label": "Predicted c/c₀ for 400 units · Absolute tolerance 0.02",
        "target": 0.1156,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "In the estimate ln(c₀/c) is proportional to the length. Double 1.0788 and take the exponential."
      }
    ]
  }
}
---

A crack of $7.4\,\mathrm{nm}$ fills with coacervate before droplets form outside. For chains of $200$ units, the filled and the unfilled crack are equally good at $c/c_0=0.34$.

## [analogy] Write the dictionary

For nitrogen in charcoal, name the quantity that plays the role of each of these: polymer concentration, salt, wall attraction, width.

### Solution

Pressure, temperature, carbon attraction, width. Salt acts like temperature. It weakens the reason to stay together until only one phase is left. The dictionary is a hypothesis. We should check its consequences.

## [salt] Test the dictionary

Heating closes the loop of nitrogen. Use the experiment to see if salt closes the loop of the chains.

### Solution

At $0.02$ and $0.10\,\mathrm{mol/L}$ the loop spans roughly $0.45$ to $0.9$ of the droplet-forming concentration. At $0.30$ it shrinks to a narrow range around $0.65$. The prediction holds.

## [length] Predict a number

The estimate in the article says that $\ln(c_0/c)$ is proportional to the length. Predict $c/c_0$ for $400$ units from the value for $200$.

### Solution

$\ln(1/0.34)=1.08$. Twice this is $2.16$, and $e^{-2.16}=0.12$.

## [doubt] How far do you trust it?

The full calculation gives $\ln(c_0/c)=0.4$, $1.1$, and $1.7$ for $100$, $200$, and $300$ units. Do these support proportionality?

### Solution

Not exactly. They lie nearly on a straight line, but the line does not pass through zero: each hundred units add about $0.65$, and the line starts near $-0.2$. Extrapolation with the line gives about $2.35$ for $400$ units, or $c/c_0\approx0.10$. The simple estimate gives $0.12$. The two differ little here and would differ more for short chains.

## [rival] Rule out a rival

A microscope shows polymer in the cracks of a rock at $c/c_0=0.3$. Your colleague says that it is only an adsorbed layer. Which observations would convince both of you?

### Solution

An adsorbed layer grows smoothly with concentration, and its amount per wall area does not depend on the width of the crack. Condensation gives a jump at a concentration that depends on the width, fills the middle of the crack, and leaves a loop when the polymer is washed out. Measure two widths and go up and down in concentration.
