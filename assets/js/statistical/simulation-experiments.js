import { playback } from "./playback.js";
import { blue, crimson, dot, gold, line, samples } from "./process-ui.js";
import { carefulPrice, carefulPressure, crossing, gasSide, liquidSide, measuredArgon, saturation, thick } from "./simulation-data.js";
import { climb, crudePressure, dance, flatSpeeds, ladderShares, rules, simulate } from "./simulation-models.js";
import { chart, number, percent, range, select, setValue, stats, table } from "./ui.js";

const bars = (points, color, step = 1) => ({ style: "bars", step, color, points });

export const simulationDefinitions = {
  "a-rule-for-yes-and-no": {
    fields: select("rule", "Your rule", Object.entries(rules).map(([key, { name }]) => [key, name]), "always")
      + range("t", "Temperature kT / step", .5, 6, 2, .1) + range("power", "Moves tried, 10 to the power", 2, 6, 5, .5),
    presets: [["Never uphill", { rule: "downhill" }], ["Boltzmann’s chance", { rule: "boltzmann" }], ["Another good rule", { rule: "shy" }], ["Too few moves", { rule: "boltzmann", power: 2 }]],
    prompt: "A molecule stands on a ladder with twelve rungs. It tries random steps, and your rule says yes or no. Which rule makes it spend its time as nature does?",
    plots: [["Time spent on each rung", "Blue bars: your rule. Gold points: the shares exp(−E/kT) that a warm bath gives."]],
    headings: ["Rung", "Your rule (%)", "Warm bath (%)"],
    evaluate({ rule, t, power }) {
      const mine = climb({ rule, t, moves: Math.round(10 ** power) }), nature = ladderShares(t), mean = list => list.reduce((sum, x, i) => sum + x * i, 0);
      const miss = mine.reduce((sum, x, i) => sum + Math.abs(x - nature[i]), 0) / 2;
      return {
        stats: [["Average height, your rule", mean(mine)], ["Average height, warm bath", mean(nature)], ["Time on the wrong rung", `${(100 * miss).toFixed(1)}%`]],
        note: miss < .02 ? "Your rule agrees with the bath. It never needed to know the sum of all the weights."
          : ["boltzmann", "shy"].includes(rule) ? "The rule is right, but there are too few moves. Give it more time."
            : rule === "always" ? "Every rung is equally popular. This is a bath without a temperature, or an infinitely hot one."
              : rule === "downhill" ? "The molecule falls and never gets up. This is absolute zero, whatever the temperature slider says." : "Some climbing is allowed, but the rule does not look at the temperature. It fits one temperature by accident. Can you find it?",
        plots: [{ series: [bars(mine.map((x, i) => [i, x])), { style: "points", color: gold, points: nature.map((x, i) => [i, x]) }].map((s, i) => i ? s : { ...s, color: blue }), domain: [-.6, 11.6], xTicks: [0, 2, 4, 6, 8, 10], yMax: 1.1 * Math.max(...mine, ...nature), yFormat: percent, xLabel: "Rung", yLabel: "Share of the time" }],
        rows: mine.map((x, i) => [i, 100 * x, 100 * nature[i]])
      };
    }
  },
  "where-two-phases-agree": {
    fields: select("t", "Temperature kT/ε", Object.keys(thick).map(t => [t, t]), "1.0") + range("gas", "Density of the vapor", .003, .12, .06, .0005) + range("liquid", "Density of the liquid", .54, .85, .75, .001),
    configure(fields, changed) {
      const limits = [["gas", gasSide(fields.t.value)], ["liquid", liquidSide(fields.t.value)]];
      if (changed === "t" || fields.gas.max !== String(limits[0][1][1])) for (const [name, [low, high]] of limits) { fields[name].min = low; fields[name].max = high; }
    },
    presets: [["Show the answer", ({ t }) => { const both = crossing(t); return { gas: both.gas, liquid: both.liquid }; }]],
    prompt: "Give the vapor and the liquid the same pressure and the same price of one more molecule. You need both. How far apart will the two densities be?",
    plots: [["Pressure and price", "Every point of a curve is one density. Blue: vapor. Crimson: liquid. The two dots are your choices."], ["Where the two phases meet", "Gold points: a published simulation of the same molecules. Dashed: measured argon. Your two densities are the dots."]],
    headings: ["kT/ε", "Vapor, this book", "Vapor, published", "Liquid, this book", "Liquid, published", "Pressure, this book", "Pressure, published"],
    evaluate({ t, gas, liquid }) {
      const p = [carefulPressure(t, gas), carefulPressure(t, liquid)], m = [carefulPrice(t, gas), carefulPrice(t, liquid)], both = crossing(t);
      const near = Math.abs(p[0] - p[1]) < .004, same = Math.abs(m[0] - m[1]) < .02, curve = ([low, high]) => samples(50).map(s => low + (high - low) * s).map(d => [carefulPrice(t, d), carefulPressure(t, d)]);
      const [a, b] = [curve(gasSide(t)), curve(liquidSide(t))], inside = points => points.filter(([, y]) => y > -.01 && y < 3 * both.pressure);
      const shown = [...inside(a), ...inside(b)].map(q => q[0]), left = both.price - .55 * Number(t), right = both.price + .12;
      return {
        stats: [["Pressure of the vapor", p[0]], ["Pressure of the liquid", p[1]], ["Price in the vapor", m[0]], ["Price in the liquid", m[1]]],
        note: near && same ? "Both agree. Nothing pushes the boundary, and no molecule gains by crossing it. You have found the boiling line."
          : near ? `The pressures agree, but molecules still move into the ${m[0] > m[1] ? "liquid" : "vapor"}, where they are cheaper.` : same ? `The prices agree, but the ${p[0] > p[1] ? "vapor" : "liquid"} pushes harder.`
            : `Molecules would move into the ${m[0] > m[1] ? "liquid" : "vapor"}, and the ${p[0] > p[1] ? "vapor" : "liquid"} pushes harder.`,
        plots: [
          { series: [line(a), line(b, crimson), dot(m[0], p[0], blue), dot(m[1], p[1], crimson)], domain: [Math.min(left, m[0], m[1]) - .02, Math.max(right, m[0], m[1]) + .02], yMin: Math.min(-.02, p[1] * 1.1), yMax: Math.max(2.2 * both.pressure, ...p) * 1.05, xFormat: value => value.toFixed(2), yFormat: value => value.toFixed(3), xLabel: "Price of one more molecule, μ/ε", yLabel: "Pressure Pσ³/ε" },
          { series: [{ style: "points", color: gold, points: saturation.flatMap(([T, g, l]) => [[g, T], [l, T]]) }, line([...measuredArgon.map(([T, g]) => [g, T]), ...measuredArgon.map(([T, , l]) => [l, T]).reverse()], "#5b6170", { dash: true }), dot(gas, Number(t), blue), dot(liquid, Number(t), crimson)],
            domain: [0, .9], xTicks: [0, .2, .4, .6, .8], yMin: .65, yMax: 1.35, yTicks: [.7, .8, .9, 1, 1.1, 1.2, 1.3], xLabel: "Density ρσ³", yLabel: "Temperature kT/ε" }
        ],
        rows: Object.keys(thick).map(key => { const c = crossing(key), [, g, l, q] = saturation.find(([T]) => T === Number(key)); return [Number(key), c.gas, g, c.liquid, l, c.pressure, q]; })
      };
    }
  }
};

