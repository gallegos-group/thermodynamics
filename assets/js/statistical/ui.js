export const colors = {
  crimson: "#8c0b42", blue: "#2f5d8a", gold: "#866015", muted: "#858895"
};
const significant = new Intl.NumberFormat("en", { maximumSignificantDigits: 5 });
const scientific = new Intl.NumberFormat("en", { notation: "scientific", maximumSignificantDigits: 5 });
const tickValue = new Intl.NumberFormat("en", { notation: "scientific", maximumSignificantDigits: 3 });

export function number(value) {
  if (value === 0) return "0";
  return Math.abs(value) < 0.001 || Math.abs(value) >= 1e6
    ? scientific.format(value) : significant.format(value);
}

export const percent = value => number(100 * value) + "%";
export const integer = value => value.toLocaleString("en");
export const indexed = (values, start = 0) => values.map((value, i) => [start + i, value]);

export function select(name, label, options, initial = options[0][0]) {
  return `<label>${label}<select name="${name}">${options.map(
    ([value, text]) => `<option value="${value}"${value === initial ? " selected" : ""}>${text}</option>`
  ).join("")}</select></label>`;
}

export function range(name, label, min, max, value, step = 1) {
  return `<label>${label}<input name="${name}" type="range" min="${min}" max="${max}"
    value="${value}" step="${step}"><span data-value="${name}" aria-hidden="true"></span></label>`;
}

export function setValue(root, input, display) {
  root.querySelector(`[data-value="${input.name}"]`).textContent = display;
  input.setAttribute("aria-valuetext", display);
}

export function controls(markup) {
  return `<form class="experiment-controls"><div class="experiment-fields">${markup}</div>
    <button type="reset">Reset</button></form>`;
}

export function stats(element, values) {
  element.innerHTML = `<dl>${values.map(
    ([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`
  ).join("")}</dl>`;
}

export function systems(element, populations) {
  element.innerHTML = populations.map(({ title, state, color }) => {
    const count = state.reduce((sum, value) => sum + value, 0);
    return `<div class="state-system ${color}">
      <strong>${title}</strong><p>${count} of ${state.length} excited · ${percent(count / state.length)}</p>
      <div class="unit-grid" role="img" aria-label="${Array.from(state, (value, index) =>
        value ? index + 1 : null).filter(Boolean).join(", ") || "None"} (excited unit numbers)">
        ${Array.from(state, (value, index) => `<span class="${value ? "excited" : ""}" aria-hidden="true">${index + 1}</span>`).join("")}
      </div></div>`;
  }).join("");
}

export function table(element, caption, headings) {
  element.innerHTML = `<details class="experiment-data"><summary>${caption}</summary>
    <div class="experiment-table" role="region" tabindex="0" aria-label="${caption}">
    <table><thead><tr>${headings.map(label => `<th scope="col">${label}</th>`).join("")}</tr></thead>
    <tbody></tbody></table></div></details>`;
  const details = element.firstElementChild;
  const body = details.querySelector("tbody");
  let makeRows;
  function refresh() {
    if (!details.open || !makeRows) return;
    body.innerHTML = makeRows().map(([first, ...rest]) =>
      `<tr><th scope="row">${first}</th>${rest.map(value => `<td>${value}</td>`).join("")}</tr>`
    ).join("");
  }
  details.addEventListener("toggle", refresh);
  return rows => {
    makeRows = rows;
    refresh();
  };
}

function ticks(min, max, count = 4) {
  return Array.from({ length: count + 1 }, (_, index) => min + (max - min) * index / count);
}

export function chart(element, title, description) {
  element.classList.add("experiment-chart");
  element.innerHTML = `<figcaption><strong>${title}</strong> · ${description}</figcaption>
    <canvas aria-hidden="true"></canvas>`;
  const canvas = element.querySelector("canvas");
  const context = canvas.getContext("2d");
  let data;

  function draw() {
    if (!context || !data) return;
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 1 || height < 1) return;
    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.scale(scale, scale);
    context.font = "12px system-ui, sans-serif";
    const {
      series, xLabel, yLabel, domain, marks = [], band, selected, yMax, xTicks
    } = data;
    const [min, max] = domain;
    const peak = yMax ?? (Math.max(0, ...series.flatMap(item => item.points.map(point => point[1]))) || 1);
    const left = 61;
    const right = width - 14;
    const top = 25;
    const bottom = height - 43;
    const x = value => left + (value - min) / (max - min) * (right - left);
    const y = value => bottom - value / peak * (bottom - top);

    if (band) {
      context.fillStyle = "#f2e2e9";
      context.fillRect(x(band[0]), top, x(band[1]) - x(band[0]), bottom - top);
    }
    context.textAlign = "right";
    context.textBaseline = "middle";
    for (const value of ticks(0, peak)) {
      context.fillStyle = "#424958";
      const text = value > 0 && (value >= 1e5 || value < 0.001) ? tickValue.format(value) : number(value);
      context.fillText(text, left - 6, y(value));
      context.strokeStyle = "#e4e1d9";
      context.beginPath();
      context.moveTo(left, y(value));
      context.lineTo(right, y(value));
      context.stroke();
    }
    context.strokeStyle = "#5b6170";
    context.strokeRect(left, top, right - left, bottom - top);
    context.textAlign = "center";
    for (const value of xTicks ?? ticks(min, max)) {
      context.fillText(number(value), x(value), bottom + 13);
    }
    context.fillText(xLabel, (left + right) / 2, height - 9);
    context.textAlign = "left";
    context.fillText(yLabel, 5, 10);

    context.save();
    context.beginPath();
    context.rect(left, top - 3, right - left, bottom - top + 3);
    context.clip();
    for (const item of series) {
      context.strokeStyle = item.color;
      context.fillStyle = item.color;
      context.lineWidth = 2;
      if (item.style === "bars") {
        const barWidth = Math.max(1, Math.min(35, (item.step ?? 1) * (right - left) / (max - min) * 0.75));
        for (const [value, mass] of item.points) {
          context.globalAlpha = selected === undefined || value === selected ? 1 : 0.31;
          context.fillRect(x(value) - barWidth / 2, y(mass), barWidth, bottom - y(mass));
        }
        context.globalAlpha = 1;
      } else {
        if (item.style === "points") {
          for (const [value, mass] of item.points) {
            context.beginPath();
            context.arc(x(value), y(mass), 3, 0, 2 * Math.PI);
            context.fill();
          }
        } else if (item.points.length) {
          context.beginPath();
          item.points.forEach(([value, mass], index) => {
            if (index) context.lineTo(x(value), y(mass));
            else context.moveTo(x(value), y(mass));
          });
          context.stroke();
        }
      }
    }
    context.setLineDash([5, 4]);
    for (const mark of marks) {
      context.strokeStyle = mark.color;
      context.beginPath();
      if (mark.axis === "y") {
        context.moveTo(left, y(mark.value));
        context.lineTo(right, y(mark.value));
      } else {
        context.moveTo(x(mark.value), top);
        context.lineTo(x(mark.value), bottom);
      }
      context.stroke();
    }
    context.restore();
  }

  new ResizeObserver(draw).observe(element);
  return options => {
    data = options;
    draw();
  };
}
