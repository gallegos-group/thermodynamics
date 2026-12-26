import { bestKnobs, instruments, measure, miss, sweep } from "./bench-models.js";
import { ticks } from "./exploration-experiments.js";
import { chart, colors, number, range, select, setValue, stats, table } from "./ui.js";

const palette = [colors.blue, colors.crimson, colors.gold, "#3f7350", "#6b4c93", "#5b6170"];
const enough = 6, most = 400;
const finite = points => points.filter(point => point.every(Number.isFinite));
const field = item => item.choices ? select(item.key, item.label, item.choices, item.value)
  : range(item.key, item.label, item.min, item.max, item.value, item.step);

function limits(values, floor) {
  const low = Math.min(...values), high = Math.max(...values), margin = .06 * (high - low) || .05 * Math.abs(high) || 1;
  return [floor === undefined || low < floor ? low - margin : floor, high + margin];
}

function bench(root, name) {
  const instrument = instruments[name], { settings, models, views, fitBy = [] } = instrument;
  const store = "thermodynamics-bench:" + name;
  root.innerHTML = `<p class="prediction"><strong>The instrument.</strong> ${instrument.about}</p>
    <form class="experiment-controls" data-part="settings"><div class="experiment-fields">${settings.map(field).join("")}</div>
      <div class="experiment-actions"><button type="submit">Measure</button><button type="button" data-do="sweep">Measure ten along the range</button><button type="button" data-do="clear">Throw away all readings</button></div>
      <p class="bench-reading" role="status"></p></form>
    ${views.length > 1 ? `<div class="experiment-fields">${select("view", "Draw", views.map((view, i) => [String(i), view.name]))}</div>` : ""}
    <figure></figure><ul class="bench-legend"></ul>
    <form class="experiment-controls" data-part="models"><div class="experiment-fields">${select("model", "Try an explanation", [["", "None yet"], ...models.map((model, i) => [String(i), model.name])])}</div>
      <div class="experiment-fields" data-part="knobs"></div>
      <div class="experiment-actions"><button type="button" data-do="fit">Find the best values</button></div></form>
    <div class="experiment-stats"></div><p class="interpretation" role="status"></p><figure></figure><div data-part="table"></div>
    <p class="experiment-link">${instrument.source}</p>`;
  const part = key => root.querySelector(`[data-part="${key}"]`);
  const form = part("settings"), theory = part("models"), knobs = part("knobs"), legend = root.querySelector(".bench-legend");
  const view = root.querySelector('[name="view"]'), fit = root.querySelector('[data-do="fit"]'), status = root.querySelector(".bench-reading");
  const [figure, left] = root.querySelectorAll("figure");
  const plot = chart(figure, "Your readings", "Points are measurements. Lines are the explanation that you try.");
  const residuals = chart(left, "What is left over", "Reading minus explanation, in units of the noise. A good explanation leaves no pattern.");
  const report = table(part("table"), "Your readings as a table", [...settings.map(item => item.label), instrument.unit]);
  const sweepSetting = settings.find(item => item.key === instrument.sweep);
  const others = settings.filter(item => item !== sweepSetting);
  let readings = [];
  try {
    readings = (JSON.parse(localStorage.getItem(store)) || []).filter(item =>
      Number.isFinite(item.reading) && settings.every(({ key }) => item.settings?.[key] !== undefined));
  } catch {
    // The bench works without storage. Readings are then lost when the page closes.
  }

  const read = () => Object.fromEntries(settings.map(({ key, choices }) => [key, choices ? form.elements[key].value : form.elements[key].valueAsNumber]));
  const text = (item, value) => item.choices ? item.choices.find(([key]) => key === value)?.[1] ?? value : item.show ? item.show(value) : number(value);
  const groupOf = values => others.map(item => text(item, values[item.key])).join(", ") || "Readings";
  const model = () => models[theory.elements.model.value];
  const parameters = () => Object.fromEntries(model().knobs.map(({ key }) => [key, theory.elements[key].valueAsNumber]));

  function update() {
    const current = read(), groups = new Map();
    for (const item of settings) if (!item.choices) setValue(root, form.elements[item.key], text(item, current[item.key]));
    for (const item of readings) {
      const key = groupOf(item.settings);
      if (!groups.has(key)) groups.set(key, { color: palette[groups.size % palette.length], items: [] });
      groups.get(key).items.push(item);
    }
    const shown = views[view?.value ?? 0], place = ({ settings: s, reading }) => [shown.x(s, reading), shown.y(s, reading)];
    const covered = readings.filter(item => fitBy.every(key => item.settings[key] === current[key]));
    const ready = covered.length >= enough, chosen = ready ? model() : undefined, values = chosen && parameters();
    theory.elements.model.disabled = !ready;
    knobs.hidden = fit.hidden = !chosen || !chosen.knobs.length;
    if (chosen) for (const knob of chosen.knobs) setValue(root, theory.elements[knob.key], number(values[knob.key]));

    const [first, last] = shown.reach ?? [sweepSetting.min, sweepSetting.max];
    const series = [], points = [];
    for (const { color, items } of groups.values()) {
      const dots = finite(items.map(place));
      series.push({ style: "points", color, points: dots });
      points.push(...dots);
      if (chosen && covered.includes(items[0])) {
        series.push({ color, points: finite(Array.from({ length: 241 }, (_, i) => {
          const s = { ...items[0].settings, [sweepSetting.key]: first + (last - first) * i / 240 };
          return [shown.x(s, 0), shown.y(s, chosen.predict(s, values))];
        })) });
      }
    }
    const edge = value => shown.x({ ...current, [sweepSetting.key]: value }, 0);
    const xs = [...points.map(point => point[0]), ...(shown.reach || !points.length ? [edge(first), edge(last)] : [])].filter(Number.isFinite);
    const [left0, right0] = limits(xs), ys = points.map(point => point[1]);
    const [bottom, top] = ys.length ? limits(ys, shown.yMin) : [0, 1], high = shown.yMax ?? top;
    const frame = { domain: [left0, right0], xTicks: ticks(left0, right0), xLabel: shown.xLabel };
    plot({ ...frame, series, yMin: bottom, yMax: high, yTicks: ticks(bottom, high), yLabel: shown.yLabel });

    legend.replaceChildren(...[...groups].map(([key, { color, items }]) => {
      const entry = document.createElement("li"), swatch = document.createElement("span"), button = document.createElement("button");
      swatch.className = "bench-swatch"; swatch.style.background = color;
      button.type = "button"; button.textContent = "Remove"; button.setAttribute("aria-label", `Remove readings: ${key}`);
      button.addEventListener("click", () => { readings = readings.filter(item => !items.includes(item)); save(); update(); });
      entry.append(swatch, `${key} (${items.length}) `, button);
      return entry;
    }));

    left.hidden = !chosen;
    let note = ready ? "Choose an explanation, turn its knobs, and see how close it comes." : `Take at least ${enough} readings${fitBy.length ? " of this sample" : ""} before you try an explanation.`;
    if (chosen) {
      const off = miss(instrument, chosen, values, covered);
      const gaps = covered.map(item => ({ item, gap: (item.reading - chosen.predict(item.settings, values)) / instrument.noise(item.settings, item.reading) }));
      stats(root.querySelector(".experiment-stats"), [["Readings explained at once", covered.length], ["Typical miss / noise", off > 1e4 ? "very large" : number(Number(off.toPrecision(3)))], ["Knobs turned", chosen.knobs.length]]);
      const scale = Math.max(3, Math.min(50, Math.max(...gaps.map(({ gap }) => Math.abs(gap))))) * 1.1;
      residuals({ ...frame, series: [...groups.values()].map(({ color, items }) => ({ style: "points", color, points: finite(gaps.filter(({ item }) => items.includes(item)).map(({ item, gap }) => [place(item)[0], gap])) })),
        marks: [{ value: 0, color: colors.gold, axis: "y" }], yMin: -scale, yMax: scale, yTicks: ticks(-scale, scale), yLabel: "Left over / noise" });
      note = off < 1.4 ? "The explanation misses by no more than the noise. Before you believe it, ask what else would fit, and where the two would part."
        : off < 3 ? "Close, but the misses are larger than the noise. Do the points left over make a pattern?"
          : chosen.knobs.length ? "This explanation misses by much more than the noise. Try its best values. If it still misses, it is wrong or something is missing."
            : "This explanation misses by much more than the noise, and it has no knob to turn.";
    } else root.querySelector(".experiment-stats").replaceChildren();
    root.querySelector(".interpretation").textContent = note;
    report(() => readings.map(({ settings: s, reading }) => [...settings.map(item => text(item, s[item.key])), number(Number(reading.toPrecision(4)))]));
  }

  function save() {
    try {
      localStorage.setItem(store, JSON.stringify(readings));
    } catch {
      // See above.
    }
  }
  function take(list) {
    const taken = list.map(values => measure(instrument, values));
    readings = [...readings, ...taken].slice(-most);
    status.textContent = taken.length > 1 ? `${taken.length} readings added.` : `Reading: ${number(Number(taken[0].reading.toPrecision(4)))} · ${instrument.unit}`;
    save();
    update();
  }

  form.addEventListener("input", update);
  form.addEventListener("submit", event => { event.preventDefault(); take([read()]); });
  root.querySelector('[data-do="sweep"]').addEventListener("click", () => take(sweep(instrument, read())));
  root.querySelector('[data-do="clear"]').addEventListener("click", () => {
    readings = []; status.textContent = "All readings are gone."; save(); update();
  });
  theory.addEventListener("submit", event => event.preventDefault());
  theory.elements.model.addEventListener("change", () => {
    knobs.innerHTML = (model()?.knobs || []).map(field).join("");
    update();
  });
  knobs.addEventListener("input", update);
  fit.addEventListener("click", () => {
    const current = read(), covered = readings.filter(item => fitBy.every(key => item.settings[key] === current[key]));
    for (const [key, value] of Object.entries(bestKnobs(instrument, model(), covered))) theory.elements[key].value = value;
    update();
  });
  view?.addEventListener("change", update);
  update();
}

export const benchLabs = Object.fromEntries(Object.keys(instruments).map(name => [name, root => bench(root, name)]));
