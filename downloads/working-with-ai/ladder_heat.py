"""Heat capacity from a list of energy levels.

Belongs to the workbook "How many states can you afford?"
Run it with: python ladder_heat.py
Temperatures are given as kT divided by the distance between two rungs.
"""
from math import exp

RUNGS = 10           # number of rungs that are added up


def partition(t, rungs=None):
    """Sum of the Boltzmann factors of a ladder with equal steps."""
    return sum(exp(-n / t) for n in range(rungs or RUNGS))


def heat_capacity(t, rungs=None):
    """Heat capacity in units of k, from the scatter of the energy."""
    rungs = rungs or RUNGS
    z = partition(t, rungs)
    mean = sum(n * exp(-n / t) for n in range(rungs)) / z
    square = sum(n * n * exp(-n / t) for n in range(rungs)) / z
    return (square - mean**2) / t**2


if __name__ == "__main__":
    print(f"Two rungs at kT = 1: Z = {partition(1, 2):.3f}, C/k = {heat_capacity(1, 2):.3f}")
    print(f"A molecule with {RUNGS} rungs")
    print("    kT      Z     C/k")
    for t in (0.1, 0.2, 0.3, 0.5, 1, 2, 3, 5, 10):
        print(f"{t:6.1f} {partition(t):6.3f} {heat_capacity(t):7.3f}")
