"""Check that the course pages are complete, in order, and lead back to their week."""
import json
import re
import unittest

from test_history import ROOT

SITE = ROOT / "_site"
WEEKS = [week for unit in json.loads((ROOT / "content" / "courses" / "chme-303.json").read_text(encoding="utf-8"))["units"]
         for week in unit["weeks"]]


class CoursePages(unittest.TestCase):
    def test_every_week(self):
        self.assertEqual(len(WEEKS), 16)
        overview = (SITE / "courses" / "chme-303" / "index.html").read_text(encoding="utf-8")
        for number, week in enumerate(WEEKS, 1):
            with self.subTest(week=number):
                self.assertIn(f'href="week-{number:02}.html"', overview)
                page = (SITE / "courses" / "chme-303" / f"week-{number:02}.html").read_text(encoding="utf-8")
                self.assertNotIn("[[", page)
                self.assertNotIn("{{", page)
                for day in ("tuesday", "thursday", "friday"):
                    self.assertIn(f'id="{day}"', page)
                self.assertEqual(f'href="week-{number + 1:02}.html"' in page, number < 16)

    def test_no_workbook_serves_two_fridays_and_each_leads_back(self):
        fridays = [week["friday"]["work"] for week in WEEKS if "work" in week["friday"]]
        self.assertEqual(len(fridays), len(set(fridays)))
        for number, week in enumerate(WEEKS, 1):
            if name := week["friday"].get("work"):
                page = (SITE / "workbooks" / f"{name}.html").read_text(encoding="utf-8")
                self.assertRegex(page, re.escape(f'courses/chme-303/week-{number:02}.html#main"'))


if __name__ == "__main__":
    unittest.main()
