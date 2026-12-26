"""Equilibrium of the ammonia synthesis at 450 °C, 1/2 N2 + 3/2 H2 = NH3.

Belongs to the workbook "The pressure that went missing".
Run it with: python ammonia_yield.py
"""
K = 0.00738                           # equilibrium constant at 450 °C (standard pressure 1 bar)
FEED = {"N2": 1.0, "H2": 3.0, "NH3": 0.0}
CHANGE = {"N2": -0.5, "H2": -1.5, "NH3": 1.0}


def amounts(extent):
    """Moles of each gas after the reaction has advanced by extent."""
    return {gas: FEED[gas] + CHANGE[gas] * extent for gas in FEED}


def partial_pressures(extent, pressure):
    moles = amounts(extent)
    total = sum(FEED.values())
    return {gas: moles[gas] * pressure / total for gas in moles}


def equilibrium(pressure, constant=K):
    """Find the extent at which the product of partial pressures equals K."""
    low, high = 0.0, 2.0
    for _ in range(60):
        middle = (low + high) / 2
        p = partial_pressures(middle, pressure)
        if p["NH3"] < constant * p["N2"] ** 0.5 * p["H2"] ** 1.5:
            low = middle
        else:
            high = middle
    return middle


if __name__ == "__main__":
    print("P (bar)   conversion (%)   NH3 in the gas (%)   N atoms   H atoms")
    for pressure in (1, 10, 50, 200, 1000):
        n = amounts(equilibrium(pressure))
        print(f"{pressure:7d}   {100 * n['NH3'] / 2:14.2f}   {100 * n['NH3'] / sum(n.values()):18.2f}"
              f"   {2 * n['N2'] + n['NH3']:7.3f}   {2 * n['H2'] + 3 * n['NH3']:7.3f}")
