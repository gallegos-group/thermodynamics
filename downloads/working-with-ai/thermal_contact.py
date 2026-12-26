"""Two bodies share energy. Which split has the most arrangements?

Belongs to the workbook "Which way does the heat go?"
Run it with: python thermal_contact.py
Each unit of a body is either down or up. An upper unit holds GAP quanta.
"""
from math import exp, lgamma, log

UNITS_A, UNITS_B = 100, 1000
UP_A, UP_B = 10, 50      # units that are up at the start
GAP_A, GAP_B = 1, 1      # quanta held by a unit that is up; try GAP_B = 2


def log_ways(units, up):
    """Logarithm of the number of ways to choose which units are up."""
    return lgamma(units + 1) - lgamma(up + 1) - lgamma(units - up + 1)


def splits(units_a, units_b, up_a, up_b, gap_a=1, gap_b=1):
    """List every split of the total energy as (up in A, up in B, log of the ways)."""
    total = up_a * gap_a + up_b * gap_b
    found = []
    for a in range(min(units_a, total // gap_a) + 1):
        b, rest = divmod(total - a * gap_a, gap_b)
        if rest == 0 and 0 <= b <= units_b:
            found.append((a, b, log_ways(units_a, a) + log_ways(units_b, b)))
    return found


def average(found):
    """Average numbers of upper units when all arrangements are equally likely."""
    top = max(ways for *_, ways in found)
    weights = [exp(ways - top) for *_, ways in found]
    return tuple(sum(w * split[i] for w, split in zip(weights, found)) / sum(weights) for i in (0, 1))


def temperature(units, up, gap):
    """kT in quanta, from the slope of the entropy of a large body."""
    return gap / log((units - up) / up)


if __name__ == "__main__":
    found = splits(UNITS_A, UNITS_B, UP_A, UP_B, GAP_A, GAP_B)
    start = log_ways(UNITS_A, UP_A) + log_ways(UNITS_B, UP_B)
    a, b, best = max(found, key=lambda split: split[2])
    print(f"start: {UP_A} up in A, {UP_B} up in B")
    print(f"best:  {a} up in A, {b} up in B, exp({best - start:.2f}) times as many arrangements")
    a, b = average(found)
    print(f"average: {a:.2f} up in A ({a / UNITS_A:.2%}), {b:.2f} up in B ({b / UNITS_B:.2%})")
    print(f"energy per unit: {a * GAP_A / UNITS_A:.4f} in A, {b * GAP_B / UNITS_B:.4f} in B (quanta)")
    print(f"kT: {temperature(UNITS_A, a, GAP_A):.3f} in A, {temperature(UNITS_B, b, GAP_B):.3f} in B (quanta)")
