"""Load the resource registry and render its discovery and pathway interfaces."""
import json
import re
from collections import defaultdict
from html import escape
from html.parser import HTMLParser
from pathlib import PurePosixPath


KINDS = {
    "concept": "Concept",
    "problem": "Problem",
    "example": "Worked example",
    "workbook": "Workbook",
    "experiment": "Experiment",
    "reference": "Reference",
    "person": "Person",
    "story": "History story",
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


def page_link(page, fragment="", title=None):
    href = "{{root}}" + page.url.as_posix() + (f"#{fragment}" if fragment else "")
    return f'<a href="{escape(href)}">{escape(title or page.title)}</a>'


def link_list(links):
    return "<ul>" + "".join(f"<li>{link}</li>" for link in links) + "</ul>"


class Knowledge:
    def __init__(self, content, pages, page_factory, history, register, markdown):
        data = json.loads((content / "knowledge.json").read_text(encoding="utf-8"))
        self.pathways = json.loads((content / "pathways.json").read_text(encoding="utf-8"))
        self.pages = pages
        self.markdown = markdown
        self.stops = defaultdict(list)
        self.resources = data["resources"]
        history.register(self.resources, pages)
        self.connections = data["connections"]
        self.associations = data["associations"]
        register(self.resources, self.associations)
        self.browse = data["browse"]
        self.related = defaultdict(list)
        self.returns = defaultdict(list)
        self.fragments = set()

        for key, resource in self.resources.items():
            if not SLUG.fullmatch(key) or resource["kind"] not in KINDS:
                raise ValueError(f"Invalid resource: {key}")
            self.resource(key)
        resource_urls = [(item["page"], item.get("anchor", "")) for item in self.resources.values()]
        if len(resource_urls) != len(set(resource_urls)):
            raise ValueError("Each registered resource must have a unique page or section")
        for view in ("map",):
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

        for source, target, label, reverse, description in history.relationships(self):
            self.related[source].append((target, label, description))
            self.related[target].append((source, reverse, description))

        self.pathway_pages = [
            self.make_pathway(key, pathway, page_factory)
            for key, pathway in self.pathways.items()
        ]

    def kind(self, key):
        return self.resources[key]["kind"]

    def resource(self, reference):
        key, _, fragment = reference.partition("#")
        try:
            item = self.resources[key]
            page = self.pages[PurePosixPath(item["page"])]
        except KeyError as error:
            raise ValueError(f"Unknown resource or page: {reference}") from error
        if "anchor" in item and (item["kind"] not in {"concept", "experiment", "reference"} or not item["anchor"] or not item.get("title")):
            raise ValueError(f"Invalid section resource: {key}")
        fragment = fragment or item.get("anchor", "")
        if fragment:
            self.fragments.add((page.url, fragment))
        return page, fragment

    def resource_link(self, reference):
        page, fragment = self.resource(reference)
        return page_link(page, fragment, self.resources[reference.partition("#")[0]].get("title"))

    def summary(self, key, page):
        item = self.resources[key]
        return item.get("title", page.title), item.get("description", page.description)

    def listing(self, keys):
        return "".join(
            f"<li>{self.resource_link(key)}<p>{escape(self.summary(key, self.resource(key)[0])[1])}</p></li>"
            for key in keys
        )

    def make_pathway(self, key, pathway, page_factory):
        if not SLUG.fullmatch(key) or not pathway["steps"]:
            raise ValueError(f"Pathway needs a stable slug and at least one step: {key}")
        url = PurePosixPath(PATHWAY_PREFIX, key + ".html")
        title = pathway["title"]
        sections = []
        used_ids = set()
        guided = pathway.get("guided", False)
        for number, step in enumerate(pathway["steps"]):
            anchor = step["id"]
            if not SLUG.fullmatch(anchor) or anchor in used_ids or anchor == "main":
                raise ValueError(f"Invalid or duplicate pathway step ID: {key}/{anchor}")
            used_ids.add(anchor)
            groups = [(label, step[field]) for field, label in
                      (("excursions", "Optional excursions"), ("branches", "Alternative practice"))
                      if step.get(field)] + step.get("links", [])
            for reference in [step["resource"], *(ref for _, refs in groups for ref in refs)]:
                destination, _ = self.resource(reference)
                if (url, anchor, title) not in self.returns[destination.url]:
                    self.returns[destination.url].append((url, anchor, title))
            if guided:
                self.stops[self.resource(step["resource"])[0].url].append((key, url, number))
            link = self.resource_link(step["resource"])
            optional = "".join(
                f'<div class="pathway-option"><strong>{escape(label)}</strong>'
                + link_list(self.resource_link(ref) for ref in refs) + '</div>'
                for label, refs in groups
            )
            notes = "".join(
                f'<div><dt>{escape(label)}</dt><dd>{self.markdown.renderInline(text)}</dd></div>'
                for label, text in step.get("notes", [])
            )
            if step.get("stage"):
                sections.append(("</ol>" if number else "") + f'<h3 class="pathway-stage">{escape(step["stage"])}</h3>'
                                f'<ol class="pathway-steps" start="{number + 1}">')
            elif not number:
                sections.append('<ol class="pathway-steps">')
            heading = "h4" if any("stage" in item for item in pathway["steps"]) else "h3"
            sections.append(
                f'<li id="{anchor}" data-pathway-step><{heading}>{link}</{heading}>'
                f'<p>{escape(step["prompt"])}</p>'
                + (f'<dl class="pathway-notes">{notes}</dl>' if notes else "") + f'{optional}</li>'
            )
        prerequisites = pathway.get("prerequisites")
        intro = f'<h2>Suggested preparation</h2><p>{escape(prerequisites)}</p>' if prerequisites else ""
        opening = self.markdown.render(pathway.get("opening", ""))
        progress = f' data-progress="{key}"' if guided else ""
        body = f"""
        <div class="prose" data-pathway="{escape(title)}"{progress}>
          <p class="backlink"><a href="index.html">← Learning Pathways</a></p>
          {opening}{intro}
          <h2>Pathway steps</h2>{"".join(sections)}</ol>
        </div>
        """
        return page_factory(url, title, pathway["objective"], body)

    def stop_navigation(self, page):
        """Lead a reader of a guided pathway to the neighboring stops."""
        output = ""
        for key, url, number in self.stops.get(page.url, []):
            pathway = self.pathways[key]
            steps = pathway["steps"]
            links = f'<div><span>Stop {number + 1} of {len(steps)}</span><a href="{{{{root}}}}{url}#{steps[number]["id"]}">{escape(pathway["title"])}</a></div>'
            for label, other in (("Previous stop", number - 1), ("Next stop", number + 1)):
                if 0 <= other < len(steps):
                    link = f'<div><span>{label}</span>{self.resource_link(steps[other]["resource"])}</div>'
                    links = link + links if other < number else links + link
            output += (f'<nav class="book-nav prose" data-progress-stop="{key}" data-stop="{steps[number]["id"]}" '
                       f'aria-label="{escape(pathway["title"])}">{links}</nav>')
        return output

    def context(self, page):
        resources = [
            key for key, item in self.resources.items()
            if item["page"] == str(page.url)
            and not (item["kind"] == "reference" and "anchor" in item)
        ]
        groups = []
        for key in resources:
            related = [
                f'<strong>{escape(label)}</strong> · {self.resource_link(other)}'
                + (f'<p>{escape(description)}</p>' if description else "")
                for other, label, description in self.related[key]
            ]
            if related:
                heading = f"<h3>{self.resource_link(key)}</h3>" if "anchor" in self.resources[key] else ""
                groups.append(heading + link_list(related))
        returns = [
            f'<a href="{{{{root}}}}{escape(url.as_posix())}#{escape(anchor)}">'
            f'{escape(title)}</a>'
            for url, anchor, title in self.returns[page.url]
        ]
        links = ""
        if groups:
            links += "<h2>Connected resources</h2>" + "".join(groups)
        if returns:
            links += "<h2>Return to a pathway step</h2>" + link_list(returns)
        return f'<section class="resource-context prose">{links}</section>' if links else ""

    def network(self):
        keys = self.browse["map"]
        buttons = []
        details = []
        for key in keys:
            page, _ = self.resource(key)
            title, description = self.summary(key, page)
            buttons.append(
                f'<button type="button" data-node="{escape(key)}" aria-pressed="false">'
                f'{escape(title)}</button>'
            )
            # An article speaks for all of its sections. Show one connection to each other article.
            others = {}
            for member in self.resources:
                if self.resource(member)[0] is not page:
                    continue
                for other, label, _ in self.related[member]:
                    target = self.resource(other)[0]
                    if self.kind(other) == "concept" and target is not page:
                        others.setdefault(target.url, (other, label))
            relations = [
                f'{self.resource_link(other)} <span class="network-relation">{escape(label)}</span>'
                for other, label in list(others.values())[:6]
            ]
            details.append(
                f'<div data-concept="{escape(key)}" hidden><h3>{escape(title)}</h3>'
                f'<p>{escape(description)}</p><p>{self.resource_link(key)}</p>{link_list(relations)}</div>'
            )
        nodes = {self.resource(key)[0].url: key for key in keys}
        edges = sorted({
            (nodes[start], nodes[end])
            for start, end in ((self.resource(item["from"])[0].url, self.resource(item["to"])[0].url)
                               for item in self.connections)
            if start in nodes and end in nodes and start != end
        })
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
        return {
            "network": self.network(),
            "pathways": f'<ul class="reading-list">{pathways}</ul>',
        }

    def experiments(self, body, page):
        """Expand a shared lab component at the exact point it is referenced."""
        def widget(match):
            key = match["id"]
            lab, lab_anchor = self.resource(key)
            theory, anchor = self.resource(self.resources[key]["theory"])
            if self.kind(key) != "experiment" or self.kind(self.resources[key]["theory"].partition("#")[0]) != "concept" or not anchor:
                raise ValueError(f"Expected an experiment with a concept section: {key}")
            title = escape(self.summary(key, lab)[0])
            standalone = page.url == lab.url
            target = lab.url.as_posix() + (f"#{lab_anchor}" if lab_anchor else "")
            related = ("<a href=\"{{root}}" + escape(target) + "\">Open in the Virtual Laboratory</a>"
                       if not standalone else
                       "<a href=\"{{root}}" + escape(theory.url.as_posix()) + "#" + escape(anchor) +
                       "\">Read the theoretical development</a>")
            heading = f"<h2>{title}</h2>" if standalone and lab_anchor else "" if standalone else f"<h3>{title}</h3>"
            identifier = f' id="{escape(lab_anchor)}"' if standalone and lab_anchor else ""
            return f"""
            <section{identifier} class="statistical-experiment" data-statistical-experiment="{key}" aria-label="{title}">
              {heading}
              <p class="experiment-link">{related}</p>
              <div class="experiment-interactive" hidden></div>
              <p class="experiment-fallback">Enable JavaScript to explore this experiment. The theory page gives the equations and worked values.</p>
            </section>
            """

        return re.sub(r"(?:<p>)?\{\{experiment:(?P<id>[a-z0-9-]+)\}\}(?:</p>)?",
                      widget, body)


def search_results(pages, bodies, knowledge):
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
    for key, item in sorted(knowledge.resources.items(), key=lambda entry: entry[1].get("title", "")):
        if "anchor" in item:
            page, _ = knowledge.resource(key)
            title, description = knowledge.summary(key, page)
            text = escape(f"{title} {description} {item.get('search', '')}")
            entries.append(f'<li data-search="{text}">{knowledge.resource_link(key)}'
                           f'<p>{escape(description)}</p></li>')
    return "".join(entries)
