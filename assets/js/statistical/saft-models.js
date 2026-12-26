// Perturbed-chain SAFT for pure fluids and mixtures (Gross and Sadowski, Ind. Eng. Chem. Res. 2001 and 2002).
const A = [
  [.9105631445, .6361281449, 2.6861347891, -26.547362491, 97.759208784, -159.59154087, 91.297774084],
  [-.3084016918, .1860531159, -2.5030047259, 21.419793629, -65.25588533, 83.318680481, -33.74692293],
  [-.0906148351, .4527842806, .5962700728, -1.7241829131, -4.1302112531, 13.77663187, -8.6728470368]
];
const B = [
  [.7240946941, 2.2382791861, -4.0025849485, -21.003576815, 26.855641363, 206.55133841, -355.60235612],
  [-.5755498075, .6995095521, 3.892567339, -17.215471648, 192.67226447, -161.82646165, -165.20769346],
  [.0976883116, -.2557574982, -9.155856153, 20.642075974, -38.804430052, 93.626774077, -29.666905585]
];

export const saftConstants = { A, B };

// m: segments, sigma in Å, epsilon/k in K, and bonding energy (K) with bonding volume for one donor and one acceptor.
export const saftFluids = {
  methane: { name: "Methane", m: 1, sigma: 3.7039, epsilon: 150.03 },
  propane: { name: "Propane", m: 2.002, sigma: 3.6184, epsilon: 208.11 },
  hexane: { name: "Hexane", m: 3.0576, sigma: 3.7983, epsilon: 236.77 },
  methanol: { name: "Methanol", m: 1.5255, sigma: 3.23, epsilon: 188.9, bond: 2899.5, kappa: .035176 },
  ethanol: { name: "Ethanol", m: 2.3827, sigma: 3.1771, epsilon: 198.24, bond: 2653.4, kappa: .032384 }
};

const polynomial = (rows, m, eta) => rows[0].reduce((sum, _, i) =>
  sum + (rows[0][i] + (m - 1) / m * rows[1][i] + (m - 1) / m * (m - 2) / m * rows[2][i]) * eta ** i, 0);
const diameterOf = (sigma, epsilon, temperature) => sigma * (1 - .12 * Math.exp(-3 * epsilon / temperature));

// Residual free energy terms per molecule, in units of kT, at filled fraction η.
export function saftTerms({ m, sigma, epsilon, bond = 0, kappa = 0 }, temperature, eta) {
  const d = diameterOf(sigma, epsilon, temperature);
  const density = 6 * eta / (Math.PI * m * d ** 3);
  const contact = (1 - eta / 2) / (1 - eta) ** 3;
  const spheres = m * eta * (4 - 3 * eta) / (1 - eta) ** 2;
  const chain = -(m - 1) * Math.log(contact);
  const c = 1 / (1 + m * (8 * eta - 2 * eta ** 2) / (1 - eta) ** 4
    + (1 - m) * (20 * eta - 27 * eta ** 2 + 12 * eta ** 3 - 2 * eta ** 4) / ((1 - eta) * (2 - eta)) ** 2);
  const strength = m * m * epsilon / temperature * sigma ** 3;
  const attraction = -2 * Math.PI * density * polynomial(A, m, eta) * strength
    - Math.PI * density * m * c * polynomial(B, m, eta) * strength * epsilon / temperature;
  let association = 0, unbonded = 1;
  if (bond) {
    const delta = density * contact * kappa * sigma ** 3 * (Math.exp(bond / temperature) - 1);
    unbonded = 2 / (1 + Math.sqrt(1 + 4 * delta));
    association = 2 * (Math.log(unbonded) - unbonded / 2 + .5);
  }
  return { spheres, chain, attraction, association, unbonded, density };
}

export const saftFluid = (fluid, temperature) => ({
  density: eta => 6 * eta / (Math.PI * fluid.m * diameterOf(fluid.sigma, fluid.epsilon, temperature) ** 3),
  residual: eta => {
    const terms = saftTerms(fluid, temperature, eta);
    return terms.spheres + terms.chain + terms.attraction + terms.association;
  }
});

// Pressure in bar from molecules per Å³ times Z, and molar volume in cm³/mol from molecules per Å³.
export const pressureInBar = (reduced, temperature) => reduced * 138.0649 * temperature;
export const molarVolume = density => .602214076 / density;
