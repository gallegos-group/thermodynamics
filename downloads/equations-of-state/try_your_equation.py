"""Try your own equation of state against data. Plain Python, no packages.

The equation is P = RT/(v - b) - a*alpha(T)/(v^2 + 2bv - b^2), the Peng-Robinson equation.
Change alpha below and run the program again. Everything else can stay as it is.

To use the other data, put saturation.csv in the same folder and call read_table().
"""
import csv
from math import exp, log, sqrt

R = 83.14462618  # bar cm3/(mol K)

# critical temperature (K), critical pressure (bar), acentric factor
FLUIDS = {
    "propane": (369.89, 42.512, 0.1521),
    "methane": (190.564, 45.992, 0.01142),
    "carbon-dioxide": (304.128, 73.773, 0.22394),
    "r134a": (374.21, 40.593, 0.32684),
    "r32": (351.255, 57.826, 0.2769),
    "water": (647.096, 220.64, 0.3443),
    "ethanol": (514.71, 62.679, 0.644),
}

# Measured vapor pressures of propane (K, bar): Kim and Kim 2005, Coquelet et al. 2003.
PROPANE = [
    (253.15, 2.442), (263.15, 3.447), (273.15, 4.739), (277.17, 5.36), (283.15, 6.363), (288.26, 7.34), (293.15, 8.363),
    (298.3, 9.55), (303.15, 10.796), (308.8, 12.36), (313.15, 13.698), (318.22, 15.37), (323.15, 17.145), (328.26, 19.11),
    (333.29, 21.2), (338.31, 23.46), (343.26, 25.91), (348.31, 28.52), (353.41, 31.34),
]


def alpha(t, omega):
    """How the attraction fades with t = T/Tc. It must be 1 at t = 1. Put your idea here."""
    kappa = 0.37464 + 1.54226 * omega - 0.26992 * omega**2
    return (1 + kappa * (1 - sqrt(t))) ** 2


def constants(fluid, temperature):
    tc, pc, omega = FLUIDS[fluid]
    a = 0.457236 * (R * tc) ** 2 / pc * alpha(temperature / tc, omega)
    return a, 0.0777961 * R * tc / pc


def pressure(volume, temperature, a, b):
    return R * temperature / (volume - b) - a / (volume**2 + 2 * b * volume - b**2)


def ln_fugacity(volume, temperature, a, b):
    """Logarithm of the fugacity over RT/cm3. It is equal in two phases that live together."""
    rt = R * temperature
    s = sqrt(2)
    z = volume * pressure(volume, temperature, a, b) / rt
    return z - 1 - log(volume - b) - a / (2 * s * b * rt) * log((volume + (1 + s) * b) / (volume + (1 - s) * b))


def bisect(f, low, high, steps=100):
    rising = f(high) > f(low)
    for _ in range(steps):
        middle = (low + high) / 2
        if (f(middle) < 0) == rising:
            low = middle
        else:
            high = middle
    return (low + high) / 2


def saturation(fluid, temperature):
    """Vapor pressure (bar), liquid volume and gas volume (cm3/mol)."""
    a, b = constants(fluid, temperature)
    p = lambda v: pressure(v, temperature, a, b)
    # The pressure has a valley on the liquid side and a hill on the gas side. Find both on a fine grid.
    grid = [b * (1 + 0.02 * 1.01**i) for i in range(1500)]
    values = [p(v) for v in grid]
    valley = next(i for i in range(1, len(grid) - 1) if values[i] < values[i + 1])
    hill = next(i for i in range(valley + 1, len(grid) - 1) if values[i] > values[i + 1])

    def phases(target):
        liquid = bisect(lambda v: p(v) - target, 1.0001 * b, grid[valley])
        gas = bisect(lambda v: p(v) - target, grid[hill], 10 * R * temperature / target)
        return liquid, gas

    def difference(log_pressure):
        liquid, gas = phases(exp(log_pressure))
        return ln_fugacity(gas, temperature, a, b) - ln_fugacity(liquid, temperature, a, b)

    low = log(max(values[valley], 1e-6 * values[hill]) * 1.000001)
    vapor_pressure = exp(bisect(difference, low, log(values[hill] * 0.999999)))
    return (vapor_pressure, *phases(vapor_pressure))


def read_table(path="saturation.csv", fluid="propane", wanted="vapor pressure"):
    with open(path, newline="", encoding="utf-8") as file:
        return [(float(row["temperature_K"]), float(row["value"])) for row in csv.DictReader(file)
                if row["fluid"] == fluid and row["property"] == wanted]


def mean_error(fluid, data, column=0):
    """Mean size of the error in percent. Column 0 is the vapor pressure and 1 the liquid volume."""
    errors = [100 * (saturation(fluid, t)[column] / value - 1) for t, value in data]
    return sum(abs(error) for error in errors) / len(errors), errors


if __name__ == "__main__":
    average, errors = mean_error("propane", PROPANE)
    for (temperature, value), error in zip(PROPANE, errors):
        print(f"{temperature:8.2f} K   measured {value:7.3f} bar   error {error:+6.2f} %")
    print(f"Mean error of the vapor pressure of propane: {average:.2f} %")
