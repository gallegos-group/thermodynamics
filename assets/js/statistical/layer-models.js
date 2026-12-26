// Lattice gas in layers with mean-field attraction (Ono and Kondo). A site has four neighbors in its layer and one in each
// adjacent layer. Energies in units of the bond energy; t is temperature over the critical temperature, kTc = 1.5 bonds.
export const layerCritical = 1.5;
const share = u => 1 / (1 + Math.exp(-u));
const mixing = x => (x > 0 ? x * Math.log(x) : 0) + (x < 1 ? (1 - x) * Math.log(1 - x) : 0);

// Densities on both sides of the phase boundary. Swapping filled and empty sites shows that they add up to one.
export function layerCoexistence(t) {
  let x = 1;
  for (let i = 0; i < 20000; i++) { const next = share((6 * x - 3) / (layerCritical * t)); if (Math.abs(next - x) < 1e-14) break; x = next; }
  return { liquid: x, gas: 1 - x };
}
const bulkAt = (kT, mu, start) => { let x = start; for (let i = 0; i < 20000; i++) { const next = share((mu + 6 * x) / kT); if (Math.abs(next - x) < 1e-14) break; x = next; } return x; };

// One layer's contribution to the cost, with every bond between layers shared equally by the two.
const layerCost = (x, below, above, wall, kT, mu) => kT * mixing(x) - 2 * x * x - .5 * x * (below + above) - (wall + mu) * x;

// Apply the rule until nothing changes. ends gives the density beyond the first and last layer, 0 for a wall.
export function relaxLayers({ kT, mu, start, ends = [0, 0], walls = [0, 0], sweeps = 100000, tolerance = 1e-12, history }) {
  const count = start.length, last = count - 1;
  let x = Float64Array.from(start), next = new Float64Array(count);
  const pull = i => (i === 0 ? walls[0] : 0) + (i === last ? walls[1] : 0);
  const cost = () => { let sum = 0; for (let i = 0; i < count; i++) sum += layerCost(x[i], i ? x[i - 1] : ends[0], i < last ? x[i + 1] : ends[1], pull(i), kT, mu); return sum; };
  history?.push(cost());
  for (let n = 0; n < sweeps; n++) {
    let change = 0;
    for (let i = 0; i < count; i++) {
      next[i] = share((mu + 4 * x[i] + (i ? x[i - 1] : ends[0]) + (i < last ? x[i + 1] : ends[1]) + pull(i)) / kT);
      change = Math.max(change, Math.abs(next[i] - x[i]));
    }
    [x, next] = [next, x];
    history?.push(cost());
    if (change < tolerance) break;
  }
  return { x: Array.from(x), cost: cost() };
}

const bulkCost = (x, kT, mu) => layerCost(x, x, x, 0, kT, mu);
export function liquidVaporEdge(t, layers = 40) {
  const kT = layerCritical * t, { gas, liquid } = layerCoexistence(t), start = Array.from({ length: layers }, (_, i) => i < layers / 2 ? liquid : gas);
  const history = [], { x, cost } = relaxLayers({ kT, mu: -3, start, ends: [liquid, gas], history }), base = layers * bulkCost(gas, kT, -3);
  return { gas, liquid, x, tension: cost - base, history: history.map(value => value - base) };
}
// The cost of any profile that a reader proposes, per site of the surface.
export function trialEdge(t, width, layers = 40) {
  const kT = layerCritical * t, { gas, liquid } = layerCoexistence(t);
  const x = Array.from({ length: layers }, (_, i) => { const z = i - (layers - 1) / 2; return width > 0 ? (gas + liquid) / 2 - (liquid - gas) / 2 * Math.tanh(2 * z / width) : z < 0 ? liquid : gas; });
  const at = i => i < 0 ? liquid : i >= layers ? gas : x[i];
  return { x, cost: x.reduce((s, value, i) => s + layerCost(value, at(i - 1), at(i + 1), 0, kT, -3), 0) - layers * bulkCost(gas, kT, -3) };
}

