import { equilibrium, Exchange, seededRandom } from "./models.js";
import { chart, colors, indexed, integer, number, percent, range, select, setValue, stats, systems, table } from "./ui.js";

const windowSize = 480;
const { blue, crimson } = colors;

export function monteCarlo(root) {
  root.innerHTML = `
    <form class="experiment-controls">
      <div class="experiment-fields">
        ${range("sizeA", "Units in A", 4, 100, 20)}
        ${range("sizeB", "Units in B", 4, 100, 20)}
        ${range("total", "Total excitation count n", 0, 40, 20)}
        ${select("initial", "Initial configuration", [
          ["max-a", "Maximum energy in A"], ["max-b", "Maximum energy in B"],
          ["balanced", "Approximately equal excitation fractions"], ["random", "Uniform random fixed-energy configuration"]
        ])}
        ${select("speed", "Playback speed", [[1, "1 attempt per redraw"], [8, "8 attempts per redraw"],
          [64, "64 attempts per redraw"], [256, "256 attempts per redraw"]])}
        <label>Random seed<input type="number" name="seed" min="0" max="4294967295" step="1" value="2026"></label>
      </div>
      <div class="experiment-actions">
        <button type="button" name="play">Play</button>
        <button type="button" name="step">Single attempt</button>
        <button type="button" name="restart">Reset run</button>
        <button type="button" name="clear">Clear histogram</button>
      </div>
    </form>
    <p><strong>Fictitious Monte Carlo time</strong> counts attempted updates. The histogram records every attempt, including unchanged states. Consecutive observations are correlated.</p>
    <div class="state-systems"></div>
    <div class="experiment-stats instant"></div>
    <p class="exchange-event"></p>
    <figure></figure><div class="trajectory-values"></div>
    <figure></figure><div class="experiment-stats sampling"></div><div class="histogram-values"></div>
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
  const [trajectory, histogram] = root.querySelectorAll("figure");
  const drawTrace = chart(trajectory, "Recent trajectory", "Crimson is nA, blue is nB. Dashed lines mark the corresponding theoretical means.");
  const drawMass = chart(histogram, "Allocation probability mass", "Blue bars show empirical frequencies. Crimson dots show exact equilibrium probabilities.");
  const traceTable = table(get(".trajectory-values"), "Recent trajectory data", ["Attempt", "nA", "nB"]);
  const massTable = table(get(".histogram-values"), "Empirical and exact probability masses", ["nA", "Observations", "Empirical mass", "Exact mass"]);
  const trace = new Uint16Array(windowSize);
  let model, exact, counts, traceLength, observations, eventLabel;
  let pending = null;

  function pause() {
    if (pending !== null) cancelAnimationFrame(pending);
    pending = null;
    fields.play.textContent = "Play";
    fields.step.disabled = false;
  }

  function clear() {
    observations = 0;
    counts.fill(0);
  }

  function reset() {
    pause();
    const a = fields.sizeA.valueAsNumber;
    const b = fields.sizeB.valueAsNumber;
    fields.total.max = a + b;
    const n = fields.total.valueAsNumber;
    const seed = fields.seed.validity.valid && fields.seed.value !== "" ? fields.seed.valueAsNumber : 2026;
    if (fields.seed.value !== String(seed)) fields.seed.value = seed;
    exact = equilibrium(a, b, n);
    model = new Exchange(a, b, n, fields.initial.value, seededRandom(seed));
    counts = new Float64Array(a + 1);
    clear();
    traceLength = 1;
    trace[0] = model.countA;
    eventLabel = "Ready to attempt an update.";
    for (const input of [fields.sizeA, fields.sizeB, fields.total]) setValue(root, input, input.value);
    render();
  }

  function step() {
    eventLabel = model.step();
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
    const traceA = Array.from({ length: traceLength }, (_, index) => [start + index, trace[(start + index) % windowSize]]);
    drawTrace({ series: [{ points: traceA, color: crimson }, { points: traceA.map(([t, k]) => [t, total - k]), color: blue }],
      domain: [start, end], xTicks: [start, Math.round((start + end) / 2), end], yMax: Math.max(model.sizeA, state.length - sizeA),
      xLabel: "Attempted updates", yLabel: "Excitations", marks: [
        { axis: "y", value: exact.mean, color: crimson }, { axis: "y", value: total - exact.mean, color: blue }
      ] });
    traceTable(() => traceA.map(([t, k]) => [integer(t), k, total - k]));

    const exactMass = indexed(exact.mass, exact.min);
    const empirical = exactMass.map(([k]) => [k, observations ? counts[k] / observations : 0]);
    drawMass({ series: [{ points: empirical, color: blue, style: "bars" }, { points: exactMass, color: crimson, style: "points" }],
      domain: [-0.5, sizeA + 0.5], xTicks: [0, Math.round(sizeA / 2), sizeA], xLabel: "Excitations in A (nA)", yLabel: "Probability mass" });
    massTable(() => exactMass.map(([k, mass], i) => [k, integer(counts[k]), observations ? number(empirical[i][1]) : "—", number(mass)]));
    const sampleMean = empirical.reduce((sum, [k, value]) => sum + k * value, 0);
    const sampleVariance = empirical.reduce((sum, [k, value]) => sum + (k - sampleMean) ** 2 * value, 0);
    const distance = exactMass.reduce((sum, [, mass], i) => sum + Math.abs(mass - empirical[i][1]), 0) / 2;
    stats(get(".sampling"), [
      ["Recorded observations", integer(observations)], ["Empirical mean nA", observations ? number(sampleMean) : "—"],
      ["Empirical SD", observations ? number(Math.sqrt(sampleVariance)) : "—"],
      ["Exact mean nA", number(exact.mean)], ["Exact SD", number(Math.sqrt(exact.variance))],
      ["Histogram distance (total variation)", observations ? number(distance) : "—"]
    ]);
  }

  let previousRender = 0;
  function frame(now) {
    // Cap redraws at 30 Hz. The simulation still counts every attempt in each displayed batch.
    if (now - previousRender >= 32) {
      const batch = Number(fields.speed.value);
      for (let i = 0; i < batch; i++) step();
      previousRender = now;
      render(batch);
    }
    pending = requestAnimationFrame(frame);
  }

  fields.play.addEventListener("click", () => {
    if (pending !== null) {
      pause();
    } else {
      fields.play.textContent = "Pause";
      fields.step.disabled = true;
      pending = requestAnimationFrame(frame);
    }
  });
  fields.step.addEventListener("click", () => {
    step();
    render();
  });
  fields.restart.addEventListener("click", reset);
  fields.clear.addEventListener("click", () => { clear(); render(); });
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", event => {
    if (event.target.matches('input[type="range"]')) reset();
  });
  fields.initial.addEventListener("change", reset);
  fields.seed.addEventListener("change", reset);
  reset();
}
