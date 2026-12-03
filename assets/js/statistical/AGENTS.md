# Statistical numerical models and UI

- Separate pure calculations from DOM, plots and playback. Reuse existing model functions before adding another implementation. Inspect target model/UI and direct imports only.
- Preserve documented units, domains, signs, limiting cases and numerical stability. Stochastic sampling is not physical dynamics without a kinetic model; test with seeded randomness where practical.
- Maintain a thin experiment dispatcher; preserve the current loading behavior unless changes are in scope. Add regression tests for scientific changes including independent analytical or numerical checks. Avoid altering unrelated models.
