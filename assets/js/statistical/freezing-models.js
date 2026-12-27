// Crystals, solutions, extraction, and glass. SI units with moles, temperatures in kelvin, unless a name says otherwise.
export const gasConstant = 8.314462618;

// Melting: temperature (K), heat (J/mol), and change of volume (m³/mol). Heats and temperatures from the NIST Chemistry WebBook
// (naphthalene, cyclohexane, glycerol), the triple point of argon, and the usual constants of ice.
export const meltingSubstances = {
  water: { name: "Water", melting: 273.15, heat: 6010, volume: -1.63e-6 },
  argon: { name: "Argon", melting: 83.8, heat: 1180, volume: 3.5e-6 },
  naphthalene: { name: "Naphthalene", melting: 353.2, heat: 19010 },
  cyclohexane: { name: "Cyclohexane", melting: 279.6, heat: 2680 },
  glycerol: { name: "Glycerol", melting: 291, heat: 18280 }
};
export const meltingEntropy = s => s.heat / s.melting;
// μ(liquid) − μ(crystal), with heat and entropy of melting taken as constant.
export const crystalLead = (s, t, pressure = 0) => s.heat - t * meltingEntropy(s) + (s.volume ?? 0) * pressure;
export const meltingPoint = (s, pressure = 0) => s.melting + (s.volume ?? 0) * pressure / meltingEntropy(s);

// Ideal solubility as a mole fraction, and the same with one exchange energy w (J/mol): ln γ = w(1 − x)²/RT.
export const idealSolubility = (s, t) => t >= s.melting ? 1 : Math.exp(-s.heat / gasConstant * (1 / t - 1 / s.melting));
export const liquidus = (s, x, w = 0) => (s.heat + w * (1 - x) ** 2) / (meltingEntropy(s) - gasConstant * Math.log(x));
const bisect = (f, low, high) => {
  const sign = Math.sign(f(low));
  for (let i = 0; i < 80; i++) { const middle = (low + high) / 2; if (Math.sign(f(middle)) === sign) low = middle; else high = middle; }
  return (low + high) / 2;
};
export const solubility = (s, t, w = 0) => t >= s.melting ? 1 : bisect(x => liquidus(s, x, w) - t, 1e-9, 1);
// The coldest liquid of two crystals that do not mix with each other. x is the mole fraction of the second substance.
export const eutectic = (first, second, w = 0) => {
  const x = bisect(value => liquidus(first, 1 - value, w) - liquidus(second, value, w), 1e-6, 1 - 1e-6);
  return { x, t: liquidus(second, x, w) };
};
// Shares of crystal and liquid in a mixture with overall fraction z of the substance that crystallizes, by the lever rule.
export const crystalShare = (z, x) => z <= x ? 0 : (z - x) / (1 - x);

// Water with a dissolved substance: ions or molecules per formula unit, and water molecules that each unit keeps for itself.
export const deicers = {
  salt: { name: "Table salt, NaCl", mass: 58.44, pieces: 2, coldest: { w: .23, t: -21.2 } },
  calcium: { name: "Calcium chloride, CaCl₂", mass: 110.98, pieces: 3, coldest: { w: .30, t: -50 } },
  glycol: { name: "Antifreeze, ethylene glycol", mass: 62.07, pieces: 1 },
  sugar: { name: "Table sugar", mass: 342.3, pieces: 1 }
};
const waterMass = 18.015, heatCapacityStep = 38.1;
export function freezingPoint({ mass, pieces }, w, kept = 0) {
  if (w <= 0) return 0;
  const units = w / mass, water = (1 - w) / waterMass - kept * units;
  if (water <= 0) return NaN;
  const activity = water / (water + pieces * units), zero = 273.15, h = meltingSubstances.water.heat;
  // The heat of melting becomes smaller in the cold, because liquid water has the larger heat capacity.
  const gap = t => -(h - heatCapacityStep * zero) / gasConstant * (1 / t - 1 / zero) + heatCapacityStep / gasConstant * Math.log(t / zero) - Math.log(activity);
  return gap(165) > 0 ? NaN : bisect(gap, 165, zero) - zero;
}

// Extraction. ratio: concentration in the solvent over concentration in the water. solvent: amount of solvent per amount of feed.
export const leftBehind = {
  one: (ratio, solvent) => 1 / (1 + ratio * solvent),
  fresh: (ratio, solvent, stages) => (1 + ratio * solvent / stages) ** -stages,
  counter: (ratio, solvent, stages) => { const e = ratio * solvent; return Math.abs(e - 1) < 1e-9 ? 1 / (stages + 1) : (e - 1) / (e ** (stages + 1) - 1); }
};

// A liquid that slows down on cooling: relaxation time 10^(−14 + a/(T − T₀)) s. a and T₀ give glycerol 100 s at 190 K and a
// steepness (fragility) of 53. The structure follows the temperature with this delay.
export const glycerolLike = { early: -14, a: 916.9, frozen: 132.7, melting: 291, entropy: 62.8, step: 90 };
export const relaxation = t => 10 ** (glycerolLike.early + glycerolLike.a / (t - glycerolLike.frozen));
export function coolDown(rate, { from = 260, to = 140, points = 240 } = {}) {
  // rate in K/s. Between two temperatures the lag relaxes exactly with the time constant of the middle temperature.
  const list = [], dt = (from - to) / points;
  let structure = from;
  for (let i = 0; i <= points; i++) {
    const t = from - i * dt;
    if (i) {
      const parts = 20;
      for (let k = 0; k < parts; k++) {
        const now = t + dt * (1 - (k + .5) / parts), tau = relaxation(now), moved = -Math.expm1(-dt / parts / rate / tau);
        // Solution of dS/dt = −(S − T)/τ for a temperature that falls at a constant rate.
        const lag = structure - (now + dt / parts / 2), steady = rate * tau;
        structure = now - dt / parts / 2 + steady * moved + lag * (1 - moved);
      }
    }
    list.push([t, structure]);
  }
  return list;
}
export const glassTemperature = rate => coolDown(rate).at(-1)[1];
// Entropy of the liquid above that of the crystal, for a liquid whose structure belongs to the temperature given.
export const extraEntropy = structure => glycerolLike.entropy - glycerolLike.step * Math.log(glycerolLike.melting / structure);
export const entropyCrisis = glycerolLike.melting * Math.exp(-glycerolLike.entropy / glycerolLike.step);
