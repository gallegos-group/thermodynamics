"""Check that the programs supplied with the AI workbooks give the values that the workbooks quote."""
import importlib.util
import unittest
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


if __name__ == "__main__":
    unittest.main()
