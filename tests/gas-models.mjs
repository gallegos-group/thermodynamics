import {
  boxPartitionSum, boxState, gasConstant, molecularSpeeds, nobleGases, partitionRemoval, thermalWavelength, translationalGas
} from "../assets/js/statistical/gas-models.js";

const check = (condition, message) => { if (!condition) throw new Error(message); };
const close = (a, b, tolerance, message) => check(Math.abs(a - b) <= tolerance, `${message}: ${a} versus ${b}`);
const relative = (a, b, tolerance, message) => close(a / b, 1, tolerance, message);

const kB = 1.380649e-23;
const atom = 1.66053906660e-27;

// Exact finite-N free energy built from factorials, independent of the Stirling form in the model.
function freeEnergy(count, mass, temperature, volume) {
  const logStates = Math.log(volume) + 1.5 * Math.log(2 * Math.PI * mass * atom * kB * temperature / 6.62607015e-34 ** 2);
  let logFactorial = 0;
  for (let i = 2; i <= count; i++) logFactorial += Math.log(i);
  return -kB * temperature * (count * logStates - logFactorial);
}

function binomialCenter(count) {
  let ways = 1n;
  for (let i = 1n; i <= BigInt(count); i++) ways = ways * (BigInt(count) + i) / i;
  return ways;
}

export function runGasChecks() {
  let cases = 0;
  for (const gas of Object.values(nobleGases)) {
    close(translationalGas(gas.mass, 298.15, 1e5).entropy, gas.tabulated, .003, gas.name + " CODATA entropy");
    cases++;
  }

  // Poisson summation gives L/Λ − 1/2 with an exponentially small remainder.
  for (const size of [2, 3, 10, 250]) {
    relative(boxPartitionSum(size), size - .5, 1e-9, "Box level sum");
    cases++;
  }
  for (const reduced of [.4, 1, 6, 400]) {
    const state = boxState(reduced);
    const q = value => boxPartitionSum(Math.sqrt(Math.PI * value / 4));
    const step = reduced * 1e-4;
    relative(state.states, q(reduced), 1e-12, "Box sum in two reductions");
    // d ln q / d ln T gives the mean energy over kB T, and the wall force is twice that.
    const slope = (Math.log(q(reduced + step)) - Math.log(q(reduced - step))) / Math.log((reduced + step) / (reduced - step));
    relative(state.wall, 2 * slope, 1e-6, "Wall force from the partition sum");
    relative(state.capacity, (boxState(reduced + step).energy - boxState(reduced - step).energy) / (2 * step), 1e-6, "Box heat capacity");
    cases++;
  }
  close(boxState(.4).capacity, boxState(.4).twoStateCapacity, 1e-6, "Cold atom is a two-state unit");
  close(boxState(1e4).capacity, .5, 2e-3, "Classical heat capacity on a line");
  // One quantum state per h: compare with the momentum integral by the trapezoidal rule.
  const mass = 20 * atom, temperature = 300, width = Math.sqrt(mass * kB * temperature);
  let integral = 0;
  for (let i = -800; i <= 800; i++) integral += Math.exp(-((i / 100) ** 2) / 2) * width / 100;
  relative(6.62607015e-34 / integral, thermalWavelength(20, 300), 1e-10, "Momentum integral");

  for (const [molarMass, temperature] of [[1.008, 1000], [39.948, 298.15]]) {
    const speeds = molecularSpeeds(molarMass, temperature);
    const scale = Math.sqrt(kB * temperature / (molarMass * atom));
    let area = 0, first = 0, second = 0;
    const width = scale / 200;
    for (let i = 0; i < 2400; i++) {
      const v = (i + .5) * width, share = speeds.density(v) * width;
      area += share; first += share * v; second += share * v * v;
    }
    close(area, 1, 1e-6, "Speed normalization");
    relative(first, speeds.mean, 1e-5, "Mean speed");
    relative(second, speeds.rms ** 2, 1e-5, "Mean square speed");
    relative(molarMass * atom * second / 2, 1.5 * kB * temperature, 1e-5, "Kinetic energy");
    close(speeds.faster(0), 1, 1e-5, "All speeds are above zero");
    // Leading asymptotic behavior of the tail: (2/√π)(x + 1/(2x)) e^(−x²).
    const x = 6;
    relative(speeds.faster(x * speeds.likely), 2 / Math.sqrt(Math.PI) * (x + 1 / (2 * x) - 1 / (4 * x ** 3)) * Math.exp(-x * x), 1e-3, "Fast tail");
    cases++;
  }

  const count = 20000;
  for (const [mass, temperature, pressure] of [[4.002602, 77, 2e4], [39.948, 298.15, 1e5], [131.293, 800, 1e6]]) {
    const gas = translationalGas(mass, temperature, pressure);
    const volume = count * gas.volume;
    const f = (n, t, v) => freeEnergy(n, mass, t, v);
    const dt = temperature * 1e-4, dv = volume * 1e-4;
    relative(-(f(count, temperature, volume + dv) - f(count, temperature, volume - dv)) / (2 * dv),
      pressure, 1e-6, "Pressure from the free energy");
    const entropy = -(f(count, temperature + dt, volume) - f(count, temperature - dt, volume)) / (2 * dt);
    relative(entropy / (count * kB), gas.entropy / gasConstant, 1e-4, "Entropy from the free energy");
    relative((f(count, temperature, volume) + temperature * entropy) / (count * kB * temperature), 1.5, 1e-5, "Mean energy");
    relative((f(count + 1, temperature, volume) - f(count, temperature, volume)) / (kB * temperature),
      gas.chemicalPotential / (gasConstant * temperature), 1e-5, "Chemical potential from adding one atom");
    // A reversible adiabat keeps T V^(2/3) and therefore the entropy per atom.
    const hot = translationalGas(mass, 4 * temperature, 32 * pressure);
    relative(hot.volume, gas.volume / 8, 1e-12, "Adiabatic volume");
    relative(hot.entropy, gas.entropy, 1e-12, "Adiabatic entropy");
    cases++;
  }

  for (const n of [1, 2, 7, 20]) {
    const exact = Number(binomialCenter(n)) / 4 ** n;
    const result = partitionRemoval(n);
    relative(result.equalSplit, exact, 1e-12, "Equal split probability");
    close(result.identical, -Math.log(exact), 1e-12, "Identical-gas entropy change");
    close(result.labeled, 2 * n * Math.log(2), 1e-12, "Different-gas entropy change");
    cases++;
  }
  close(partitionRemoval(200).identical, partitionRemoval(200).asymptotic, 1e-3, "Large-size limit");
  return { cases };
}
