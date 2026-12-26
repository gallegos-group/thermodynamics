"""Validate and render structured Markdown for independent learning."""
import json
import math
import re
from dataclasses import dataclass
from html import escape
from pathlib import PurePosixPath

from knowledge import SLUG, link_list, page_link


FORMATS = {
    "problem": ("problems", "Independent problem"),
    "example": ("workbooks", "Worked example"),
    "workbook": ("workbooks", "Guided workbook"),
    "investigation": ("workbooks", "Computational investigation"),
}
LEVELS = ("foundational", "intermediate", "advanced")
AUDIENCES = ("undergraduate", "graduate", "shared")


NOTEBOOK = re.compile(r"(?:<p>)?\{\{notebook:(?P<id>[a-z0-9-]+)\|(?P<label>[^{}|]+)\}\}(?:</p>)?")
NOTEBOOK_PAGES = "{{notebook-pages}}"
MARKERS = re.compile(r"\{\{(?:notebook|experiment)[^{}]*\}\}")


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Duplicate field: {key}")
        result[key] = value
    return result


def fields(data, required, optional=()):
    if not isinstance(data, dict):
        raise ValueError("Expected an object")
    missing = set(required) - data.keys()
    unknown = data.keys() - set(required) - set(optional)
    if missing or unknown:
        raise ValueError(f"Missing fields {sorted(missing)}; unknown fields {sorted(unknown)}")


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def slug(value):
    return isinstance(value, str) and SLUG.fullmatch(value) and value != "main"


def text_list(value, name, *, required=False):
    if not isinstance(value, list) or (required and not value) or not all(map(nonempty, value)):
        raise ValueError(f"{name} must be a list of nonempty strings")


def validate_checks(checks, parts):
    if not isinstance(checks, dict) or not checks.keys() <= parts:
        raise ValueError("Checks must be keyed by existing part IDs")
    used = set(parts) | {"main"}
    for group in checks.values():
        if not isinstance(group, list) or not group:
            raise ValueError("Each check group must be a nonempty list")
        for check in group:
            fields(check, ("id", "label", "target", "abs_tol", "rel_tol", "feedback"))
            key = check["id"]
            if not slug(key) or key in used or f"{key}-status" in used:
                raise ValueError(f"Invalid or duplicate check ID: {key}")
            used.update((key, f"{key}-status"))
            if not all(nonempty(check[name]) for name in ("label", "feedback")):
                raise ValueError(f"{key}: label and feedback are required")
            for name in ("target", "abs_tol", "rel_tol"):
                value = check[name]
                if (type(value) not in (int, float) or not math.isfinite(value)
                        or (name != "target" and value < 0)):
                    raise ValueError(f"{key}: invalid {name}")


@dataclass(frozen=True)
class Part:
    id: str
    title: str
    prompt: str
    hints: tuple
    solution: str
    reveal: str = "Show the solution"


def parse_parts(markdown, body):
    """Use Markdown's top-level headings so examples in code fences stay literal."""
    tokens = markdown.parse(body)
    boundaries = [(token.map, token.tag, tokens[i + 1].content)
                  for i, token in enumerate(tokens)
                  if token.type == "heading_open" and token.level == 0 and token.tag in {"h2", "h3"}]
    lines = body.splitlines(keepends=True)
    intro = "".join(lines[:boundaries[0][0][0]]) if boundaries else body
    parts = []
    used = set()
    for i, ((_, end), tag, heading) in enumerate(boundaries):
        stop = boundaries[i + 1][0][0] if i + 1 < len(boundaries) else len(lines)
        content = "".join(lines[end:stop]).strip()
        if not content:
            raise ValueError(f"Missing content after heading: {heading}")
        if tag == "h2":
            if parts and not parts[-1]["solution"]:
                raise ValueError(f"Missing solution for {parts[-1]['id']}")
            label, _, title = heading.partition("] ")
            key = label[1:]
            if not label.startswith("[") or not slug(key) or key in used or not nonempty(title):
                raise ValueError(f"Expected a unique part heading '## [id] Title': {heading}")
            used.add(key)
            parts.append(dict(id=key, title=title, prompt=content, hints=[], solution=""))
        elif not parts or parts[-1]["solution"]:
            raise ValueError(f"Unexpected disclosure heading: {heading}")
        elif heading == "Solution" or (heading.startswith("Solution: ") and nonempty(heading[10:])):
            parts[-1]["solution"] = content
            if heading != "Solution":
                parts[-1]["reveal"] = heading[10:]
        elif heading.startswith("Hint: ") and nonempty(heading[6:]):
            parts[-1]["hints"].append((heading[6:], content))
        else:
            raise ValueError(f"Expected '### Hint: …' or '### Solution': {heading}")
    if not parts or not parts[-1]["solution"]:
        raise ValueError("At least one part with a prompt and solution is required")
    return intro, [Part(**{**part, "hints": tuple(part["hints"])}) for part in parts]


