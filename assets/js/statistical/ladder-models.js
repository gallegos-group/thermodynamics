// Energies are in kelvin (energy divided by kB), measured from the lowest level.

// Exact sums over a short list of levels [energy, number of states].
export function levels(list, temperature) {
  const lowest = Math.min(...list.map(([energy]) => energy));
  const weights = list.map(([energy, states]) => states * Math.exp(-(energy - lowest) / temperature));
  const sum = weights.reduce((total, weight) => total + weight, 0);
  const chances = weights.map(weight => weight / sum);
  const average = power => chances.reduce((total, chance, i) => total + chance * list[i][0] ** power, 0);
  const energy = average(1);
  const variance = chances.reduce((total, chance, i) => total + chance * (list[i][0] - energy) ** 2, 0);
  const free = lowest - temperature * Math.log(sum);
  return { sum: sum * Math.exp(-lowest / temperature), chances, energy, free, entropy: (energy - free) / temperature, capacity: variance / temperature ** 2 };
}

const grid = (from, to, count) => Array.from({ length: count }, (_, i) => from * (to / from) ** (i / (count - 1)));

// Atomic and molecular levels are spectroscopic values, wavenumbers in 1/cm times 1.4388 cm K.
// The sealed ladders are inventions for the exercise.
export const targets = {
  oxide: { name: "Nitric oxide, electrons", list: [[0, 2], [174.2, 2]], temperatures: grid(15, 900, 16),
    solved: "You found the two pairs of electron levels of nitric oxide, 121 1/cm apart." },
  oxygen: { name: "Oxygen atom, electrons", list: [[0, 5], [227.7, 3], [326.6, 1]], temperatures: grid(20, 900, 16),
    solved: "You found the electron levels of an oxygen atom, with 5, 3, and 1 states. Compare with the known gaps of 228 K and 327 K, because other ladders come close." },
  first: { name: "Sealed ladder A", list: [[0, 1], [300, 3]], temperatures: grid(20, 900, 16),
    solved: "One step with three states above it. A tall hump needs many states behind the step." },
  second: { name: "Sealed ladder B", list: [[0, 1], [60, 1], [700, 2]], temperatures: grid(8, 900, 18),
    solved: "Two humps tell of two steps of very different size." },
  third: { name: "Sealed ladder C, warm data only", list: [[0, 1], [200, 1]], temperatures: grid(500, 900, 8),
    solved: "Your curve fits. Now try a ladder with three or four levels and another gap. Warm data only know the spread of the levels, so many ladders fit equally well." }
};

export const targetPoints = ({ list, temperatures }) => temperatures.map(t => [t, levels(list, t).capacity]);

// Root mean square distance between a ladder and the points, in units of kB.
export const mismatch = (list, points) => Math.sqrt(points.reduce((total, [t, value]) =>
  total + (levels(list, t).capacity - value) ** 2, 0) / points.length);
