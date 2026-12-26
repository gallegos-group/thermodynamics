import { boltzmann, gasConstant } from "./gas-models.js";
import { activity, liquids, vaporPressure } from "./mixture-models.js";
import { harmonicMode, molecularGas, molecules, wavenumberToKelvin } from "./molecule-models.js";
import { cubicRoots } from "./real-fluid-models.js";

// Simulated instruments. Each one returns the true value with random noise of a known size.
// "fitBy" names the settings that must agree before one explanation is asked to cover the readings.

// Compressibility factor of methane from 10 to 400 bar in steps of 10 bar.
// Setzmann-Wagner reference equation, evaluated with CoolProp 8.1.0.
export const methaneZ = {
  200: [.9343, .8617, .7791, .6803, .5496, .3533, .3056, .3179, .3388, .3624, .3872, .4124, .4378, .4633, .4887, .5141, .5394, .5646, .5897, .6147, .6395, .6642, .6888, .7132, .7376, .7618, .7859, .8099, .8338, .8576, .8812, .9048, .9283, .9517, .975, .9982, 1.0213, 1.0443, 1.0673, 1.0901],
  250: [.9681, .9357, .9028, .8695, .836, .8028, .7703, .7393, .711, .6865, .6668, .6527, .6444, .6414, .6428, .648, .656, .6662, .6782, .6915, .7058, .721, .7368, .7531, .7698, .7868, .8041, .8216, .8392, .857, .8748, .8928, .9107, .9288, .9468, .9649, .983, 1.0011, 1.0192, 1.0372],
  300: [.9832, .9667, .9505, .9348, .9195, .905, .8911, .8782, .8663, .8556, .8461, .8381, .8315, .8265, .8231, .8212, .8209, .8221, .8246, .8284, .8334, .8395, .8466, .8545, .8632, .8726, .8826, .8931, .9041, .9155, .9273, .9394, .9517, .9644, .9772, .9902, 1.0034, 1.0168, 1.0303, 1.0439],
  400: [.9955, .9913, .9873, .9838, .9805, .9776, .9751, .973, .9712, .9699, .9689, .9684, .9683, .9686, .9693, .9704, .9719, .9739, .9763, .979, .9822, .9857, .9895, .9938, .9983, 1.0032, 1.0084, 1.0139, 1.0197, 1.0258, 1.0321, 1.0386, 1.0454, 1.0524, 1.0596, 1.067, 1.0746, 1.0824, 1.0903, 1.0984],
  600: [1.0017, 1.0035, 1.0054, 1.0074, 1.0095, 1.0118, 1.0141, 1.0165, 1.0191, 1.0217, 1.0245, 1.0273, 1.0303, 1.0334, 1.0365, 1.0398, 1.0431, 1.0466, 1.0501, 1.0537, 1.0574, 1.0612, 1.0651, 1.0691, 1.0731, 1.0773, 1.0815, 1.0858, 1.0901, 1.0946, 1.0991, 1.1036, 1.1083, 1.113, 1.1178, 1.1226, 1.1275, 1.1324, 1.1374, 1.1425]
};

// ln(P/kPa) = a + b/T + c ln T, fitted to CoolProp 8.1.0 saturation pressures from 285 to 395 K within 0.4 percent.
export const boilingLiquids = {
  water: { name: "Water", a: 48.31121, b: -6602.8777, c: -4.389837 },
  ethanol: { name: "Ethanol", a: 50.874184, b: -6536.3398, c: -4.7188598 },
  benzene: { name: "Benzene", a: 45.855931, b: -5408.2123, c: -4.4187217 },
  pentane: { name: "Pentane", a: 30.332023, b: -3957.2325, c: -2.2527503 }
};
export const saturation = ({ a, b, c }, t) => Math.exp(a + b / t + c * Math.log(t));

// Heat capacity near room temperature in J/(g K), and molar mass in g/mol.
export const solids = {
  aluminum: { name: "Aluminum", heat: .897, mass: 26.98 },
  iron: { name: "Iron", heat: .449, mass: 55.85 },
  copper: { name: "Copper", heat: .385, mass: 63.55 },
  lead: { name: "Lead", heat: .129, mass: 207.2 },
  diamond: { name: "Diamond (borrowed)", heat: .509, mass: 12.011 }
};
const water = { grams: 200, heat: 4.18, start: 20 };
export const mixedTemperature = (grams, heat) =>
  (grams * heat * 100 + water.grams * water.heat * water.start) / (grams * heat + water.grams * water.heat);
const heatFrom = (grams, final) => water.grams * water.heat * (final - water.start) / (grams * (100 - final));

