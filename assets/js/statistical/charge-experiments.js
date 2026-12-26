import { range, select } from "./ui.js";
import { blue, crimson, dot, gold, line, samples } from "./process-ui.js";
import { chargedWall, coacervateFilm, coacervateModel, coacervatePhases, saltFraction, saltMolar, site, thermalVoltage } from "./charge-models.js";

const remember = make => { const store = new Map(); return (...keys) => { const key = keys.join("|"); if (!store.has(key)) store.set(key, make(...keys)); return store.get(key); }; };
const segments = [["100", "100"], ["300", "300"], ["1000", "1000"]];
const diagram = remember((length, charge) => {
  const model = coacervateModel({ length, charge });
  // Follow the two phases until they become one; the last step is refined.
  const list = [];
  let salt = .002, step = .04;
  while (step > .002 && salt < 1.5) {
    const phases = coacervatePhases(model, saltFraction(salt));
    if (phases) { list.push({ bath: salt, ...phases }); salt += step; } else { salt -= step; step /= 2.5; salt += step; }
  }
  return { model, list };
});
const ratios = [1e-4, 1e-3, .005, .01, .02, .04, .07, .12, .2, .3, .45, .65, .9, .98];
const crack = remember((width, stick, salt) => {
  const model = coacervateModel({ length: 100, charge: .25 }), phases = coacervatePhases(model, saltFraction(salt));
  const layers = Number(width), solution = ratios.map(f => phases.root(phases.mu + Math.log(f) / model.length, -4000, Math.log(phases.thinLimit.p)));
  const trace = (order, first) => { let start = first; const states = []; for (const i of order) { const state = coacervateFilm(model, { layers, stick, thin: solution[i], start }); if (state.converged) start = state.x; states[i] = state; } return states; };
  const up = trace(ratios.keys(), undefined);
  const inside = model.polymerPush(phases.dense.p, phases.dense.s) - model.polymerPush(phases.thin.p, phases.thin.s);
  const down = trace([...ratios.keys()].reverse(), new Float64Array(layers).fill(inside));
  return { phases, up, down, layers };
});

