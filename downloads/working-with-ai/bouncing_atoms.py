"""Pressure of independent atoms that bounce between two walls.

Belongs to the workbook "A pressure made of bounces".
Run it with: python bouncing_atoms.py
Units: the box has length 1, kT = 1, and a light atom has mass 1.
"""
import random
from math import floor

ATOMS = 40_000
TIME = 50.0          # how long the wall is watched
SEED = 1


def draw_velocity(mass, rng):
    """Velocity toward or away from the wall, with the average square kT/m."""
    fastest = (3 / mass) ** 0.5
    return rng.uniform(-fastest, fastest)


def simulate(mass=1.0, atoms=ATOMS, time=TIME, seed=SEED, draw=None):
    """Return PV/(NkT) and the number of hits per atom and unit of time."""
    draw = draw or draw_velocity
    rng = random.Random(seed)
    push = hits = 0
    for _ in range(atoms):
        speed = abs(draw(mass, rng))
        start = rng.random()                 # an atom hits again after each path of length 2
        count = floor(start + speed * time / 2)
        hits += count
        push += count * 2 * mass * speed     # each hit turns the velocity around
    return push / time / atoms, hits / time / atoms


if __name__ == "__main__":
    print("mass   PV/(NkT)   hits per atom and time")
    for mass in (1.0, 4.0, 10.0):
        ratio, hits = simulate(mass)
        print(f"{mass:4.0f} {ratio:10.3f} {hits:14.4f}")
