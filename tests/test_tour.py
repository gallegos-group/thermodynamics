"""Check that every stop of the AI-guided tour has a complete guide and a way to its neighbors."""
import json
import re
import unittest
from html import unescape

from test_history import ROOT

SITE = ROOT / "_site"
STEPS = json.loads((ROOT / "content" / "pathways.json").read_text(encoding="utf-8"))["ai-guided-tour"]["steps"]


class GuidedTour(unittest.TestCase):
    def test_every_stop(self):
        names = [step["resource"] for step in STEPS]
        for index, name in enumerate(names):
            with self.subTest(name):
                page = (SITE / "workbooks" / f"{name}.html").read_text(encoding="utf-8")
                guide = unescape(re.search(r'<pre id="guide-text"[^>]*>(.*?)</pre>', page, re.S)[1])
                parts = [part for part in re.findall(r'<section aria-labelledby="([^"]+)"><h2', page)]
                # The guide knows the parts of the page, and sends the student only to parts that exist.
                self.assertEqual(re.findall(r'^- "([^"]+)": ', guide, re.M), parts)
                path = guide.partition("\nPATH\n")[2].partition("\nFINISH\n")[0]
                sent = {word for item in re.findall(r"(?:Send me|part)[^.]*", path) for word in re.findall(r'"([a-z]+)"', item)}
                self.assertTrue(sent and sent <= set(parts), sent - set(parts))
                # The guess comes before the guide, and an explanation with everything closed ends the stop.
                self.assertLess(page.index(f'id="{parts[0]}"'), page.index('id="your-guide"'))
                self.assertLess(page.index('id="your-guide"'), page.index(f'id="{parts[1]}"'))
                self.assertEqual(parts[-1], "close")
                self.assertIn(f"Stop {index + 1} of {len(names)}", page)
                if index + 1 < len(names):
                    self.assertIn(f'<span>Next stop</span><a href="../workbooks/{names[index + 1]}.html">', page)

    def test_landing_page_numbers_all_stops(self):
        page = (SITE / "pathways" / "ai-guided-tour.html").read_text(encoding="utf-8")
        starts = [int(start) for start in re.findall(r'<ol class="pathway-steps" start="(\d+)">', page)]
        self.assertEqual(starts, [index for index, step in enumerate(STEPS, 1) if "leg" in step])
        self.assertNotIn("{{", page)


if __name__ == "__main__":
    unittest.main()
