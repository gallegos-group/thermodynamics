"""Generate the historical resource pages and their connections."""
import json
from collections import defaultdict
from html import escape
from pathlib import PurePosixPath
from urllib.parse import urlsplit

from knowledge import SLUG


LIBRARY = "references/index.html"
PERSON_DIR = "people"
CATEGORIES = {
    "classical": "Classical thermodynamics",
    "energy": "Energy conservation",
    "engines": "Heat engines and refrigeration",
    "statistics": "Statistical mechanics",
    "molecular": "Molecular theory",
    "entropy": "Entropy and irreversibility",
    "chemical": "Chemical thermodynamics",
    "quantum": "Quantum foundations",
    "low-temperature": "Low-temperature thermodynamics",
    "information": "Information and statistical inference",
}
REFERENCE_TYPES = {
    "textbook": "Textbooks",
    "original": "Original publications",
    "history": "Historical studies",
    "research": "Research articles",
    "mathematics": "Mathematical references",
    "data": "Databases and data sources",
}


def registry(path):
    def unique_fields(pairs):
        result = {}
        for key, value in pairs:
            if key in result:
                raise ValueError(f"{path}: duplicate key {key}")
            result[key] = value
        return result

    return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique_fields)


def external(url, title):
    parsed = urlsplit(url)
    if parsed.scheme != "https" or not parsed.netloc:
        raise ValueError(f"Expected an HTTPS source URL: {url}")
    return f'<a href="{escape(url)}">{escape(title)}</a>'


def links(knowledge, keys):
    return " · ".join(knowledge.resource_link(key) for key in keys)


def milestone_id(key, event):
    return f'{key}-{event.get("id", event["year"])}'


def image_credit(image):
    return (f'{escape(image["attribution"])} · {escape(image["license"])} · '
            f'{external(image["source"], "Image source")}')


def portrait(person, caption=False):
    image = person.get("portrait")
    if not image:
        return '<span class="history-portrait portrait-fallback" aria-hidden="true">{}</span>'.format(
            escape("".join(part[0] for part in person["name"].split() if part[0].isupper()))
        )
    photo = (f'<img class="history-portrait" src="{{{{root}}}}{escape(image["path"])}" '
             f'alt="{escape(image["alt"])}" width="96" height="120" loading="lazy">')
    if not caption:
        return photo
    return f'<figure>{photo}<figcaption>{image_credit(image)}</figcaption></figure>'


def lifespan(person):
    """Give the years of a life; a null death year marks a living person."""
    return f'{person["birth"]}–{person["death"]}' if person["death"] else f'born {person["birth"]}'


