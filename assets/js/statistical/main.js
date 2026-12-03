import { biasedCoins, constraint, coupled, microstates, predictability } from "./experiments.js";
import { monteCarlo } from "./exchange.js";
import { canonicalMonteCarlo } from "./canonical.js";
import { thermalLab } from "./thermal-experiments.js";
import { foundationLabs } from "./foundation-experiments.js";
import { variationalLabs } from "./variational-experiments.js";

const experiments = {
  "microstate-explorer": microstates,
  "macroscopic-predictability": predictability,
  "statistical-preference": biasedCoins,
  "energy-constraints": constraint,
  "coupled-equilibrium": coupled,
  "monte-carlo-exchange": monteCarlo,
  "isolated-entropy-trajectory": root => monteCarlo(root, { showEntropy: true }),
  "restricted-energy-exchange": root => monteCarlo(root, { compareBoundary: true }),
  "canonical-monte-carlo": canonicalMonteCarlo,
  ...foundationLabs,
  ...variationalLabs
};

for (const widget of document.querySelectorAll("[data-statistical-experiment]")) {
  const name = widget.dataset.statisticalExperiment;
  const initialize = experiments[name] || (root => thermalLab(root, name));
  const interactive = widget.querySelector(".experiment-interactive");
  interactive.hidden = false;
  try {
    initialize(interactive);
    widget.querySelector(".experiment-fallback").hidden = true;
  } catch (error) {
    interactive.hidden = true;
    console.error(`Could not initialize ${name}`, error);
  }
}
