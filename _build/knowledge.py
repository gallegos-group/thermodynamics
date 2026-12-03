"""Load the resource registry and render its discovery and pathway interfaces."""
import json
import re
from collections import defaultdict
from html import escape
from html.parser import HTMLParser
from pathlib import PurePosixPath


KINDS = {
    "concept": "Concept",
    "workbook": "Workbook",
    "experiment": "Experiment",
    "reference": "Reference",
}
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
PATHWAY_PREFIX = "pathways/"


def search_form():
    return """
    <form class="site-search" action="{{root}}search/index.html" role="search">
      <label for="site-query">Search thermodynamics</label>
      <div class="form-row">
        <input id="site-query" name="q" type="search" placeholder="Try pressure or compression">
        <button type="submit" class="btn primary">Search</button>
      </div>
    </form>
    """


class SearchText(HTMLParser):
    """Collect searchable page copy while excluding scripts and styles."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.blocks = []
        self.suppressed = None

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style"}:
            self.suppressed = tag

    def handle_endtag(self, tag):
        if self.suppressed == tag:
            self.suppressed = None

    def handle_data(self, data):
        if not self.suppressed:
            self.blocks.append(data)

    @property
    def text(self):
        return " ".join(" ".join(self.blocks).split())


def page_link(page, fragment=""):
    href = "{{root}}" + page.url.as_posix() + (f"#{fragment}" if fragment else "")
    return f'<a href="{escape(href)}">{escape(page.title)}</a>'


def link_list(links):
    return "<ul>" + "".join(f"<li>{link}</li>" for link in links) + "</ul>"


class Knowledge:
    def __init__(self, content, pages, page_factory):
        data = json.loads((content / "knowledge.json").read_text(encoding="utf-8"))
        self.pathways = json.loads((content / "pathways.json").read_text(encoding="utf-8"))
        self.pages = pages
        self.resources = data["resources"]
        self.connections = data["connections"]
        self.associations = data["associations"]
        self.browse = data["browse"]
        self.related = defaultdict(list)
        self.returns = defaultdict(list)
        self.fragments = set()

        for key, resource in self.resources.items():
            if not SLUG.fullmatch(key) or resource["kind"] not in KINDS:
                raise ValueError(f"Invalid resource: {key}")
            self.resource(key)
        resource_urls = [resource["page"] for resource in self.resources.values()]
        if len(resource_urls) != len(set(resource_urls)):
            raise ValueError("Each registered resource must have a unique page")
        for view in ("map", "reading"):
            ids = self.browse[view]
            if not ids or len(ids) != len(set(ids)) or any(
                self.kind(key) != "concept" for key in ids
            ):
                raise ValueError(f"browse.{view} must contain distinct concept IDs")
        for connection in self.connections:
            source, target = connection["from"], connection["to"]
            if source == target or any(self.kind(key) != "concept" for key in (source, target)):
                raise ValueError(f"Expected two different concepts: {source}, {target}")
            self.related[source].append((target, connection["label"], connection["description"]))
            self.related[target].append((source, connection["reverse"], connection["description"]))
        for concept, resources in self.associations.items():
            if self.kind(concept) != "concept":
                raise ValueError(f"Associations must begin at a concept: {concept}")
            for key in resources:
                self.related[concept].append((key, KINDS[self.kind(key)], ""))
                self.related[key].append((concept, "Related theory", ""))

        self.pathway_pages = [
            self.make_pathway(key, pathway, page_factory)
            for key, pathway in self.pathways.items()
        ]

    def kind(self, key):
        return self.resources[key]["kind"]

    def resource(self, reference):
        key, _, fragment = reference.partition("#")
        try:
            page = self.pages[PurePosixPath(self.resources[key]["page"])]
        except KeyError as error:
            raise ValueError(f"Unknown resource or page: {reference}") from error
        if fragment:
            self.fragments.add((page.url, fragment))
        return page, fragment

    def resource_link(self, reference):
        return page_link(*self.resource(reference))

    def listing(self, keys):
        return "".join(
            f"<li>{page_link(page)}<p>{escape(page.description)}</p></li>"
            for page, _ in (self.resource(key) for key in keys)
        )

    def make_pathway(self, key, pathway, page_factory):
        if not SLUG.fullmatch(key) or not pathway["steps"]:
            raise ValueError(f"Pathway needs a stable slug and at least one step: {key}")
        url = PurePosixPath(PATHWAY_PREFIX, key + ".html")
        title = pathway["title"]
        sections = []
        used_ids = set()
        for step in pathway["steps"]:
            anchor = step["id"]
            if not SLUG.fullmatch(anchor) or anchor in used_ids or anchor == "main":
                raise ValueError(f"Invalid or duplicate pathway step ID: {key}/{anchor}")
            used_ids.add(anchor)
            for reference in [step["resource"], *step.get("excursions", []), *step.get("branches", [])]:
                destination, _ = self.resource(reference)
                if (url, anchor, title) not in self.returns[destination.url]:
                    self.returns[destination.url].append((url, anchor, title))
            page, fragment = self.resource(step["resource"])
            link = page_link(page, fragment)
            optional = "".join(
                f'<div class="pathway-option"><strong>{label}</strong>'
                + link_list(self.resource_link(ref) for ref in step[field]) + '</div>'
                for field, label in (("excursions", "Optional excursions"), ("branches", "Alternative practice"))
                if step.get(field)
            )
            sections.append(
                f'<li id="{anchor}" data-pathway-step><h3>{link}</h3>'
                f'<p>{escape(step["prompt"])}</p>{optional}</li>'
            )
        prerequisites = pathway.get("prerequisites")
        intro = f'<h2>Suggested preparation</h2><p>{escape(prerequisites)}</p>' if prerequisites else ""
        body = f"""
        <div class="prose" data-pathway="{escape(title)}">
          <p class="backlink"><a href="index.html">← Learning Pathways</a></p>
          {intro}
          <h2>Pathway steps</h2><ol class="pathway-steps">{"".join(sections)}</ol>
        </div>
        """
        return page_factory(url, title, pathway["objective"], body)

    def context(self, page):
        resources = [key for key, item in self.resources.items() if item["page"] == str(page.url)]
        related = []
        for key in resources:
            related.extend(
                f'<strong>{escape(label)}</strong> · {self.resource_link(other)}'
                + (f'<p>{escape(description)}</p>' if description else "")
                for other, label, description in self.related[key]
            )
        returns = [
            f'<a href="{{{{root}}}}{escape(url.as_posix())}#{escape(anchor)}">'
            f'{escape(title)}</a>'
            for url, anchor, title in self.returns[page.url]
        ]
        links = ""
        if related:
            links += "<h2>Connected resources</h2>" + link_list(related)
        if returns:
            links += "<h2>Return to a pathway step</h2>" + link_list(returns)
        return f'<section class="resource-context prose">{links}</section>' if links else ""

    def network(self):
        keys = self.browse["map"]
        buttons = []
        details = []
        for key in keys:
            page, _ = self.resource(key)
            buttons.append(
                f'<button type="button" data-node="{escape(key)}" aria-pressed="false">'
                f'{escape(page.title)}</button>'
            )
            relations = [
                f'{self.resource_link(other)} <span class="network-relation">{escape(label)}</span>'
                for other, label, _ in self.related[key] if self.kind(other) == "concept"
            ]
            details.append(
                f'<div data-concept="{escape(key)}" hidden><h3>{escape(page.title)}</h3>'
                f'<p>{escape(page.description)}</p><p>{page_link(page)}</p>{link_list(relations)}</div>'
            )
        edges = [
            [item["from"], item["to"]] for item in self.connections
            if item["from"] in keys and item["to"] in keys
        ]
        return f"""
        <div class="concept-browser" data-network="{escape(json.dumps(edges))}" hidden>
          <div class="concept-graph" role="group" aria-label="Select a concept">
            <canvas aria-hidden="true"></canvas>{"".join(buttons)}
          </div>
          <div class="concept-selection" aria-live="polite">{"".join(details)}</div>
        </div>
        <ul class="reading-list" id="network-fallback">{self.listing(keys)}</ul>
        <script defer src="{{{{root}}}}assets/js/network.js"></script>
        """

    def entries(self):
        pathways = "".join(
            f'<li>{page_link(page)}<p>{escape(page.description)}</p></li>'
            for page in self.pathway_pages
        )
        workbooks = self.listing(key for key in self.resources if self.kind(key) == "workbook")
        return {
            "network": self.network(),
            "reading": self.listing(self.browse["reading"]),
            "pathways": f'<ul class="reading-list">{pathways}</ul>',
            "workbooks": f'<ul class="reading-list">{workbooks}</ul>',
            "statistical_experiments": self.listing(
                key for key, resource in self.resources.items() if "theory" in resource
            ),
        }

    def experiments(self, body, page):
        """Expand a shared lab component at the exact point it is referenced."""
        def widget(match):
            key = match["id"]
            lab, _ = self.resource(key)
            theory, anchor = self.resource(self.resources[key]["theory"])
            if self.kind(key) != "experiment" or self.kind(self.resources[key]["theory"].partition("#")[0]) != "concept" or not anchor:
                raise ValueError(f"Expected an experiment with a concept section: {key}")
            title = escape(lab.title)
            standalone = page.url == lab.url
            related = ("<a href=\"{{root}}" + escape(lab.url.as_posix()) + "\">Open in the Virtual Laboratory</a>"
                       if not standalone else
                       "<a href=\"{{root}}" + escape(theory.url.as_posix()) + "#" + escape(anchor) +
                       "\">Read the theoretical development</a>")
            heading = "" if standalone else f"<h3>{title}</h3>"
            return f"""
            <section class="statistical-experiment" data-statistical-experiment="{key}" aria-label="{title}">
              {heading}
              <p class="experiment-link">{related}</p>
              <div class="experiment-interactive" hidden></div>
              <p class="experiment-fallback">Enable JavaScript to explore this experiment. The theory page gives the equations and worked values.</p>
            </section>
            """

        return re.sub(r"(?:<p>)?\{\{experiment:(?P<id>[a-z0-9-]+)\}\}(?:</p>)?",
                      widget, body)


def search_results(pages, bodies):
    entries = []
    for page in sorted(pages, key=lambda item: item.title.casefold()):
        if page.section == "search":
            continue
        parser = SearchText()
        parser.feed(bodies[page.url])
        text = escape(f"{page.title} {page.description} {parser.text}")
        entries.append(
            f'<li data-search="{text}">{page_link(page)}<p>{escape(page.description)}</p></li>'
        )
    return "".join(entries)
