"""Pressure in kPa and reversible isothermal work by one mole of ideal gas."""
from math import log

R = 8.314462618  # kPa L / (mol K)


if __name__ == "__main__":
    temperature = 300.0  # kelvin
    initial_volume = 10.0  # liters
    final_volume = 20.0  # liters
    for volume in (initial_volume, final_volume):
        print(f"Pressure at {volume:g} L: {R * temperature / volume:.1f} kPa")
    work = R * temperature * log(final_volume / initial_volume)
    print(f"Work by the gas: {work / 1000:.2f} kJ")
