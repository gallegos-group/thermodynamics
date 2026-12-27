"""A molecule on a ladder, moved by dice and one rule.

Belongs to the workbook "The program that forgot to wait".
Run it with: python yes_or_no.py
"""
import random
from math import exp

RUNGS = 12          # rungs 0 to 11, one unit of energy apart
TEMPERATURE = 2.0   # kT, in units of one rung
MOVES = 400_000
SEED = 1


def walk(temperature=TEMPERATURE, moves=MOVES, rungs=RUNGS, seed=SEED):
    """Share of the time spent on each rung."""
    rng = random.Random(seed)
    visits = [0] * rungs
    rung = 0
    for _ in range(moves):
        new = rung + rng.choice((-1, 1))
        if not 0 <= new < rungs:
            continue
        change = new - rung
        if change > 0 and rng.random() >= exp(-change / temperature):
            continue
        rung = new
        visits[rung] += 1
    total = sum(visits)
    return [count / total for count in visits]


if __name__ == "__main__":
    shares = walk()
    print("rung   share   compared with the rung below")
    for rung, share in enumerate(shares[:7]):
        ratio = f"{share / shares[rung - 1]:.2f}" if rung else ""
        print(f"{rung:4d}   {share:.3f}   {ratio}")
    print(f"average height {sum(i * s for i, s in enumerate(shares)):.2f}")
