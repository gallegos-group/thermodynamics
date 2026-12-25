"""Check that tools/check.py reports the registry mistakes it is meant to catch."""
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

from check import load_json, registry_problems, unregistered_sources  # noqa: E402


def sample(connections=(), investigations=()):
    return {
        "knowledge": {
            "resources": {
                "heat": {"kind": "concept", "page": "concepts/heat.html"},
                "work": {"kind": "concept", "page": "concepts/work.html"},
                "heat-lab": {"kind": "experiment", "page": "lab/heat.html"},
            },
            "connections": list(connections),
        },
        "future-investigations": list(investigations),
    }


def investigation(**changes):
    return {"id": "exergy", "title": "Exergy", "concepts": ["work"], "motivation": "Why",
            "scope": "What", "status": "deferred", **changes}


class SourceChecks(unittest.TestCase):
    def test_repeated_json_key(self):
        problems = []
        load_json('{"heat": 1, "work": 2, "heat": 3}', "sample.json", problems)
        self.assertEqual(problems, ["sample.json: key 'heat' appears 2 times in one object"])

    def test_valid_registry(self):
        data = sample([{"from": "heat", "to": "work"}], [investigation()])
        self.assertEqual(registry_problems(data), [])

    def test_connection_repeated_in_reverse(self):
        problems = registry_problems(sample([{"from": "heat", "to": "work"}, {"from": "work", "to": "heat"}]))
        self.assertEqual(len(problems), 1)
        self.assertIn("connected 2 times", problems[0])

    def test_future_investigation_mistakes(self):
        problems = registry_problems(sample(investigations=[
            investigation(concepts=["heat-lab"]), investigation(scope=""),
        ]))
        self.assertEqual(len(problems), 3)
        for expected in ("used 2 times", "unknown concept 'heat-lab'", "has no scope"):
            self.assertTrue(any(expected in problem for problem in problems), expected)

    def test_unregistered_article_and_lab(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for name in ("concepts/heat.md", "concepts/orphan.md", "concepts/AGENTS.md",
                         "pages/lab/index.html", "pages/lab/heat.html", "pages/lab/orphan.html"):
                path = root / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.touch()
            problems = unregistered_sources(root, sample()["knowledge"]["resources"])
        self.assertEqual([problem.partition(":")[0] for problem in problems],
                         ["concepts/orphan.md", "pages/lab/orphan.html"])


if __name__ == "__main__":
    unittest.main()
