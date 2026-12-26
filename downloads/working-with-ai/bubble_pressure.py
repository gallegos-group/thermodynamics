"""Bubble pressure of a boiling mixture of ethanol (1) and benzene (2) at 70 °C.

Belongs to the workbook "A diagram that looks right".
Run it with: python bubble_pressure.py
"""
from math import exp

VAPOR_1, VAPOR_2 = 0.723, 0.734      # vapor pressures of the pure liquids (bar)
A12, A21 = 1.95, 1.40                # ln of the activity coefficients at infinite dilution


def activity_coefficients(x1, a12=A12, a21=A21):
    """Margules equations with two constants."""
    x2 = 1 - x1
    ln_gamma_1 = x2**2 * (a12 + 2 * (a21 - a12) * x1)
    ln_gamma_2 = x1**2 * (a21 + 2 * (a21 - a12) * x2)
    return exp(ln_gamma_1), exp(ln_gamma_2)


def bubble(x1, a12=A12, a21=A21):
    """Return the pressure (bar) and the mole fraction of ethanol in the vapor."""
    gamma_1, gamma_2 = activity_coefficients(x1, a12, a21)
    part_1 = x1 * gamma_1 * VAPOR_1
    part_2 = (1 - x1) * gamma_2 * VAPOR_2
    return part_1 + part_2, part_1 / (part_1 + part_2)


if __name__ == "__main__":
    print("  x1      y1    P (bar)   gamma1   gamma2")
    for step in range(21):
        x1 = step / 20
        pressure, y1 = bubble(x1)
        gamma_1, gamma_2 = activity_coefficients(x1)
        print(f"{x1:5.2f}  {y1:6.3f}  {pressure:7.4f}  {gamma_1:7.3f}  {gamma_2:7.3f}")
