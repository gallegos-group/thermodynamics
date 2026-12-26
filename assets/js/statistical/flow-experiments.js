import { range, select } from "./ui.js";
import { heatPump, nozzle, nozzleGases, separationWork, stagedCompression, steamCycle } from "./flow-models.js";
import { refrigerants, saturatedWater, steam } from "./process-data.js";
import { crimson, dot, gold, line, samples } from "./process-ui.js";

const celsius = value => value - 273.15;
const dome = [...saturatedWater.map(row => [row[4], celsius(row[0])]), [4.407, 373.95], ...saturatedWater.toReversed().map(row => [row[5], celsius(row[0])])];

export const flowDefinitions = {
  "gas-through-a-nozzle": {
    fields: select("gas", "Gas", Object.entries(nozzleGases).map(([key, item]) => [key, item.name]))
      + range("temperature", "Storage temperature (K)", 250, 1500, 300, 10) + range("ratio", "Storage pressure over outside pressure", 1.1, 100, 5, .1),
    presets: [["Tire valve", { gas: "air", temperature: 300, ratio: 3 }], ["Rocket-like", { gas: "hydrogen", temperature: 1500, ratio: 100 }]],
    prompt: "The gas speeds up as its pressure falls. Must the channel become narrower, wider, or both?",
    plots: [
      ["Where does the energy go?", "Speed in blue against the pressure along the nozzle. The dashed line is the local speed of sound."],
      ["Shape of the channel", "Area that the flow needs, relative to the narrowest point."]
    ],
    headings: ["P / P(storage)", "Speed (m/s)", "Temperature (K)", "Area / throat"],
    evaluate({ gas, temperature, ratio }) {
      const at = p => nozzle({ gas, temperature }, p), end = 1 / ratio, exit = at(end), grid = samples(150).map(s => end + (1 - end) * s);
      const wide = grid.map(p => [p, at(p).area]).filter(point => point[1] < 6);
      return {
        stats: [["Exit speed (m/s)", exit.speed], ["Exit temperature (K)", exit.temperature], ["Mach number", exit.mach], ["Exit area / throat", Math.max(1, exit.area)], ["Speed into vacuum (m/s)", exit.limit]],
        note: end > exit.throat ? "The flow stays slower than sound. A simple narrowing channel is enough."
          : "The gas passes the speed of sound at the narrowest point. Beyond it the density falls faster than the speed rises, so the channel must widen.",
        plots: [
          { series: [line(grid.map(p => [p, at(p).speed])), line(grid.map(p => [p, at(p).sound]), crimson, { dash: true }), dot(end, exit.speed)], domain: [end, 1], xLabel: "Pressure / storage pressure", yLabel: "Speed (m/s)" },
          { series: [line(wide, gold)], domain: [end, 1], yMin: 0, yMax: 6, xLabel: "Pressure / storage pressure", yLabel: "Area / throat area" }
        ],
        rows: [.95, .8, .6, .5, .3, .1, .05].filter(p => p >= end * .999).concat(end).map(p => { const s = at(p); return [p, s.speed, s.temperature, s.area]; })
      };
    }
  },
  "squeezing-in-stages": {
    fields: range("ratio", "Final pressure over initial pressure", 2, 200, 100) + range("stages", "Stages with cooling between them", 1, 6, 1) + range("efficiency", "Isentropic efficiency of each stage", .5, 1, .8, .01),
    presets: [["One stroke", { stages: 1 }], ["Three stages", { stages: 3 }], ["Bicycle pump", { ratio: 6, stages: 1, efficiency: .7 }]],
    prompt: "Splitting the compression into stages does not change the final pressure. Does it save work, and where does the saving come from?",
    plots: [["Work to compress one mole of air", "The bottom line is the limit of perfect cooling. Dashed crimson is a single stage, blue is your machine."]],
    headings: ["Stages", "Work (kJ/mol)", "Hottest gas (K)"],
    evaluate({ ratio, stages, efficiency }) {
      const at = (n, r = ratio) => stagedCompression({ ratio: r, stages: n, efficiency }), here = at(stages), grid = samples(80).map(s => 1.2 + 198.8 * s);
      return {
        stats: [["Work (kJ/mol)", here.work / 1000], ["Least work with perfect cooling (kJ/mol)", here.limit / 1000], ["Efficiency against that limit (%)", 100 * here.limit / here.work], ["Hottest gas (K)", here.outlet]],
        note: here.outlet > 480 ? "This gas is hot enough to break down the lubricating oil. Real machines would add a stage." : "Cooler gas pushes back less, so the next stage needs less work.",
        plots: [{ series: [line(grid.map(r => [r, at(1, r).limit / 1000]), gold), line(grid.map(r => [r, at(1, r).work / 1000]), crimson, { dash: true }), line(grid.map(r => [r, at(stages, r).work / 1000])), dot(ratio, here.work / 1000)], domain: [1, 200], xTicks: [1, 50, 100, 150, 200], yMin: 0, xLabel: "Pressure ratio", yLabel: "Work (kJ/mol)" }],
        rows: [1, 2, 3, 4, 5, 6].map(n => [n, at(n).work / 1000, at(n).outlet])
      };
    }
  },
  "steam-power-cycle": {
    fields: select("pressure", "Boiler pressure (bar)", Object.keys(steam).map(Number).filter(p => p > 4).map(p => [String(p), String(p)]), "100") + range("hottest", "Hottest steam (°C)", 350, 620, 500, 5)
      + range("condenser", "Condenser temperature (°C)", 20, 100, 45) + range("efficiency", "Isentropic efficiency of the turbine", .5, 1, .85, .01),
    presets: [["Early engine", { pressure: "5", hottest: 350, condenser: 100, efficiency: .5 }], ["Large plant", { pressure: "150", hottest: 600, condenser: 30, efficiency: .9 }], ["Perfect turbine", { efficiency: 1 }]],
    prompt: "Which change helps most: a hotter boiler, a higher pressure, or a colder condenser? Watch the average temperature at which heat enters.",
    plots: [["The path of the water", "Temperature against entropy. Gold is the boundary where liquid and vapor coexist. The area inside the blue loop is the work of the ideal cycle."]],
    headings: ["Boiler pressure (bar)", "Efficiency (%)", "Vapor share after the turbine (%)", "Work (kJ/kg)"],
    evaluate({ pressure, hottest, condenser, efficiency }) {
      const at = p => steamCycle({ pressure: Number(p), hottest, condenser, efficiency }), c = at(pressure);
      const boilC = celsius(c.boil.temperature);
      const heating = saturatedWater.filter(row => row[0] < c.boil.temperature && celsius(row[0]) > condenser).map(row => [row[4], celsius(row[0])]);
      const superheat = steam[pressure].filter(row => row[0] > boilC && row[0] < hottest).map(row => [row[2], row[0]]);
      const loop = [[c.s1, condenser], ...heating, [c.boil.sl, boilC], [c.boil.sv, boilC], ...superheat, [c.s3, hottest], [c.s4, c.quality > 1 ? celsius(c.cold.temperature * Math.exp((c.s4 - c.cold.sv) / c.cold.cp)) : condenser], [c.s1, condenser]];
      return {
        stats: [["Efficiency (%)", 100 * c.efficiency], ["Carnot limit (%)", 100 * c.carnot], ["Average temperature of heating (K)", c.meanTemperature], ["Net work (kJ/kg)", c.work], ["Work of the pump (kJ/kg)", c.pump], ["Vapor share after the turbine (%)", 100 * Math.min(1, c.quality)]],
        note: c.quality < .85 ? "More than 15 percent of the steam is liquid at the exit. Fast droplets would erode the blades. Heat the steam further or lower the pressure."
          : "The efficiency falls short of the Carnot limit mainly because much of the heat enters while the water is still cool.",
        plots: [{ series: [line(dome, gold), line(loop), dot(c.s3, hottest), dot(c.s4, loop.at(-2)[1])], domain: [0, 9.2], xTicks: [0, 2, 4, 6, 8], yMin: 0, yMax: 650, xLabel: "Entropy (kJ/(kg K))", yLabel: "Temperature (°C)" }],
        rows: Object.keys(steam).filter(p => p > 4).map(p => { const x = at(p); return [Number(p), 100 * x.efficiency, 100 * Math.min(1, x.quality), x.work]; })
      };
    }
  },
  "pumping-heat": {
    fields: select("fluid", "Working fluid", Object.entries(refrigerants).map(([key, item]) => [key, item.name])) + range("cold", "Evaporation temperature (°C)", -35, 15, -15)
      + range("hot", "Condensation temperature (°C)", 20, 68, 35) + range("efficiency", "Isentropic efficiency of the compressor", .5, 1, .7, .01),
    presets: [["Refrigerator", { cold: -20, hot: 35 }], ["Heat pump, floor heating", { cold: 0, hot: 35 }], ["Heat pump, old radiators", { cold: -10, hot: 60 }]],
    prompt: "A heat pump delivers more heat than the work it takes. How does this bonus change when the radiators must be hotter?",
    plots: [["Heat delivered per unit of work", "Blue is your machine, dashed gold the Carnot limit for the same two temperatures."]],
    headings: ["Condensation (°C)", "Heat / work", "Carnot limit", "Pressure ratio"],
    evaluate({ fluid, cold, hot, efficiency }) {
      const at = value => heatPump({ fluid, cold, hot: value, efficiency }), c = at(hot), grid = samples(48).map(s => 20 + 48 * s).filter(x => x > cold + 8);
      return {
        stats: [["Heat delivered / work", c.heating], ["Cooling / work", c.cop], ["Cooling (kJ/kg)", c.cooling], ["Low pressure (bar)", c.evaporator.pressure], ["High pressure (bar)", c.condenser.pressure], ["Vapor formed in the valve (%)", 100 * c.flash], ["Compressor outlet (°C)", celsius(c.outlet)]],
        note: "Change only the fluid: the performance hardly moves, because the two temperatures set it. Pressures, toxicity, fire, and climate decide the choice.",
        plots: [{ series: [line(grid.map(x => [x, at(x).carnot + 1]), gold, { dash: true }), line(grid.map(x => [x, at(x).heating])), dot(hot, c.heating)], domain: [20, 68], xTicks: [20, 30, 40, 50, 60], yMin: 0, yMax: 12, xLabel: "Condensation temperature (°C)", yLabel: "Heat / work" }],
        rows: [20, 30, 40, 50, 60].map(x => { const s = at(x); return [x, s.heating, s.carnot + 1, s.condenser.pressure / s.evaporator.pressure]; })
      };
    }
  },
  "price-of-separation": {
    fields: range("logX", "Share of the target in the feed, log₁₀ x", -6, -.4, -3.4, .1) + range("captured", "Share captured (%)", 5, 99, 50) + range("purity", "Purity of the product (%)", 60, 99.9, 99, .1),
    presets: [["CO₂ from air", { logX: -3.4, captured: 50, purity: 99 }], ["CO₂ from flue gas", { logX: -.9, captured: 90, purity: 99 }], ["Almost everything", { captured: 99 }]],
    prompt: "Air holds 300 times less carbon dioxide than flue gas. Is the least work of capture 300 times larger?",
    plots: [["Least work per mole captured", "At 298 K. The dot is your choice."]],
    headings: ["Mole fraction in the feed", "Least work (kJ/mol)", "Moles of feed per mole captured"],
    evaluate({ logX, captured, purity }) {
      const top = Math.log10(.99 * purity / 100), at = l => separationWork({ x: 10 ** l, captured: captured / 100, purity: purity / 100 }), here = at(Math.min(logX, top));
      const grid = samples(100).map(s => -6 + 5.6 * s).filter(l => l < top);
      return {
        stats: [["Least work (kJ/mol)", here.work], ["For carbon dioxide (kWh per tonne)", here.work / 44.01 / 3.6 * 1000], ["Share left in the waste (%)", 100 * here.left], ["Moles of feed per mole captured", 1 / (10 ** logX * captured / 100)]],
        note: "Each factor of ten in dilution adds the same 5.7 kJ/mol. The amount of gas that must be moved grows by the full factor of ten.",
        plots: [{ series: [line(grid.map(l => [l, at(l).work])), dot(logX, here.work)], domain: [-6, -.4], xTicks: [-6, -5, -4, -3, -2, -1], yMin: 0, xLabel: "log₁₀ of the mole fraction in the feed", yLabel: "Least work (kJ/mol)" }],
        rows: [-6, -5, -4, -3, -2, -1].map(l => [10 ** l, at(l).work, 1 / (10 ** l * captured / 100)])
      };
    }
  }
};
