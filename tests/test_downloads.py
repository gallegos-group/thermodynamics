"""Check that the programs supplied with the AI workbooks give the values that the workbooks quote."""
import importlib.util
import unittest
from math import exp, log
from unittest.mock import patch

from test_history import ROOT


def load(name):
    spec = importlib.util.spec_from_file_location(name, ROOT / "downloads" / "working-with-ai" / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class WorkbookPrograms(unittest.TestCase):
    def test_exchange_programs(self):
        # Three units, two quanta: 1/2 for equal arrangements, 4/9 when waiting is not counted.
        for name, empty in (("energy_exchange_a", 1 / 2), ("energy_exchange_b", 4 / 9)):
            with self.subTest(name):
                self.assertAlmostEqual(load(name).simulate(3, 2, 200_000, 1)[0], empty, delta=0.008)

    def test_virial_program(self):
        program = load("pair_virial")
        self.assertAlmostEqual(program.virial(program.hard_spheres, 300), 49.57, delta=0.05)
        self.assertAlmostEqual(program.virial(program.square_well, 120), -152.7, delta=0.1)
        for temperature, value in ((150, -74.3), (200, -40.2), (300, -10.4), (400, 2.8), (600, 14.6)):
            self.assertAlmostEqual(program.virial(program.lennard_jones, temperature), value, delta=0.06)
        with patch.object(program, "RANGE", 20.0):
            self.assertAlmostEqual(program.virial(program.lennard_jones, 300), -15.5, delta=0.06)
        # The refit in the workbook: a wrong range hidden in the constants.
        with patch.object(program, "SIGMA", 0.336e-9), patch.object(program, "DEPTH", 132.0):
            for temperature, value in ((150, -86.3), (200, -48.0), (300, -15.2), (400, -0.8), (600, 11.9)):
                self.assertAlmostEqual(program.virial(program.lennard_jones, temperature), value, delta=0.3)

    def test_hard_sphere_program(self):
        program = load("hard_spheres")
        # Thin gas: virial series. Crowded box: small moves keep the crystal, larger ones melt it.
        self.assertAlmostEqual(program.simulate(0.10)[0], 1.5, delta=0.08)
        pressure, accepted, order = program.simulate(0.40)
        self.assertAlmostEqual(pressure, 5.2, delta=0.25)
        self.assertAlmostEqual(accepted, 0.89, delta=0.02)
        self.assertGreater(order, 0.4)
        pressure, accepted, order = program.simulate(0.40, step=0.5)
        self.assertAlmostEqual(pressure, 6.7, delta=0.25)
        self.assertLess(abs(order), 0.2)

    def test_boiling_program(self):
        program = load("bubble_pressure")
        a12, a21 = program.A12, program.A21
        grid = [i / 2000 for i in range(1, 2000)]

        def corrected(x1, *_):
            x2 = 1 - x1
            return exp(x2**2 * (a12 + 2 * (a21 - a12) * x1)), exp(x1**2 * (a21 + 2 * (a12 - a21) * x2))

        def landmarks():
            top = max(grid, key=lambda x: program.bubble(x)[0])
            same = min(grid[200:-200], key=lambda x: abs(program.bubble(x)[1] - x))
            return top, same

        self.assertAlmostEqual(program.bubble(1e-6)[1] / 1e-6, 6.92, delta=0.01)
        top, same = landmarks()
        self.assertAlmostEqual(top, 0.21, delta=0.01)
        self.assertAlmostEqual(same, 0.544, delta=0.002)
        area = sum(log(a / b) for a, b in map(program.activity_coefficients, grid)) / 2000
        self.assertAlmostEqual(area, 0.183, delta=0.002)
        with patch.object(program, "activity_coefficients", corrected):
            top, same = landmarks()
            self.assertAlmostEqual(top, 0.455, delta=0.002)
            self.assertAlmostEqual(same, 0.455, delta=0.002)
            self.assertAlmostEqual(program.bubble(top)[0], 1.111, delta=0.001)

    def test_ammonia_program(self):
        program = load("ammonia_yield")

        def share(pressure):
            moles = program.amounts(program.equilibrium(pressure))
            return 100 * moles["NH3"] / sum(moles.values())

        for pressure, value in ((1, 0.24), (10, 2.24), (50, 9.08), (200, 23.06), (1000, 46.61)):
            self.assertAlmostEqual(share(pressure), value, delta=0.006)
        self.assertAlmostEqual(sum(program.partial_pressures(program.equilibrium(200), 200).values()), 162.5, delta=0.1)

        def constant_pressure(extent, pressure):
            moles = program.amounts(extent)
            return {gas: n * pressure / sum(moles.values()) for gas, n in moles.items()}

        with patch.object(program, "partial_pressures", constant_pressure):
            self.assertAlmostEqual(share(200), 26.15, delta=0.01)

    def test_rod_program(self):
        program = load("rods_at_a_wall")
        long, short = program.profile(12, 0.6), program.profile(1.8, 0.6)
        for value, expected in ((long[300], 0.600), (long[25], 1.472), (short[25], 1.602), (short[45], 0.393)):
            self.assertAlmostEqual(value, expected, delta=0.001)
        # The exact functional, as the workbook repairs it, is flat when only one rod fits.
        source = (ROOT / "downloads" / "working-with-ai" / "rods_at_a_wall.py").read_text(encoding="utf-8")
        for old, new in (
            ("zip(density, room)", "zip([(a + b) / 2 for a, b in zip([0.0] * half + density, density[half:] + [0.0] * half)], room)"),
            ("log(room[i])", "(log(room[i - half]) + log(room[i + half])) / 2"),
        ):
            self.assertEqual(source.count(old), 1)
            source = source.replace(old, new)
        exact = {"__name__": "exact"}
        exec(source, exact)
        flat = exact["profile"](1.8, 0.6)[25:66]
        self.assertLess(max(flat) - min(flat), 0.002)
        self.assertAlmostEqual(flat[0], 1.03, delta=0.005)
        long = exact["profile"](12, 0.6)
        self.assertAlmostEqual(long[25], 1.478, delta=0.002)
        self.assertAlmostEqual(long[75], 0.351, delta=0.002)


if __name__ == "__main__":
    unittest.main()
