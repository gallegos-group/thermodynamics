"""Osmotic pressure of a solution and the least work to press water out of it.

Belongs to the workbook "Fresh water from the sea".
Run it with: python fresh_water.py
"""
from math import log

GAS_CONSTANT = 8.314     # J/(mol K)
TEMPERATURE = 298.0      # K


def concentration(grams_per_liter, molar_mass):
    """Moles of dissolved substance per liter."""
    return grams_per_liter / molar_mass


def osmotic_pressure(moles_per_liter):
    """Osmotic pressure in bar for a dilute solution."""
    return moles_per_liter * 1000 * GAS_CONSTANT * TEMPERATURE / 1e5


def least_work(moles_per_liter, recovery):
    """Least work in kWh per cubic meter of fresh water when a share of the feed is recovered."""
    first_drop = osmotic_pressure(moles_per_liter) * 1e5 / 3.6e6
    if recovery == 0:
        return first_drop
    return first_drop * log(1 / (1 - recovery)) / recovery      # the brine becomes saltier on the way


if __name__ == "__main__":
    for name, grams, molar_mass in (("sugar", 35.0, 342.3), ("salt", 35.0, 58.44)):
        moles = concentration(grams, molar_mass)
        print(f"{name}: {grams:.0f} g/L is {moles:.3f} mol/L, osmotic pressure {osmotic_pressure(moles):.1f} bar")
    print("Least work from the salt water (kWh per cubic meter of fresh water)")
    for recovery in (0, 0.25, 0.5, 0.75):
        print(f"  recovery {recovery:4.0%}: {least_work(concentration(35.0, 58.44), recovery):.2f}")
