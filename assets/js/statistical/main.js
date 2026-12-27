import { biasedCoins, constraint, coupled, microstates, predictability } from "./experiments.js";
import { monteCarlo } from "./exchange.js";
import { canonicalMonteCarlo } from "./canonical.js";
import { thermalLab } from "./thermal-experiments.js";
import { foundationLabs } from "./foundation-experiments.js";
import { variationalLabs } from "./variational-experiments.js";
import { makeLab } from "./thermal-experiments.js";
import { transferDefinitions } from "./transfer-experiments.js";
import { cycleDefinitions } from "./cycle-experiments.js";
import { limitDefinitions } from "./limit-experiments.js";
import { exchangeDefinitions } from "./exchange-experiments.js";
import { gasDefinitions } from "./gas-experiments.js";
import { moleculeDefinitions } from "./molecule-experiments.js";
import { transportDefinitions } from "./transport-experiments.js";
import { explorationDefinitions } from "./exploration-experiments.js";
import { assistantDefinitions } from "./assistant-experiments.js";
import { flowDefinitions } from "./flow-experiments.js";
import { reactionDefinitions } from "./reaction-experiments.js";
import { mixtureDefinitions } from "./mixture-experiments.js";
import { liquidDefinitions } from "./liquid-experiments.js";
import { phaseDefinitions } from "./phase-experiments.js";
import { realFluidDefinitions } from "./real-fluid-experiments.js";
import { surfaceDefinitions } from "./surface-experiments.js";
import { chargeDefinitions } from "./charge-experiments.js";
import { scaleDefinitions } from "./scale-experiments.js";
import { chainFilmDefinitions } from "./chain-film-experiments.js";
import { layerDefinitions } from "./layer-experiments.js";
import { benchLabs } from "./bench-experiments.js";
import { ladderDefinitions } from "./ladder-experiments.js";
import { equationDefinitions } from "./equation-experiments.js";
import { simulationDefinitions, simulationLabs } from "./simulation-experiments.js";
import { freezingDefinitions } from "./freezing-experiments.js";
import { cellDefinitions } from "./cell-experiments.js";

const experiments = {
  "microstate-explorer": microstates,
  "macroscopic-predictability": predictability,
  "statistical-preference": biasedCoins,
  "energy-constraints": constraint,
  "coupled-equilibrium": coupled,
  "monte-carlo-exchange": root => monteCarlo(root, { showRelaxation: true }),
  "isolated-entropy-trajectory": root => monteCarlo(root, { showEntropy: true }),
  "restricted-energy-exchange": root => monteCarlo(root, { compareBoundary: true }),
  "canonical-monte-carlo": canonicalMonteCarlo,
  ...foundationLabs,
  ...variationalLabs,
  ...benchLabs,
  ...simulationLabs,
  ...Object.fromEntries(Object.entries({ ...transferDefinitions, ...cycleDefinitions, ...limitDefinitions, ...gasDefinitions, ...moleculeDefinitions, ...exchangeDefinitions, ...realFluidDefinitions, ...phaseDefinitions, ...liquidDefinitions, ...mixtureDefinitions, ...reactionDefinitions, ...flowDefinitions, ...transportDefinitions, ...explorationDefinitions, ...assistantDefinitions, ...surfaceDefinitions, ...chargeDefinitions, ...scaleDefinitions, ...chainFilmDefinitions, ...ladderDefinitions, ...layerDefinitions, ...equationDefinitions, ...simulationDefinitions, ...freezingDefinitions, ...cellDefinitions })
    .map(([name, definition]) => [name, root => makeLab(root, definition)]))
};

for (const widget of document.querySelectorAll("[data-statistical-experiment]")) {
  const name = widget.dataset.statisticalExperiment;
  const initialize = experiments[name] || (root => thermalLab(root, name));
  const interactive = widget.querySelector(".experiment-interactive");
  const fallback = widget.querySelector(".experiment-fallback");
  interactive.hidden = false;
  try {
    initialize(interactive);
    fallback.hidden = true;
  } catch (error) {
    interactive.hidden = true;
    fallback.textContent = "This experiment could not start. The theory page gives the equations and worked values.";
    console.error(`Could not initialize ${name}`, error);
  }
}
