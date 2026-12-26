"""How far does the number of heads miss one half?

Belongs to the workbook "Why large things are calm".
Run it with: python steady_crowds.py
"""
import random

THROWS = 20_000      # how often the whole crowd is thrown
POOL = 10            # fresh random numbers per throw, used in turn to save time
SEED = 1


def throw(coins, rng, pool=None):
    """Throw all coins once and return the number of heads."""
    pool = pool or POOL
    fresh = [rng.randint(0, 1) for _ in range(min(coins, pool))]
    return sum(fresh[i % pool] for i in range(coins))


def simulate(coins, throws=THROWS, seed=SEED, pool=None):
    """Return the average share of heads and the typical miss, in coins."""
    rng = random.Random(seed)
    total = squares = 0
    for _ in range(throws):
        heads = throw(coins, rng, pool)
        total += heads
        squares += (heads - coins / 2) ** 2
    return total / throws / coins, (squares / throws) ** 0.5


if __name__ == "__main__":
    print("  coins   share of heads   typical miss   miss in % of all coins")
    for coins, throws in ((4, THROWS), (10, THROWS), (100, THROWS), (1000, 2000)):
        share, miss = simulate(coins, throws)
        print(f"{coins:7d} {share:13.3f} {miss:15.2f} {100 * miss / coins:17.1f}")
