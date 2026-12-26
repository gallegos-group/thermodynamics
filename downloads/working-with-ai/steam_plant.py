"""Test a table of steam properties, then calculate a simple power plant with it.

Belongs to the workbook "Numbers from memory".
Run it with: python steam_plant.py
"""
from math import exp, log

R = 0.4615               # gas constant of water, kJ/(kg K)

# T (K): pressure (kPa), volume of the vapor (m3/kg), heat (kJ/kg) and entropy (kJ/(kg K)) of vaporization
TABLE = {
    300: (3.537, 39.08, 2437.3, 8.124),
    350: (41.68, 3.842, 2351.9, 6.617),
    400: (245.8, 0.7302, 2182.8, 5.457),
    450: (832.2, 0.2078, 2025.2, 4.501),
    500: (2639, 0.07576, 1827.0, 3.654),
}

# Boiler at 8 MPa, steam at 773 K, condenser at 10 kPa (kJ/kg and kJ/(kg K))
LIQUID = (191.8, 0.6492)
VAPOR = (2583.9, 8.1488)
AFTER_PUMP = 199.9
STEAM = (3399.5, 6.7266)


def room_test(t):
    """Pv/(RT) of the vapor: close to one when it is thin, and falling as it gets denser."""
    pressure, volume, *_ = TABLE[t]
    return pressure * volume / (R * t)


def heat_test(t):
    """Heat of vaporization divided by T times the entropy of vaporization. It must be one."""
    *_, heat, entropy = TABLE[t]
    return heat / (t * entropy)


def neighbor_test(t, below, above):
    """Pressure in the table divided by the one expected from the rows on both sides."""
    low, middle, high = 1 / below, 1 / t, 1 / above
    weight = (low - middle) / (low - high)
    expected = exp((1 - weight) * log(TABLE[below][0]) + weight * log(TABLE[above][0]))
    return TABLE[t][0] / expected


def plant(turbine=1.0):
    """Vapor share after the turbine, enthalpy there, and efficiency of the plant."""
    share = (STEAM[1] - LIQUID[1]) / (VAPOR[1] - LIQUID[1])
    ideal = LIQUID[0] + share * (VAPOR[0] - LIQUID[0])
    outlet = STEAM[0] - turbine * (STEAM[0] - ideal)
    work = STEAM[0] - outlet - (AFTER_PUMP - LIQUID[0])
    return (outlet - LIQUID[0]) / (VAPOR[0] - LIQUID[0]), outlet, work / (STEAM[0] - AFTER_PUMP)


if __name__ == "__main__":
    rows = sorted(TABLE)
    print("T (K)   Pv/RT   heat/(T entropy)   P / P from neighbors")
    for i, t in enumerate(rows):
        near = f"{neighbor_test(t, rows[i - 1], rows[i + 1]):.3f}" if 0 < i < len(rows) - 1 else "-"
        print(f"{t:5d} {room_test(t):7.3f} {heat_test(t):18.3f} {near:>22}")
    for turbine in (1.0, 0.85):
        share, outlet, efficiency = plant(turbine)
        print(f"turbine {turbine:.0%}: vapor share {share:.3f}, outlet {outlet:.0f} kJ/kg, efficiency {efficiency:.1%}")
