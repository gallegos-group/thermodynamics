---
{
  "title": "Two molecules with the same mass",
  "description": "Explain the entropy difference between nitrogen and carbon monoxide and interpret a calorimetric shortfall.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Calculate rotational entropy with a symmetry number.",
    "Interpret residual entropy as frozen molecular disorder."
  ],
  "prerequisites": [
    "Rotational partition function and the third law."
  ],
  "concepts": [
    "molecular-entropy",
    "rotational-states",
    "calorimetric-entropy"
  ],
  "labs": [
    "molecular-heat-capacity"
  ],
  "checks": {
    "rotation": [
      {
        "id": "nitrogen",
        "label": "Rotational entropy of nitrogen (J/(mol K)) · Absolute tolerance 0.03",
        "target": 41.18,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Include the symmetry number and the constant term."
      },
      {
        "id": "monoxide",
        "label": "Rotational entropy of carbon monoxide (J/(mol K)) · Absolute tolerance 0.03",
        "target": 47.23,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "The two ends of this molecule differ."
      }
    ],
    "total": [
      {
        "id": "total-entropy",
        "label": "Molar entropy of carbon monoxide (J/(mol K)) · Absolute tolerance 0.05",
        "target": 197.65,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Add the translational and rotational terms."
      }
    ],
    "residual": [
      {
        "id": "random",
        "label": "Residual entropy for random orientations (J/(mol K)) · Absolute tolerance 0.01",
        "target": 5.763,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Each molecule has two equally likely directions."
      }
    ]
  }
}
---

Nitrogen and carbon monoxide have nearly equal molar masses and the same number of electrons. Consider both gases at $298.15\,\mathrm K$ and $1\,\mathrm{bar}$. Their rotational temperatures are $2.863\,\mathrm K$ for nitrogen and $2.767\,\mathrm K$ for carbon monoxide. Their translational entropies are both $150.42\,\mathrm{J/(mol\,K)}$, and vibration is negligible. Use $R=8.31446\,\mathrm{J/(mol\,K)}$.

## [rotation] Compare rotational entropies

Calculate the molar rotational entropy of each gas. How much of the difference comes from symmetry?

### Hint: Write the entropy of a linear rotor

$S_{\rm rot}/R=\ln[T/(\sigma\theta_r)]+1$ in the high-temperature limit.

### Solution

For nitrogen $\sigma=2$ and $S_{\rm rot}=R[\ln(298.15/5.726)+1]=41.18\,\mathrm{J/(mol\,K)}$. For carbon monoxide $\sigma=1$ and $S_{\rm rot}=R[\ln(298.15/2.767)+1]=47.23\,\mathrm{J/(mol\,K)}$. The difference is $6.05\,\mathrm{J/(mol\,K)}$. Symmetry accounts for $R\ln2=5.76$, and the slightly different rotational temperatures account for the remaining $0.28$.

## [total] Find the total entropy

Calculate the entropy of carbon monoxide and compare it with the CODATA value of $197.660\,\mathrm{J/(mol\,K)}$. Why is this comparison not an independent experimental test?

### Hint: Ask how reference values are obtained

Reference entropies of small gas molecules come from spectroscopic levels.

### Solution

$S=150.42+47.23=197.65\,\mathrm{J/(mol\,K)}$, within $0.01$ of the reference. Both numbers come from counting molecular states. The reference uses a more detailed set of levels. An independent test must measure the heat absorbed between low temperature and the gas state.

## [residual] Interpret a calorimetric measurement

A calorimeter gives a gas entropy for carbon monoxide that is several $\mathrm{J/(mol\,K)}$ lower than the spectroscopic value. Suppose each molecule in the crystal is frozen in one of two directions at random. Predict the shortfall. What would a shortfall smaller than your prediction tell you? Does this violate the third law?

### Hint: Return to the coin

A crystal of $N$ molecules with two directions each has $2^N$ arrangements.

### Solution

The missing entropy is $k_B\ln2^N$, or $R\ln2=5.76\,\mathrm{J/(mol\,K)}$ per mole. A smaller shortfall means that the directions are partly ordered. For a fraction $x$ pointing one way with no correlations, the residual entropy is $-R[x\ln x+(1-x)\ln(1-x)]$, which is less than $R\ln2$ unless $x=\tfrac12$. The third law describes equilibrium states. The disordered crystal is trapped because molecules cannot turn over at low temperature, so there is no contradiction.
