"""Surface tension, contact angle, and the filling of a crack for molecules in layers.

Belongs to the workbook "An edge in a spreadsheet".
Run it with: python layers_at_an_edge.py

Each layer has one number, its filled share x. A molecule has four neighbors in its own layer and one in each
adjacent layer. Energies are in bonds. The temperature t is compared with the critical temperature: kT = 1.5 t bonds.
"""
from math import exp, log

LAYERS = 30


def share(u):
    return 1 / (1 + exp(-u))


def coexistence(t):
    """Filled shares of the liquid and of its vapor."""
    x = 1.0
    for _ in range(20000):
        x = share((6 * x - 3) / (1.5 * t))
    return x, 1 - x


def cost(x, below, above, t, mu, wall=(0, 0)):
    """Free energy of all layers per site of the surface. Neighboring layers share their bond equally."""
    kT, total = 1.5 * t, 0.0
    for i, here in enumerate(x):
        left = x[i - 1] if i > 0 else below
        right = x[i + 1] if i < len(x) - 1 else above
        pull = (wall[0] if i == 0 else 0) + (wall[1] if i == len(x) - 1 else 0)
        mixing = kT * (here * log(here) + (1 - here) * log(1 - here)) if 0 < here < 1 else 0
        total += mixing - 2 * here**2 - here * (left + right) / 2 - (pull + mu) * here
    return total


def relax(x, below, above, t, mu, wall=(0, 0), sweeps=20000):
    """Ask every layer again and again how full it wants to be."""
    x = list(x)
    for _ in range(sweeps):
        padded = [below] + x + [above]
        new = []
        for i in range(len(x)):
            pull = (wall[0] if i == 0 else 0) + (wall[1] if i == len(x) - 1 else 0)
            new.append(share((mu + 4 * x[i] + padded[i] + padded[i + 2] + pull) / (1.5 * t)))
        change = max(abs(a - b) for a, b in zip(x, new))
        x = new
        if change < 1e-12:
            break
    return x


def tension(t):
    """Surface tension of the liquid against its vapor, in bonds per site."""
    liquid, gas = coexistence(t)
    x = relax([liquid] * (LAYERS // 2) + [gas] * (LAYERS // 2), liquid, gas, t, -3)
    return cost(x, liquid, gas, t, -3) - cost([gas] * LAYERS, gas, gas, t, -3)


def wall_tension(t, pull, inside):
    """Cost of a wall that touches a fluid with the filled share `inside`."""
    x = relax([inside] * LAYERS, 0, inside, t, -3, (pull, 0))
    return cost(x, 0, inside, t, -3, (pull, 0)) - cost([inside] * LAYERS, inside, inside, t, -3)


def balance(t, pull):
    """Cosine of the contact angle. A value beyond 1 or -1 means that no drop is left."""
    liquid, gas = coexistence(t)
    return (wall_tension(t, pull, gas) - wall_tension(t, pull, liquid)) / tension(t)


def crack(t, pull, layers, activity, start):
    """Filled share and cost of a crack. Start from 0 (empty) or 1 (full)."""
    mu = -3 + 1.5 * t * log(activity)
    x = relax([start] * layers, 0, 0, t, mu, (pull, pull))
    return sum(x) / layers, cost(x, 0, 0, t, mu, (pull, pull))


if __name__ == "__main__":
    print("T/Tc   tension (bonds per site)")
    for t in (0.05, 0.5, 0.6, 0.7, 0.8, 0.9):
        print(f"{t:4.2f}   {tension(t):.4f}")
    print("\nPull of the wall   cosine of the contact angle at T/Tc = 0.6")
    for pull in (0.25, 0.5, 0.7):
        print(f"{pull:4.2f}               {balance(0.6, pull):6.3f}")
    print("\nCrack of 6 layers, pull 1, T/Tc = 0.75")
    print("P/P0   from empty   from full")
    for activity in (0.70, 0.80, 0.90, 0.95, 1.00):
        print(f"{activity:4.2f}   {crack(0.75, 1, 6, activity, 0)[0]:.3f}        {crack(0.75, 1, 6, activity, 1)[0]:.3f}")
