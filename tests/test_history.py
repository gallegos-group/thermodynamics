"""Check the built historical resources and every local link at root and subpath."""
import json
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "_site"


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.links = []
        self.images = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        for key in ("href", "src"):
            if key in attrs:
                self.links.append(attrs[key])
        if tag == "img":
            self.images.append(attrs)


def registry(name):
    return json.loads((ROOT / "content" / f"{name}.json").read_text(encoding="utf-8"))


class HistoricalResources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.documents = {p.relative_to(SITE).as_posix(): Document(p) for p in SITE.rglob("*.html")}
        if not cls.documents:
            raise AssertionError("Build the site before running these checks")
        cls.people = registry("people")
        cls.references = registry("references")
        cls.resources = registry("knowledge")["resources"]

    def test_all_local_links_and_anchors(self):
        for prefix in ("/", "/thermodynamics/"):
            for page_name, document in self.documents.items():
                self.assertEqual(len(document.ids), len(set(document.ids)), page_name)
                for link in document.links:
                    resolved = urlsplit(urljoin(f"https://preview.invalid{prefix}{page_name}", link))
                    if resolved.netloc != "preview.invalid":
                        continue
                    target = unquote(resolved.path.removeprefix(prefix))
                    with self.subTest(prefix=prefix, source=page_name, link=link):
                        self.assertTrue(resolved.path.startswith(prefix))
                        self.assertTrue((SITE / target).exists(), target)
                        if resolved.fragment and target in self.documents:
                            self.assertIn(unquote(resolved.fragment), self.documents[target].ids)

    def test_people_resources_and_reciprocal_links(self):
        directory = self.documents["people/index.html"]
        library = self.documents["references/index.html"]
        search = self.documents["search/index.html"]
        self.assertGreaterEqual(len(self.people), 73)
        self.assertIn("timeline", directory.ids)
        for key, person in self.people.items():
            bio = self.documents[f"people/{key}.html"]
            self.assertIn(f"../people/{key}.html", directory.links)
            self.assertIn(f"../people/{key}.html", search.links)
            self.assertIn("scientific-biography", bio.ids)
            self.assertIn("historical-sources", bio.ids)
            for event in person["contributions"]:
                for target in [*event["concepts"], *event.get("experiments", [])]:
                    resource = self.resources[target]
                    destination = self.documents[resource["page"]]
                    fragment = f"#{resource['anchor']}" if "anchor" in resource else ""
                    self.assertIn(f"../{resource['page']}{fragment}", bio.links)
                    self.assertIn(f"../people/{key}.html", destination.links)
                for ref in event["references"]:
                    target = f"../references/index.html#{ref}"
                    self.assertIn(target, bio.links)
                    self.assertIn(target, search.links)
                    self.assertIn(f"../people/{key}.html", library.links)
                    if event.get("timeline"):
                        self.assertIn(target, directory.links)
                if event.get("timeline"):
                    milestone = f"{key}-{event.get('id', event['year'])}"
                    self.assertIn(milestone, directory.ids)
                    if event.get("note"):
                        resource = self.resources[next(iter(event["concepts"]))]
                        article = self.documents[resource["page"]]
                        self.assertIn(f"../people/index.html#{milestone}", article.links)
            for image in bio.images:
                self.assertTrue(image.get("alt"))
        for key in self.references:
            self.assertIn(key, library.ids)

    def test_stories_link_both_ways(self):
        directory = self.documents["people/index.html"]
        self.assertIn("stories", directory.ids)
        for key, story in registry("stories").items():
            page = self.documents[f"people/{key}.html"]
            self.assertIn(f"../people/{key}.html", directory.links)
            for person in story["people"]:
                self.assertIn(f"../people/{person}.html", page.links)
                self.assertIn(f"../people/{key}.html", self.documents[f"people/{person}.html"].links)
            for target in [*story["concepts"], *story.get("experiments", [])]:
                self.assertIn(f"../people/{key}.html", self.documents[self.resources[target]["page"]].links)

    def test_templates_are_fully_resolved(self):
        for name in self.documents:
            rendered = (SITE / name).read_text(encoding="utf-8")
            self.assertIsNone(re.search(r"\{\{[a-z_]+(?::[\w-]+)?\}\}", rendered), name)


if __name__ == "__main__":
    unittest.main()