class History:
    def __init__(self, root, page_factory, stories):
        content = root / "content"
        self.people = registry(content / "people.json")
        self.references = registry(content / "references.json")
        self.stories = registry(content / "stories.json")
        self.story_pages = {page.url.stem: page for page in stories}
        if self.stories.keys() != self.story_pages.keys():
            raise ValueError("Every history story needs a record in content/stories.json and a page in people/")
        future = {item["id"]: item["title"] for item in registry(content / "future-investigations.json")}
        self.pages = []
        for key, person in self.people.items():
            if (type(person["birth"]) is not int or type(person["death"]) not in (int, type(None))
                    or person["death"] and person["birth"] >= person["death"] or not person["sources"]
                    or not person["contributions"] or not person["categories"]
                    or set(person["categories"]) - CATEGORIES.keys()):
                raise ValueError(f"Invalid biographical metadata: {key}")
            for field in ("portrait", "historical_image"):
                image = person.get(field)
                if image:
                    path = PurePosixPath(image["path"])
                    if (not path.parts or path.parts[0] != "assets" or ".." in path.parts
                            or not (root / path).is_file()
                            or not all(image[name] for name in
                                       ("creator", "license", "alt", "source", "attribution"))):
                        raise ValueError(f"Invalid {field}: {key}")
            milestones = set()
            for event in person["contributions"]:
                milestone = milestone_id(key, event)
                if (type(event["year"]) is not int
                        or not SLUG.fullmatch(milestone) or milestone in milestones or not event["title"]
                        or not event["summary"] or (event.get("note") and not event["concepts"])):
                    raise ValueError(f"Invalid contribution: {milestone}")
                milestones.add(milestone)
            body = self.biography(person, future)
            self.pages.append(page_factory(PurePosixPath(PERSON_DIR, key + ".html"),
                                           person["name"], person["summary"], body))
        for key, ref in self.references.items():
            if (ref["type"] not in REFERENCE_TYPES or type(ref["year"]) is not int
                    or not all(ref[field] for field in ("authors", "title", "venue", "level", "summary"))):
                raise ValueError(f"Invalid bibliographic metadata: {key}")
            external(ref["url"], ref["title"])

    def biography(self, person, future):
        lines = [
            f'{lifespan(person)} · {person["discipline"]}',
            f'{person["region"]} · {person["affiliation"]}',
        ]
        if person.get("aliases"):
            lines.append("Also known as " + ", ".join(person["aliases"]) + ".")
        if person.get("portrait"):
            lines.append(portrait(person, caption=True))
        lines += ["## Scientific biography", *person["biography"], "## Major contributions"]
        for event in person["contributions"]:
            publications = ", ".join(
                f'[{self.references[ref]["title"]}](../{LIBRARY}#{ref})'
                for ref in event["references"]
            )
            lines += [f'### {event["period"]} · {event["title"]}', event["summary"]]
            if publications:
                lines.append(publications)
        if person.get("equation"):
            lines += ["## Representative equation", person["equation"]]
        image = person.get("historical_image")
        if image:
            lines += ["## Historical apparatus",
                      f'<figure><img src="{{{{root}}}}{escape(image["path"])}" '
                      f'alt="{escape(image["alt"])}" loading="lazy">'
                      f'<figcaption>{image_credit(image)}</figcaption></figure>']
        if person.get("future"):
            lines += ["## Future scientific connections",
                      "\n".join(f"- {future[key]}" for key in person["future"])]
        lines += ["## Historical sources", "\n".join(
            f'- {external(url, title)}' for title, url in person["sources"]
        )]
        if person.get("artifact"):
            title, url = person["artifact"]
            lines.append(external(url, title))
        return "\n\n".join(lines)

    def register(self, resources, pages):
        for key, page in zip(self.people, self.pages):
            if key in resources or page.url not in pages:
                raise ValueError(f"Conflicting biography resource: {key}")
            resources[key] = {"kind": "person", "page": str(page.url)}
        for key in self.stories:
            if key in resources:
                raise ValueError(f"Conflicting history story: {key}")
            resources[key] = {"kind": "story", "page": str(self.story_pages[key].url)}
        for key, ref in self.references.items():
            if key in resources:
                raise ValueError(f"Conflicting reference resource: {key}")
            resources[key] = {"kind": "reference", "page": LIBRARY, "anchor": key,
                              "title": ref["title"], "description": ref["summary"],
                              "search": f'{ref["authors"]} {ref["year"]} {ref["venue"]}'}

    def relationships(self, knowledge):
        edges = {}

        def add(source, target, kind, label, reverse, description=""):
            if source == target or knowledge.kind(target) != kind:
                raise ValueError(f"Invalid historical connection: {source} → {target}")
            edges.setdefault((source, target), (label, reverse, description))

        for key, person in self.people.items():
            for other, description in person.get("related", {}).items():
                if (other, key) in edges:
                    raise ValueError(f"Duplicate reciprocal person relationship: {key} → {other}")
                add(key, other, "person", "Related scientist", "Related scientist", description)
            for event in person["contributions"]:
                for target, label in event["concepts"].items():
                    add(key, target, "concept", label, "Historical contributor")
                for experiment in event.get("experiments", []):
                    add(key, experiment, "experiment", "Explore the principle", "Historical context")
                for ref in event["references"]:
                    add(key, ref, "reference", "Original work", "Author")
                    for target in event["concepts"]:
                        add(ref, target, "concept", "Scientific connection", "Historical literature")
        for key, ref in self.references.items():
            for target in ref.get("concepts", []):
                add(key, target, "concept", "Further reading on", "Further reading")
            for person in ref.get("people", []):
                add(key, person, "person", "Discusses the work of", "Historical scholarship")
        for key, story in self.stories.items():
            for target in story["people"]:
                add(key, target, "person", "In this story", "History story")
            for target in story["concepts"]:
                add(key, target, "concept", "The science behind it", "History story")
            for target in story.get("experiments", []):
                add(key, target, "experiment", "Try it", "History story")
            for target in story["references"]:
                add(key, target, "reference", "Source", "History story")
        for (source, target), (label, reverse, description) in edges.items():
            yield source, target, label, reverse, description

    def entries(self, knowledge):
        cards = []
        events = []
        alphabetized = sorted(self.people.items(), key=lambda pair: pair[1]["sort"].casefold())
        for order, (key, person) in enumerate(alphabetized):
            contributions = {}
            for event in person["contributions"]:
                for target, label in event["concepts"].items():
                    contributions.setdefault(target, label)
                if event.get("timeline"):
                    events.append((key, event))
            tags = " ".join(person["categories"])
            category_names = ", ".join(CATEGORIES[tag] for tag in person["categories"])
            attributes = "".join(
                f'<li>{knowledge.resource_link(target)}</li>' for target in contributions
            )
            aliases = escape(" ".join(person.get("aliases", [])))
            cards.append(
                f'<article class="card person-card" data-person data-order="{order}" '
                f'data-birth="{person["birth"]}" data-categories="{tags}" data-aliases="{aliases}">'
                + portrait(person)
                + f'<div><h2>{knowledge.resource_link(key)}</h2>'
                f'<p>{lifespan(person)} · {escape(person["discipline"])}</p>'
                f'<p>{escape(person["summary"])}</p><p class="person-categories">{escape(category_names)}</p>'
                f'<ul class="history-tags">{attributes}</ul></div></article>'
            )
        timeline = []
        for key, event in sorted(events, key=lambda item: item[1]["year"]):
            targets = [key, *event["references"], *event["concepts"]]
            timeline.append(
                f'<li id="{milestone_id(key, event)}">'
                f'<h3>{escape(event["period"])} · {escape(event["title"])}</h3>'
                f'<p>{escape(event["summary"])}</p><p>{links(knowledge, targets)}</p></li>'
            )
        library = defaultdict(list)
        for key, ref in sorted(self.references.items(), key=lambda item: item[1]["authors"].casefold()):
            edition = f' · {escape(ref["edition"])}' if ref.get("edition") else ""
            access = f' · {escape(ref["access"])}' if ref.get("access") else ""
            associated = links(knowledge, dict.fromkeys(target for target, _, _ in knowledge.related[key]))
            library[ref["type"]].append(
                f'<article class="reference-record" id="{key}"><h3>{escape(ref["title"])}</h3>'
                f'<p>{escape(ref["authors"])} ({ref["year"]}). {escape(ref["venue"])}{edition}.</p>'
                f'<p>{escape(ref["summary"])}</p><p>{escape(ref["level"])}{access} · '
                f'{external(ref["url"], "Publication record")}</p>'
                + (f'<p>{associated}</p>' if associated else "") + '</article>'
            )
        groups = "".join(
            f'<section><h2 id="reference-{key}">{title}</h2>{"".join(library[key])}</section>'
            for key, title in REFERENCE_TYPES.items() if library[key]
        )
        library_nav = "".join(
            f'<li><a href="#reference-{key}">{title}</a></li>'
            for key, title in REFERENCE_TYPES.items() if library[key]
        )
        options = "".join(f'<option value="{key}">{value}</option>' for key, value in CATEGORIES.items())
        stories = "".join(
            f'<article class="card"><h3>{knowledge.resource_link(key)}</h3>'
            f'<p>{escape(self.story_pages[key].description)}</p>'
            f'<p class="person-categories">With {links(knowledge, story["people"])}</p></article>'
            for key, story in self.stories.items()
        )
        return {"history_stories": stories,
                "people_cards": "".join(cards), "people_categories": options,
                "historical_timeline": "".join(timeline), "reference_library": groups,
                "reference_categories": library_nav}

    def notes(self, page, knowledge):
        notes = []
        for key, person in self.people.items():
            for event in person["contributions"]:
                if not event.get("note"):
                    continue
                target = next(iter(event["concepts"]))
                if knowledge.resource(target)[0].url != page.url:
                    continue
                related = links(knowledge, [key, target, *event["references"]])
                if event.get("timeline"):
                    href = f'{{{{root}}}}people/index.html#{milestone_id(key, event)}'
                    related += f' · <a href="{href}">Timeline entry</a>'
                notes.append(
                    f'<details class="historical-note"><summary>{escape(event["title"])}</summary>'
                    f'<p>{escape(event["summary"])}</p><p>{related}</p></details>'
                )
        return ('<section class="prose history-notes"><h2>Historical context</h2>'
                + "".join(notes) + "</section>") if notes else ""
