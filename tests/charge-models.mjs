import { chargedWall, coacervateFilm, coacervateModel, coacervatePhases, couplingStrength, saltFraction, saltMolar, thermalVoltage } from "../assets/js/statistical/charge-models.js";
import { bjerrumLength, debyeLength, ionActivity } from "../assets/js/statistical/mixture-models.js";

let count = 0;
const close = (a, b, tolerance, message) => {
  count++;
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};
const relative = (a, b, tolerance, message) => close(a / b, 1, tolerance, message);

export function runChargeChecks() {
  count = 0;
  // Gouy and Chapman: Grahame's equation, 11.74 sqrt(c) sinh(ψ/51.4 mV) µC/cm² at 25 °C, and the exact profile.
  const wall = chargedWall({ potential: 4, salt: .1 });
  relative(wall.charge, 11.74 * Math.sqrt(.1) * Math.sinh(2), .003, "Grahame equation");
  const point = wall.profile.find(p => p.x > .8), gamma = Math.tanh(1) * Math.exp(-point.x / wall.length);
  close(point.potential, 4 * Math.atanh(gamma), 1e-3, "Exact potential");
  // The cloud carries the opposite charge of the wall, with and without crowding, and small voltages give ε/λ.
  for (const size of [0, .7]) {
    const { profile, charge } = chargedWall({ potential: 6, salt: .1, size }); let cloud = 0;
    for (let i = 1; i < profile.length; i++) cloud += (profile[i].x - profile[i - 1].x) * (profile[i].counter - profile[i].co + profile[i - 1].counter - profile[i - 1].co) / 2;
    relative(cloud * .602214 * 16.0218, charge, .006, "Neutral double layer");
    relative(chargedWall({ potential: .01, salt: .1, size }).capacitance, 100 * 78.4 * 8.8542e-12 / (debyeLength(.1) * 1e-9), .003, "Capacitance at low voltage");
  }
  const crowded = chargedWall({ potential: 20, salt: .1, size: .7 });
  if (!(crowded.wall <= crowded.limit)) throw new Error("Ions exceed closest packing");
  count++; close(thermalVoltage, 25.693, .001, "Thermal voltage");

  // Salt alone: the electrostatic term is the limiting law of Debye and Hückel.
  relative(couplingStrength(), (4 * Math.PI * bjerrumLength() / .31) ** 1.5 / (12 * Math.PI), 1e-12, "Coupling");
  const salt = saltFraction(.01), model = coacervateModel({ length: 100, charge: .25 }), h = 1e-7;
  close(-1.5 * couplingStrength() * Math.sqrt(salt), ionActivity(.01), 1e-3, "Limiting law");
  close(saltMolar(saltFraction(.3)), .3, 1e-12, "Salt units");
  // Potentials are derivatives of the free energy.
  close((model.free(.1 + h, .02) - model.free(.1 - h, .02)) / (2 * h), model.polymer(.1, .02), 1e-6, "Polymer potential");
  close((model.free(.1, .02 + h) - model.free(.1, .02 - h)) / (2 * h), model.salt(.1, .02), 1e-6, "Salt potential");
  const phases = coacervatePhases(model, saltFraction(.1)), { thin, dense } = phases;
  close(model.polymer(thin.p, thin.s), model.polymer(dense.p, dense.s), 1e-8, "Equal polymer potential");
  close(model.salt(thin.p, thin.s), model.salt(dense.p, dense.s), 1e-8, "Equal salt potential");
  close(model.pressure(thin.p, thin.s), model.pressure(dense.p, dense.s), 1e-8, "Equal osmotic pressure");
  if (coacervatePhases(model, saltFraction(1.2)) || !(dense.s > thin.s)) throw new Error("Salt dissolves the droplet, and this theory draws salt into it");
  count++;

  // Chains in a slit: without interactions and with a short chain, the field-free film is the bulk.
  const inside = model.polymerPush(dense.p, dense.s) - model.polymerPush(thin.p, thin.s), layers = 40;
  const wide = coacervateFilm(model, { layers, stick: .5, thin, start: new Float64Array(layers).fill(inside) });
  close(wide.p[20], dense.p, .002, "Middle of a wide crack");
  // The slope of the grand potential with the polymer potential is minus the amount.
  const at = shift => phases.root(phases.mu + shift, -4000, Math.log(phases.thinLimit.p));
  const a = coacervateFilm(model, { layers: 16, stick: .5, thin: at(-.03) }), b = coacervateFilm(model, { layers: 16, stick: .5, thin: at(-.0299), start: a.x });
  relative((a.omega - b.omega) / 1e-4, (a.amount + b.amount) / 2, .001, "Gibbs adsorption equation for chains");
  return count;
}
