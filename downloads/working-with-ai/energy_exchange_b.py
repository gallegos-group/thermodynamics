"""Energy exchange between units, program B.

Belongs to the workbook "Two programs, one histogram".
Run it with: python energy_exchange_b.py
"""
import random

UNITS = 50        # number of units
QUANTA = 100      # total number of energy quanta
MOVES = 200_000   # number of moves
SEED = 1


def simulate(units, quanta, moves, seed):
    """Return the average share of units that hold 0, 1, 2, ... quanta."""
    rng = random.Random(seed)
    energy = [0] * units
    for _ in range(quanta):
        energy[rng.randrange(units)] += 1

    holding = [0] * (quanta + 1)     # how many units hold k quanta now
    for value in energy:
        holding[value] += 1
    totals = [0] * (quanta + 1)

    for _ in range(moves):
        # Pick a unit that has energy. It gives one quantum to another unit.
        giver, taker = rng.sample(range(units), 2)
        while energy[giver] == 0:
            giver, taker = rng.sample(range(units), 2)
        holding[energy[giver]] -= 1
        holding[energy[taker]] -= 1
        energy[giver] -= 1
        energy[taker] += 1
        holding[energy[giver]] += 1
        holding[energy[taker]] += 1
        for k, count in enumerate(holding):
            totals[k] += count

    assert sum(energy) == quanta, "energy was lost"
    return [total / (moves * units) for total in totals]


if __name__ == "__main__":
    for k, share in enumerate(simulate(UNITS, QUANTA, MOVES, SEED)[:13]):
        print(f"{k:3d}  {100 * share:6.2f} %  " + "#" * round(100 * share))
