"""Monte Carlo simulation of hard spheres.

Belongs to the workbook "A simulation that remembers".
Run it with: python hard_spheres.py
"""
import random
from math import cos, pi

CELLS = 3               # 4 * CELLS**3 spheres
SWEEPS = 600            # attempted moves per sphere
STEP = 0.1              # largest move, as a share of the gap between neighbors
SHELL = 0.02            # two spheres closer than 1 + SHELL count as touching
SHOW_ORDER = False      # also print how much of the starting crystal is left
SEED = 1


def crystal(filled):
    """Spheres of diameter 1 on a regular lattice, and the side of the box."""
    count = 4 * CELLS**3
    side = (count * pi / 6 / filled) ** (1 / 3)
    corners = [(0, 0, 0), (0.5, 0.5, 0), (0.5, 0, 0.5), (0, 0.5, 0.5)]
    edge = side / CELLS
    return [[(i + a) * edge, (j + b) * edge, (k + c) * edge]
            for i in range(CELLS) for j in range(CELLS) for k in range(CELLS)
            for a, b, c in corners], side


def order(spheres, side):
    """1 for the starting crystal, close to 0 when the spheres have forgotten it."""
    wave = 2 * pi * CELLS / side
    total = 0.0
    for signs in ((1, 1, 1), (1, 1, -1), (1, -1, 1), (-1, 1, 1)):
        total += sum(cos(wave * sum(s * x for s, x in zip(signs, sphere))) for sphere in spheres)
    return total / (4 * len(spheres))


def simulate(filled, sweeps=SWEEPS, step=STEP, seed=SEED):
    """Return P/(rho kT), the share of accepted moves, and the order that is left."""
    rng = random.Random(seed)
    spheres, side = crystal(filled)
    count, half = len(spheres), side / 2
    reach = step * (side / CELLS / 2**0.5 - 1)
    near = (1 + SHELL) ** 2
    accepted = touching = samples = 0
    for sweep in range(sweeps):
        for _ in range(count):
            i = rng.randrange(count)
            x, y, z = (value + rng.uniform(-reach, reach) for value in spheres[i])
            for j, (a, b, c) in enumerate(spheres):
                if j != i:
                    dx = (x - a + half) % side - half
                    dy = (y - b + half) % side - half
                    dz = (z - c + half) % side - half
                    if dx * dx + dy * dy + dz * dz < 1:
                        break
            else:
                spheres[i] = [x, y, z]
                accepted += 1
        if sweep >= sweeps // 3 and sweep % 5 == 0:
            samples += 1
            for i, (x, y, z) in enumerate(spheres):
                for a, b, c in spheres[:i]:
                    dx = (x - a + half) % side - half
                    dy = (y - b + half) % side - half
                    dz = (z - c + half) % side - half
                    if dx * dx + dy * dy + dz * dz < near:
                        touching += 1
    contacts = touching / samples / count
    volume = ((1 + SHELL) ** 3 - 1) / 3      # shell volume divided by 4 pi
    return 1 + contacts / (3 * volume), accepted / (sweeps * count), order(spheres, side)


if __name__ == "__main__":
    print("filled   P/(rho kT)   accepted" + ("   order" if SHOW_ORDER else ""))
    for filled in (0.05, 0.10, 0.40):
        pressure, share, left = simulate(filled)
        print(f"{filled:5.2f}   {pressure:9.2f}   {100 * share:7.0f} %"
              + (f"   {left:5.2f}" if SHOW_ORDER else ""))
