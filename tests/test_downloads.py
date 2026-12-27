"""Check that the programs supplied with the AI workbooks give the values that the workbooks quote."""
import importlib.util
import unittest
from math import exp, log
from unittest.mock import patch

from test_history import ROOT


def load(name, folder="working-with-ai"):
    spec = importlib.util.spec_from_file_location(name, ROOT / "downloads" / folder / f"{name}.py")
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

    def test_layer_program(self):
        program = load("layers_at_an_edge")
        for temperature, value in ((0.05, 0.5), (0.5, 0.408), (0.6, 0.331), (0.7, 0.237), (0.8, 0.139), (0.9, 0.052)):
            self.assertAlmostEqual(program.tension(temperature), value, delta=0.0006)
        self.assertAlmostEqual(program.balance(0.6, 0.7), 0.495, delta=0.002)
        self.assertLess(program.crack(0.75, 1, 6, 0.96, 0)[0], 0.5)
        self.assertGreater(program.crack(0.75, 1, 6, 0.98, 0)[0], 0.8)

    def test_yes_or_no_program(self):
        # The supplied program counts arrivals. The values quoted in the workbook come from this mistake.
        shares = load("yes_or_no").walk()
        for share, quoted in zip(shares, (0.201, 0.322, 0.193, 0.115, 0.069)):
            self.assertAlmostEqual(share, quoted, delta=0.0006)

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

    def test_coin_program(self):
        program = load("steady_crowds")
        self.assertAlmostEqual(program.simulate(4)[1], 1.0, delta=0.02)
        for coins, copied, independent in ((100, 15.81, 5.0), (1000, 158.1, 15.81)):
            self.assertAlmostEqual(program.simulate(coins, 2000)[1] / copied, 1, delta=0.06)
            self.assertAlmostEqual(program.simulate(coins, 2000, pool=coins)[1] / independent, 1, delta=0.06)

    def test_contact_program(self):
        program = load("thermal_contact")
        start = program.log_ways(100, 10) + program.log_ways(1000, 50)

        def gain(up_a, up_b):
            return exp(program.log_ways(100, up_a) + program.log_ways(1000, up_b) - start)

        for split, factor in (((9, 51), 2.05), ((11, 49), 0.43), ((12, 49), 3.19)):
            self.assertAlmostEqual(gain(*split), factor, delta=0.005)
        a, b = program.average(program.splits(100, 1000, 10, 50))
        self.assertAlmostEqual(a, 5.45, delta=0.01)
        self.assertAlmostEqual(b, 54.55, delta=0.01)
        a, b = program.average(program.splits(100, 1000, 10, 50, gap_b=2))
        self.assertAlmostEqual(a, 18.05, delta=0.01)
        self.assertAlmostEqual(b, 45.98, delta=0.01)
        self.assertAlmostEqual(program.temperature(100, a, 1), 0.661, delta=0.001)
        self.assertAlmostEqual(program.temperature(1000, b, 2), 0.660, delta=0.001)

    def test_ladder_program(self):
        program = load("ladder_heat")
        self.assertAlmostEqual(program.partition(1, 2), 1.368, delta=0.001)
        self.assertAlmostEqual(program.heat_capacity(1, 2), 0.197, delta=0.001)
        for t, value in ((0.1, 0.005), (0.3, 0.426), (0.5, 0.724), (1, 0.916), (2, 0.809), (3, 0.565), (5, 0.273), (10, 0.078)):
            self.assertAlmostEqual(program.heat_capacity(t), value, delta=0.001)
        for t, rungs, value in ((2, 40, 0.979), (5, 40, 0.975), (10, 200, 0.999)):
            self.assertAlmostEqual(program.heat_capacity(t, rungs), value, delta=0.001)
        for step, value in ((805, 0.567), (3390, 0.0016), (308, 0.917)):
            self.assertAlmostEqual(program.heat_capacity(300 / step, 100), value, delta=0.001)

    def test_bouncing_program(self):
        program = load("bouncing_atoms")
        for mass, hits in ((1, 0.433), (4, 0.217), (10, 0.137)):
            ratio, count = program.simulate(mass)
            self.assertAlmostEqual(ratio, 1, delta=0.01)
            self.assertAlmostEqual(count, hits, delta=0.002)
        ratio, count = program.simulate(draw=lambda mass, rng: rng.gauss(0, mass**-0.5))
        self.assertAlmostEqual(ratio, 1, delta=0.01)
        self.assertAlmostEqual(count, 0.399, delta=0.002)

    def test_coexistence_program(self):
        program = load("coexistence")
        for t, vapor, liquid, pressure in ((0.80, 0.520, 0.521, 0.531), (0.85, 0.320, 1.807, 0.504), (0.90, 0.426, 1.657, 0.647),
                                           (0.95, 0.579, 1.462, 0.812), (0.98, 0.727, 1.289, 0.922)):
            found = program.coexist(t)
            for value, expected in zip((*found[:2], program.pressure(found[0], t), *found[2:]), (vapor, liquid, pressure, 0, 0)):
                self.assertAlmostEqual(value, expected, delta=0.0006)
        vapor, liquid, *_ = program.coexist(0.80, 0.3, 1.8)
        for value, expected in ((vapor, 0.240), (liquid, 1.933), (program.pressure(vapor, 0.80), 0.383)):
            self.assertAlmostEqual(value, expected, delta=0.0006)
        self.assertAlmostEqual(program.slope_pressure(0.5205, 0.80), 0, delta=0.001)

    def test_fresh_water_program(self):
        program = load("fresh_water")
        sugar, salt = program.concentration(35, 342.3), program.concentration(35, 58.44)
        self.assertAlmostEqual(program.osmotic_pressure(sugar), 2.53, delta=0.01)
        self.assertAlmostEqual(program.osmotic_pressure(salt), 14.8, delta=0.05)
        self.assertAlmostEqual(program.osmotic_pressure(2 * salt), 29.7, delta=0.05)
        for recovery, work in ((0, 0.41), (0.25, 0.47), (0.5, 0.57), (0.75, 0.76)):
            self.assertAlmostEqual(program.least_work(salt, recovery), work, delta=0.006)
        self.assertAlmostEqual(program.least_work(2 * salt, 0.5), 1.14, delta=0.006)

    def test_steam_program(self):
        program = load("steam_plant")
        for t, room, heat in ((300, 0.998, 1.000), (350, 0.991, 1.016), (400, 0.972, 1.000), (450, 0.833, 1.000), (500, 0.866, 1.000)):
            self.assertAlmostEqual(program.room_test(t), room, delta=0.001)
            self.assertAlmostEqual(program.heat_test(t), heat, delta=0.001)
        for rows, value in (((350, 300, 400), 1.044), ((400, 350, 450), 1.095), ((450, 400, 500), 0.906)):
            self.assertAlmostEqual(program.neighbor_test(*rows), value, delta=0.001)
        for turbine, share, efficiency in ((1.0, 0.810, 0.394), (0.85, 0.890, 0.335)):
            result = program.plant(turbine)
            self.assertAlmostEqual(result[0], share, delta=0.001)
            self.assertAlmostEqual(result[2], efficiency, delta=0.001)

    def test_plant_audit(self):
        result = load("plant_audit").audit()
        for name, value in (("heat", 3200), ("rejected", 2129), ("work", 1071), ("available", 2564)):
            self.assertAlmostEqual(result[name], value, delta=0.7)
        for name, value in (("pump", 0), ("boiler", 1175), ("turbine", 178), ("condenser", 140)):
            self.assertAlmostEqual(result["lost"][name], value, delta=0.7)
        self.assertAlmostEqual(sum(result["lost"].values()), result["available"] - result["work"], places=6)

    def test_machine_offers(self):
        verdict = load("machines_for_sale").verdict
        for flows, work, start in (
            ([(600, 1000), (300, -400)], 600, "impossible: it would destroy 0.33"),
            ([(600, 1000), (300, -450)], 450, "impossible: the energy"),
            ([(600, 1000), (300, -600)], 400, "possible: it creates 0.33"),
            ([(600, 1000), (400, -300), (300, -300)], 400, "possible: it creates 0.08"),
            ([(600, 1000), (300, -500)], 500, "possible: it creates 0.00"),
            ([(273, 9000), (293, -10000)], -1000, "possible"),
            ([(273, 9400), (293, -10000)], -600, "impossible: it would destroy"),
        ):
            self.assertTrue(verdict(flows, work).startswith(start), verdict(flows, work))

    def test_equation_of_state_program(self):
        program = load("try_your_equation", "equations-of-state")
        self.assertAlmostEqual(program.mean_error("propane", program.PROPANE)[0], 0.32, delta=0.005)
        table = ROOT / "downloads" / "equations-of-state" / "saturation.csv"
        self.assertEqual(program.read_table(table), program.PROPANE)
        volumes = program.read_table(table, "carbon-dioxide", "liquid molar volume")
        self.assertAlmostEqual(program.mean_error("carbon-dioxide", volumes, 1)[0], 3.6, delta=0.05)


if __name__ == "__main__":
    unittest.main()
