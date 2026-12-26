"""Density functional theory for rods of length 1 on a line between two walls.

Belongs to the workbook "Room for one rod".
Run it with: python rods_at_a_wall.py
"""
from math import exp, log

LENGTH = 12.0       # distance of the two walls, in rod lengths
RESERVOIR = 0.6     # density of the reservoir
STEPS = 50          # grid steps per rod length (an even number)
MIXING = 0.1        # share of the new profile in each round
ROUNDS = 2000


def running_average(values):
    """Trapezoid sum of values over half a rod to the left and to the right of each point."""
    half = STEPS // 2
    padded = [0.0] * half + values + [0.0] * half
    result = []
    for i in range(half, half + len(values)):
        window = padded[i - half:i + half + 1]
        result.append((sum(window) - (window[0] + window[-1]) / 2) / STEPS)
    return result


def profile(length, bulk):
    """Density of rod centers in a corridor that is open to a reservoir of the given density."""
    half = STEPS // 2
    points = round(length * STEPS) + 1
    inside = [half <= i <= points - 1 - half for i in range(points)]
    density = [bulk if free else 0.0 for free in inside]
    work_bulk = -log(1 - bulk) + bulk / (1 - bulk)
    for _ in range(ROUNDS):
        covered = running_average(density)
        room = [max(1 - value, 1e-9) for value in covered]
        # Work of inserting a rod at each point, in units of kT.
        crowd = running_average([value / space for value, space in zip(density, room)])
        change = 0.0
        for i in range(points):
            if inside[i]:
                new = bulk * exp(work_bulk + log(room[i]) - crowd[i])
                change = max(change, abs(new - density[i]))
                density[i] += MIXING * (new - density[i])
        if change < 1e-9:
            break
    return density


if __name__ == "__main__":
    density = profile(LENGTH, RESERVOIR)
    middle = len(density) // 2
    print(f"Corridor of length {LENGTH:g}, reservoir density {RESERVOIR:g}")
    print(f"  middle                {density[middle]:.3f}")
    print(f"  at the wall           {density[STEPS // 2]:.3f}")
    print(f"  reservoir pressure/kT {RESERVOIR / (1 - RESERVOIR):.3f}")
    print("Distance of the center from the first contact position, and density")
    for i in range(STEPS // 2, min(middle, 4 * STEPS) + 1, STEPS // 5):
        print(f"  {i / STEPS - 0.5:4.1f}  {density[i]:6.3f}  " + "#" * round(12 * density[i]))
