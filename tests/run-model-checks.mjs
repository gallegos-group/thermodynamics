import { runExchangeChecks } from "./exchange-model.mjs";
import { runFiniteBathChecks } from "./finite-bath-model.mjs";
import { runGasChecks } from "./gas-models.mjs";
import { runLiquidChecks } from "./liquid-models.mjs";
import { runMatterExchangeChecks } from "./matter-exchange-models.mjs";
import { runMixtureChecks } from "./mixture-models.mjs";
import { runMoleculeChecks } from "./molecule-models.mjs";
import { runPhaseChecks } from "./phase-models.mjs";
import { runProcessChecks } from "./process-models.mjs";
import { runTransportChecks } from "./transport-models.mjs";
import { runExplorationChecks } from "./exploration-models.mjs";
import { runAssistantChecks } from "./assistant-models.mjs";
import { runFlowChecks } from "./flow-models.mjs";
import { runReactionChecks } from "./reaction-models.mjs";
import { runRealFluidChecks } from "./real-fluid-models.mjs";
import { runVariationalChecks } from "./variational-models.mjs";
import { runSurfaceChecks } from "./surface-models.mjs";
import { runChargeChecks } from "./charge-models.mjs";
import { runScaleChecks } from "./scale-models.mjs";
import { runChainFilmChecks } from "./chain-film-models.mjs";
import { runLayerChecks } from "./layer-models.mjs";
import { runBenchChecks } from "./bench-models.mjs";
import { runOneSumChecks } from "./one-sum-models.mjs";
import { runEquationChecks } from "./equation-models.mjs";
import { runCourseChecks } from "./course-models.mjs";
import { runSelfChecks } from "./self-check.mjs";
import { runSimulationChecks } from "./simulation-models.mjs";
import { runFreezingChecks } from "./freezing-models.mjs";
import { runCellChecks } from "./cell-models.mjs";

const suites = {
  assistant: runAssistantChecks,
  exchange: runExchangeChecks,
  finiteBath: runFiniteBathChecks,
  gas: runGasChecks,
  liquid: runLiquidChecks,
  matterExchange: runMatterExchangeChecks,
  mixture: runMixtureChecks,
  molecule: runMoleculeChecks,
  phase: runPhaseChecks,
  process: runProcessChecks,
  transport: runTransportChecks,
  exploration: runExplorationChecks,
  flow: runFlowChecks,
  reaction: runReactionChecks,
  realFluid: runRealFluidChecks,
  variational: runVariationalChecks,
  surface: runSurfaceChecks,
  charge: runChargeChecks,
  scale: runScaleChecks,
  chainFilm: runChainFilmChecks,
  layer: runLayerChecks,
  bench: runBenchChecks,
  oneSum: runOneSumChecks,
  equation: runEquationChecks,
  course: runCourseChecks,
  selfCheck: runSelfChecks,
  simulation: runSimulationChecks,
  freezing: runFreezingChecks,
  cells: runCellChecks,
};

export const results = {};
const failures = [];
for (const [name, run] of Object.entries(suites)) {
  try {
    results[name] = run();
    console.info(name, results[name]);
  } catch (error) {
    failures.push(new Error(`${name}: ${error.message}`, { cause: error }));
    console.error(name, error);
  }
}
if (failures.length) {
  throw new AggregateError(failures, `${failures.length} numerical suite(s) failed`);
}
