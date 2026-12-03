import { biasedCoins, constraint, coupled, microstates, predictability } from "./experiments.js";
import { monteCarlo } from "./exchange.js";

const experiments = {
  "microstate-explorer": microstates,
  "macroscopic-predictability": predictability,
  "statistical-preference": biasedCoins,
  "energy-constraints": constraint,
  "coupled-equilibrium": coupled,
  "monte-carlo-exchange": monteCarlo
};

for (const widget of document.querySelectorAll("[data-statistical-experiment]")) {
  const initialize = experiments[widget.dataset.statisticalExperiment];
  initialize(widget.querySelector(".experiment-interactive"));
  widget.querySelector(".experiment-interactive").hidden = false;
  widget.querySelector(".experiment-fallback").hidden = true;
}
