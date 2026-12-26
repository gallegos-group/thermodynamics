---
{
  "title": "Cooking at altitude and under pressure",
  "description": "Predict how boiling responds to pressure and decide what controls cooking.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Phase equilibrium",
  "objectives": [
    "Estimate a boiling temperature from an energy of escape.",
    "Explain why vapor pressure is steep."
  ],
  "prerequisites": [
    "The Clapeyron equation at low pressure."
  ],
  "concepts": [
    "vapor-pressure"
  ],
  "labs": [
    "vapor-pressure-from-an-equation-of-state"
  ],
  "checks": {
    "cooker": [
      {
        "id": "temperature",
        "label": "Boiling temperature at 2.0 bar (K) · Absolute tolerance 1.0",
        "target": 393.5,
        "abs_tol": 1.0,
        "rel_tol": 0,
        "feedback": "Start from 373.1 K at 1.013 bar and use the integrated equation."
      }
    ]
  }
}
---

Water needs about $\Delta h=40.7\,\mathrm{kJ/mol}$ to vaporize near its normal boiling point of $373.1\,\mathrm K$ at $1.013\,\mathrm{bar}$.

## [predict] Predict the direction and size

A pressure cooker doubles the pressure. Will the boiling temperature double, rise by about a hundred kelvins, or rise by about twenty? Explain with the word *exponential*.

### Solution

About twenty. The vapor pressure contains $e^{-\Delta h/(RT)}$ with $\Delta h/(RT)\approx13$ at the boiling point. A small relative change in $T$ is multiplied by about thirteen in the exponent, so the pressure doubles after a rise of only about five percent in temperature.

## [cooker] Calculate it

Find the boiling temperature at $2.0\,\mathrm{bar}$.

### Solution

$1/T=1/373.1-(8.314/40{,}700)\ln(2.0/1.013)=0.0025413\,\mathrm{K^{-1}}$, so $T=393.5\,\mathrm K$. The reference value is $393.4\,\mathrm K$.

## [flame] Settle an argument

One cook turns the flame up to make pasta cook faster in water that is already boiling in an open pot. Another says this changes nothing. Who is right?

### Solution

The second cook is right about the temperature. While liquid and vapor coexist at a fixed pressure, the temperature is fixed. A larger flame boils water away faster and does not make it hotter. To cook faster, raise the pressure.