// One run of 32 to 256 molecules in three dimensions. The reader's points stay on the chart until they are removed.
function ownLiquid(root) {
  root.innerHTML = `<p class="prediction"><strong>Predict.</strong> Van der Waals gave you a curve. Your own molecules will give you a point. Will the point lie above the dashed curve or below it?</p>
    <form class="experiment-controls"><div class="experiment-fields">
      ${select("t", "Temperature kT/ε", [["2.0", "2.0"], ["1.5", "1.5"]])}${range("density", "Density ρσ³", .05, .8, .5, .05)}
      ${select("count", "Molecules in the box", [["32", "32"], ["108", "108"], ["256", "256"]], "108")}${select("sweeps", "Moves for each molecule", [["100", "100, a short look"], ["1000", "1000"], ["4000", "4000, be patient"]], "1000")}</div>
      <div class="experiment-actions"><button type="button" name="run">Run the molecules</button><button type="button" name="clear">Remove my points</button></div><p class="bench-reading" role="status"></p></form>
    <div class="experiment-stats"></div><p class="interpretation"></p><figure></figure><figure></figure><div class="run-table"></div>`;
  const form = root.querySelector("form"), fields = form.elements, status = root.querySelector(".bench-reading"), [one, two] = root.querySelectorAll("figure");
  const push = chart(one, "Pressure", "Crimson points are your runs. Blue: long runs of the same molecules. Dashed: van der Waals with constants from the same molecule. Gold: ideal gas.");
  const price = chart(two, "Price of one more molecule, beyond the ideal gas", "Your points come from molecules that knock and are not let in. Blue: long runs.");
  const report = table(root.querySelector(".run-table"), "Your runs", ["kT/ε", "Density", "Molecules", "Moves each", "Pressure", "± (one standard error)", "Price beyond ideal", "±"]);
  let runs = [], seed = 20;
  const draw = () => {
    const t = fields.t.value, T = Number(t), grid = samples(40).map(s => .01 + .79 * s), mine = runs.filter(run => run.t === t), last = runs.at(-1);
    setValue(root, fields.density, number(fields.density.valueAsNumber));
    push({ series: [line(grid.map(d => [d, d * T]), gold), line(grid.filter(d => d < .46).map(d => [d, crudePressure(d, T)]), blue, { dash: true }), line(grid.map(d => [d, carefulPressure(t, d)])), { style: "points", color: crimson, points: mine.map(r => [r.density, r.pressure.mean]) }],
      domain: [0, .82], xTicks: [0, .2, .4, .6, .8], yMin: T < 2 ? -.5 : 0, yMax: T < 2 ? 3.5 : 6, xLabel: "Density ρσ³", yLabel: "Pressure Pσ³/ε" });
    price({ series: [line([[0, 0], [.82, 0]], gold), line(grid.map(d => [d, carefulPrice(t, d) - T * Math.log(d)])), { style: "points", color: crimson, points: mine.map(r => [r.density, r.price - T * Math.log(r.density)]) }],
      domain: [0, .82], xTicks: [0, .2, .4, .6, .8], yMin: -3, yMax: 3, xLabel: "Density ρσ³", yLabel: "(μ − μ ideal)/ε" });
    stats(root.querySelector(".experiment-stats"), last ? [["Your pressure", `${number(+last.pressure.mean.toFixed(3))} ± ${number(+last.pressure.error.toFixed(3))}`], ["Long run", number(+carefulPressure(last.t, last.density).toFixed(3))], ["Moves accepted", percent(+last.accepted.toFixed(2))], ["Visitors who would like to stay", `${number(+(100 * last.useful).toPrecision(2))}%`]] : [["Your runs", "none yet"]]);
    root.querySelector(".interpretation").textContent = !last ? "Choose a density and press the button." : last.density >= .7 ? "It is crowded. Almost every visitor lands on somebody, so the price rests on a few lucky ones. Repeat the run and compare."
      : last.density <= .15 ? "In a thin fluid nearly every move is allowed, and most visitors find room." : "Run the same settings again. The points scatter by about the stated error, because every run throws other dice.";
    report(() => runs.map(r => [r.t, number(r.density), r.count, r.sweeps, r.pressure.mean.toFixed(3), r.pressure.error.toFixed(3), (r.price - Number(r.t) * Math.log(r.density)).toFixed(3), r.priceError.toFixed(3)]));
  };
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", draw);
  fields.run.addEventListener("click", () => {
    const settings = { t: fields.t.value, density: fields.density.valueAsNumber, count: Number(fields.count.value), sweeps: Number(fields.sweeps.value) };
    status.textContent = "The molecules are moving …";
    fields.run.disabled = true;
    setTimeout(() => {
      const start = performance.now(), result = simulate({ ...settings, t: Number(settings.t), warm: Math.min(500, 100 + settings.sweeps / 4), insertions: Math.max(50, Math.round(20000 / settings.sweeps * 5)), seed: seed++ });
      runs = [...runs, { ...settings, ...result }].slice(-60);
      status.textContent = `${(settings.count * settings.sweeps).toLocaleString("en")} moves in ${((performance.now() - start) / 1000).toFixed(1)} seconds.`;
      fields.run.disabled = false;
      draw();
    }, 30);
  });
  fields.clear.addEventListener("click", () => { runs = []; status.textContent = ""; draw(); });
  draw();
}

