// Fluids, measured points, reference values and simulated points for the equation-of-state workbooks.
//
// Measured: propane and its mixture with CO₂, Kim and Kim (2005); propane, R-32 and their mixture, Coquelet et al. (2003);
//   CO₂ and R-134a, Saleh and Wendland (2005); ethanol and water, Lai et al. (2014).
//   All from the NIST/TRC ThermoML archive. Methane densities, NBS Monograph 172 (1983), Table V.
// Reference: values of reference equations of state, which are fitted to many measurements, evaluated with CoolProp.
// Simulated: Lennard-Jones particles, NIST Standard Reference Simulation Website, scaled with ε/k = 119.8 K and σ = 3.405 Å.

const depth = 119.8, volume = .602214076 * 3.405 ** 3; // K, cm³/mol

// Critical temperature (K), critical pressure (bar), acentric factor, molar mass (g/mol), one liquid point [K, cm³/mol]
// for the volume correction, and PC-SAFT constants (Gross and Sadowski 2001 and 2002; ours for R-134a and R-32).
export const equationFluids = {
  propane: { name: "Propane", tc: 369.89, pc: 42.512, omega: .1521, mass: 44.096, point: [258.92, 80.58], saft: { m: 2.002, sigma: 3.6184, epsilon: 208.11 } },
  methane: { name: "Methane", tc: 190.564, pc: 45.992, omega: .01142, mass: 16.043, point: [133.39, 41.307], saft: { m: 1, sigma: 3.7039, epsilon: 150.03 } },
  "carbon-dioxide": { name: "Carbon dioxide", tc: 304.128, pc: 73.773, omega: .22394, mass: 44.01, point: [228.1, 38.742], saft: { m: 2.0729, sigma: 2.7852, epsilon: 169.21 } },
  r134a: { name: "R-134a (CF₃CH₂F)", tc: 374.21, pc: 40.593, omega: .32684, mass: 102.03, point: [261.95, 76.662], saft: { m: 3.2606, sigma: 3.0132, epsilon: 170.24 } },
  r32: { name: "R-32 (CH₂F₂)", tc: 351.255, pc: 57.826, omega: .2769, mass: 52.024, point: [245.88, 45.524], saft: { m: 2.5973, sigma: 2.7623, epsilon: 180.15 } },
  water: { name: "Water", tc: 647.096, pc: 220.64, omega: .3443, mass: 18.015, point: [452.97, 20.306], saft: { m: 1.0656, sigma: 3.0007, epsilon: 366.51, bond: 2500.7, kappa: .034868 } },
  ethanol: { name: "Ethanol", tc: 514.71, pc: 62.679, omega: .644, mass: 46.069, point: [360.3, 63.31], saft: { m: 2.3827, sigma: 3.1771, epsilon: 198.24, bond: 2653.4, kappa: .032384 } },
  // Critical point of the simulated fluid: Potoff and Panagiotopoulos (1998), kT/ε = 1.312 and Pσ³/ε = 0.1279.
  particles: { name: "Simulated Lennard-Jones particles", tc: 1.312 * depth, pc: .1279 * 83.14462618 * depth / volume, omega: -.032, mass: 39.948, point: [.9 * depth, volume / .752806], saft: { m: 1, sigma: 3.405, epsilon: depth } }
};

const measured = "measured", reference = "reference", simulated = "simulated";
const pairs = (temperatures, values) => temperatures.map((temperature, i) => [temperature, values[i]]);
const fromDensity = (mass, rows) => rows.map(([temperature, density]) => [temperature, 1000 * mass / density]);

