import { randomSource } from "./transport-models.js";

// Two versions of a program in which units exchange single quanta. In version "a" an empty giver
// lets the move pass. Version "b" draws again until the giver has energy, so it never records a wait.
export function exchangeProgram({ version, units, quanta, moves, seed }) {
  const random = randomSource(7919 * seed + units), energy = new Uint16Array(units), holding = new Float64Array(quanta + 1), totals = new Float64Array(quanta + 1);
  for (let i = 0; i < quanta; i++) energy[Math.floor(random() * units)]++;
  for (const value of energy) holding[value]++;
  // Add a count to the totals only when it changes, weighted by the number of moves it lasted.
  const since = new Float64Array(quanta + 1);
  const change = (k, amount, move) => { totals[k] += holding[k] * (move - since[k]); since[k] = move; holding[k] += amount; };
  for (let move = 0; move < moves; move++) {
    let giver, taker;
    do {
      giver = Math.floor(random() * units);
      taker = Math.floor(random() * (units - 1));
      if (taker >= giver) taker++;
    } while (version === "b" && energy[giver] === 0);
    if (energy[giver] === 0) continue;
    change(energy[giver]--, -1, move); change(energy[giver], 1, move);
    change(energy[taker]++, -1, move); change(energy[taker], 1, move);
  }
  for (let k = 0; k <= quanta; k++) change(k, 0, moves);
  return { shares: Array.from(totals, total => total / (moves * units)), total: energy.reduce((sum, value) => sum + value, 0) };
}

// Chance that one unit holds k quanta when all arrangements of the quanta are equally likely.
export function countedShares(units, quanta) {
  const shares = [(units - 1) / (units + quanta - 1)];
  for (let k = 0; k < quanta; k++) shares.push(shares[k] * (quanta - k) / (units + quanta - k - 2));
  return shares;
}
