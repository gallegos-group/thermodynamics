import { gasConstant } from "./gas-models.js";

// ln(P/bar) = a - b/(T + c), fitted within 0.3 percent to reference saturation pressures from about 290 to 390 K.
// v is the liquid molar volume in cm³/mol near 298 K.
export const liquids = {
  benzene: { name: "Benzene", a: 9.268326, b: 2780.9023, c: -52.75, v: 89.4 },
  toluene: { name: "Toluene", a: 9.415482, b: 3109.8732, c: -53, v: 106.9 },
  ethanol: { name: "Ethanol", a: 12.011719, b: 3654.7136, c: -47, v: 58.7 },
  water: { name: "Water", a: 11.835594, b: 3911.9298, c: -42.25, v: 18.07 }
};
export const vaporPressure = ({ a, b, c }, temperature) => Math.exp(a - b / (temperature + c));
const boiling = ({ a, b, c }, pressure) => b / (a - Math.log(pressure)) - c;

const entropyTerm = x => x > 0 ? x * Math.log(x) : 0;

// Logarithms of the activity coefficients [ln γ1, ln γ2] at mole fraction x of component 1.
export const activity = {
  ideal: () => () => [0, 0],
  regular: chi => x => [chi * (1 - x) ** 2, chi * x * x],
  vanLaar: (A, B) => x => x <= 0 ? [A, 0] : x >= 1 ? [0, B]
    : [A / (1 + A * x / (B * (1 - x))) ** 2, B / (1 + B * (1 - x) / (A * x)) ** 2],
  wilson: (l12, l21) => x => {
    const y = 1 - x, one = x + l12 * y, two = y + l21 * x, common = l12 / one - l21 / two;
    return [-Math.log(one) + y * common, -Math.log(two) - x * common];
  },
  nrtl: (t12, t21, alpha = .3) => x => {
    const y = 1 - x, g12 = Math.exp(-alpha * t12), g21 = Math.exp(-alpha * t21);
    return [y * y * (t21 * (g21 / (x + y * g21)) ** 2 + t12 * g12 / (y + x * g12) ** 2),
      x * x * (t12 * (g12 / (y + x * g12)) ** 2 + t21 * g21 / (x + y * g21) ** 2)];
  }
};

// Two unknown parameters from one measured pair of activity coefficients.
export function vanLaarFrom(x, [first, second]) {
  const y = 1 - x;
  return [first * (1 + y * second / (x * first)) ** 2, second * (1 + x * first / (y * second)) ** 2];
}
export function solvePair(model, x, target, start) {
  let p = [...start];
  for (let n = 0; n < 200; n++) {
    const now = model(...p)(x), error = [now[0] - target[0], now[1] - target[1]];
    if (Math.hypot(...error) < 1e-12) break;
    const h = 1e-6, a = model(p[0] + h, p[1])(x), b = model(p[0], p[1] + h)(x);
    const j = [(a[0] - now[0]) / h, (b[0] - now[0]) / h, (a[1] - now[1]) / h, (b[1] - now[1]) / h];
    const det = j[0] * j[3] - j[1] * j[2];
    const move = [(error[0] * j[3] - error[1] * j[1]) / det, (error[1] * j[0] - error[0] * j[2]) / det];
    const damp = Math.min(1, .3 / Math.hypot(...move));
    p = p.map((value, i) => value - damp * move[i]);
  }
  return p;
}

// Free energy of mixing per mole, in units of RT.
export const mixingFreeEnergy = (gamma, x) => {
  const [one, two] = gamma(x);
  return entropyTerm(x) + entropyTerm(1 - x) + x * one + (1 - x) * two;
};

// Flory-Huggins: φ is the volume fraction of chains with n units; the solvent fills one unit. Per lattice site, over kT.
export const floryHuggins = (phi, n, chi, solvent = 1) =>
  entropyTerm(phi) / n + entropyTerm(1 - phi) / solvent + chi * phi * (1 - phi);
export const criticalChi = (n, solvent = 1) => .5 * (1 / Math.sqrt(n) + 1 / Math.sqrt(solvent)) ** 2;

// Coexisting compositions of any curve f on (0, 1), from the lower convex envelope. Undefined when f is convex.
export function commonTangent(f, points = 4000) {
  // Points crowd toward both ends so that nearly pure phases are resolved.
  const xs = Array.from({ length: points + 1 }, (_, i) => { const s = i / points; return s * s * s * (10 - 15 * s + 6 * s * s); }).slice(1, -1);
  const hull = [];
  for (const x of xs) {
    const p = [x, f(x)];
    while (hull.length > 1) {
      const [a, b] = hull.slice(-2);
      if ((b[1] - a[1]) * (p[0] - a[0]) >= (p[1] - a[1]) * (b[0] - a[0])) hull.pop(); else break;
    }
    hull.push(p);
  }
  let best;
  const step = new Map(xs.map((x, i) => [x, i]));
  for (let i = 1; i < hull.length; i++) {
    const skipped = step.get(hull[i][0]) - step.get(hull[i - 1][0]);
    if (skipped > 3 && (!best || hull[i][0] - hull[i - 1][0] > best[1] - best[0])) best = [hull[i - 1][0], hull[i][0]];
  }
  return best;
}

// Low-pressure vapor-liquid equilibrium with an ideal vapor.
export function bubblePoint(pair, gamma, x, pressure) {
  const [one, two] = pair, [g1, g2] = gamma(x).map(Math.exp);
  const total = t => x * g1 * vaporPressure(one, t) + (1 - x) * g2 * vaporPressure(two, t);
  let low = 200, high = 600;
  for (let i = 0; i < 60; i++) { const middle = (low + high) / 2; if (total(middle) < pressure) low = middle; else high = middle; }
  const temperature = (low + high) / 2;
  return { temperature, y: x * g1 * vaporPressure(one, temperature) / pressure };
}
export const boilingTemperature = boiling;

// Fraction vaporized for constant K values (Rachford-Rice).
export function flash(z, k) {
  const f = v => z.reduce((sum, zi, i) => sum + zi * (k[i] - 1) / (1 + v * (k[i] - 1)), 0);
  if (f(0) <= 0) return { vapor: 0, x: [...z], y: z.map((zi, i) => zi * k[i]) };
  if (f(1) >= 0) return { vapor: 1, x: z.map((zi, i) => zi / k[i]), y: [...z] };
  let low = 0, high = 1;
  for (let i = 0; i < 80; i++) { const middle = (low + high) / 2; if (f(middle) > 0) low = middle; else high = middle; }
  const x = z.map((zi, i) => zi / (1 + low * (k[i] - 1)));
  return { vapor: low, x, y: x.map((xi, i) => k[i] * xi) };
}

// Ideal osmotic pressure in bar for moles of dissolved particles per liter.
export const osmoticPressure = (osmolarity, temperature) => osmolarity * gasConstant * temperature / 100;

// Debye screening length in nm in water-like solvents, and the logarithm (base e) of the mean ionic activity coefficient.
export const bjerrumLength = (temperature = 298.15, permittivity = 78.4) => 16710.1 / (permittivity * temperature);
export const debyeLength = (ionicStrength, temperature = 298.15, permittivity = 78.4) =>
  1 / Math.sqrt(8 * Math.PI * bjerrumLength(temperature, permittivity) * ionicStrength * .602214076);
export function ionActivity(ionicStrength, charges = 1, size = 0, temperature = 298.15, permittivity = 78.4) {
  if (ionicStrength === 0) return 0;
  const length = debyeLength(ionicStrength, temperature, permittivity);
  return -charges * bjerrumLength(temperature, permittivity) / (2 * length) / (1 + size / length);
}