// Keyed by fluid: vapor pressure [K, bar] and liquid molar volume [K, cm³/mol].
export const saturationData = {
  propane: {
    pressure: { kind: measured, source: "Kim and Kim 2005; Coquelet et al. 2003", rows: [[253.15, 2.442], [263.15, 3.447], [273.15, 4.739], [277.17, 5.36], [283.15, 6.363], [288.26, 7.34], [293.15, 8.363],
      [298.3, 9.55], [303.15, 10.796], [308.8, 12.36], [313.15, 13.698], [318.22, 15.37], [323.15, 17.145], [328.26, 19.11], [333.29, 21.2], [338.31, 23.46], [343.26, 25.91], [348.31, 28.52], [353.41, 31.34]] },
    volume: { kind: reference, source: "reference equation of Lemmon et al. 2009", rows: [[184.95, 69.834], [200.41, 71.703], [215.88, 73.733], [231.35, 75.959], [246.82, 78.432], [262.29, 81.221], [277.75, 84.426], [293.22, 88.2], [308.69, 92.796], [324.16, 98.674], [339.63, 106.84]] }
  },
  methane: {
    pressure: { kind: reference, source: "reference equation of Setzmann and Wagner 1991", rows: [[95.28, .20474], [103.25, .47696], [111.22, .97646], [119.19, 1.8068], [127.16, 3.0851], [135.13, 4.9383], [143.1, 7.5001], [151.07, 10.91], [159.03, 15.312], [167, 20.864], [174.97, 27.739]] },
    volume: { kind: measured, source: "NBS Monograph 172, 1983", rows: pairs([105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 160],
      [26.9458, 26.4985, 26.0443, 25.5721, 25.0845, 24.5775, 24.054, 23.5067, 22.9312, 22.3218, 20.9876].map(density => 1000 / density)) }
  },
  "carbon-dioxide": {
    pressure: { kind: measured, source: "Saleh and Wendland 2005", rows: [[233.0655, 10.0072], [243.0088, 14.204], [253.2158, 19.7416], [263.3148, 26.6157], [273.5531, 35.2207], [283.5116, 45.4319], [293.0826, 57.209]] },
    volume: { kind: measured, source: "Saleh and Wendland 2005", rows: fromDensity(44.01, [[233.0655, 1116.54], [243.0088, 1076.52], [253.2158, 1031.59], [263.3148, 981.93], [273.5531, 924.89], [283.5116, 858.57], [293.0826, 774.28]]) }
  },
  r134a: {
    pressure: { kind: measured, source: "Saleh and Wendland 2005", rows: [[253.1258, 1.3358], [262.9936, 2.00467], [273.3121, 2.955], [283.1641, 4.15708], [293.2158, 5.7194], [303.2524, 7.71666], [313.1753, 10.1809], [323.1935, 13.1976], [333.1638, 16.8295], [343.0318, 21.1059], [353.1622, 26.3357]] },
    volume: { kind: measured, source: "Saleh and Wendland 2005", rows: fromDensity(102.03, [[253.1258, 1358.69], [262.9936, 1327.33], [273.3121, 1293.96], [283.1641, 1260.66], [293.2158, 1225.34], [303.2524, 1187.23]]) }
  },
  r32: {
    pressure: { kind: measured, source: "Coquelet et al. 2003", rows: [[278.1, 9.56], [294.83, 15.47], [303.23, 19.37], [313.26, 24.91], [343.26, 48.92]] },
    volume: { kind: reference, source: "reference equation of Tillner-Roth and Yokozeki 1997", rows: [[190.32, 40.152], [205.01, 41.372], [219.69, 42.716], [234.38, 44.215], [249.07, 45.913], [263.76, 47.87], [278.45, 50.183], [293.14, 53.008], [307.83, 56.637], [322.52, 61.716]] }
  },
  water: {
    pressure: { kind: reference, source: "reference equation of Wagner and Pruß 2002", rows: [[284.72, .013638], [315.31, .082798], [345.9, .35107], [376.49, 1.1413], [407.08, 3.0362], [437.67, 6.9267], [468.26, 14.022], [498.85, 25.834], [529.44, 44.161], [560.03, 71.096], [590.62, 109.11]] },
    volume: { kind: reference, source: "reference equation of Wagner and Pruß 2002", rows: [[284.72, 18.024], [315.31, 18.173], [345.9, 18.456], [376.49, 18.846], [407.08, 19.341], [437.67, 19.951], [468.26, 20.7], [498.85, 21.631], [529.44, 22.822], [560.03, 24.418], [590.62, 26.757]] }
  },
  ethanol: {
    pressure: { kind: reference, source: "reference equation of Schroeder et al. 2014", rows: [[278.88, .023749], [300.4, .089711], [321.93, .27724], [343.45, .72905], [364.98, 1.681], [386.5, 3.4785], [408.02, 6.577], [429.55, 11.525], [451.07, 18.937], [472.6, 29.487]] },
    volume: { kind: reference, source: "reference equation of Schroeder et al. 2014", rows: [[278.88, 57.479], [300.4, 58.828], [321.93, 60.282], [343.45, 61.895], [364.98, 63.738], [386.5, 65.922], [408.02, 68.615], [429.55, 72.057], [451.07, 76.578], [472.6, 82.812]] }
  },
  particles: {
    volume: { kind: simulated, source: "NIST Standard Reference Simulation Website", rows: pairs([.7, .75, .8, .85, .9, .95, 1, 1.05, 1.1, 1.15, 1.2].map(t => t * depth),
      [.843739, .821911, .799867, .776854, .752806, .727724, .701018, .672152, .640799, .605204, .563158].map(density => volume / density)) }
  }
};

