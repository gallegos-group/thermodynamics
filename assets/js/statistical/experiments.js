import { binomial, choose, coinWeights, equilibrium, fixedCount, multiplicities } from "./models.js";
import { chart, colors, controls, indexed, integer, number, percent, range, select, setValue, stats, systems, table } from "./ui.js";

const { blue, crimson, gold } = colors;
const bars = (points, color, step) => ({ points, style: "bars", color, step });
const domain = size => [-0.5, size + 0.5];
const group = (root, selector) => root.querySelector(selector);
const options = values => values.map(value => [value, integer(value)]);
const metrics = '<div class="experiment-stats"></div>';
const data = '<div class="experiment-tables"></div>';
const plot = "<figure></figure>";

function bind(root, update) {
  const form = root.querySelector("form");
  form.addEventListener("input", update);
  form.addEventListener("reset", () => requestAnimationFrame(() => update()));
  update();
  return form.elements;
}

export function microstates(root) {
  root.innerHTML = controls(select("population", "Filter by number of heads",
    [["all", "All"], ...options([0, 1, 2, 3, 4])])) + metrics
    + '<ol class="coin-grid" aria-label="All 16 configurations"></ol>' + plot + data
    + "<p>Why can two heads occur in more ways than four heads? What does the head count leave out?</p>";
  const grid = group(root, ".coin-grid");
  const rows = Array.from({ length: 16 }, (_, value) => value.toString(2).padStart(4, "0"));
  grid.innerHTML = rows.map(bits => {
    const heads = [...bits].filter(bit => bit === "1").length;
    const sequence = [...bits].map(bit => bit === "1" ? "H" : "T");
    return `<li data-heads="${heads}">
      <span class="screen-reader">Coins 1 to 4: ${sequence.join(", ")}. ${heads} heads.</span>
      ${sequence.map(face => `<span aria-hidden="true" class="coin-${face}">${face}</span>`).join("")}
    </li>`;
  }).join("");
  const counts = [0, 1, 2, 3, 4].map(n => Number(choose(4, n)));
  const draw = chart(group(root, "figure"), "Multiplicity by head count", "Bar heights count configurations.");
  const report = table(group(root, ".experiment-tables"), "Multiplicity and fair-coin probabilities",
    ["Heads", "Configurations", "Probability"]);
  bind(root, () => {
    const value = group(root, "select").value;
    const selected = value === "all" ? undefined : Number(value);
    const count = selected === undefined ? 16 : counts[selected];
    for (const item of grid.children) {
      item.classList.toggle("faded", selected !== undefined && Number(item.dataset.heads) !== selected);
    }
    stats(group(root, ".experiment-stats"), [
      ["Total configurations", 16], ["Selected", count], ["Independent-fair probability", `${count}/16 = ${percent(count / 16)}`],
      ["Each individual configuration", "1/16 = 6.25%"]
    ]);
    draw({ series: [bars(indexed(counts), crimson)], domain: domain(4), selected,
      xTicks: [0, 1, 2, 3, 4], xLabel: "Head count n", yLabel: "Configurations" });
    report(() => counts.map((item, index) => [index, item, `${item}/16 = ${percent(item / 16)}`]));
  });
}

