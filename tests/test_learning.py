"""Check authoring validation and the generated learning interfaces."""
import json
import math
import sys
import tempfile
import unittest
from copy import deepcopy
from html.parser import HTMLParser
from pathlib import Path

from test_history import ROOT, SITE, Document

sys.path.insert(0, str(ROOT / "_build"))
from build import MARKDOWN, Page
from learning import learning_body, read_learning, register_learning


META = {
    "title": "Check a result", "description": "Calculate a quantity.",
    "format": "problem", "level": "foundational", "audience": "shared",
    "topic": "Counting", "objectives": ["Explain the value."], "prerequisites": [],
    "concepts": ["theory"], "labs": ["lab"],
}
BODY = "## [answer] Calculate\n\nWhat is $1+1$?\n\n### Hint: Add\n\nCombine the numbers.\n\n### Solution\n\nTwo."
CHECK = {"id": "field", "label": "Value (dimensionless)", "target": 2,
         "abs_tol": .02, "rel_tol": 0, "feedback": "Add the two values."}


class Forms(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.targets = []
        self.search = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "form" and "data-numerical-check" in attrs:
            self.targets.append(float(attrs["data-target"]))
        if "data-search" in attrs:
            self.search.append(attrs["data-search"])


class LearningSources(unittest.TestCase):
    def read(self, meta=META, body=BODY):
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "sample.md"
            header = json.dumps(meta) if isinstance(meta, dict) else meta
            source.write_text(f"---\n{header}\n---\n\n{body}", encoding="utf-8")
            return read_learning(source, MARKDOWN)

    def test_required_and_optional_fields(self):
        incomplete = {**META}
        del incomplete["objectives"]
        with self.assertRaisesRegex(ValueError, "Missing fields.*objectives"):
            self.read(incomplete)
        for field in ("format", "level", "audience"):
            with self.subTest(field=field), self.assertRaisesRegex(ValueError, "Invalid " + field):
                self.read({**META, field: "invalid"})
        with self.assertRaisesRegex(ValueError, "Duplicate field"):
            self.read(json.dumps(META)[:-1] + ', "title":"Duplicate"}')
        with self.assertRaisesRegex(ValueError, "labs must"):
            self.read({**META, "format": "investigation", "labs": []})
        minimal = {key: value for key, value in META.items() if key != "labs"}
        self.assertEqual(self.read(minimal).url.as_posix(), "problems/sample.html")
        example = self.read({**minimal, "format": "example"})
        self.assertIn("Worked reasoning", learning_body(example, MARKDOWN, None))

    def test_notebook_and_named_solution(self):
        body = BODY.replace("### Solution", "{{notebook:guess|My guess}}\n\n### Solution: Compare guesses")
        minimal = {key: value for key, value in META.items() if key != "labs"}
        item = self.read(minimal, body)
        page = learning_body(item, MARKDOWN, None)
        self.assertIn('<label for="note-guess">My guess</label><textarea id="note-guess"', page)
        self.assertIn("<summary>Compare guesses</summary>", page)
        self.assertIn("assets/js/notebook.js", page)
        self.assertNotIn("{{", page.replace("{{root}}", ""))
        self.assertNotIn("notebook", item.search_body(MARKDOWN))

    def test_part_and_check_ids(self):
        with self.assertRaisesRegex(ValueError, "unique part"):
            self.read(body=BODY + "\n\n" + BODY)
        with self.assertRaisesRegex(ValueError, "solution"):
            self.read(body=BODY.split("### Solution")[0])
        with self.assertRaisesRegex(ValueError, "duplicate check"):
            self.read({**META, "checks": {"answer": [CHECK, CHECK]}})
        with self.assertRaisesRegex(ValueError, "existing part"):
            self.read({**META, "checks": {"absent": [CHECK]}})

    def test_invalid_check_values(self):
        for key, value in (("target", "2"), ("target", True), ("target", math.inf),
                           ("abs_tol", -1), ("rel_tol", math.nan), ("rel_tol", -1)):
            with self.subTest(key=key, value=value), self.assertRaisesRegex(ValueError, key):
                self.read({**META, "checks": {"answer": [{**CHECK, key: value}]}})

    def test_reference_and_registry_conflicts(self):
        item = self.read()
        for resources, message in (
            ({}, "concept resource"),
            ({"theory": {"kind": "concept"}}, "experiment resource"),
            ({"sample": {"kind": "concept"}}, "duplicate resource ID"),
        ):
            with self.subTest(message=message), self.assertRaisesRegex(ValueError, message):
                register_learning([item], deepcopy(resources), {})
        resources = {"theory": {"kind": "concept"}, "lab": {"kind": "experiment"}}
        associations = {}
        register_learning([item], resources, associations)
        self.assertEqual(resources["sample"], {"kind": "problem", "page": "problems/sample.html"})
        self.assertEqual(associations, {"theory": ["sample"]})
        self.assertEqual(item.page(Page).title, META["title"])


class BuiltLearning(unittest.TestCase):
    def test_integrated_targets_and_discovery(self):
        xh, xc = [1 / (1 + math.exp(b)) for b in (1., 1.2)]
        qh, qc = 2 * (xh - xc), -1.2 * (xh - xc)
        entropy = -2 * sum(p * math.log(p) for p in (.4, .1))
        fixtures = {
            "problems/biased-population-probability.html":
                ([.301989888, .0264241152, 80/7, 1.6], "concepts/counting-and-fluctuations.html"),
            "problems/correlation-entropy-fluctuations.html":
                ([entropy, 2 * math.log(2) - entropy, .8, .2], "concepts/information-and-correlated-fluctuations.html"),
            "problems/otto-zero-throughput.html":
                ([qh, qc, qh + qc, -qh/2 - qc, .4, 0], "concepts/engines-refrigeration-and-property-diagrams.html"),
            "workbooks/finite-reservoir-investigation.html":
                ([4.8 * 40/59, 40/59, 100/119, 361, 365], "concepts/finite-reservoir-and-canonical-ensemble.html"),
            "workbooks/isothermal-compression.html": ([1.73], "lectures/01-ideal-gas.html"),
            "problems/ideal-gas-compression.html": ([], "lectures/01-ideal-gas.html"),
        }
        search = Document(SITE / "search/index.html")
        for page, (targets, theory) in fixtures.items():
            with self.subTest(page=page):
                section = page.split("/")[0]
                self.assertIn("../" + page, search.links)
                self.assertIn("../" + page, Document(SITE / section / "index.html").links)
                self.assertIn("../" + page, Document(SITE / theory).links)
                self.assertIn("../" + theory, Document(SITE / page).links)
                actual = Forms(SITE / page).targets
                self.assertEqual(len(actual), len(targets))
                for actual_target, expected_target in zip(actual, targets):
                    self.assertAlmostEqual(actual_target, expected_target, places=9)

    def test_search_excludes_answers_and_compatibility(self):
        search = Forms(SITE / "search/index.html").search
        otto = next(entry for entry in search if entry.startswith("Otto efficiency at zero throughput"))
        self.assertIn("What happens to both heats", otto)
        self.assertNotIn("0.074932", otto)
        self.assertNotIn("equal and opposite work", otto)
        workbook = Document(SITE / "workbooks/isothermal-compression.html")
        self.assertTrue({"predict", "calculate", "work-answer"} <= set(workbook.ids))
        self.assertIn("../lab/finite-environment.html", Document(SITE / "workbooks/finite-reservoir-investigation.html").links)
        self.assertIn("../lab/microscopic-cycles.html#two-level-otto-cycle",
                      Document(SITE / "problems/otto-zero-throughput.html").links)