// Hydrogen keeps three ortho molecules for each para molecule during a measurement. Constants in 1/cm.
export function hydrogenHeat(temperature) {
  const theta = 59.33 * wavenumberToKelvin;
  const part = first => {
    let sum = 0, energy = 0, square = 0;
    for (let j = first; j < 40; j += 2) {
      const e = j * (j + 1) * theta / temperature, weight = (2 * j + 1) * Math.exp(-e);
      sum += weight; energy += weight * e; square += weight * e * e;
    }
    return square / sum - (energy / sum) ** 2;
  };
  return 1.5 + .25 * part(0) + .75 * part(1) + harmonicMode(4161 * wavenumberToKelvin / temperature).capacity;
}
export const gases = {
  argon: { name: "Argon", heat: () => 1.5 },
  hydrogen: { name: "Hydrogen, H₂", heat: hydrogenHeat },
  nitrogen: { name: "Nitrogen, N₂", heat: t => molecularGas(molecules.nitrogen, t).cv / gasConstant },
  "carbon-dioxide": { name: "Carbon dioxide, CO₂", heat: t => molecularGas(molecules["carbon-dioxide"], t).cv / gasConstant }
};

const L = gasConstant / 100; // bar L/(mol K)
export function vanDerWaalsZ(temperature, pressure, a, b) {
  const rt = L * temperature, A = a * pressure / rt ** 2, B = b * pressure / rt;
  return cubicRoots(-1 - B, A, -A * B).at(-1);
}

// Total pressure over a mixture in kPa at 35 °C. The interaction constants are typical values from measured mixtures.
const warm = 308.15;
const pure = name => 100 * vaporPressure(liquids[name], warm);
export const pairs = {
  alike: { name: "Benzene and toluene", pure: [pure("benzene"), pure("toluene")], gamma: activity.ideal() },
  strangers: { name: "Ethanol and water", pure: [pure("ethanol"), pure("water")], gamma: activity.vanLaar(1.68, .92) },
  friends: { name: "Acetone and chloroform", pure: [45.93, 39.08], gamma: activity.regular(-.95) }
};
export const mixturePressure = ({ pure: alone, gamma }, x) => {
  const [one, two] = gamma(x);
  return x * Math.exp(one) * alone[0] + (1 - x) * Math.exp(two) * alone[1];
};

// Osmotic coefficient of NaCl at 25 °C from the Pitzer equation. The molality is close to mol/L here.
export const saltCoefficient = m => 1 - .392 * Math.sqrt(m) / (1 + 1.2 * Math.sqrt(m))
  + m * (.0765 + .2664 * Math.exp(-2 * Math.sqrt(m))) + .00127 * m * m;
export const solutes = {
  sugar: { name: "Table sugar", mass: 342.3, pieces: 1, coefficient: () => 1 },
  glucose: { name: "Glucose", mass: 180.16, pieces: 1, coefficient: () => 1 },
  salt: { name: "Table salt, NaCl", mass: 58.44, pieces: 2, coefficient: saltCoefficient },
  protein: { name: "Albumin, a blood protein", mass: 66500, pieces: 1, coefficient: () => 1 }
};
const room = 298.15;
export const osmotic = ({ mass, pieces, coefficient }, grams) => pieces * coefficient(grams / mass) * grams / mass * L * room;

// N₂O₄ = 2 NO₂ with a constant heat (kJ/mol) and entropy (J/(mol K)) of reaction. Pressures in bar.
export const splitShare = (temperature, pressure, heat, entropy) => {
  const k = Math.exp(entropy / gasConstant - 1000 * heat / (gasConstant * temperature));
  return Math.sqrt(k / (k + 4 * pressure));
};

// Hemoglobin has four sites that switch together between two shapes (Monod, Wyman, and Changeux). Pressures in torr.
export const hemoglobin = p => {
  const a = p / 2.7124, l = 9000, c = .014;
  return (a * (1 + a) ** 3 + l * c * a * (1 + c * a) ** 3) / ((1 + a) ** 4 + l * (1 + c * a) ** 4);
};
export const carriers = {
  muscle: { name: "Myoglobin, from muscle", share: p => p / (p + 2.8) },
  blood: { name: "Hemoglobin, from blood", share: hemoglobin }
};

export const carnotHeating = (inside, outside) => (inside + 273.15) / (inside - outside);
export const pump = (inside, outside, quality, gap) => quality * carnotHeating(inside + gap, outside - gap);

const viscosity = 1.002e-3, cool = 293.15; // Water at 20 °C, in Pa s and K.
// Mean square displacement in µm² for motion seen in a plane. Radius in µm, time in s, k in J/K.
export const wander = (radius, time, k = boltzmann) => 4 * k * cool / (6 * Math.PI * viscosity * radius * 1e-6) * time * 1e12;