export function predictability(root) {
  root.innerHTML = controls(select("exactSize", "Exact distribution size", options([4, 20, 100, 1000]))
    + select("axis", "Exact horizontal axis", [["count", "Head count"], ["fraction", "Head fraction"]])
    + select("largeSize", "Large-system size", options([10, 20, 100, 1000, 10000, 100000, 1000000]), 100)
    + '<label class="experiment-check"><input type="checkbox" name="zoom"> Zoom around one-half</label>')
    + '<div class="experiment-stats exact-stats"></div>' + plot
    + '<div class="experiment-tables exact-table"></div>'
    + '<div class="experiment-stats large-stats"></div>' + plot
    + '<div class="experiment-tables large-table"></div>'
    + "<p>Absolute fluctuations in the count grow while fluctuations in the fraction shrink. A narrow interval of fractions can contain many counts.</p>";
  const figures = root.querySelectorAll("figure");
  const exact = chart(figures[0], "Exact binomial distribution", "Bars show probability mass at discrete populations.");
  const large = chart(figures[1], "Concentration of the head fraction", "Shading shows ±2 standard deviations, clipped to [0, 1]. The blue curve is a Gaussian density for large N. For N below 30, bars show exact probability mass instead.");
  const exactTable = table(group(root, ".exact-table"), "Exact population probability masses", ["Heads", "Fraction", "Probability mass"]);
  const largeTable = table(group(root, ".large-table"), "Concentration values", ["Position", "Head fraction", "Probability density or mass"]);
  function summary(element, size) {
    const exponent = size * Math.log10(2);
    const power = Math.floor(exponent);
    const coefficient = number(10 ** (exponent - power));
    const sd = Math.sqrt(size) / 2;
    stats(element, [
      ["Microscopic configurations", `${coefficient} × 10<sup>${power}</sup>`], ["Possible populations", integer(size + 1)],
      ["Mean count", number(size / 2)], ["Mean fraction", "0.5 (50%)"],
      ["Count SD", number(sd)], ["Fraction SD", `${number(sd / size)} (${percent(sd / size)})`]
    ]);
  }
  bind(root, () => {
    const fields = group(root, "form").elements;
    const size = Number(fields.exactSize.value);
    const mass = binomial(size);
    const fraction = fields.axis.value === "fraction";
    summary(group(root, ".exact-stats"), size);
    exact({
      series: [bars(mass.map((value, n) => [fraction ? n / size : n, value]), crimson, fraction ? 1 / size : 1)],
      domain: fraction ? [0, 1] : domain(size), xTicks: fraction ? undefined : [0, size / 4, size / 2, 3 * size / 4, size],
      xLabel: fraction ? "Head fraction x = n/N" : "Head count n", yLabel: "Probability mass P(n)"
    });
    exactTable(() => mass.map((value, n) => [n, number(n / size), number(value)]));

    const largeSize = Number(fields.largeSize.value);
    const sd = 0.5 / Math.sqrt(largeSize);
    const displayRange = fields.zoom.checked
      ? [Math.max(0, 0.5 - 5 * sd), Math.min(1, 0.5 + 5 * sd)] : [0, 1];
    const band = [Math.max(0, 0.5 - 2 * sd), Math.min(1, 0.5 + 2 * sd)];
    summary(group(root, ".large-stats"), largeSize);
    if (largeSize < 30) {
      const exactMass = binomial(largeSize);
      large({ series: [bars(exactMass.map((value, n) => [n / largeSize, value]), blue, 1 / largeSize)],
        domain: displayRange, band, xLabel: "Head fraction x", yLabel: "Probability mass" });
      largeTable(() => exactMass.map((value, n) => [n, number(n / largeSize), number(value)]));
    } else {
      const density = x => Math.exp(-0.5 * ((x - 0.5) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
      const points = [
        [0, density(0)],
        ...Array.from({ length: 161 }, (_, i) => 0.5 + (i - 80) * sd / 10)
          .filter(value => value > 0 && value < 1).map(value => [value, density(value)]),
        [1, density(1)]
      ];
      large({ series: [{ points, color: blue }], domain: displayRange, band,
        xLabel: "Head fraction x", yLabel: "Gaussian probability density" });
      largeTable(() => [["Mean − 2 SD", band[0]], ["Mean", 0.5], ["Mean + 2 SD", band[1]]]
        .map(([name, value]) => [name, number(value), number(density(value))]));
    }
  });
}

export function biasedCoins(root) {
  root.innerHTML = controls(select("size", "Number of coins", options([10, 20, 50, 100]), 20)
    + range("probability", "Individual head probability p", 0.05, 0.95, 0.5, 0.01)
    + range("population", "Inspect a head count", 0, 20, 10)) + metrics
    + "<p class='weight-explanation'></p>" + plot + plot + plot + data;
  const figures = root.querySelectorAll("figure");
  const draws = [
    chart(figures[0], "Multiplicity", "Blue bars show the actual number of configurations."),
    chart(figures[1], "Individual microstate probability", "Gold bars show the probability of one configuration at each count."),
    chart(figures[2], "Macrostate probability", "Crimson bars show population probability mass. The dashed line marks the mean Np.")
  ];
  const report = table(group(root, ".experiment-tables"), "Multiplicity, weights, and probability for all counts",
    ["Heads", "Multiplicity", "Individual probability", "Population probability"]);
  bind(root, () => {
    const fields = group(root, "form").elements;
    const size = Number(fields.size.value);
    const probability = fields.probability.valueAsNumber;
    fields.population.max = size;
    const count = fields.population.valueAsNumber;
    setValue(root, fields.probability, number(probability));
    setValue(root, fields.population, String(count));
    const rows = coinWeights(size, probability);
    const selected = rows[count];
    stats(group(root, ".experiment-stats"), [
      ["Mean Np", number(size * probability)], ["SD", number(Math.sqrt(size * probability * (1 - probability)))],
      ["Variance", number(size * probability * (1 - probability))],
      ["Inspected multiplicity", integer(selected.multiplicity)],
      ["Inspected microstate probability", number(selected.weight)], ["Inspected population mass", number(selected.mass)]
    ]);
    group(root, ".weight-explanation").textContent = probability === 0.5
      ? "Every configuration has the same weight, so the population probability is proportional to multiplicity."
      : `Multiplicity is unchanged. Individual weights favor configurations with ${probability > 0.5 ? "more" : "fewer"} heads, shifting the population probability.`;
    const fieldsToPlot = [[row => Number(row.multiplicity), blue, "Configurations"],
      [row => row.weight, gold, "Per-configuration probability"], [row => row.mass, crimson, "Probability mass"]];
    fieldsToPlot.forEach(([getValue, color, yLabel], index) => {
      draws[index]({ series: [bars(indexed(rows.map(getValue)), color)], selected: count,
        domain: domain(size), xTicks: [0, size / 2, size], xLabel: "Head count n", yLabel,
        marks: index === 2 ? [{ value: size * probability, color: "#1d2230" }] : [] });
    });
    report(() => rows.map(row => [row.count, integer(row.multiplicity), number(row.weight), number(row.mass)]));
  });
}

export function constraint(root) {
  root.innerHTML = controls(range("energy", "Fixed energy E / ε", 0, 8, 3)
    + '<button type="button" name="sample">Sample a compatible configuration</button>')
    + metrics + '<div class="energy-levels"></div>' + plot + data
    + "<p>Sampling illustrates energy compatibility. It supplies no mechanism for visiting the compatible states dynamically.</p>";
  const counts = Array.from({ length: 9 }, (_, n) => Number(choose(8, n)));
  const draw = chart(group(root, "figure"), "Multiplicity at each energy", "Bold bar marks the considered energy. Faded levels are excluded by the constraint.");
  const report = table(group(root, ".experiment-tables"), "Discrete energy levels",
    ["Energy E / ε", "Configurations", "Fraction of full state space"]);
  let state;
  let last;
  function update() {
    const count = group(root, "[name=energy]").valueAsNumber;
    if (!state || count !== last) state = Uint8Array.from({ length: 8 }, (_, index) => Number(index < count));
    last = count;
    setValue(root, group(root, "[name=energy]"), count + " ε");
    group(root, ".energy-levels").innerHTML = [1, 0].map(energy => {
      const ids = Array.from(state, (value, index) => value === energy ? index + 1 : null).filter(Boolean);
      return `<div><strong>${energy ? "ε" : "0"}</strong>
        <span>${ids.length ? ids.map(id => "Unit " + id).join(", ") : "No units"}</span></div>`;
    }).join("");
    stats(group(root, ".experiment-stats"), [
      ["Full state space", 256], ["Compatible configurations", counts[count]], ["Excluded configurations", 256 - counts[count]],
      ["Fraction compatible", `${counts[count]}/256 = ${percent(counts[count] / 256)}`]
    ]);
    draw({ series: [bars(indexed(counts), blue)], domain: domain(8), selected: count,
      xTicks: counts.map((_, index) => index), xLabel: "Energy E / ε", yLabel: "Configurations" });
    report(() => counts.map((value, index) => [index, value, percent(value / 256)]));
  }
  bind(root, update);
  group(root, "form").addEventListener("reset", () => { state = null; });
  group(root, "[name=sample]").addEventListener("click", () => {
    state = fixedCount(8, last, Math.random);
    update();
  });
}

export function coupled(root) {
  root.innerHTML = controls(range("sizeA", "Units in A", 4, 50, 12) + range("sizeB", "Units in B", 4, 50, 12)
    + range("total", "Total excitation count n", 0, 24, 12) + range("allocation", "Inspect energy in A (nA)", 0, 12, 6))
    + '<div class="state-systems"></div>' + metrics + plot + data
    + "<p>The fixed total permits many allocations. This model equalizes mean energy per unit. The mean can lie between integers, and the mode can differ from the mean.</p>";
  const draw = chart(group(root, "figure"), "Equilibrium population mass", "Bold bar marks the inspected allocation. Dashed line marks the exact mean.");
  const report = table(group(root, ".experiment-tables"), "Exact allocation probabilities", ["nA", "nB", "Combined configurations", "Probability mass"]);
  let previous;
  group(root, "form").addEventListener("reset", event => {
    event.target.elements.total.max = 24;
    event.target.elements.allocation.min = 0;
    event.target.elements.allocation.max = 12;
    previous = undefined;
  });
  bind(root, () => {
    const fields = group(root, "form").elements;
    const a = fields.sizeA.valueAsNumber;
    const b = fields.sizeB.valueAsNumber;
    fields.total.max = a + b;
    const total = fields.total.valueAsNumber;
    const model = equilibrium(a, b, total);
    const key = [a, b, total].join();
    fields.allocation.max = model.max;
    fields.allocation.min = model.min;
    if (key !== previous) fields.allocation.value = Math.round(model.mean);
    previous = key;
    fields.allocation.disabled = model.min === model.max;
    const count = fields.allocation.valueAsNumber;
    for (const input of [fields.sizeA, fields.sizeB, fields.total, fields.allocation]) setValue(root, input, input.value);
    const weight = multiplicities(a, b, total, count);
    const mode = Math.max(...model.mass);
    const modes = model.mass.flatMap((value, index) => Math.abs(value - mode) < 1e-12 ? [model.min + index] : []);
    systems(group(root, ".state-systems"), [
      { title: `System A · ${count} ε`, state: Uint8Array.from({ length: a }, (_, index) => index < count), color: "system-a" },
      { title: `System B · ${total - count} ε`, state: Uint8Array.from({ length: b }, (_, index) => index < total - count), color: "system-b" }
    ]);
    stats(group(root, ".experiment-stats"), [
      ["Conserved energy", `${total} ε (${percent(model.fraction)} excited)`], ["Allowed nA", `${model.min} to ${model.max}`],
      ["Configurations in A", integer(weight.a)], ["Configurations in B", integer(weight.b)],
      ["Combined configurations", integer(weight.product)], ["Total fixed-energy configurations", integer(weight.total)],
      ["Inspected probability", number(model.mass[count - model.min])], ["Mean nA", number(model.mean)],
      ["SD of nA", number(Math.sqrt(model.variance))], ["Most probable nA", modes.join(", ")]
    ]);
    draw({ series: [bars(indexed(model.mass, model.min), crimson)], selected: count,
      domain: domain(a), xTicks: [0, Math.round(a / 2), a], xLabel: "Excitations in A (nA)", yLabel: "Probability mass",
      marks: [{ value: model.mean, color: "#1d2230" }] });
    report(() => model.mass.map((value, index) => {
      const k = index + model.min;
      return [k, total - k, integer(multiplicities(a, b, total, k).product), number(value)];
    }));
  });
}
