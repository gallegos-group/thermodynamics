// Long Monte Carlo runs of 216 Lennard-Jones molecules, made for this book with simulation-models.js and written as smooth fits.
// Reduced units as there. thin: P = ρT(1 + Σ c ρⁿ), whose first coefficient is the exact second virial coefficient.
// thick: P = a + b x + c x² around the density d, and the price m of one more molecule there.
const thin = {"0.9": [-6.38186, -1.44002], "1.0": [-5.31575, 1.9232], "1.1": [-4.49536, 2.92133, -2.85303], "1.2": [-3.8452, 3.02538, 0.983132], "1.5": [-2.51512, 2.14431, 6.97822, -27.794, 45.0181, -17.4676], "2.0": [-1.3145, 1.95021, 0.763877, -0.255644, 4.44538, 1.5593]};
export const thick = {"0.9": [0.752806, 0.0285982, 8.30735, 57.9503, -4.00021], "1.0": [0.701018, 0.0162303, 6.2075, 40.9636, -3.85238], "1.1": [0.640799, 0.0332277, 3.31533, 30.8626, -3.7516], "1.2": [0.563158, 0.0467042, 1.55313, 19.6058, -3.66493]};
// Densities at coexistence and pressure of the same molecules, from the simulations at https://mmlapps.nist.gov/srs/LJ_PURE/sattmmc.htm
export const saturation = [[0.7, 0.001996, 0.843739, 0.00136959],
  [0.75, 0.00362958, 0.821911, 0.00263525],
  [0.8, 0.00609962, 0.799867, 0.00464539],
  [0.85, 0.00964024, 0.776854, 0.00763583],
  [0.9, 0.0145128, 0.752806, 0.0118493],
  [0.95, 0.0210228, 0.727724, 0.0175374],
  [1, 0.0295686, 0.701018, 0.0249576],
  [1.05, 0.0406547, 0.672152, 0.0343602],
  [1.1, 0.0550768, 0.640799, 0.0460204],
  [1.15, 0.0741176, 0.605204, 0.0602112],
  [1.2, 0.100339, 0.563158, 0.0772251]];
// Coexistence of argon (kT/ε, vapor, liquid) from a reference equation for measured data (CoolProp), with ε/k = 119.8 K and σ = 0.3405 nm.
export const measuredArgon = [[0.7012, 0.00246, 0.8425],
  [0.7346, 0.00367, 0.8279],
  [0.7679, 0.00529, 0.8129],
  [0.8013, 0.00738, 0.7976],
  [0.8347, 0.01003, 0.7818],
  [0.8681, 0.01335, 0.7654],
  [0.9015, 0.01744, 0.7484],
  [0.9349, 0.02243, 0.7306],
  [0.9683, 0.02848, 0.7119],
  [1.0017, 0.03579, 0.692],
  [1.0351, 0.04464, 0.6708],
  [1.0684, 0.05539, 0.6479],
  [1.1018, 0.06858, 0.6228],
  [1.1352, 0.08508, 0.5945],
  [1.1686, 0.10644, 0.5616],
  [1.1937, 0.1275, 0.532],
  [1.2187, 0.1563, 0.4948],
  [1.2354, 0.18425, 0.4612],
  [1.2479, 0.21725, 0.424],
  [1.2546, 0.24998, 0.3887]];

const isLiquid = (t, density) => t in thick && density > .4;
const both = { "0.9": [.004, .02], "1.0": [.008, .04], "1.1": [.015, .075], "1.2": [.03, .13] };
export const gasSide = t => both[t];
export const liquidSide = t => [thick[t][0] - .03, thick[t][0] + .1].map(x => Math.round(x * 1000) / 1000);
export function carefulPressure(t, density) {
  if (isLiquid(t, density)) { const [d, a, b, c] = thick[t], x = density - d; return a + b * x + c * x * x; }
  return density * t * thin[t].reduce((sum, c, i) => sum + c * density ** (i + 1), 1);
}
// The price follows from the pressure, because dμ = dP/ρ at constant temperature.
export function carefulPrice(t, density) {
  if (isLiquid(t, density)) { const [d, , b, c, m] = thick[t], x = density - d, log = Math.log(1 + x / d); return m + b * log + c * (2 * x - 2 * d * log); }
  return t * Math.log(density) + t * thin[t].reduce((sum, c, i) => sum + (i + 2) / (i + 1) * c * density ** (i + 1), 0);
}
export function crossing(t) {
  let [gas] = gasSide(t), [liquid] = thick[t];
  for (let round = 0; round < 200; round++) {
    // The liquid is stiff, so its density settles the pressure and the vapor settles the price.
    const [d, a, b, c] = thick[t], p = carefulPressure(t, gas);
    liquid = d + (-b + Math.sqrt(b * b - 4 * c * (a - p))) / (2 * c);
    gas *= Math.exp(.5 * (carefulPrice(t, liquid) - carefulPrice(t, gas)) / Number(t));
  }
  return { gas, liquid, pressure: carefulPressure(t, gas), price: carefulPrice(t, gas) };
}
