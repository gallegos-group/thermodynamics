"""Random offers from inventors. You are the examiner.

Belongs to the workbook "Three machines for sale".
Run it with: python machines_for_sale.py
Every machine runs in a cycle and touches nothing but the bodies that are named.
"""
import random

OFFERS = 6


def verdict(flows, work):
    """Judge a cycle. flows lists (temperature in K, heat into the machine in J); work is delivered (J)."""
    if abs(sum(heat for _, heat in flows) - work) > 1:
        return "impossible: the energy does not balance"
    created = -sum(heat / temperature for temperature, heat in flows)
    if created < -0.001:
        return f"impossible: it would destroy {-created:.2f} J/K of entropy per cycle"
    return f"possible: it creates {max(0, created):.2f} J/K of entropy per cycle"


def offer(rng):
    """Invent an engine with one hot body and one or two colder ones."""
    hot = rng.choice((500, 600, 800, 1000))
    colder = rng.sample((280, 300, 350, 400), rng.choice((1, 1, 2)))
    work = rng.choice((200, 300, 400, 500, 600, 700))
    rest = 1000 - work - (rng.choice((50, 100)) if rng.random() < 0.2 else 0)
    shares = [rest] if len(colder) == 1 else [rest // 2, rest - rest // 2]
    return [(hot, 1000)] + [(t, -q) for t, q in zip(colder, shares)], work


if __name__ == "__main__":
    generator = random.Random()
    for number in range(1, OFFERS + 1):
        flows, work = offer(generator)
        print(f"\nOffer {number}. Per cycle, my machine takes {flows[0][1]} J from a body at {flows[0][0]} K.")
        for temperature, heat in flows[1:]:
            print(f"  It gives {-heat} J to a body at {temperature} K.")
        print(f"  It delivers {work} J of work.")
        input("Write down your verdict and your reason. Then press Enter. ")
        print(" ", verdict(flows, work))
