// Boiling ethanol-water mixtures at atmospheric pressure, converted from mass percent in the table of the CRC Handbook
// reproduced on the public ethanol data page: [temperature in °C, mole fraction in the liquid, mole fraction in the vapor].
const moles = percent => percent / 46.069 / (percent / 46.069 + (100 - percent) / 18.015);
export const ethanolWater = [[78.1, 95.5, 95.5], [78.2, 91, 92], [80, 67, 83], [82, 41, 79], [85, 23, 74], [90, 10, 61], [95, 4, 39]]
  .map(([temperature, liquid, vapor]) => [temperature, moles(liquid), moles(vapor)]);

// Single-ion activity coefficients at 25 °C by charge, after Kielland, J. Am. Chem. Soc. 59, 1675 (1937).
export const singleIons = {
  strengths: [.001, .005, .01, .05, .1],
  1: { size: .45, values: [.964, .928, .902, .82, .775] },
  2: { size: .6, values: [.87, .749, .675, .485, .405] },
  3: { size: .9, values: [.738, .54, .445, .245, .18] }
};
