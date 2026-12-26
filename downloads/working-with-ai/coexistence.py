"""Densities of a van der Waals liquid and its vapor.

Belongs to the workbook "A fluid that cannot decide".
Run it with: python coexistence.py
Temperature, density and pressure are divided by their values at the critical point.
"""
from math import log

VAPOR_GUESS, LIQUID_GUESS = 0.5, 1.5
STEPS = 200


def pressure(d, t):
    return 8 * t * d / (3 - d) - 3 * d * d


def potential(d, t):
    """Chemical potential divided by RT, without the part that depends only on T."""
    return log(d / (3 - d)) + d / (3 - d) - 9 * d / (4 * t)


def slope_pressure(d, t):
    return 24 * t / (3 - d) ** 2 - 6 * d


def coexist(t, vapor=None, liquid=None):
    """Find two densities with equal pressure and equal chemical potential (Newton's method)."""
    g, f = vapor or VAPOR_GUESS, liquid or LIQUID_GUESS
    for _ in range(STEPS):
        dp, dm = pressure(f, t) - pressure(g, t), potential(f, t) - potential(g, t)
        if abs(dp) < 1e-12 and abs(dm) < 1e-12:
            break
        pf, pg = slope_pressure(f, t), slope_pressure(g, t)
        mf, mg = pf * 3 / (8 * t * f), pg * 3 / (8 * t * g)      # dmu = v dP
        det = -pf * mg + pg * mf
        if det == 0:
            break
        step_f, step_g = (dp * mg - dm * pg) / det, (dp * mf - dm * pf) / det
        scale = 1.0                          # keep both densities between 0 and 3
        while not (0 < f + scale * step_f < 3 and 0 < g + scale * step_g < 3):
            scale /= 2
        f, g = f + scale * step_f, g + scale * step_g
    return g, f, dp, dm


if __name__ == "__main__":
    print("   T    vapor   liquid   pressure   difference in P and mu")
    for t in (0.80, 0.85, 0.90, 0.95, 0.98):
        g, f, dp, dm = coexist(t)
        print(f"{t:5.2f} {g:7.3f} {f:8.3f} {pressure(g, t):9.3f}      {abs(dp):.6f}  {abs(dm):.6f}")