// Mixtures. Rows are [T in K, liquid mole fraction of the first species, P in bar, vapor mole fraction or null].
const kimPressures = {
  253.15: [[.016, 3.092], [.042, 4.075], [.084, 5.56], [.17, 8.199], [.279, 11.012], [.305, 11.617], [.385, 12.818], [.455, 14.033], [.5, 14.734], [.536, 15.191], [.582, 15.746], [.657, 16.566], [.815, 18.041], [.87, 18.481]],
  263.15: [[.017, 4.231], [.04, 5.354], [.082, 7.139], [.167, 10.38], [.212, 11.883], [.274, 13.962], [.301, 14.667], [.373, 16.319], [.454, 18.083], [.531, 19.634], [.575, 20.537], [.648, 21.733], [.701, 22.418], [.82, 23.967]],
  273.15: [[.02, 5.823], [.042, 6.971], [.085, 9.038], [.165, 12.931], [.209, 14.716], [.275, 17.37], [.3, 18.18], [.376, 20.345], [.451, 22.812], [.49, 23.859], [.524, 24.796], [.582, 26.219], [.656, 27.885], [.699, 28.816], [.814, 31.132]],
  283.15: [[.021, 7.718], [.041, 8.95], [.081, 11.29], [.162, 15.859], [.208, 17.972], [.273, 21.28], [.295, 22.228], [.368, 24.902], [.453, 28.29], [.483, 29.421], [.521, 30.688], [.59, 32.858], [.675, 35.693], [.808, 39.654]],
  293.15: [[.022, 9.977], [.043, 11.287], [.083, 13.922], [.166, 19.22], [.206, 21.666], [.274, 25.739], [.304, 27.267], [.369, 30.049], [.452, 34.493], [.477, 35.621], [.519, 37.566], [.584, 40.357], [.694, 44.928], [.803, 49.666], [.851, 51.598]],
  303.15: [[.025, 12.605], [.046, 14.11], [.084, 17.022], [.169, 23.106], [.213, 25.88], [.308, 32.143], [.356, 35.825], [.45, 41.423], [.518, 44.516], [.599, 48.987], [.69, 53.989], [.708, 55.23], [.807, 61.115], [.859, 64.117]],
  313.15: [[.026, 15.972], [.043, 17.5], [.085, 20.794], [.169, 27.779], [.211, 31.027], [.286, 36.508], [.369, 42.53], [.409, 45.584], [.475, 50.247], [.529, 53.471], [.621, 59.436], [.682, 63.114], [.703, 64.343]],
  323.15: [[.021, 19.108], [.044, 21.239], [.079, 24.583], [.165, 32.304], [.204, 35.631], [.269, 41.269], [.357, 48.423], [.416, 52.907], [.478, 57.375], [.525, 60.745], [.559, 62.813]]
};
// The vapor compositions below x = 0.3 are in the part of the archive file that could be read for this page.
const kimVapors = {
  253.15: [.191, .388, .544, .693, .783], 263.15: [.177, .327, .498, .658, .708, .752], 273.15: [.173, .302, .459, .615, .673, .724], 283.15: [.158, .265, .413, .577, .63, .687, .701],
  293.15: [.139, .24, .38, .532, .59, .653], 303.15: [.134, .224, .339, .493, .554], 313.15: [.123, .188, .305, .461, .512, .584], 323.15: [.088, .164, .257, .407, .455, .513]
};
const kim = Object.entries(kimPressures).flatMap(([temperature, rows]) => rows.map(([x, pressure], i) => [Number(temperature), x, pressure, kimVapors[temperature][i] ?? null]));