@dataclass
class Learning:
    source: object
    id: str
    meta: dict
    intro: str
    parts: list

    @property
    def section(self):
        return FORMATS[self.meta["format"]][0]

    @property
    def url(self):
        return PurePosixPath(self.section, self.meta.get("slug", self.id) + ".html")

    @property
    def classification(self):
        return " · ".join((FORMATS[self.meta["format"]][1], self.meta["topic"],
                           self.meta["level"].capitalize(), self.meta["audience"].capitalize()))

    def page(self, factory):
        return factory(self.url, self.meta["title"], self.meta["description"], "")

    def search_body(self, markdown):
        return (escape(self.classification + " " + " ".join(self.meta["objectives"]))
                + markdown.render(self.intro + "\n\n" + MARKERS.sub("", "\n\n".join(part.prompt for part in self.parts))))


def read_learning(source, markdown):
    try:
        opening, _, rest = source.read_text(encoding="utf-8").partition("\n")
        raw, divider, body = rest.partition("\n---\n")
        if opening != "---" or not divider:
            raise ValueError("Expected a JSON header between --- lines")
        meta = json.loads(raw, object_pairs_hook=unique_object)
        fields(meta, ("title", "description", "format", "level", "audience", "topic",
                      "objectives", "prerequisites", "concepts"), ("slug", "labs", "checks"))
        for name in ("title", "description", "topic"):
            if not nonempty(meta[name]):
                raise ValueError(f"{name} must be nonempty text")
        for name, choices in (("format", FORMATS), ("level", LEVELS), ("audience", AUDIENCES)):
            if not isinstance(meta[name], str) or meta[name] not in choices:
                raise ValueError(f"Invalid {name}: {meta[name]}")
        if not slug(source.stem) or not slug(meta.get("slug", source.stem)):
            raise ValueError("Expected a stable resource ID and URL slug")
        for name in ("objectives", "prerequisites", "concepts", "labs"):
            text_list(meta.get(name, []), name, required=name in {"objectives", "concepts"}
                      or (name == "labs" and meta["format"] == "investigation"))
        for name in ("concepts", "labs"):
            refs = meta.get(name, [])
            if not all(map(slug, refs)) or len(set(refs)) != len(refs):
                raise ValueError(f"{name} must contain distinct resource IDs")
        intro, parts = parse_parts(markdown, body)
        validate_checks(meta.get("checks", {}), {part.id for part in parts})
        return Learning(source, source.stem, meta, intro, parts)
    except (ValueError, OverflowError) as error:
        raise ValueError(f"{source}: {error}") from error


def register_learning(collection, resources, associations):
    for item in collection:
        if item.id in resources:
            raise ValueError(f"{item.source}: duplicate resource ID {item.id}")
        kind = "problem" if item.section == "problems" else (
            "example" if item.meta["format"] == "example" else "workbook")
        for field, expected in (("concepts", "concept"), ("labs", "experiment")):
            for ref in item.meta.get(field, []):
                if resources.get(ref, {}).get("kind") != expected:
                    raise ValueError(f"{item.source}: expected {expected} resource for {ref}")
        resources[item.id] = {"kind": kind, "page": item.url.as_posix()}
        for concept in item.meta["concepts"]:
            associations.setdefault(concept, []).append(item.id)