// Flat molecules that obey Newton's laws, drawn while they move.
function moving(root) {
  const psPerUnit = 2.15, argonWell = 120;
  root.innerHTML = `<p class="prediction"><strong>Predict.</strong> Nobody tells these molecules about gases, liquids, or crystals. They only push and pull each other. What will you see when you cool them?</p>
    <form class="experiment-controls"><div class="experiment-fields">
      ${range("t", "Temperature of the walls kT/ε", .1, 1.5, .8, .05)}${range("density", "Density (molecules per σ²)", .05, .8, .3, .05)}
      ${select("walls", "Walls", [["hold", "Hold the temperature"], ["alone", "Leave the molecules alone"]])}${select("speed", "Film speed", [["4", "Slow"], ["12", "Normal"], ["40", "Fast"]], "12")}</div>
      <div class="experiment-actions"><button type="button" name="play">Play</button><button type="button" name="step">One step</button><button type="button" name="reverse">Reverse every velocity</button><button type="button" name="corner">Start in the left third, left alone</button><button type="button" name="restart">Start again</button></div></form>
    <figure class="experiment-chart"><figcaption><strong>The molecules</strong> · Gold molecules started in the left third. A molecule that leaves on one side returns on the other.</figcaption><canvas role="img" aria-label="Moving molecules"></canvas></figure>
    <div class="experiment-stats"></div><p class="interpretation"></p><figure></figure><figure></figure><div class="run-table"></div>`;
  const form = root.querySelector("form"), fields = form.elements, canvas = root.querySelector("canvas"), context = canvas.getContext("2d"), [, one, two] = root.querySelectorAll("figure");
  const speeds = chart(one, "How fast are they?", "Blue bars: speeds counted since the last change. Gold: Maxwell’s curve for flat molecules at the present average temperature.");
  const energies = chart(two, "Where is the energy?", "Per molecule. Crimson: motion. Blue: attraction and repulsion. Gold: the sum.");
  const report = table(root.querySelector(".run-table"), "Recent energies", ["Time (ps, as argon)", "Motion", "Pair energy", "Sum"]);
  const count = 120, width = .25;
  let film, started, counted, tally, warmth, trace, steps;
  canvas.style.height = "auto"; canvas.style.aspectRatio = "2 / 1";
  const forget = () => { counted = 0; tally = Array(20).fill(0); warmth = 0; };
  const draw = () => {
    for (const name of ["t", "density"]) setValue(root, fields[name], number(fields[name].valueAsNumber));
    const box = canvas.getBoundingClientRect(), scale = globalThis.devicePixelRatio || 1, size = box.width / film.box[0];
    if (box.width > 1) {
      canvas.width = Math.round(box.width * scale); canvas.height = Math.round(box.height * scale); context.scale(scale, scale);
      context.fillStyle = "#faf8f3"; context.fillRect(0, 0, box.width, box.height);
      for (let i = 0; i < count; i++) for (const dx of [0, -film.box[0], film.box[0]]) for (const dy of [0, -film.box[1], film.box[1]]) {
        const px = (film.place[2 * i] + dx) * size, py = (film.place[2 * i + 1] + dy) * size;
        if (px < -size || py < -size || px > box.width + size || py > box.height + size) continue;
        context.beginPath(); context.arc(px, py, .5 * size, 0, 2 * Math.PI); context.fillStyle = started[i] ? gold : blue; context.fill(); context.strokeStyle = "#faf8f3"; context.stroke();
      }
    }
    const kinetic = film.kinetic() / count, potential = film.potential / count, t = film.temperature(), average = counted ? warmth / counted : t;
    const home = started.reduce((sum, mine, i) => sum + (mine && film.place[2 * i] < film.box[0] / 3), 0), near = potential < -2.2;
    stats(root.querySelector(".experiment-stats"), [["Time, as argon", `${(film.time * psPerUnit).toFixed(1)} ps`], ["Temperature now, kT/ε", t.toFixed(3)], ["The same for argon", `${Math.round(t * argonWell)} K`], ["Energy per molecule", (kinetic + potential).toFixed(4)], ["Gold molecules in the left third", `${home} of ${started.filter(Boolean).length}`]]);
    root.querySelector(".interpretation").textContent = steps === 0 ? "Press Play." : fields.walls.value === "alone" ? "No walls hold the temperature now. The sum of the energies stays almost constant, while motion and attraction trade with each other."
      : near ? "Most molecules have many neighbors. Look for rows. If the rows run through a whole cluster, it is a crystal." : potential < -.8 ? "Clusters form, lose molecules, and catch others. A drop and its vapor share the box." : "Mostly gas. Pairs meet and part again.";
    const total = Math.max(1, counted * count);
    speeds({ series: [bars(tally.map((n, i) => [(i + .5) * width, n / total / width]), blue, width), line(samples(60).map(s => 5 * s).map(v => [v, flatSpeeds(v, average)]), gold)], domain: [0, 5], xTicks: [0, 1, 2, 3, 4, 5], yMax: Math.max(1, .75 / Math.sqrt(average)), yFormat: value => value.toFixed(2), xLabel: "Speed, in √(ε/m)", yLabel: "Share per unit of speed" });
    const first = trace[0]?.[0] ?? 0, last = Math.max(first + 1, trace.at(-1)?.[0] ?? 1), pick = k => trace.map(row => [row[0], row[k]]), all = trace.flatMap(row => row.slice(1));
    energies({ series: [line(pick(1), crimson), line(pick(2)), line(pick(3), gold)], domain: [first, last], xFormat: value => value.toFixed(0), yMin: Math.min(-1, ...all) - .2, yMax: Math.max(1, ...all) + .2, yFormat: value => value.toFixed(1), xLabel: "Time (ps, as argon)", yLabel: "Energy per molecule / ε" });
    report(() => trace.filter((_, i) => i % 10 === 0).slice(-20).map(row => row.map(value => value.toFixed(2))));
  };
  const step = () => {
    film.step(); steps++;
    if (fields.walls.value === "hold" && steps % 10 === 0) { const t = film.temperature(); film.setTemperature(t + .1 * (fields.t.valueAsNumber - t)); }
    if (steps % 10 === 0) {
      counted++; warmth += film.temperature();
      for (let i = 0; i < count; i++) { const bin = Math.floor(Math.hypot(film.speed[2 * i], film.speed[2 * i + 1]) / width); if (bin < tally.length) tally[bin]++; }
    }
    if (steps % 20 === 0) { const kinetic = film.kinetic() / count, potential = film.potential / count; trace.push([film.time * psPerUnit, kinetic, potential, kinetic + potential]); if (trace.length > 400) trace.shift(); }
  };
  const begin = fill => {
    const density = fields.density.valueAsNumber, high = Math.sqrt(count / density / 2);
    film = dance({ count, density, t: fields.t.valueAsNumber, sides: [2 * high, high], fill });
    started = Array.from({ length: count }, (_, i) => film.place[2 * i] < film.box[0] / 3);
    steps = 0; trace = []; forget(); draw();
  };
  const pause = playback(root, { play: fields.play, step: fields.step, speed: fields.speed }, step, draw);
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", event => { if (event.target.name === "density") { pause(); begin(1); } else { forget(); draw(); } });
  fields.reverse.addEventListener("click", () => { film.reverse(); draw(); });
  fields.restart.addEventListener("click", () => { pause(); begin(1); });
  fields.corner.addEventListener("click", () => { pause(); fields.walls.value = "alone"; fields.density.value = .2; fields.t.value = 1; begin(1 / 3); });
  new ResizeObserver(draw).observe(canvas.parentElement);
  begin(1);
}

export const simulationLabs = { "molecules-in-motion": moving, "your-own-liquid": ownLiquid };