const normal = random => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
const deviation = values => {
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  return Math.sqrt(values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (values.length - 1));
};
const named = records => Object.entries(records).map(([key, item]) => [key, item.name]);
const slider = (key, label, min, max, value, step = 1, extra = {}) => ({ key, label, min, max, step, value, ...extra });
const choice = (key, label, choices, value = choices[0][0]) => ({ key, label, choices, value });

export const instruments = {
  "bench-shaken-box": {
    about: "A box with a line painted across the middle holds N molecules. The instrument shakes it, counts the molecules on the left, and repeats this fifty times. It prints how much the fifty results scatter.",
    source: "Each count is drawn at random. The scatter of fifty results is itself uncertain by about 10 percent.",
    settings: [slider("power", "Number of molecules N", 1, 6, 2, .25, { show: v => Math.round(10 ** v).toLocaleString("en") })],
    sweep: "power", unit: "Scatter (% of N)",
    noise: (s, y) => .1 * y,
    truth: ({ power }) => 50 / Math.sqrt(Math.round(10 ** power)),
    sample({ power }, random) {
      const n = Math.round(10 ** power);
      return deviation(Array.from({ length: 50 }, () => {
        if (n > 1000) return 50 + 50 * normal(random) / Math.sqrt(n);
        let left = 0;
        for (let i = 0; i < n; i++) left += random() < .5;
        return 100 * left / n;
      }));
    },
    views: [
      { name: "Scatter against size", x: s => s.power, xLabel: "log₁₀ N", y: (s, y) => y, yLabel: "Scatter (% of N)", yMin: 0 },
      { name: "Both axes logarithmic", x: s => s.power, xLabel: "log₁₀ N", y: (s, y) => Math.log10(y), yLabel: "log₁₀ of the scatter (%)" }
    ],
    models: [
      { name: "Every experiment has its error, whatever the size", knobs: [slider("c", "Error (%)", .05, 20, 5, .05)], predict: (s, { c }) => c },
      { name: "Ten times more molecules, ten times less scatter", knobs: [slider("c", "Scatter at N = 1 (%)", 1, 500, 100)], predict: (s, { c }) => c / 10 ** s.power },
      { name: "A hundred times more molecules, ten times less scatter", knobs: [slider("c", "Scatter at N = 1 (%)", 1, 200, 100, .5)], predict: (s, { c }) => c / Math.sqrt(10 ** s.power) }
    ]
  },
  "bench-hot-metal": {
    about: "A sample comes out of boiling water at 100 °C and goes into 200 g of water at 20 °C. After stirring, the thermometer shows one temperature for both.",
    source: "Final temperatures follow from handbook heat capacities near room temperature. The thermometer scatters by 0.3 K, and the cup loses no heat.",
    settings: [choice("sample", "Sample", named(solids)), slider("grams", "Mass of the sample (g)", 50, 500, 200, 10)],
    sweep: "grams", unit: "Final temperature (°C)",
    truth: ({ sample, grams }) => mixedTemperature(grams, solids[sample].heat), noise: () => .3,
    views: [
      { name: "Final temperature", x: s => s.grams, xLabel: "Mass (g)", y: (s, y) => y, yLabel: "Final temperature (°C)" },
      { name: "Heat given by each gram, per kelvin", x: s => s.grams, xLabel: "Mass (g)", y: (s, y) => heatFrom(s.grams, y), yLabel: "J/(g K)", yMin: 0 },
      { name: "Heat given by each mole of atoms, per kelvin", x: s => s.grams, xLabel: "Mass (g)", y: (s, y) => solids[s.sample].mass * heatFrom(s.grams, y), yLabel: "J/(mol K)", yMin: 0 }
    ],
    models: [
      { name: "Every gram holds the same", knobs: [slider("c", "Heat per gram and kelvin (J)", .05, 4.5, 1, .005)], predict: (s, { c }) => mixedTemperature(s.grams, c) },
      { name: "Every atom holds the same", knobs: [slider("c", "Heat per mole and kelvin (J)", 1, 60, 10, .1)], predict: (s, { c }) => mixedTemperature(s.grams, c / solids[s.sample].mass) }
    ]
  },
  "bench-warm-and-pull": {
    about: "A band is stretched to twice its length and held there. A gauge reads its pull while an oven changes the temperature.",
    source: "The forces are invented for this bench. The two materials respond to temperature as real rubber and spring steel do. The gauge scatters by 0.02 N.",
    settings: [choice("sample", "Material", [["rubber", "Rubber band"], ["steel", "Steel spring"]]), slider("temperature", "Temperature (K)", 280, 360, 300, 5)],
    sweep: "temperature", fitBy: ["sample"], unit: "Pull (N)",
    truth: ({ sample, temperature: t }) => sample === "rubber" ? 3.5 * (.15 + .85 * t / 300) : 3.5 * (1 - 2.7e-4 * (t - 300)), noise: () => .02,
    views: [
      { name: "Where you measured", x: s => s.temperature, xLabel: "Temperature (K)", y: (s, y) => y, yLabel: "Pull (N)" },
      { name: "Extended to absolute zero", x: s => s.temperature, xLabel: "Temperature (K)", y: (s, y) => y, yLabel: "Pull (N)", yMin: 0, reach: [0, 360] }
    ],
    models: [
      { name: "Stretched bonds: warmth does not matter", knobs: [slider("bonds", "Pull of the bonds (N)", 0, 6, 1, .01)], predict: (s, { bonds }) => bonds },
      { name: "Restless chains: pull proportional to T", knobs: [slider("chains", "Pull per kelvin (mN/K)", 0, 20, 5, .01)], predict: (s, { chains }) => chains * s.temperature / 1000 },
      { name: "Some of each", knobs: [slider("bonds", "Pull of the bonds (N)", -1, 6, 1, .01), slider("chains", "Pull per kelvin (mN/K)", -5, 20, 5, .01)], predict: (s, { bonds, chains }) => bonds + chains * s.temperature / 1000 }
    ]
  },
  "bench-gas-thermometer": {
    about: "A steel bulb holds a little gas. You choose the gas and how much of it goes in, seal the bulb, and read the pressure while the bath around it changes temperature.",
    source: "The gases are thin enough to follow the ideal-gas law. The gauge scatters by 0.4 kPa.",
    settings: [choice("gas", "Gas", [["helium", "Helium"], ["nitrogen", "Nitrogen"], ["carbon-dioxide", "Carbon dioxide"]]), choice("fill", "Pressure when sealed at 0 °C", [["40", "40 kPa"], ["80", "80 kPa"], ["120", "120 kPa"]], "80"), slider("celsius", "Bath temperature (°C)", -50, 150, 20, 10)],
    sweep: "celsius", unit: "Pressure (kPa)",
    truth: ({ fill, celsius }) => fill * (1 + celsius / 273.15), noise: () => .4,
    views: [
      { name: "Where you measured", x: s => s.celsius, xLabel: "Temperature (°C)", y: (s, y) => y, yLabel: "Pressure (kPa)", yMin: 0 },
      { name: "Extended far below", x: s => s.celsius, xLabel: "Temperature (°C)", y: (s, y) => y, yLabel: "Pressure (kPa)", yMin: 0, reach: [-300, 150] },
      { name: "Pressure divided by the filling", x: s => s.celsius, xLabel: "Temperature (°C)", y: (s, y) => y / s.fill, yLabel: "P / P at 0 °C", yMin: 0, reach: [-300, 150] }
    ],
    models: [
      { name: "Each degree adds the same pressure to any bulb", knobs: [slider("rise", "Rise per degree (kPa)", 0, 1, .1, .001)], predict: (s, { rise }) => Number(s.fill) + rise * s.celsius },
      { name: "Each degree adds the same share of the filling", knobs: [slider("zero", "The pressure would vanish at (°C)", -600, -100, -500)], predict: (s, { zero }) => s.fill * (1 - s.celsius / zero) }
    ]
  },
  "bench-heated-gas": {
    about: "A wire heats one mole of a thin gas in a closed vessel. The instrument reports the heat needed for one more kelvin, divided by the gas constant R.",
    source: "Values follow from the measured rotation and vibration of each molecule. The instrument scatters by 0.03. In the cold, the gas is kept so thin that it cannot condense.",
    settings: [choice("gas", "Gas", named(gases)), slider("temperature", "Temperature (K)", 60, 1500, 300, 20)],
    sweep: "temperature", fitBy: ["gas"], unit: "Heat capacity C / R",
    truth: ({ gas, temperature }) => gases[gas].heat(temperature), noise: () => .03,
    views: [
      { name: "Heat capacity", x: s => s.temperature, xLabel: "Temperature (K)", y: (s, y) => y, yLabel: "C / R", yMin: 0 },
      { name: "Number of half shares, 2C / R", x: s => s.temperature, xLabel: "Temperature (K)", y: (s, y) => 2 * y, yLabel: "2C / R", yMin: 0 },
      { name: "Logarithmic temperature", x: s => Math.log10(s.temperature), xLabel: "log₁₀ T", y: (s, y) => y, yLabel: "C / R", yMin: 0 }
    ],
    models: [
      { name: "All motions share equally at any temperature", knobs: [slider("shares", "Half shares", 0, 14, 1, .1)], predict: (s, { shares }) => shares / 2 },
      { name: "Some motions share, and one vibration wakes up", knobs: [slider("shares", "Half shares, always open", 0, 14, 1, .1), slider("step", "Step of the vibration, θ (K)", 200, 9000, 1000, 10)], predict: (s, { shares, step }) => shares / 2 + harmonicMode(step / s.temperature).capacity }
    ]
  },
  "bench-squeezed-methane": {
    about: "A strong cell holds methane at a fixed temperature. The instrument reports Z = PV/(nRT), which is 1 when the molecules do not notice each other.",
    source: "Values are from the reference equation of state for methane (Setzmann and Wagner), evaluated with CoolProp. The instrument scatters by 0.01.",
    settings: [choice("temperature", "Temperature", Object.keys(methaneZ).map(t => [t, `${t} K`]), "300"), slider("pressure", "Pressure (bar)", 10, 400, 50, 10)],
    sweep: "pressure", unit: "Z = PV/(nRT)",
    truth: ({ temperature, pressure }) => methaneZ[temperature][Math.round(pressure / 10) - 1], noise: () => .01,
    views: [{ name: "Z against pressure", x: s => s.pressure, xLabel: "Pressure (bar)", y: (s, y) => y, yLabel: "Z", yMin: 0 }],
    models: [
      { name: "Molecules do not notice each other", knobs: [], predict: () => 1 },
      { name: "Molecules take up room", knobs: [slider("b", "Room taken, b (L/mol)", 0, .1, .02, .0002)], predict: (s, { b }) => 1 + b * s.pressure / (L * s.temperature) },
      { name: "They take up room and attract", knobs: [slider("a", "Attraction, a (bar L²/mol²)", 0, 6, 1, .01), slider("b", "Room taken, b (L/mol)", .005, .1, .02, .0002)], predict: (s, { a, b }) => vanDerWaalsZ(Number(s.temperature), s.pressure, a, b) }
    ]
  },
  "bench-closed-kettle": {
    about: "All air is pumped out of a small kettle that is half full of liquid. The gauge reads the pressure of the vapor that the liquid makes by itself.",
    source: "Values are reference vapor pressures, evaluated with CoolProp. The gauge scatters by 1 percent.",
    settings: [choice("liquid", "Liquid", named(boilingLiquids)), slider("temperature", "Temperature (K)", 290, 390, 300, 5)],
    sweep: "temperature", fitBy: ["liquid"], unit: "Vapor pressure (kPa)",
    truth: ({ liquid, temperature }) => saturation(boilingLiquids[liquid], temperature), noise: (s, y) => .01 * y,
    views: [
      { name: "Pressure against temperature", x: s => s.temperature, xLabel: "Temperature (K)", y: (s, y) => y, yLabel: "Pressure (kPa)", yMin: 0 },
      { name: "Logarithm of P against 1/T", x: s => 1000 / s.temperature, xLabel: "1000 K / T", y: (s, y) => Math.log(y), yLabel: "ln (P / kPa)" }
    ],
    models: [
      { name: "Pressure rises steadily, as in a gas", knobs: [slider("start", "Pressure would vanish at (K)", 0, 350, 100), slider("rise", "Rise per kelvin (kPa)", .01, 15, 1, .01)], predict: (s, { start, rise }) => rise * (s.temperature - start) },
      { name: "Every molecule must pay to escape", knobs: [slider("heat", "Price of escape (kJ/mol)", 10, 70, 15, .1), slider("boil", "Boiling temperature at 1 atm (K)", 290, 420, 330, .2)], predict: (s, { heat, boil }) => 101.325 * Math.exp(-1000 * heat / gasConstant * (1 / s.temperature - 1 / boil)) }
    ]
  },
  "bench-two-liquids": {
    about: "Two liquids are mixed in the pumped-out kettle at 35 °C. The gauge reads the pressure of their common vapor.",
    source: "Pure vapor pressures and interaction constants are typical of measurements. The gauge scatters by 1 percent.",
    settings: [choice("pair", "Mixture", named(pairs)), slider("share", "Mole fraction of the first liquid", 0, 1, .5, .05)],
    sweep: "share", fitBy: ["pair"], unit: "Total pressure (kPa)",
    truth: ({ pair, share }) => mixturePressure(pairs[pair], share), noise: (s, y) => .01 * y,
    views: [{ name: "Pressure against composition", x: s => s.share, xLabel: "Mole fraction of the first liquid", y: (s, y) => y, yLabel: "Pressure (kPa)", yMin: 0 }],
    models: [
      { name: "Each molecule escapes as if it were at home", knobs: [], predict: s => mixturePressure({ ...pairs[s.pair], gamma: activity.ideal() }, s.share) },
      { name: "It matters who the neighbors are", knobs: [slider("chi", "Dislike of the other kind, χ", -3, 3, 0, .01)], predict: (s, { chi }) => mixturePressure({ ...pairs[s.pair], gamma: activity.regular(chi) }, s.share) }
    ]
  },
  "bench-osmometer": {
    about: "A membrane separates pure water from a solution at 25 °C. Only water can pass. The instrument finds the extra pressure on the solution that stops the water from flowing in.",
    source: "Sugar, glucose, and albumin are taken as ideal, which is good to a few percent when dilute. Salt follows measured osmotic coefficients. The gauge scatters by 1.5 percent.",
    settings: [choice("solute", "Dissolved", named(solutes)), slider("grams", "Amount (g per liter)", 2, 20, 10)],
    sweep: "grams", unit: "Osmotic pressure (bar)",
    truth: ({ solute, grams }) => osmotic(solutes[solute], grams), noise: (s, y) => .015 * y,
    views: [
      { name: "Pressure against grams", x: s => s.grams, xLabel: "Grams per liter", y: (s, y) => y, yLabel: "Osmotic pressure (bar)", yMin: 0 },
      { name: "Pressure against moles", x: s => 1000 * s.grams / solutes[s.solute].mass, xLabel: "Millimoles per liter", y: (s, y) => y, yLabel: "Osmotic pressure (bar)", yMin: 0 },
      { name: "Moles, both axes logarithmic", x: s => Math.log10(1000 * s.grams / solutes[s.solute].mass), xLabel: "log₁₀ of millimoles per liter", y: (s, y) => Math.log10(y), yLabel: "log₁₀ of the pressure in bar" }
    ],
    models: [
      { name: "Every gram counts", knobs: [slider("k", "Pressure per g/L (bar)", .0001, 1.5, 1, .0001)], predict: (s, { k }) => k * s.grams },
      { name: "Every mole that you weighed in counts", knobs: [slider("k", "Pressure per mol/L (bar)", 1, 60, 10, .1)], predict: (s, { k }) => k * s.grams / solutes[s.solute].mass },
      { name: "Every separate particle counts", knobs: [slider("k", "Pressure per mol/L of particles (bar)", 1, 60, 10, .1)], predict: (s, { k }) => k * solutes[s.solute].pieces * s.grams / solutes[s.solute].mass }
    ]
  },
  "bench-brown-gas": {
    about: "A cell holds colorless N₂O₄, which can split into two brown NO₂. The depth of the color tells which share of the N₂O₄ has split. You choose the temperature and the total pressure.",
    source: "Values follow from the tabulated heat and entropy of this reaction. The reading scatters by 1 percentage point.",
    settings: [choice("pressure", "Total pressure", [["0.1", "0.1 bar"], ["0.3", "0.3 bar"], ["1", "1 bar"]], "1"), slider("temperature", "Temperature (K)", 300, 400, 310, 5)],
    sweep: "temperature", unit: "Share that has split (%)",
    truth: ({ pressure, temperature }) => 100 * splitShare(temperature, Number(pressure), 57.2, 175.8), noise: () => 1,
    views: [
      { name: "Share against temperature", x: s => s.temperature, xLabel: "Temperature (K)", y: (s, y) => y, yLabel: "Share that has split (%)", yMin: 0, yMax: 105 },
      { name: "Logarithm of 4α²P/(1 − α²) against 1/T", x: s => 1000 / s.temperature, xLabel: "1000 K / T", y: (s, y) => Math.log(4 * (y / 100) ** 2 * s.pressure / (1 - (y / 100) ** 2)), yLabel: "ln K" }
    ],
    models: [
      { name: "Above some temperature, everything splits", knobs: [slider("start", "Splitting temperature (K)", 290, 410, 400)], predict: (s, { start }) => s.temperature >= start ? 100 : 0 },
      { name: "Only the energy of the bond matters", knobs: [slider("heat", "Energy of the bond (kJ/mol)", 0, 40, 10, .1)], predict: (s, { heat }) => 100 / (1 + Math.exp(1000 * heat / (gasConstant * s.temperature))) },
      { name: "Energy against freedom", knobs: [slider("heat", "Energy of the bond (kJ/mol)", 10, 100, 20, .1), slider("freedom", "Entropy gained (J/(mol K))", 0, 300, 50, .5)], predict: (s, { heat, freedom }) => 100 * splitShare(s.temperature, Number(s.pressure), heat, freedom) }
    ]
  },
  "bench-oxygen-carriers": {
    about: "A thin film of protein sits in gas with a chosen pressure of oxygen. Its color tells which share of its sites holds an O₂ molecule. Myoglobin has one site and hemoglobin has four.",
    source: "The curves are models with constants typical of measurements at body temperature. The reading scatters by 1 percentage point.",
    settings: [choice("protein", "Protein", named(carriers)), slider("oxygen", "Pressure of oxygen (torr)", 2, 120, 20, 2)],
    sweep: "oxygen", fitBy: ["protein"], unit: "Sites that hold oxygen (%)",
    truth: ({ protein, oxygen }) => 100 * carriers[protein].share(oxygen), noise: () => 1,
    views: [
      { name: "Filling against pressure", x: s => s.oxygen, xLabel: "Pressure of oxygen (torr)", y: (s, y) => y, yLabel: "Sites filled (%)", yMin: 0, yMax: 105, reach: [0, 120] },
      { name: "Filled over empty, logarithmic", x: s => Math.log10(s.oxygen), xLabel: "log₁₀ of the pressure (torr)", y: (s, y) => Math.log10(y / (100 - y)), yLabel: "log₁₀ (filled / empty)" }
    ],
    models: [
      { name: "Oxygen dissolves in it, as in water", knobs: [slider("k", "Filling per torr (%)", 0, 10, .2, .01)], predict: (s, { k }) => k * s.oxygen },
      { name: "Each site fills on its own", knobs: [slider("half", "Pressure at half filling (torr)", .5, 80, 10, .1)], predict: (s, { half }) => 100 * s.oxygen / (s.oxygen + half) },
      { name: "All four at once or none", knobs: [slider("half", "Pressure at half filling (torr)", .5, 80, 10, .1)], predict: (s, { half }) => 100 * s.oxygen ** 4 / (s.oxygen ** 4 + half ** 4) },
      { name: "The sites help each other to some degree", knobs: [slider("half", "Pressure at half filling (torr)", .5, 80, 10, .1), slider("n", "Strength of the teamwork, n", .5, 5, 1, .01)], predict: (s, { half, n }) => 100 * s.oxygen ** n / (s.oxygen ** n + half ** n) }
    ]
  },
  "bench-winter-heat-pump": {
    about: "A heat pump warms the water of a heating system. One meter reads the electricity it uses, another the heat it delivers. The instrument prints the ratio.",
    source: "The machine is a model of a typical one: 55 percent of the ideal performance, with 5 K lost at each heat exchanger. The meters scatter by 2 percent.",
    settings: [choice("inside", "Water for the radiators", [["35", "35 °C, warm floor"], ["55", "55 °C, old radiators"]]), slider("outside", "Outside temperature (°C)", -25, 15, 5, 2.5)],
    sweep: "outside", unit: "Heat delivered / electricity used",
    truth: ({ inside, outside }) => pump(Number(inside), outside, .55, 5), noise: (s, y) => .02 * y,
    views: [
      { name: "Against the outside temperature", x: s => s.outside, xLabel: "Outside temperature (°C)", y: (s, y) => y, yLabel: "Heat / electricity", yMin: 0 },
      { name: "Against T(water) / (T(water) − T(outside))", x: s => carnotHeating(Number(s.inside), s.outside), xLabel: "T(water) / difference, in kelvin", y: (s, y) => y, yLabel: "Heat / electricity", yMin: 0 }
    ],
    models: [
      { name: "Electricity becomes heat", knobs: [], predict: () => 1 },
      { name: "The machine has a fixed performance", knobs: [slider("c", "Performance", 1, 10, 2, .01)], predict: (s, { c }) => c },
      { name: "A fixed share of the ideal limit", knobs: [slider("quality", "Share of the limit", .05, 1, 1, .005)], predict: (s, { quality }) => pump(Number(s.inside), s.outside, quality, 0) },
      { name: "A share of the limit, and heat needs a push to flow", knobs: [slider("quality", "Share of the limit", .05, 1, 1, .005), slider("gap", "Push at each side (K)", 0, 20, 0, .1)], predict: (s, { quality, gap }) => pump(Number(s.inside), s.outside, quality, gap) }
    ]
  },
  "bench-restless-grains": {
    about: "A microscope follows 200 tiny resin spheres in water at 20 °C. After the time you choose, it measures how far each has moved from its start, squares the distances, and averages them.",
    source: "Each sphere makes a random walk with the friction of a sphere in water. The average over 200 spheres scatters by 7 percent.",
    settings: [choice("radius", "Radius of the spheres", [["0.25", "0.25 µm"], ["0.5", "0.5 µm"], ["1", "1 µm"]], "0.5"), slider("time", "Waiting time (s)", 10, 300, 60, 10)],
    sweep: "time", unit: "Average of distance² (µm²)",
    truth: ({ radius, time }) => wander(Number(radius), time), noise: (s, y) => y / Math.sqrt(200),
    sample({ radius, time }, random) {
      const mean = wander(Number(radius), time);
      // In a plane, the squared distance of a random walker is exponentially distributed.
      return Array.from({ length: 200 }, () => -mean * Math.log(1 - random())).reduce((sum, value) => sum + value, 0) / 200;
    },
    views: [
      { name: "Distance² against time", x: s => s.time, xLabel: "Waiting time (s)", y: (s, y) => y, yLabel: "Average of distance² (µm²)", yMin: 0, reach: [0, 300] },
      { name: "Distance² × radius against time", x: s => s.time, xLabel: "Waiting time (s)", y: (s, y) => y * s.radius, yLabel: "Distance² × radius (µm³)", yMin: 0, reach: [0, 300] }
    ],
    models: [
      { name: "Each sphere swims steadily", knobs: [slider("speed", "Speed (µm/s)", 0, 3, .5, .005)], predict: (s, { speed }) => (speed * s.time) ** 2 },
      { name: "A random walk, the same for all sizes", knobs: [slider("spread", "Distance² per second (µm²/s)", 0, 6, 1, .01)], predict: (s, { spread }) => spread * s.time },
      { name: "A random walk, driven by kT against friction", knobs: [slider("k", "Boltzmann’s constant (10⁻²³ J/K)", .1, 5, .5, .01)], predict: (s, { k }) => wander(Number(s.radius), s.time, k * 1e-23) }
    ]
  }
};