def catalog(collection, pages, section, part_of):
    """List the activities of a section under the part of the book that they belong to."""
    groups = {}
    for item in sorted(collection, key=lambda resource: (*part_of(resource), resource.meta["title"])):
        if item.section == section:
            _, title = part_of(item)
            groups.setdefault(title, []).append(
                page_link(pages[item.url]) + f'<p>{escape(item.classification)}</p>'
                f'<p>{escape(item.meta["description"])}</p>')
    return "".join(f"<h3>{escape(title)}</h3>{link_list(entries)}" for title, entries in groups.items())


def check_form(check):
    key = check["id"]
    return (
        f'<form data-numerical-check data-target="{check["target"]}" data-abs-tol="{check["abs_tol"]}" '
        f'data-rel-tol="{check["rel_tol"]}" data-feedback="{escape(check["feedback"])}" hidden>'
        f'<label for="{key}">{escape(check["label"])}</label><div class="form-row">'
        f'<input id="{key}" type="text" autocomplete="off" spellcheck="false">'
        '<button type="submit" class="btn primary">Check answer</button></div>'
        f'<p id="{key}-status" role="status"></p></form>'
    )


def notebook(body):
    """Turn the notebook markers of an activity into fields that the browser remembers."""
    body = NOTEBOOK.sub(lambda match: (
        f'<div class="notebook" data-notebook><label for="note-{match["id"]}">{match["label"]}</label>'
        f'<textarea id="note-{match["id"]}" disabled></textarea><p>Write this in a notebook of your own.</p></div>'), body)
    body = re.sub(rf"(?:<p>)?{re.escape(NOTEBOOK_PAGES)}(?:</p>)?", (
        '<div class="notebook-pages" data-notebook-pages><div></div>'
        '<p><button type="button" class="btn primary" hidden>Save my notebook as a file</button></p></div>'), body)
    if "data-notebook" in body:
        body += '<script defer src="{{root}}assets/js/notebook.js"></script>'
    return body


def learning_body(item, markdown, knowledge, tour=None):
    meta = item.meta
    label = "Problem Library" if item.section == "problems" else "Workbooks"
    body = [
        '<article class="prose workbook">',
        f'<p class="backlink"><a href="index.html">← {label}</a></p>',
        tour.position(item) if tour else "",
        f'<p>{escape(item.classification)}</p>',
        '<h2>Learning objectives</h2>',
        link_list(map(escape, meta["objectives"])),
    ]
    if meta["prerequisites"]:
        body += ['<h2>Suggested preparation</h2>', link_list(map(escape, meta["prerequisites"]))]
    labs = meta.get("labs", [])
    if labs:
        body += ['<h2>Related laboratory</h2>', link_list(map(knowledge.resource_link, labs))]
    body.append(markdown.render(item.intro))
    any_checks = False
    for part in item.parts:
        body.append(f'<section aria-labelledby="{part.id}"><h2 id="{part.id}">{escape(part.title)}</h2>')
        body.append(markdown.render(part.prompt))
        for title, hint in part.hints:
            body.append(f'<details><summary>{escape(title)}</summary>{markdown.render(hint)}</details>')
        checks = meta.get("checks", {}).get(part.id, [])
        any_checks |= bool(checks)
        body.extend(map(check_form, checks))
        solution = markdown.render(part.solution)
        if meta["format"] == "example":
            body.append(f'<h3>Worked reasoning</h3>{solution}')
        else:
            body.append(f'<details><summary>{escape(part.reveal)}</summary>{solution}</details>')
        body.append('</section>')
        if tour and part is item.parts[0]:
            body.append(tour.invitation(item))
    if any_checks:
        body.append('<p>Numerical checks are for self-study. Compare your reasoning with the solution.</p>')
        body.append('<script type="module" src="{{root}}assets/js/workbook.js"></script>')
    if tour:
        body.append(tour.navigation(item, knowledge.resource_link))
    return notebook("".join(body)) + "</article>"