// Cost of a wall that touches liquid or vapor. pull is the attraction of the wall in bonds.
export function wallEdge(t, pull, phase, layers = 40) {
  const kT = layerCritical * t, inside = layerCoexistence(t)[phase];
  const { x, cost } = relaxLayers({ kT, mu: -3, start: Array(layers).fill(inside), ends: [0, inside], walls: [pull, 0] });
  return { x, tension: cost - layers * bulkCost(inside, kT, -3) };
}
export function contactAngle(t, pull) {
  const liquid = wallEdge(t, pull, "liquid"), vapor = wallEdge(t, pull, "gas"), free = liquidVaporEdge(t).tension;
  const cosine = (vapor.tension - liquid.tension) / free;
  return { liquid, vapor, free, balance: cosine, angle: Math.acos(Math.min(1, Math.max(-1, cosine))) * 180 / Math.PI };
}

// A slit of a few layers between two equal walls. activity compares the reservoir with saturation, exp((mu - mu0)/kT).
export function slitState({ t, pull, layers, activity, from }) {
  const kT = layerCritical * t, mu = -3 + kT * Math.log(activity);
  const { x, cost } = relaxLayers({ kT, mu, start: Array.isArray(from) ? from : Array(layers).fill(from), walls: [pull, pull], tolerance: 1e-9 });
  return { x, cost, filling: x.reduce((s, value) => s + value, 0) / layers };
}
// Fill from empty in small steps, then empty again from full. even is the activity at which both states cost the same.
export function slitLoop({ t, pull, layers, reach = 2, points = 160 }) {
  const walk = (activities, start) => { let from = start; return activities.map(activity => { const state = slitState({ t, pull, layers, activity, from }); from = state.x; return { activity, ...state }; }); };
  const both = activities => ({ activities, fill: walk(activities, 0), drain: walk([...activities].reverse(), 1).reverse() });
  const split = ({ fill, drain }, i) => drain[i].filling - fill[i].filling > 1e-3, whole = both(Array.from({ length: points }, (_, i) => reach * (i + 1) / points));
  const { fill, drain } = whole;
  let near = whole, first = fill.findIndex((_, i) => split(whole, i));
  if (first < 0) {
    // A narrow loop can hide between two points. Look again where the crack fills fastest.
    let steep = 1;
    for (let i = 2; i < points; i++) if (fill[i].filling - fill[i - 1].filling > fill[steep].filling - fill[steep - 1].filling) steep = i;
    const low = fill[steep - 1].activity, wide = fill[Math.min(points - 1, steep + 1)].activity - low;
    near = both(Array.from({ length: 60 }, (_, i) => low + wide * i / 59)); first = near.fill.findIndex((_, i) => split(near, i));
    if (first < 0) return { fill, drain };
  }
  const { activities } = near, end = activities.length;
  let last = first;
  while (last + 1 < end && split(near, last + 1)) last++;
  const pair = activity => ({ empty: slitState({ t, pull, layers, activity, from: near.fill[first].x }), full: slitState({ t, pull, layers, activity, from: near.drain[last].x }) });
  const halve = (inside, outside, holds) => { for (let i = 0; i < 9; i++) { const middle = (inside + outside) / 2; if (holds(pair(middle))) inside = middle; else outside = middle; } return (inside + outside) / 2; };
  const apart = ({ empty, full }) => full.filling - empty.filling > 1e-3;
  const empties = halve(activities[first], first ? activities[first - 1] : 0, apart), fills = last + 1 < end ? halve(activities[last], activities[last + 1], apart) : undefined;
  return { fill, drain, empties, fills, even: halve(empties, fills ?? reach, ({ empty, full }) => empty.cost < full.cost) };
}
export function slitKelvin({ t, pull, layers }) {
  const { liquid, vapor } = contactAngle(t, pull), { liquid: full, gas } = layerCoexistence(t);
  return Math.exp(-2 * (vapor.tension - liquid.tension) / (layers * (full - gas) * layerCritical * t));
}
