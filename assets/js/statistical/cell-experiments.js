import { electrodeCurves, fuelCellPoints } from "./cell-data.js";
import { cellVoltage, coexistence, concentrationVoltage, concentrationWork, currentAt, faraday, freeEnergy, gasConstant, membraneVoltage, modernCell, peakPower, restingVoltage, siteVoltage, vaporVoltage, waterVapor } from "./cell-models.js";
import { blue, crimson, dot, gold, line, samples } from "./process-ui.js";
import { percent, range, select } from "./ui.js";

const gray = "#5b6170", round = (value, digits = 1) => Number(value.toFixed(digits)), mV = value => round(1000 * value);
const points = (list, color = gold) => ({ style: "points", color, points: list });
const electrodes = { nmc: ["Nickel, manganese, and cobalt oxide", { middle: 3.98, omega: -49600 }], cobalt: ["Cobalt oxide", { middle: 4.14, omega: -32000 }], iron: ["Iron phosphate", { middle: 3.4, omega: 12000 }], graphite: ["Graphite", { middle: .18, omega: 0 }] };

export const cellDefinitions = {
  "a-voltage-from-counting": {
    fields: range("poor", "Ions in the poor beaker, 10 to the power (mol/L)", -6, 0, -2, .5) + select("z", "Charges on each ion", [[1, "1, such as silver"], [2, "2, such as copper"]]) + range("celsius", "Temperature (°C)", 0, 90, 25) + range("done", "How far has it run down (%)", 0, 100, 0),
    presets: [["Ten times", { poor: -1, z: 1, celsius: 25, done: 0 }], ["Let it run down", { done: 95 }], ["Two charges", { z: 2 }]],
    prompt: "Two beakers hold the same salt, one mole per liter in the first and much less in the second. A wire of the same metal dips into each. Nothing can react that is not the same on both sides. Will a voltmeter show anything?",
    plots: [["The voltage falls as the beakers become equal", "Reversible voltage against the charge that has passed, from one liter of each solution."], ["Every tenfold adds the same", "Voltage at the start against the ratio of the concentrations. The slope is the thermal voltage."]],
    headings: ["Ratio of concentrations", "Voltage (mV)"],
    evaluate({ poor, z, celsius, done }) {
      const t = celsius + 273.15, low = 10 ** poor, end = (1 - low) / 2, moved = end * done / 100, charge = z * faraday / 3600, volt = concentrationVoltage(1 - moved, low + moved, { z, t }), work = concentrationWork(1, low, moved, t), all = concentrationWork(1, low, end, t);
      const curve = samples(80).map(s => end * s), first = concentrationVoltage(1, low, { z, t });
      return {
        stats: [["Voltage (mV)", mV(volt)], ["Each tenfold (mV)", mV(concentrationVoltage(10, 1, { z, t }))], ["Work so far (J)", round(work, 0)], ["All the work it holds (J)", round(all, 0)], ["Heat taken from the room (J)", round(work, 0)]],
        note: poor === 0 ? "Both beakers are the same. There is nothing to gain." : done >= 100 ? "The beakers are equal. The ions have used up all their freedom to spread." : done > 0 ? "Each ion that crosses makes the beakers more alike. The work comes from the heat of the room, as for a gas that expands slowly." : "No substance is used up, only a difference. The ions want to spread, and the electrons must go through the wire to let them.",
        plots: [
          { series: [line(curve.map(m => [m * charge, 1000 * concentrationVoltage(1 - m, low + m, { z, t })])), dot(moved * charge, 1000 * volt)], domain: [0, 5 * Math.ceil(end * charge / 5) || 5], yMin: 0, yMax: 100 * Math.ceil(1000 * first * 1.02 / 100) || 100, xLabel: "Charge that has passed (Ah)", yLabel: "Voltage (mV)" },
          { series: [line([[0, 0], [6, 6000 * concentrationVoltage(10, 1, { z, t })]]), dot(-poor, 1000 * first)], domain: [0, 6], xTicks: [0, 1, 2, 3, 4, 5, 6], yMin: 0, yMax: 450, yTicks: [0, 100, 200, 300, 400], xLabel: "Ratio of concentrations, 10 to the power", yLabel: "Voltage (mV)" }
        ],
        rows: [1, 2, 3, 4, 5, 6].map(p => [10 ** p, 1000 * concentrationVoltage(10 ** p, 1, { z, t })])
      };
    }
  },
  "a-nerve-at-rest": {
    fields: range("log", "Potassium outside, 10 to the power (mmol/L)", -.3, 2.2, .4, .05) + range("leak", "How easily sodium passes, compared with potassium", 0, .2, 0, .005),
    presets: [["Only potassium", { leak: 0 }], ["A small leak", { leak: .01 }], ["Equal potassium", { log: 2.15 }]],
    prompt: "A muscle fiber of a frog holds 140 mmol/L of potassium ions. The blood holds 2.5. Only potassium can pass through the wall. How many millivolts do you expect, and which side is negative?",
    plots: [["Inside minus outside", "Blue: your membrane. Dashed: a wall that only potassium can pass. Gold: measured at rest in blood with 2.5 mmol/L."]],
    headings: ["Potassium outside (mmol/L)", "Only potassium (mV)", "With your leak (mV)"],
    evaluate({ log, leak }) {
      const cell = k => ({ potassiumOut: k, potassiumIn: 140, sodiumOut: 122.5 - Math.min(k, 122.5), sodiumIn: 10 }), k = 10 ** log, volt = (k, leak) => 1000 * membraneVoltage({ ...cell(k), leak }), curve = l => samples(60).map(s => -.3 + 2.5 * s).map(x => [x, volt(10 ** x, l)]);
      return {
        stats: [["Potassium outside (mmol/L)", round(k)], ["Voltage inside (mV)", round(volt(k, leak))], ["Only potassium (mV)", round(volt(k, 0))]],
        note: leak === 0 ? "A few potassium ions leave, and their missing charge pulls the others back. At this voltage as many return as leave." : leak < .03 ? "A tiny leak matters most where there is little potassium outside. There sodium has the larger crowd." : "With such a leak the wall can no longer hold its voltage.",
        plots: [{ series: [line(curve(0), gray, { dash: true }), line(curve(leak)), points([[Math.log10(2.5), -94]]), dot(log, volt(k, leak))], domain: [-.3, 2.2], xTicks: [0, 1, 2], xFormat: v => String(10 ** v), yMin: -150, yMax: 20, yTicks: [-150, -100, -50, 0], xLabel: "Potassium outside (mmol/L)", yLabel: "Voltage (mV)" }],
        rows: [1, 2.5, 5, 10, 20, 50, 100].map(x => [x, volt(x, 0), volt(x, leak)])
      };
    }
  },
  "fill-the-electrode": {
    fields: select("kind", "Compare with", Object.entries(electrodes).map(([key, [name]]) => [key, name])) + range("x", "Filled share of the sites", .02, .98, .5, .01) + range("middle", "Voltage at half filling (V)", 0, 4.5, 3.98, .01) + range("omega", "Attraction between neighbors (kJ/mol)", -80, 30, 0, 1),
    presets: [["Neighbors ignore each other", { omega: 0 }], ["Oxide", { kind: "nmc", middle: 3.98, omega: -50 }], ["Iron phosphate", { kind: "iron", middle: 3.4, omega: 12 }], ["Graphite", { kind: "graphite", middle: .18, omega: 0 }]],
    prompt: "Lithium ions enter a solid and occupy its sites one by one. Does the voltage stay constant while you fill it, or does it fall? What must the ions do to each other to give a flat line?",
    plots: [["Voltage against lithium metal", "Blue: your model at rest. Dashed: a filling that is even everywhere. Gold: measured, or fitted to measurements for iron phosphate."], ["The model, close up", "The same model without its middle voltage. Look for the loop when neighbors attract."]],
    headings: ["Filled share", "Measured (V)", "Model (V)"],
    evaluate({ kind, x, middle, omega }) {
      const options = { middle, omega: 1000 * omega }, pair = coexistence(options.omega), data = electrodeCurves[kind], shares = samples(120).map(s => .01 + .98 * s), miss = Math.sqrt(data.reduce((sum, [a, v]) => sum + (restingVoltage(a, options) - v) ** 2, 0) / data.length), low = kind === "graphite" ? 0 : 3;
      const even = shares.map(s => [s, siteVoltage(s, options)]), rest = shares.map(s => [s, restingVoltage(s, options)]), zoom = list => list.map(([a, v]) => [a, 1000 * (v - middle)]), size = Math.max(150, 1000 * Math.abs(siteVoltage(.05, options) - middle) * 1.1);
      return {
        stats: [["Voltage at rest (V)", round(restingVoltage(x, options), 3)], ["Attraction / RT", round(options.omega / gasConstant / 298.15, 2)], ["Usual distance to the data (mV)", mV(miss)], ...(pair ? [["Two parts, filled to", `${percent(round(pair[0], 3))} and ${percent(round(pair[1], 3))}`]] : [])],
        note: pair && x > pair[0] && x < pair[1] ? "The neighbors attract so strongly that the solid splits into a nearly empty and a nearly full part. More lithium only moves the border between them, so the voltage stays." : pair ? "At this filling there is one part only. In the middle the solid would split." : omega < 0 ? "Each ion makes it less comfortable for the next. The voltage falls steadily, and it tells you how full the solid is." : omega === 0 ? "Only the counting of free sites is left. The voltage changes little in the middle and strongly at both ends." : "The neighbors help each other, but thermal motion still keeps them mixed.",
        plots: [
          { series: [line(even, gray, { dash: true }), line(rest), points(data), dot(x, restingVoltage(x, options))], domain: [0, 1], xTicks: [0, .2, .4, .6, .8, 1], yMin: low, yMax: low + 1.5, yTicks: [0, .5, 1, 1.5].map(v => low + v), xLabel: "Filled share of the sites", yLabel: "Voltage (V)" },
          { series: [line(zoom(even), gray, { dash: true }), line(zoom(rest)), dot(x, 1000 * (restingVoltage(x, options) - middle))], domain: [0, 1], xTicks: [0, .2, .4, .6, .8, 1], yMin: -size, yMax: size, yFormat: v => v.toFixed(0), xLabel: "Filled share of the sites", yLabel: "Voltage minus middle (mV)" }
        ],
        rows: data.map(([a, v]) => [a, v, restingVoltage(a, options)])
      };
    }
  },
  "hurry-the-cell": {
    fields: range("j", "Current (A/cm²)", 0, 2.2, .5, .01) + range("catalyst", "Activity of the catalyst, 10 to the power", -3, 3, 0, .25) + range("resistance", "Resistance (Ω cm²)", 0, .3, .06, .01) + range("limit", "Largest supply of oxygen (A/cm²)", .5, 5, 2.3, .1),
    presets: [["No hurry", { j: 0 }], ["Most power", ({ catalyst, resistance, limit }) => ({ j: Math.min(2.2, round(peakPower({ ...modernCell, j0: modernCell.j0 * 10 ** catalyst, resistance, limit }).j, 2)) })], ["A better catalyst", { catalyst: 1 }], ["Plenty of oxygen", { limit: 5 }]],
    prompt: "Thermodynamics promises 1.18 V at 80 °C. You ask the cell for a current. Which loss comes first, which grows slowly, and which one ends everything? Where would you run it?",
    plots: [["Where do the volts go?", "Crimson: your cell. Blue line: the reversible voltage. Gold: two published performances of 2015, which set two of the constants."], ["Power or efficiency?", "Crimson: power in W/cm². Blue: share of the heat of burning that becomes electricity."]],
    headings: ["Current (A/cm²)", "Voltage (V)", "Power (W/cm²)", "Efficiency"],
    evaluate({ j, catalyst, resistance, limit }) {
      const cell = { ...modernCell, j0: modernCell.j0 * 10 ** catalyst, resistance, limit }, now = cellVoltage(j, cell), last = currentAt(0, cell), curve = samples(150).map(s => { const u = (1 - Math.cos(Math.PI * s)) / 2; return last * u * u * (3 - 2 * u); }), list = curve.map(x => [x, cellVoltage(x, cell).voltage]).filter(p => p[1] >= 0), share = v => v / vaporVoltage, dead = !(now.voltage > 0);
      return {
        stats: [["Voltage (V)", dead ? "none" : round(now.voltage, 3)], ["Lost to getting started (V)", round(now.starting, 3)], ["Lost to resistance (V)", round(now.wire, 3)], ["Lost to missing oxygen (V)", dead ? "all" : round(now.supply, 3)], ["Power (W/cm²)", dead ? 0 : round(j * now.voltage, 3)], ["Efficiency (heat of burning to vapor)", dead ? "0%" : percent(round(share(now.voltage), 3))]],
        note: dead ? "Oxygen cannot arrive this fast. The cell is dead." : j === 0 ? "Even without a current some hydrogen leaks through and reacts directly. So the voltmeter shows less than the promise." : now.supply > now.wire ? "The oxygen is running out at the catalyst. More hurry gives almost nothing." : now.starting > 3 * now.wire ? "Most of the loss is the price of getting oxygen to react at all. Ten times the current adds only 70 mV to it." : "The resistance now takes a good part. It grows in proportion to the current.",
        plots: [
          { series: [line([[0, now.reversible], [2.3, now.reversible]]), line(list, crimson), points(fuelCellPoints), ...(dead ? [] : [dot(j, now.voltage)])], domain: [0, 2.3], xTicks: [0, .5, 1, 1.5, 2], yMin: 0, yMax: 1.3, yTicks: [0, .25, .5, .75, 1, 1.25], xLabel: "Current (A/cm²)", yLabel: "Voltage (V)" },
          { series: [line(list.map(([x, v]) => [x, x * v]), crimson), line(list.map(([x, v]) => [x, share(v)])), ...(dead ? [] : [dot(j, j * now.voltage), dot(j, share(now.voltage), blue)])], domain: [0, 2.3], xTicks: [0, .5, 1, 1.5, 2], yMin: 0, yMax: 1.5, yTicks: [0, .5, 1, 1.5], xLabel: "Current (A/cm²)", yLabel: "W/cm², or share" }
        ],
        rows: [.05, .1, .2, .4, .6, .8, 1, 1.2, 1.5, 2].filter(x => x < last).map(x => { const v = cellVoltage(x, cell).voltage; return [x, v, x * v, share(v)]; })
      };
    }
  },
  "burn-or-wire": {
    fields: range("celsius", "Temperature of the cell (°C)", 25, 1000, 80, 5) + range("cold", "Temperature of the surroundings (°C)", 0, 40, 25),
    presets: [["A car", { celsius: 80 }], ["A hot ceramic cell", { celsius: 800 }]],
    prompt: "An engine wants the highest possible temperature. Does a fuel cell want it too? And is it true that a fuel cell can beat the limit that Carnot found for engines?",
    plots: [["Reversible share of the heat of burning", "Water leaves as vapor. Blue: fuel cell. Crimson: a Carnot engine with its hot side at this temperature."]],
    headings: ["Temperature (°C)", "Voltage (V)", "Fuel cell", "Carnot engine", "Both in a row"],
    evaluate({ celsius, cold }) {
      const t = celsius + 273.15, c = cold + 273.15, cell = x => freeEnergy(waterVapor, x) / waterVapor.heat, carnot = x => Math.max(0, 1 - c / x), both = x => cell(x) + (1 - cell(x)) * carnot(x), balance = waterVapor.heat / waterVapor.entropy;
      return {
        stats: [["Reversible voltage (V)", round(-freeEnergy(waterVapor, t) / 2 / faraday, 3)], ["Fuel cell", percent(round(cell(t), 3))], ["Carnot engine at this temperature", percent(round(carnot(t), 3))], ["Cell, and an engine on its waste heat", percent(round(both(t), 3))]],
        note: `The cell loses what the engine gains. Together they always reach ${percent(round(1 - c / balance, 3))}, whatever the temperature of the cell. An engine alone would reach the same if it took its heat at ${Math.round(balance / 100) * 100} K, where burning and splitting are in balance in this simple estimate.`,
        plots: [{ series: [line(samples(60).map(s => 25 + 975 * s).map(x => [x, cell(x + 273.15)])), line(samples(60).map(s => 25 + 975 * s).map(x => [x, carnot(x + 273.15)]), crimson), line(samples(60).map(s => 25 + 975 * s).map(x => [x, both(x + 273.15)]), gray, { dash: true }), dot(celsius, cell(t), blue), dot(celsius, carnot(t))], domain: [25, 1000], xTicks: [200, 400, 600, 800, 1000], yMin: 0, yMax: 1, xLabel: "Temperature (°C). Dashed: cell and engine together", yLabel: "Share of the heat" }],
        rows: [25, 80, 200, 400, 600, 800, 1000].map(x => { const k = x + 273.15; return [x, -freeEnergy(waterVapor, k) / 2 / faraday, cell(k), carnot(k), both(k)]; })
      };
    }
  }
};
