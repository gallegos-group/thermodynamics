import { blocked, compositionWave, droplet, interfaceProfile, latticeCritical, latticeDensity, latticeGas, stokesEinstein, walkers, waterTension, waterVaporPressure, waveRate } from "../assets/js/statistical/transport-models.js";

const close = (a, b, tolerance, message) => {
  if (!(Math.abs(a - b) <= tolerance)) throw new Error(`${message}: ${a} versus ${b}`);
};

export function runTransportChecks() {
  const free = walkers({ steps: 200 });
  close(free.mean, 40, 1e-9, "No drift"); close(free.spread, 10, .001, "Spread of a free crowd");
  close(free.p.reduce((a, b) => a + b, 0), 1, 1e-12, "Conserved walkers");
  const settled = walkers({ steps: 20000, push: .1 });
  for (const i of [0, 5, 20]) close(settled.p[i + 1] / settled.p[i], .9 / 1.1, 1e-6, "Boltzmann balance of drift and wandering");
  close(stokesEinstein(1.1e-10, .89e-3, 298.15), 2.23e-9, .01e-9, "Stokes-Einstein");
  // Small waves follow the linear growth rate, and composition is conserved.
  for (const chi of [0, 1, 3]) for (const wavelength of [10, 20]) {
    const wave = compositionWave({ x: .5, chi, wavelength, time: 4, amplitude: 1e-4 });
    close(Math.log((wave.u[0] - .5) / 1e-4) / 4, waveRate({ x: .5, chi, wavelength }), .01, "Growth rate");
  }
  const apart = compositionWave({ x: .4, chi: 3, wavelength: 30, time: 1500 });
  close(apart.u.reduce((a, b) => a + b, 0) / apart.u.length, .4, 1e-9, "Conserved composition");
  // Coexistence of the regular solution: ln(x/(1-x)) = chi(2x-1) at chi = 3 gives x = 0.0707.
  close(Math.min(...apart.u), .0707, .01, "Coexisting composition");
  close(Math.max(...apart.mu) - Math.min(...apart.mu), 0, .02, "Uniform potential at the end");
  // Van der Waals exponent 3/2 of the surface tension and -1/2 of the thickness.
  const [a, b] = [.999, .9999].map(t => interfaceProfile(t));
  close(Math.log10(a.tension / b.tension), 1.5, .02, "Tension exponent"); close(Math.log10(b.width / a.width), .5, .02, "Thickness exponent");
  close(1000 * waterTension(298.15), 71.97, .1, "Surface tension of water"); close(waterVaporPressure(298.15), 3169, 40, "Vapor pressure of water");
  // Kelvin equation at the critical size.
  const drop = droplet(280, 4);
  close(drop.cost(drop.radius), drop.barrier, 1e-9, "Barrier height");
  if (!(drop.cost(.98 * drop.radius) < drop.barrier && drop.cost(1.02 * drop.radius) < drop.barrier)) throw new Error("Top of the barrier");
  // Onsager's exact density.
  close(latticeCritical, 2.269185, 1e-6, "Critical temperature");
  for (const reduced of [.7, .85, .93]) close(latticeGas({ reduced }).order, 2 * latticeDensity(reduced) - 1, .02, "Lattice gas against the exact density");
  const hot = blocked(latticeGas({ reduced: 3 }));
  close(hot.sites.length, 48 * 16, 0, "Blocked lattice"); if (hot.sites.some(value => Math.abs(value) !== 1)) throw new Error("Majority of nine sites");
  return 29;
}
