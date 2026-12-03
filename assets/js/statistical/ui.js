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

const systemViews = new WeakMap();

export function systems(element, populations) {
  const layout = populations.map(({ state, color }) => color + ":" + state.length).join("|");
  let view = systemViews.get(element);
  if (view?.layout !== layout) {
    element.innerHTML = populations.map(({ state, color }) => `<div class="state-system ${color}">
      <strong></strong><p></p><div class="unit-grid" role="img">
        ${Array.from(state, (_, index) => `<span aria-hidden="true">${index + 1}</span>`).join("")}
      </div></div>`).join("");
    view = {
      layout,
      panels: Array.from(element.children, panel => ({
        title: panel.querySelector("strong"), summary: panel.querySelector("p"), grid: panel.querySelector(".unit-grid")
      }))
    };
    systemViews.set(element, view);
  }
  populations.forEach(({ title, state }, index) => {
    const panel = view.panels[index];
    const count = state.reduce((sum, value) => sum + value, 0);
    const summary = `${count} of ${state.length} excited · ${percent(count / state.length)}`;
    if (panel.title.textContent !== title) panel.title.textContent = title;
    if (panel.summary.textContent !== summary) panel.summary.textContent = summary;
    const excited = [];
    state.forEach((value, position) => {
      panel.grid.children[position].classList.toggle("excited", Boolean(value));
      if (value) excited.push(position + 1);
    });
    const label = "Excited unit numbers: " + (excited.join(", ") || "none");
    if (panel.grid.getAttribute("aria-label") !== label) panel.grid.setAttribute("aria-label", label);
  });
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
      series, xLabel, yLabel, domain, marks = [], band, selected, yMax, yMin = 0, xTicks, yTicks,
      xFormat = number, yFormat
    } = data;
    const [min, max] = domain;
    const peak = yMax ?? (Math.max(0, ...series.flatMap(item => item.points.map(point => point[1]))) || 1);
    const left = Math.min(61, width / 3);
    const right = Math.max(left + 1, width - 14);
    const top = 25;
    const bottom = height - 43;
    const x = value => left + (value - min) / (max - min) * (right - left);
    const y = value => bottom - (value - yMin) / (peak - yMin) * (bottom - top);
    const labelMargin = Math.min(5, width / 4);
    const availableWidth = width - 2 * labelMargin;
    const drawCenteredLabel = (label, position, baseline) => {
      const halfWidth = Math.min(context.measureText(label).width, availableWidth) / 2;
      const center = Math.max(labelMargin + halfWidth, Math.min(position, width - labelMargin - halfWidth));
      context.fillText(label, center, baseline, availableWidth);
    };

    if (band) {
      context.fillStyle = "#f2e2e9";
      context.fillRect(x(band[0]), top, x(band[1]) - x(band[0]), bottom - top);
    }
    context.textAlign = "right";
    context.textBaseline = "middle";
    for (const value of yTicks ?? ticks(yMin, peak)) {
      context.fillStyle = "#424958";
      const text = value > 0 && (value >= 1e5 || value < 0.001) ? tickValue.format(value) : number(value);
      context.fillText(yFormat ? yFormat(value) : text, Math.max(labelMargin, left - 6), y(value),
        Math.max(1, left - 6 - labelMargin));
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
      drawCenteredLabel(xFormat(value), x(value), bottom + 13);
    }
    drawCenteredLabel(xLabel, (left + right) / 2, height - 9);
    context.textAlign = "left";
    context.fillText(yLabel, labelMargin, 10, availableWidth);

    context.save();
    context.beginPath();
    context.rect(left, top - 3, right - left, bottom - top + 3);
    context.clip();
    for (const item of series) {
      context.strokeStyle = item.color;
      context.fillStyle = item.color;
      context.lineWidth = 2;
      context.setLineDash(item.dash ? [5, 4] : []);
      if (item.style === "area") {
        context.beginPath();
        item.points.forEach(([value, height], index) => {
          if (index) context.lineTo(x(value), y(height));
          else context.moveTo(x(value), y(height));
        });
        context.closePath();
        context.fill();
      } else if (item.style === "bars" || item.style === "stack") {
        const barWidth = Math.max(1, Math.min(35, (item.step ?? 1) * (right - left) / (max - min) * 0.75));
        for (const [value, mass, base = 0] of item.points) {
          context.globalAlpha = selected === undefined || value === selected ? 1 : 0.31;
          context.fillRect(x(value) - barWidth / 2, Math.min(y(base+mass), y(base)),
            barWidth, Math.abs(y(base+mass) - y(base)));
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
          if (item.arrow && item.points.length > 1) {
            const i = Math.floor((item.points.length-1)/2);
            const [x0,y0] = item.points[i];
            const [x1,y1] = item.points[i+1];
            const px=(x(x0)+x(x1))/2, py=(y(y0)+y(y1))/2;
            const dx=x(x1)-x(x0), dy=y(y1)-y(y0);
            if (Math.hypot(dx,dy)>1e-8) {
              const angle=Math.atan2(dy,dx);
              context.setLineDash([]);
              context.beginPath();
              context.moveTo(px-7*Math.cos(angle-.5),py-7*Math.sin(angle-.5));
              context.lineTo(px,py);
              context.lineTo(px-7*Math.cos(angle+.5),py-7*Math.sin(angle+.5));
              context.stroke();
            }
          }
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
