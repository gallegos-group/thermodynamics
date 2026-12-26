---
{
  "title": "Defend your model",
  "description": "Choose and test a property model for a process that is not in the textbook.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Mixtures and solutions",
  "objectives": [
    "Match a model to molecules, conditions, and data.",
    "Plan a test of a model."
  ],
  "prerequisites": [
    "All models of phase equilibrium."
  ],
  "concepts": [
    "choosing-a-model"
  ],
  "labs": [],
  "checks": {}
}
---

## [hydrogen] Hydrogen in oil

Hydrogen dissolves in a heavy oil at $100\,\mathrm{bar}$ and $600\,\mathrm K$. A colleague chooses NRTL with an ideal gas. Name two problems and suggest a better approach.

### Solution

Hydrogen is far above its critical temperature, so it has no vapor pressure to serve as a reference. The pressure is too high for an ideal gas. An equation of state for both phases, such as Peng–Robinson with an interaction parameter fitted to hydrogen solubility, or SAFT, treats both problems.

## [test] One measurement

You can afford one experiment to decide between two models for a mixture of an alcohol and an alkane. Both fit the vapor pressures of the pure substances. Which experiment do you choose?

### Solution

Choose the point at which the predictions differ most and which matters for the design. For such a mixture this is usually the activity coefficient of a trace of alcohol in the alkane, because its hydrogen bonds are broken there. Another good choice is the composition of the azeotrope.

## [reply] Answer the manager

A manager says: "The simulator converged, so the model is fine." Write two or three sentences in reply.

### Solution

Convergence means that the equations were solved. It does not say that they describe the fluid. I compared the model with the azeotrope and with one measured solubility, and I repeated the design with a second model to see how much the result depends on the choice.