export const chargeDefinitions = {
  "ions-at-a-charged-wall": {
    fields: range("voltage", "Voltage of the wall (mV)", -500, 500, 100, 5) + range("salt", "Salt (mol/L)", .001, 1, .1, .001) + select("size", "Room that an ion needs", [["0", "None (Gouy and Chapman)"], ["0.5", "0.5 nm"], ["0.7", "0.7 nm, with its water"]]),
    presets: [["Gentle", { voltage: 25 }], ["Strong", { voltage: 400 }], ["Give the ions a size", { size: "0.7" }], ["River water", { salt: .005 }], ["Sea water", { salt: .6 }]],
    prompt: "Raise the voltage from 25 to 400 mV. How many counterions crowd at the wall? Compare with the number that fits.",
    plots: [["Ions near the wall", "Concentration in mol/L. Blue ions are attracted by the wall and dashed crimson ions repelled."], ["How much charge does another volt bring?", "Capacitance of the ion layer in µF/cm² against the voltage. The dashed curve ignores the size of ions."]],
    headings: ["Voltage (mV)", "Surface charge (µC/cm²)", "Counterions at the wall (mol/L)", "Capacitance (µF/cm²)"],
    evaluate({ voltage, salt, size }) {
      const a = Number(size), y = voltage / thermalVoltage, here = chargedWall({ potential: y || 1e-3, salt, size: a }), reach = Math.min(12, Math.max(.5, 5 * here.length)), top = Math.max(2 * salt, 1.1 * here.wall);
      const curve = s => samples(80).map(t => { const v = -500 + 1000 * t || .01; return [v, chargedWall({ potential: v / thermalVoltage, salt, size: s, points: 1 }).capacitance]; });
      const sized = curve(a), highest = a ? 1.15 * Math.max(...sized.map(p => p[1])) : 400;
      return {
        stats: [["Counterions at the wall (mol/L)", here.wall], ["Closest packing of these ions (mol/L)", a ? here.limit : "no limit"], ["Surface charge (µC/cm²)", here.charge], ["Debye length (nm)", here.length]],
        note: !a && here.wall > 30 ? "More ions than any liquid can hold. The theory treats ions as points and has left the physical world." : a && here.wall > .8 * here.limit ? "The wall is covered by a dense layer of ions. More charge can only make this layer thicker, so the capacitance falls."
          : "A soft cloud screens the wall within a few Debye lengths.",
        plots: [
          { series: [line(here.profile.map(p => [p.x, p.counter])), line(here.profile.map(p => [p.x, p.co]), crimson, { dash: true })], marks: a ? [{ value: here.limit, color: gold, axis: "y" }] : [], domain: [0, reach], yMax: top, xLabel: "Distance from the wall (nm)", yLabel: "Ions (mol/L)" },
          { series: [line(curve(0), gold, { dash: true }), line(sized), dot(voltage, Math.min(here.capacitance, highest))], domain: [-500, 500], xTicks: [-500, -250, 0, 250, 500], yMax: highest, xLabel: "Voltage (mV)", yLabel: "Capacitance (µF/cm²)" }
        ],
        rows: [25, 50, 100, 150, 200, 300, 400, 500].map(v => { const w = chargedWall({ potential: v / thermalVoltage, salt, size: a, points: 1 }); return [v, w.charge, w.wall, w.capacitance]; })
      };
    }
  },
  "when-opposite-chains-meet": {
    fields: select("length", "Length of the chains (units of the size of a water molecule)", segments, "300") + range("charge", "Charges per unit", .15, .3, .22, .01) + range("salt", "Salt in the water (mol/L)", .002, 1.4, .1, .002),
    presets: [["Fresh water", { salt: .002 }], ["More salt", ({ salt }) => ({ salt: Math.min(1.4, salt + .1) })], ["Fewer charges", { charge: .17 }], ["Longer chains", { length: "1000" }]],
    prompt: "Two oppositely charged polymers form droplets in water. What will happen if you add salt?",
    plots: [["The two phases", "Polymer content against salt content. The left branch is the watery phase, the right branch the droplet. The line connects the present pair."], ["Where is the salt?", "Salt in the droplet over salt in the water, as the theory of Voorn and Overbeek predicts it."]],
    headings: ["Salt in the water (mol/L)", "Polymer in the water (volume share)", "Polymer in the droplet", "Salt in the droplet (mol/L)"],
    evaluate({ length, charge, salt }) {
      const { list } = diagram(Number(length), charge), model = coacervateModel({ length: Number(length), charge }), phases = coacervatePhases(model, saltFraction(salt)), limit = list.at(-1);
      const left = list.map(item => [item.thin.p, saltMolar(item.thin.s)]), right = list.map(item => [item.dense.p, saltMolar(item.dense.s)]), most = Math.max(.1, ...right.map(p => p[1]), salt);
      return {
        stats: phases ? [["Polymer in the droplet (volume share)", phases.dense.p], ["Polymer left in the water (volume share)", phases.thin.p], ["Salt in the droplet (mol/L)", saltMolar(phases.dense.s)], ["Droplets survive up to about (mol/L salt)", limit.bath > 1.45 ? "more than 1.5" : limit.bath]]
          : [["Phases", "one"], ["Droplets survive up to about (mol/L salt)", limit?.bath ?? "none form"]],
        note: !phases ? "One clear solution. The chains no longer gain enough by coming together." : phases.dense.p < .06 ? "The droplet is swollen with water and close to dissolving." : "The droplet is a liquid that is mostly water, yet it does not mix with water.",
        plots: [
          { series: [line(left), line(right), ...(phases ? [line([[phases.thin.p, saltMolar(phases.thin.s)], [phases.dense.p, saltMolar(phases.dense.s)]], gold, { dash: true }), dot(phases.thin.p, saltMolar(phases.thin.s)), dot(phases.dense.p, saltMolar(phases.dense.s))] : [])], domain: [0, .35], xTicks: [0, .1, .2, .3], yMax: 1.05 * most, xLabel: "Polymer (volume share)", yLabel: "Salt (mol/L)" },
          { series: [line(list.map(item => [item.bath, item.dense.s / item.thin.s]), crimson)], marks: [{ value: 1, color: gold, axis: "y" }], domain: [0, Math.max(.05, limit?.bath ?? 1)], yMin: 0, yMax: 5, xLabel: "Salt in the water (mol/L)", yLabel: "Ratio" }
        ],
        rows: list.map(item => [item.bath, item.thin.p, item.dense.p, saltMolar(item.dense.s)])
      };
    }
  },
  "a-coacervate-in-a-crack": {
    fields: select("width", "Width of the crack (nm)", [["8", "2.5"], ["16", "5.0"], ["24", "7.4"], ["32", "9.9"]], "24") + range("stick", "Energy gain of a unit at the wall (kT)", 0, .8, .5, .1) + select("salt", "Salt (mol/L)", [["0.02", "0.02"], ["0.1", "0.10"], ["0.3", "0.30"]], "0.1")
      + range("step", "Polymer in the solution (step)", 0, 13, 7) + select("direction", "Direction", [["up", "Polymer added"], ["down", "Polymer removed"]]),
    presets: [["Next step", ({ step, direction }) => ({ step: direction === "up" ? Math.min(13, step + 1) : Math.max(0, step - 1) })], ["Fill and turn around", { step: 13, direction: "down" }], ["Walls that do not attract", { stick: 0 }], ["Narrow crack", { width: "8" }]],
    prompt: "The solution outside is too dilute to form droplets. Can a droplet phase form in the crack? Remember nitrogen in a carbon pore.",
    plots: [["Across the crack", "Volume share of polymer (blue) and ten times that of salt (dashed crimson)."], ["Filling and emptying", "Average share of polymer in the crack against its amount outside, relative to the solution that forms droplets."]],
    headings: ["Outside / droplet-forming solution", "In the crack, adding", "In the crack, removing"],
    evaluate({ width, stick, salt, step, direction }) {
      const state = crack(width, stick, Number(salt)), { layers, phases } = state, item = state[direction][step], average = side => side.map((s, i) => [ratios[i], s.converged ? s.amount / layers : NaN]).filter(p => p[1] >= 0);
      const middle = item.p[Math.floor(layers / 2)], gap = ratios.filter((_, i) => state.down[i].converged && state.up[i].converged && state.down[i].amount > 1.05 * state.up[i].amount + .01);
      const position = z => (z + .5) * site;
      return {
        stats: [["Outside, relative to the droplet-forming solution", ratios[step]], ["Average polymer share in the crack", item.amount / layers], ["Polymer share in a free droplet", phases.dense.p], ["Loop between", gap.length ? gap[0] + " and " + gap.at(-1) : "no loop"]],
        note: middle > .5 * phases.dense.p ? "The crack is filled with the droplet phase, although no droplet could exist outside." : item.amount / layers < .003 ? "The chains stay out. A wall costs them shapes, and nothing pays for it." : "Chains line the walls. The middle is still water.",
        plots: [
          { series: [line(item.p.map((v, z) => [position(z), v])), line(item.s.map((v, z) => [position(z), 10 * v]), crimson, { dash: true })], domain: [0, layers * site], yMax: .7, xLabel: "Position (nm)", yLabel: "Volume share" },
          { series: [line(average(state.up)), line(average(state.down), crimson, { dash: true }), dot(ratios[step], item.amount / layers, gold)], domain: [0, 1], xTicks: [0, .2, .4, .6, .8, 1], yMax: .35, xLabel: "Polymer outside / droplet-forming", yLabel: "Share in the crack" }
        ],
        rows: ratios.map((f, i) => [f, state.up[i].amount / layers, state.down[i].amount / layers])
      };
    }
  }
};
