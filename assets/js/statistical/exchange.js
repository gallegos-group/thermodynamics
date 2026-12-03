import { equilibrium, Exchange, lazySwapMean, logChoose, multiplicities, seededRandom } from "./models.js";
import { allocationEntropy } from "./thermal-models.js";
import { playback, speedOptions } from "./playback.js";
import { chart, colors, indexed, integer, number, percent, range, select, setValue, stats, systems, table } from "./ui.js";

const windowSize = 480;
const { blue, crimson, gold } = colors;

export function monteCarlo(root, { showEntropy = false, compareBoundary = false, showRelaxation = false } = {}) {
  root.innerHTML = `
    <form class="experiment-controls">
      <div class="experiment-fields">
        ${range("sizeA", "Units in A", 4, 100, 20)}
        ${range("sizeB", "Units in B", 4, 100, 20)}
        ${showEntropy ? range("total", "Target total excitation fraction", 0, 1, 0.5, 0.01)
          : range("total", "Total excitation count n", 0, 40, 20)}
        ${select("initial", "Initial configuration", [
          ["max-a", "Maximum energy in A"], ["max-b", "Maximum energy in B"],
          ["balanced", "Approximately equal excitation fractions"], ["random", "Uniform random fixed-energy configuration"]
        ])}
        ${select("speed", "Playback speed", speedOptions)}
        ${compareBoundary ? select("rule", "Boundary rule", [
          ["all", "Allow swaps across A and B"], ["blocked", "Block cross-boundary proposals"]
        ]) : ""}
        <label>Random seed<input type="number" name="seed" min="0" max="4294967295" step="1" value="2026"></label>
      </div>
      <div class="experiment-actions">
        <button type="button" name="play">Play</button>
        <button type="button" name="step">Single attempt</button>
        <button type="button" name="restart">Reset run</button>
        <button type="button" name="clear">Clear histogram</button>
      </div>
    </form>
    ${compareBoundary ? "<p>Predict whether the time average for A will agree with the full-shell mean when cross-boundary proposals are blocked. Switch rules using the same seed and preparation to compare runs.</p>" : ""}
    <p><strong>Fictitious Monte Carlo time</strong> counts attempted updates. The histogram records every attempt, including unchanged states. Consecutive observations are correlated.</p>
    <div class="state-systems"></div>
    <div class="experiment-stats instant"></div>
    <p class="exchange-event"></p>
    <figure></figure><div class="trajectory-values"></div>
    <figure></figure><div class="experiment-stats sampling"></div><div class="histogram-values"></div>
    ${showEntropy ? '<figure></figure><div class="experiment-stats entropies"></div><div class="entropy-values"></div><p>Entropy-step counts accumulate since sampling was last cleared. The plot shows only the recent trajectory. Try clearing the samples after the initial transient.</p>' : ""}
    <details class="experiment-prompts"><summary>Questions to investigate</summary>
      <ul>
        <li>Predict what happens from the default allocation. Does energy in A decrease monotonically? Does the total change?</li>
        <li>Compare small and large systems at the same total excitation fraction. Compare fluctuations of energy and energy per unit.</li>
        <li>Put as much energy as possible in the smaller subsystem. Compare total energies and excitation fractions after redistribution.</li>
        <li>Pause far from the mean. Is that configuration forbidden, or simply less probable?</li>
        <li>Clear the histogram after the initial transient. Why does its agreement with theory improve statistically, without improving after every update?</li>
        <li>Reset with different seeds and the same initialization mode. Compare trajectories and their long-run distributions.</li>
      </ul>
    </details>`;

  const get = selector => root.querySelector(selector);
  const form = get("form");
  const fields = form.elements;
  const [trajectory, histogram, entropyFigure] = root.querySelectorAll("figure");
  const drawTrace = chart(trajectory, "Recent trajectory",
    "Crimson is nA, blue is nB. Horizontal dashed lines mark " +
    (compareBoundary ? "the equilibrium means for the accessible sector under the selected boundary rule." : "the equilibrium means.") +
    (showRelaxation ? " The gold dashed line is the exact ensemble mean of nA for the starting allocation under the lazy swap rule. A single run can depart from this prediction." : ""));
  const drawMass = chart(histogram, "Allocation probability mass", compareBoundary
    ? "Blue bars show time frequencies, crimson dots show the full-shell prediction, and a gold dot identifies the restricted sector prediction when enabled."
    : "Blue bars show empirical frequencies. Crimson dots show exact equilibrium probabilities.");
  const traceTable = table(get(".trajectory-values"), "Recent trajectory data",
    ["Attempt", "nA", "nB", ...(showRelaxation ? ["Expected nA from starting allocation"] : [])]);
  const massTable = table(get(".histogram-values"), "Empirical and exact probability masses", [
    "nA", "Observations", "Empirical mass", "Full-shell mass", ...(compareBoundary ? ["Accessible-sector mass"] : [])
  ]);
  const trace = new Uint16Array(windowSize);
  let model, exact, counts, traceLength, observations, eventLabel, firstAllocation;
  let entropyByCount, entropyChanges, shellEntropy, modalEntropy;
  const drawEntropy = showEntropy ? chart(entropyFigure, "Recent allocation entropy", "Solid crimson follows the allocation. The lower dashed line is the modal entropy, and the upper dashed line is the full-shell entropy. They coincide when only one allocation is allowed.") : null;
  const entropyTable = showEntropy ? table(get(".entropy-values"), "Recent allocation entropy data", ["Attempt", "Allocation entropy / kB"]) : null;
  const pause = playback(root, fields, step, render);

  function clear() {
    observations = 0;
    counts.fill(0);
    entropyChanges = [0, 0, 0];
  }

  function reset() {
    pause();
    const a = fields.sizeA.valueAsNumber;
    const b = fields.sizeB.valueAsNumber;
    if (!showEntropy) fields.total.max = a + b;
    const n = showEntropy ? Math.round((a+b) * fields.total.valueAsNumber) : fields.total.valueAsNumber;
    const seed = fields.seed.validity.valid && fields.seed.value !== "" ? fields.seed.valueAsNumber : 2026;
    if (fields.seed.value !== String(seed)) fields.seed.value = seed;
    exact = equilibrium(a, b, n);
    if (showEntropy) {
      shellEntropy = logChoose(a+b,n);
      entropyByCount = exact.mass.map((_,i) => allocationEntropy(a,b,n,exact.min+i));
      modalEntropy = Math.max(...entropyByCount);
    }
    model = new Exchange(a, b, n, fields.initial.value, seededRandom(seed),
      compareBoundary && fields.rule.value === "blocked");
    firstAllocation = model.countA;
    counts = new Float64Array(a + 1);
    clear();
    traceLength = 1;
    trace[0] = model.countA;
    eventLabel = "Ready to attempt an update.";
    for (const input of [fields.sizeA, fields.sizeB, fields.total]) setValue(root, input, input.value);
    render();
  }

  function step() {
    const old = model.countA;
    eventLabel = model.step();
    if (showEntropy) {
      const delta = entropyByCount[model.countA-exact.min] - entropyByCount[old-exact.min];
      entropyChanges[delta < -1e-10 ? 0 : delta > 1e-10 ? 2 : 1]++;
    }
    counts[model.countA]++;
    observations++;
    trace[model.attempts % windowSize] = model.countA;
    traceLength = Math.min(traceLength + 1, windowSize);
  }

  function render(batch = 0) {
    const { countA, sizeA, state, total, attempts } = model;
    const countB = total - countA;
    systems(get(".state-systems"), [
      { title: "System A", state: state.subarray(0, sizeA), color: "system-a" },
      { title: "System B", state: state.subarray(sizeA), color: "system-b" }
    ]);
    stats(get(".instant"), [
      ["Attempted updates", integer(attempts)], ["Instantaneous energy A", countA + " ε"],
      ["Instantaneous energy B", countB + " ε"], ["Conserved total energy", `${total} ε (${percent(exact.fraction)} excited)`]
    ]);
    get(".exchange-event").textContent = batch > 1 ? `Last of ${batch} attempts: ${eventLabel}.` : eventLabel;

    const start = attempts - traceLength + 1;
    const end = Math.max(start + 10, attempts);
    const accessibleMean = model.restrictBoundary ? firstAllocation : exact.mean;
    const traceA = Array.from({ length: traceLength }, (_, index) => [start + index, trace[(start + index) % windowSize]]);
    const series = [{ points: traceA, color: crimson }, { points: traceA.map(([t, k]) => [t, total - k]), color: blue }];
    const expectedA = t => lazySwapMean(state.length, firstAllocation, exact.mean, t);
    if (showRelaxation) {
      const prediction = traceA.map(([t]) => [t, expectedA(t)]);
      series.push({ points: prediction, color: gold, dash: true });
    }
    drawTrace({ series,
      domain: [start, end], xTicks: [start, Math.round((start + end) / 2), end], yMax: Math.max(model.sizeA, state.length - sizeA),
      xLabel: "Attempted updates", yLabel: "Excitations", marks: [
        { axis: "y", value: accessibleMean, color: crimson }, { axis: "y", value: total - accessibleMean, color: blue }
      ] });
    traceTable(() => traceA.map(([t, k]) => [integer(t), k, total - k,
      ...(showRelaxation ? [number(expectedA(t))] : [])]));

    const exactMass = indexed(exact.mass, exact.min);
    const empirical = exactMass.map(([k]) => [k, observations ? counts[k] / observations : 0]);
    const massSeries = [{ points: empirical, color: blue, style: "bars" }, { points: exactMass, color: crimson, style: "points" }];
    if (model.restrictBoundary) massSeries.push({ points: [[firstAllocation, 1]], color: "#866015", style: "points" });
    drawMass({ series: massSeries,
      domain: [-0.5, sizeA + 0.5], xTicks: [0, Math.round(sizeA / 2), sizeA], xLabel: "Excitations in A (nA)", yLabel: "Probability mass" });
    massTable(() => exactMass.map(([k, mass], i) => [
      k, integer(counts[k]), observations ? number(empirical[i][1]) : "—", number(mass),
      ...(compareBoundary ? [model.restrictBoundary ? Number(k === firstAllocation) : number(mass)] : [])
    ]));
    const sampleMean = empirical.reduce((sum, [k, value]) => sum + k * value, 0);
    const sampleVariance = empirical.reduce((sum, [k, value]) => sum + (k - sampleMean) ** 2 * value, 0);
    const distance = exactMass.reduce((sum, [, mass], i) => sum + Math.abs(mass - empirical[i][1]), 0) / 2;
    stats(get(".sampling"), [
      ["Recorded observations", integer(observations)], ["Empirical mean nA", observations ? number(sampleMean) : "—"],
      ["Empirical SD", observations ? number(Math.sqrt(sampleVariance)) : "—"],
      ...(compareBoundary ? [
        ["Full-shell mean nA", number(exact.mean)],
        ["Full-shell SD nA", number(Math.sqrt(exact.variance))],
        ["Accessible-sector mean nA", number(accessibleMean)],
        ["Accessible-sector SD nA", number(model.restrictBoundary ? 0 : Math.sqrt(exact.variance))],
        ["Accessible microstates", integer(multiplicities(sizeA, state.length-sizeA, total, firstAllocation)[model.restrictBoundary ? "product" : "total"])]
      ] : [["Exact mean nA", number(exact.mean)], ["Exact SD", number(Math.sqrt(exact.variance))]]),
      [compareBoundary ? "Histogram distance to full shell (total variation)" : "Histogram distance (total variation)",
        observations ? number(distance) : "—"]
    ]);
    if (showEntropy) {
      const points = traceA.map(([t,k]) => [t, entropyByCount[k-exact.min]]);
      drawEntropy({ series: [{ points, color: crimson }], domain: [start,end],
        xTicks: [start, Math.round((start+end)/2),end], yMax: shellEntropy+1,
        xLabel: "Attempted updates", yLabel: "Allocation entropy / kB", marks: [
          { axis: "y", value: modalEntropy, color: blue },
          { axis: "y", value: shellEntropy, color: "#866015" }
        ] });
      entropyTable(() => points.map(([t,s]) => [integer(t),number(s)]));
      stats(get(".entropies"), [
        ["Entropy A / kB",number(logChoose(sizeA,countA))],
        ["Entropy B / kB",number(logChoose(state.length-sizeA,countB))],
        ["Allocation entropy / kB",number(entropyByCount[countA-exact.min])],
        ["Modal allocation entropy / kB",number(modalEntropy)],
        ["Fixed shell entropy / kB",number(shellEntropy)],
        ["Entropy increases",integer(entropyChanges[2])],
        ["Entropy decreases",integer(entropyChanges[0])],
        ["Entropy unchanged",integer(entropyChanges[1])]
      ]);
    }
  }
  fields.restart.addEventListener("click", reset);
  fields.clear.addEventListener("click", () => { clear(); render(); });
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", event => {
    if (event.target.matches('input[type="range"]')) reset();
  });
  fields.initial.addEventListener("change", reset);
  if (compareBoundary) fields.rule.addEventListener("change", reset);
  fields.seed.addEventListener("change", reset);
  reset();
}
