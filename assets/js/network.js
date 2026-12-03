const network = document.querySelector("[data-network]");
const graph = network.querySelector(".concept-graph");
const canvas = graph.querySelector("canvas");
const context = canvas.getContext("2d");
const buttons = new Map(Array.from(graph.querySelectorAll("[data-node]"), item => [item.dataset.node, item]));
const panels = network.querySelectorAll("[data-concept]");
const edges = JSON.parse(network.dataset.network);
const degrees = new Map(Array.from(buttons.keys(), key => [key, 0]));
for (const edge of edges) {
  for (const key of edge) degrees.set(key, degrees.get(key) + 1);
}

let selected = [...degrees.keys()].reduce((best, key) =>
  degrees.get(key) > degrees.get(best) ? key : best
);

function draw() {
  if (!context) return;

  const bounds = graph.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(bounds.width * scale);
  canvas.height = Math.round(bounds.height * scale);
  context.scale(scale, scale);
  context.lineWidth = 2;
  const css = getComputedStyle(graph);
  const center = key => {
    const node = buttons.get(key).getBoundingClientRect();
    return [node.left + node.width / 2 - bounds.left, node.top + node.height / 2 - bounds.top];
  };
  for (const [source, target] of edges) {
    const active = source === selected || target === selected;
    context.strokeStyle = css.getPropertyValue(active ? "--crimson" : "--map-edge").trim();
    context.beginPath();
    context.moveTo(...center(source));
    context.lineTo(...center(target));
    context.stroke();
  }
}

function select(key) {
  selected = key;
  for (const [id, button] of buttons) button.setAttribute("aria-pressed", String(id === key));
  for (const panel of panels) panel.hidden = panel.dataset.concept !== key;
  draw();
}

for (const [key, button] of buttons) button.addEventListener("click", () => select(key));
network.hidden = false;
document.getElementById("network-fallback").hidden = true;
select(selected);
new ResizeObserver(draw).observe(graph);
