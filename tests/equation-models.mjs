import { bubble, criticalConstants, drum, equations, filled, fluidOf, makeModel, saturation } from "../assets/js/statistical/equation-models.js";
import { fittedInteraction, mixtureData, saturationData } from "../assets/js/statistical/equation-data.js";
import { equationDefinitions } from "../assets/js/statistical/equation-experiments.js";
import { pengRobinsonCoexistence } from "../assets/js/statistical/phase-models.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};
const model = (equation, species, kij) => makeModel(equation, [].concat(species).map(fluidOf), kij);
const mean = values => values.reduce((sum, value) => sum + Math.abs(value), 0) / values.length;
const pureError = (equation, fluid, property) => mean(saturationData[fluid][property].rows.map(([t, value]) => {
  const state = saturation(model(equation, fluid), t);
  return 100 * ((property === "pressure" ? state.pressure : 1 / state.liquid) / value - 1);
}));

export function runEquationChecks() {
  let cases = 0;
  const check = (...values) => { close(...values); cases++; };

  // Published critical constants: Ωb, Ωa and Zc.
  for (const [room, pull, b, a, z] of [["vanDerWaals", "vanDerWaals", 1 / 8, 27 / 64, 3 / 8], ["vanDerWaals", "redlichKwong", .08664, .42748, 1 / 3], ["vanDerWaals", "pengRobinson", .0778, .45724, .3074]]) {
    const c = criticalConstants(room, pull);
    check(c.y * c.z, b, 1e-5, `${pull} Ωb`); check(c.y * c.z * c.A, a, 1e-5, `${pull} Ωa`); check(c.z, z, 1e-4, `${pull} Zc`);
  }
  const earlier = pengRobinsonCoexistence({ tc: 369.89, pc: 42.512, omega: .1521 }, 300), here = saturation(model("peng-robinson", "propane"), 300);
  check(here.pressure, earlier.pressure, .003, "Peng–Robinson as used in the articles"); check(1 / here.liquid, earlier.liquid, .02, "Its liquid volume");

  // Bubble points of PC-SAFT from the independent program feos.
  for (const [pair, k, t, x, pressure, y] of [[["carbon-dioxide", "propane"], .1, 273.15, .3, 17.267162, .743423], [["ethanol", "water"], -.04, 353.06, .501, .945104, .641953], [["r32", "propane"], .12, 294.83, .439, 17.563162, .612628]]) {
    const state = bubble(model("pc-saft", pair, k), t, x);
    check(state.pressure, pressure, 1e-5 * pressure, `PC-SAFT ${pair}`); check(state.y, y, 2e-6, `PC-SAFT vapor ${pair}`);
  }
  // Both phases have equal fugacities, and the fugacities are the derivatives of one free energy (Gibbs–Duhem).
  for (const equation of ["soave", "spheres-soave", "pc-saft"]) {
    const m = model(equation, ["carbon-dioxide", "propane"], .1), at = m.at(290), density = .002, h = 1e-4;
    const lnf = x => { const phase = at([x, 1 - x]); return phase.lnPhi(density).map((value, i) => value + Math.log([x, 1 - x][i] * phase.pressure(density))); };
    const slope = lnf(.4 + h).map((value, i) => (value - lnf(.4 - h)[i]) / (2 * h));
    const dp = (at([.4 + h, .6 - h]).pressure(density) - at([.4 - h, .6 + h]).pressure(density)) / (2 * h);
    check(.4 * slope[0] + .6 * slope[1], dp / (density * 83.14462618 * 290), 1e-4, `${equation} Gibbs–Duhem`);
    const state = drum(m, 273.15, 17.4, .5), again = bubble(m, 273.15, state.x);
    check(again.pressure, 17.4, 1e-4, `${equation} drum on the bubble line`); check(again.y, state.y, 1e-5, `${equation} drum vapor`);
    check((1 - state.vapor) * state.x + state.vapor * state.y, .5, 1e-9, `${equation} balance`);
  }

  // Measured vapor pressures agree with vapor pressure values of the reference equations quoted in the notes.
  check(saturationData.propane.pressure.rows.find(row => row[0] === 273.15)[1], 4.7446, .03, "Propane against reference");

  // Numbers quoted in the workbooks.
  const quoted = [["peng-robinson", "propane", "pressure", .32, .01], ["soave", "propane", "pressure", 1.1, .1], ["redlich-kwong", "propane", "pressure", 14, .5], ["van-der-waals", "propane", "pressure", 75, 1],
    ["pc-saft", "propane", "volume", .25, .05], ["peng-robinson", "propane", "volume", 4.9, .1], ["soave", "propane", "volume", 8.1, .1], ["redlich-kwong", "methane", "volume", 1.8, .05], ["peng-robinson", "methane", "volume", 9.6, .1],
    ["soave", "methane", "volume", 2.2, .1], ["spheres-soave", "methane", "volume", 23.3, .2], ["spheres-soave", "propane", "volume", 18.9, .2], ["soave", "carbon-dioxide", "volume", 14.4, .1], ["soave", "water", "volume", 37.9, .2],
    ["peng-robinson", "water", "pressure", 4.7, .1], ["peng-robinson", "water", "volume", 22, .1], ["pc-saft", "water", "pressure", 1.7, .1], ["pc-saft", "water", "volume", 6.3, .1], ["pc-saft", "particles", "volume", 3.1, .1]];
  for (const [equation, fluid, property, value, tolerance] of quoted) check(pureError(equation, fluid, property), value, tolerance, `${equation} ${fluid} ${property}`);
  check(saturation(model("van-der-waals", "propane"), .7 * 369.89).pressure, 8.5, .03, "Van der Waals at 0.7 Tc");

  const largest = equation => saturation(model(equation, "propane"), 328).liquid * 44.096;
  for (const [equation, value] of [["van-der-waals", .28], ["soave", .39], ["peng-robinson-shifted", .42], ["peng-robinson", .44], ["pc-saft", .44], ["spheres-soave", .457]]) check(largest(equation), value, .005, `${equation} filling`);
  check(filled(model("peng-robinson", "propane"), 328, .5 / 44.096).pressure, 105, 1, "Overfilled cylinder");

  const mixture = (system, equation, k, temperature) => {
    const { species, rows } = mixtureData[system], m = model(equation, species, k), p = [], y = [];
    for (const [t, x, pressure, vapor] of rows) {
      if (temperature && t !== temperature) continue;
      const state = bubble(m, t, x);
      if (state) { p.push(100 * (state.pressure / pressure - 1)); if (vapor !== null) y.push(state.y - vapor); }
    }
    return [mean(p), mean(y)];
  };
  for (const [system, equation, k, t, p, y, tp, ty] of [["co2-propane", "peng-robinson", 0, 273.15, 24.2, .1, .1, .002], ["co2-propane", "pc-saft", 0, 273.15, 31.6, .142, .1, .002], ["co2-propane", "peng-robinson", .13, 273.15, 1.3, .0055, .1, .001],
    ["co2-propane", "peng-robinson", .13, 253.15, 1.9, .007, .1, .001], ["co2-propane", "peng-robinson", .13, 303.15, .8, .0066, .1, .001], ["co2-propane", "peng-robinson", .13, 323.15, .5, .0017, .1, .001],
    ["r32-propane", "peng-robinson", 0, 278.1, 31, .089, .2, .001], ["r32-propane", "peng-robinson", .19, 278.1, 1.4, .022, .1, .001], ["ethanol-water", "peng-robinson", 0, 0, 64, .165, .5, .001],
    ["ethanol-water", "peng-robinson", -.09, 0, 3.2, .03, .1, .001], ["ethanol-water", "pc-saft", 0, 0, 7.4, .045, .1, .001], ["ethanol-water", "pc-saft", -.02, 0, 2.8, .022, .1, .001]]) {
    const [pressure, vapor] = mixture(system, equation, k, t);
    check(pressure, p, tp, `${system} ${equation} pressure`); check(vapor, y, ty, `${system} ${equation} vapor`);
  }

  // Neither fitted equation finds the azeotrope of ethanol and water, measured near x = 0.89.
  for (const [equation, k, gap] of [["peng-robinson", -.09, .0175], ["pc-saft", -.02, .0049]]) check(bubble(model(equation, ["ethanol", "water"], k), 351.33, .899).y - .899, gap, .0003, `${equation} ethanol gap`);

  // Azeotrope of R-32 and propane, and its absence without a correction.
  const blend = model("peng-robinson", ["r32", "propane"], .19), plain = model("peng-robinson", ["r32", "propane"], 0);
  for (const [t, x] of [[278.1, .682], [294.83, .7], [303.23, .709], [313.26, .72]]) check(bubble(blend, t, x).y, x, .0015, `Azeotrope at ${t} K`);
  for (const x of [.2, .4, .6, .8, .95]) if (!(bubble(plain, 278.1, x).y > x)) throw new Error("Unexpected azeotrope");

  // The design window: vapor with 70 % CO₂ and 75 % recovery from an equimolar feed.
  const works = (equation, k, t, p) => { const state = drum(model(equation, ["carbon-dioxide", "propane"], k), t, p, .5); return state.state === "both" && state.y >= .7 && 2 * state.vapor * state.y >= .75; };
  for (const equation of ["peng-robinson", "soave", "pc-saft"]) {
    const k = fittedInteraction["co2-propane"][equation];
    for (const p of [15.7, 16.2, 16.5]) { if (!works(equation, k, 273.15, p)) throw new Error(`${equation} misses the window at ${p} bar`); cases++; }
    for (let p = 5; p < 40; p += .5) if (works(equation, k, 283.15, p) || [253.15, 263.15, 273.15, 283.15].some(t => works(equation, 0, t, p))) throw new Error(`${equation} finds an unexpected window`);
  }

  // Every combination of the controls gives finite plots, and every table can be filled.
  const run = (name, values) => {
    const result = equationDefinitions[name].evaluate(values);
    for (const plot of result.plots) for (const series of plot.series) for (const point of series.points) if (!point.every(Number.isFinite)) throw new Error(`${name}: ${JSON.stringify(values)}`);
    cases++;
    return result;
  };
  for (const fluid of Object.keys(saturationData)) {
    for (const property of ["pressure", "volume"]) for (const equation of ["van-der-waals", "peng-robinson", "pc-saft"]) run("equation-league", { fluid, property, equation });
    if (run("equation-league", { fluid, property: "volume", equation: "soave" }).rows.length !== Object.keys(equations).length) throw new Error("League table");
    for (const room of ["vanDerWaals", "spheres"]) for (const pull of ["vanDerWaals", "redlichKwong", "pengRobinson"]) run("build-an-equation", { fluid, room, pull, fading: "shape" });
  }
  for (const [equation, kij, set] of [["peng-robinson", .13, "co2-propane|323.15"], ["van-der-waals", .3, "r32-propane|313.26"], ["pc-saft", -.25, "ethanol-water|all"], ["soave", -.25, "co2-propane|253.15"]]) run("fit-a-mixture", { set, equation, kij }).rows;
  for (const p of [3, 18, 60]) for (const t of ["253.15", "323.15"]) for (const kij of [-.1, .25]) run("size-a-flash-drum", { equation: "peng-robinson", kij, z: .5, t, p });
  for (const fluid of ["propane", "carbon-dioxide", "r134a"]) for (const filling of [.1, .5, 1.2]) for (const equation of ["van-der-waals", "pc-saft"]) run("fill-a-cylinder", { fluid, equation, filling, t: 320 });
  return { cases };
}