const coquelet = [
  [278.1, .043, 7.27, .236], [278.1, .124, 9.36, .419], [278.1, .262, 11.09, .526], [278.1, .424, 11.89, .596], [278.1, .474, 12.01, .61], [278.1, .516, 12.09, .622], [278.1, .563, 12.15, .634],
  [278.1, .583, 12.18, .639], [278.1, .608, 12.2, .646], [278.1, .628, 12.21, .651], [278.1, .673, 12.22, .664], [278.1, .68, 12.21, .666], [278.1, .756, 12.14, null], [278.1, .791, 12.05, null], [278.1, .909, 11.31, null], [278.1, .975, 10.23, null],
  [294.83, .008, 9.26, .049], [294.83, .046, 11.23, .206], [294.83, .064, 12.06, .261], [294.83, .123, 14.06, .37], [294.83, .264, 16.93, .508], [294.83, .439, 18.4, .584], [294.83, .599, 18.97, .645],
  [294.83, .618, 19, .65], [294.83, .694, 19.06, .684], [294.83, .731, 19.03, .699], [294.83, .759, 18.97, null], [294.83, .802, 18.8, null], [294.83, .941, 17.15, null], [294.83, .957, 16.77, null],
  [303.23, .027, 12.55, .126], [303.23, .073, 14.92, .258], [303.23, .165, 18.24, .404], [303.23, .287, 20.76, .503], [303.23, .456, 22.62, .59], [303.23, .535, 23.11, .615], [303.23, .564, 23.17, .63],
  [303.23, .646, 23.36, .665], [303.23, .694, 23.4, .689], [303.23, .705, 23.45, .695], [303.23, .794, 23.18, null], [303.23, .89, 22.26, null], [303.23, .953, 20.94, null],
  [313.26, .017, 14.96, .075], [313.26, .034, 16.08, .133], [313.26, .198, 23.44, .412], [313.26, .272, 25.4, .475], [313.26, .367, 27.2, .53], [313.26, .468, 28.44, .583], [313.26, .582, 29.31, .639],
  [313.26, .605, 29.4, .649], [313.26, .622, 29.52, .658], [313.26, .71, 29.64, .705], [313.26, .799, 29.23, null], [313.26, .844, 28.8, null], [313.26, .947, 26.85, null]
];
// At 1.013 bar the boiling temperature changes with composition.
const lai = [[369.27, .015, .139], [365.61, .035, .261], [359.79, .1, .436], [356.66, .183, .525], [354.88, .292, .585], [353.89, .394, .611], [353.06, .501, .648], [352.73, .543, .669], [352.04, .631, .714],
  [351.67, .749, .781], [351.64, .794, .814], [351.4, .848, .855], [351.33, .899, .898], [351.37, .949, .946]].map(([temperature, x, y]) => [temperature, x, 1.01325, y]);

export const mixtureData = {
  "co2-propane": { name: "Carbon dioxide + propane", species: ["carbon-dioxide", "propane"], source: "Kim and Kim 2005", rows: kim },
  "r32-propane": { name: "R-32 + propane", species: ["r32", "propane"], source: "Coquelet et al. 2003", rows: coquelet },
  "ethanol-water": { name: "Ethanol + water", species: ["ethanol", "water"], source: "Lai et al. 2014", rows: lai, isobaric: true }
};

// Correction k₁₂ that gives the smallest mean error of the pressure over all rows of a system.
export const fittedInteraction = {
  "co2-propane": { "van-der-waals": -.05, "redlich-kwong": .1, "spheres-van-der-waals": .01, soave: .14, "peng-robinson": .13, "spheres-soave": .1, "pc-saft": .11 },
  "r32-propane": { "van-der-waals": -.08, "redlich-kwong": .1, "spheres-van-der-waals": 0, soave: .2, "peng-robinson": .19, "spheres-soave": .16, "pc-saft": .13 },
  "ethanol-water": { "van-der-waals": .24, "redlich-kwong": -.23, "spheres-van-der-waals": -.23, soave: -.09, "peng-robinson": -.09, "spheres-soave": -.09, "pc-saft": -.02 }
};