export const measure = (instrument, settings, random = Math.random) => {
  const { sample, truth, noise } = instrument;
  const value = sample ? 0 : truth(settings);
  return { settings: { ...settings }, reading: sample ? sample(settings, random) : value + noise(settings, value) * normal(random) };
};

// Settings along the whole range of the control that the instrument sweeps.
export function sweep(instrument, settings, count = 10) {
  const { key, min, max, step } = instrument.settings.find(item => item.key === instrument.sweep);
  const values = Array.from({ length: count }, (_, i) => Number((min + Math.round((max - min) * i / (count - 1) / step) * step).toFixed(6)));
  return [...new Set(values)].map(value => ({ ...settings, [key]: value }));
}

// Typical distance between readings and model, in units of the noise.
export const miss = (instrument, model, parameters, readings) => Math.sqrt(readings.reduce((sum, { settings, reading }) =>
  sum + ((reading - model.predict(settings, parameters)) / instrument.noise(settings, reading)) ** 2, 0) / readings.length);

// Best knob settings: a coarse grid over the whole range, then ever smaller steps from the best few points.
export function bestKnobs(instrument, model, readings) {
  const { knobs } = model;
  if (!knobs.length || !readings.length) return Object.fromEntries(knobs.map(knob => [knob.key, knob.value]));
  const score = point => {
    const value = miss(instrument, model, Object.fromEntries(knobs.map((knob, i) => [knob.key, point[i]])), readings);
    return Number.isFinite(value) ? value : Infinity;
  };
  const count = knobs.length === 1 ? 200 : 40;
  const axes = knobs.map(({ min, max }) => Array.from({ length: count + 1 }, (_, i) => min + (max - min) * i / count));
  const grid = axes.reduce((points, axis) => points.flatMap(point => axis.map(value => [...point, value])), [[]]);
  const starts = grid.map(point => [score(point), point]).sort((a, b) => a[0] - b[0]).slice(0, 3);
  const directions = knobs.length === 1 ? [[1], [-1]] : [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]];
  let best = [Infinity, starts[0][1]];
  for (let [value, point] of starts) {
    let size = 1 / count;
    for (let n = 0; n < 4000 && size > 1e-5; n++) {
      let moved = false;
      for (const direction of directions) {
        const next = point.map((x, i) => Math.min(knobs[i].max, Math.max(knobs[i].min, x + direction[i] * size * (knobs[i].max - knobs[i].min))));
        const trial = score(next);
        if (trial < value) { [value, point, moved] = [trial, next, true]; break; }
      }
      if (!moved) size /= 2;
    }
    if (value < best[0]) best = [value, point];
  }
  return Object.fromEntries(knobs.map(({ key, min, step }, i) => [key, Number((min + Math.round((best[1][i] - min) / step) * step).toFixed(6))]));
}
