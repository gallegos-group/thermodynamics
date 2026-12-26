"""Second virial coefficient from a pair energy.

Belongs to the workbook "A program you can trust".
Run it with: python pair_virial.py
"""
from math import exp, inf, pi

AVOGADRO = 6.02214076e23
SIGMA = 0.34e-9      # size of the molecule (m)
DEPTH = 120.0        # depth of the well divided by Boltzmann's constant (K)
RANGE = 2.5          # integrate out to this many molecular sizes
STEPS = 20_000


def hard_spheres(x, temperature):
    """Pair energy divided by kT at the distance x, in units of sigma."""
    return inf if x < 1 else 0.0


def square_well(x, temperature):
    return inf if x < 1 else -DEPTH / temperature if x < 1.5 else 0.0


def lennard_jones(x, temperature):
    return 4 * DEPTH / temperature * (x**-12 - x**-6)


def virial(energy, temperature):
    """Second virial coefficient in cm3/mol."""
    width = RANGE / STEPS
    total = 0.0
    for i in range(STEPS):
        x = (i + 0.5) * width
        total += (exp(-energy(x, temperature)) - 1) * x * x * width
    return -2 * pi * AVOGADRO * SIGMA**3 * 1e6 * total


if __name__ == "__main__":
    print("Tests with known answers")
    print(f"  hard spheres           {virial(hard_spheres, 300):8.1f} cm3/mol")
    print(f"  square well at 120 K   {virial(square_well, 120):8.1f} cm3/mol")
    print("Argon")
    for temperature in (150, 200, 300, 400, 600):
        print(f"  {temperature} K  {virial(lennard_jones, temperature):8.1f} cm3/mol")
