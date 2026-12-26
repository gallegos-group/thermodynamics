"""Build the educational website into _site using a shared HTML layout."""
import html
import posixpath
import re
import shutil
from dataclasses import dataclass
from pathlib import Path, PurePosixPath
from string import Template
from tempfile import TemporaryDirectory

from markdown_it import MarkdownIt
from mdit_py_plugins.dollarmath import dollarmath_plugin

from book import Book
from course import Course
from knowledge import Knowledge, search_form, search_results
from history import History
from learning import catalog, learning_body, read_learning, register_learning
from selfcheck import ROUNDS, read_topics, self_check
from tour import Tour

BUILD = Path(__file__).resolve().parent
ROOT = BUILD.parent
OUTPUT = ROOT / "_site"
NAVIGATION = {
    "": "Explore",
    "textbook": "Textbook",
    "pathways": "Learning Pathways",
    "workbooks": "Workbooks",
    "lab": "Virtual Laboratory",
    "people": "People",
    "references": "References",
    "search": "Search",
}
PARENT_SECTIONS = {
    "concepts": "textbook",
    "lectures": "textbook",
    "courses": "pathways",
    "problems": "workbooks",
}
MATH_SCRIPTS = """
  <script defer src="{root}assets/js/math.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/mathjax@4.1.0/tex-chtml.js"></script>
"""


def render_math(tex, options):
    delimiter = "$$" if options["display_mode"] else "$"
    return f"{delimiter}{html.escape(tex)}{delimiter}"


MARKDOWN = MarkdownIt("commonmark").enable("table").use(
    dollarmath_plugin, allow_labels=False, allow_space=False, renderer=render_math
)


@dataclass(frozen=True)
class Page:
    url: PurePosixPath
    title: str
    description: str
    body: str

    @property
    def section(self):
        return self.url.parts[0] if len(self.url.parts) > 1 else ""


def read_page(source, directory):
    """Read a short metadata comment followed by Markdown or an HTML fragment."""
    content = source.read_text(encoding="utf-8")
    match = re.match(r"<!--\s*([^|\n]+?)\s*\|\s*([^\n]+?)\s*-->\s*", content)
    if not match:
        raise ValueError(f"{source}: expected <!-- Title | Description -->")
    title, description = (field.strip() for field in match.groups())
    return Page(
        PurePosixPath(source.relative_to(directory).with_suffix(".html").as_posix()),
        title, description, content[match.end():],
    )


def card(href, title, description):
    return (f'<article class="card"><h2><a href="{html.escape(href)}">'
            f'{html.escape(title)}</a></h2><p>{html.escape(description)}</p></article>')


def article_body(page, opening="", closing="", polish=lambda text: text):
    tokens = MARKDOWN.parse(page.body)
    sections = {}
    for index, token in enumerate(tokens):
        if token.type != "heading_open":
            continue
        if token.tag not in ("h2", "h3"):
            raise ValueError(f"{page.url}: use ## and ### for article headings")
        inline = tokens[index + 1]
        label = "".join(
            child.content if child.type != "softbreak" else " "
            for child in inline.children or []
            if child.type in {"text", "code_inline", "math_inline", "image", "softbreak"}
        ).strip()
        # "## New title {#published-anchor}" keeps a published anchor when a heading is reworded.
        kept = re.search(r"\s*\{#([\w-]+)\}$", label)
        if kept:
            label = label[:kept.start()]
            last = [child for child in inline.children if child.type == "text"][-1]
            last.content = re.sub(r"\s*\{#[\w-]+\}$", "", last.content)
        base = kept[1] if kept else re.sub(r"[^\w]+", "-", label.lower()).strip("-") or "section"
        anchor = base
        suffix = 2
        while anchor in sections or anchor == "main":
            anchor = f"{base}-{suffix}"
            suffix += 1
        token.attrSet("id", anchor)
        # Old section numbers stay in the source because published anchors contain them.
        numbered = re.match(r"\d+\. ", label)
        if numbered:
            first = next(child for child in inline.children if child.type == "text")
            first.content = first.content[numbered.end():]
            label = label[numbered.end():]
        sections[anchor] = (label, token.tag)

    toc = "".join(
        f'<li class="{level}"><a href="#{html.escape(anchor)}">{html.escape(label)}</a></li>'
        for anchor, (label, level) in sections.items()
    )
    article = polish(MARKDOWN.renderer.render(tokens, MARKDOWN.options, {}))
    contents = (f'<nav class="toc" aria-label="On this page">'
                f'<strong>On this page</strong><ul>{toc}</ul></nav>') if toc else ""
    return f'<div class="docs">{contents}<article class="prose">{opening}{article}{closing}</article></div>'


def lecture_navigation(page, lectures):
    index = lectures.index(page)
    neighbors = "".join(
        f'<a rel="{direction}" href="{html.escape(other.url.name)}">'
        f'{caption} · {html.escape(other.title)}</a>'
        for direction, caption, other in (
            [("prev", "Previous lecture", lectures[index - 1])] if index else []
        ) + (
            [("next", "Next lecture", lectures[index + 1])] if index + 1 < len(lectures) else []
        )
    )
    return (f'<nav class="lecture-nav" aria-label="Lecture navigation">'
            f'<a href="index.html">All lectures</a>{neighbors}</nav>')


def render(page, body, has_math, layout, book):
    root = "../" * (len(page.url.parts) - 1)
    is_home = page.section == ""
    active_section = PARENT_SECTIONS.get(page.section, page.section)
    navigation = []
    for section, label in NAVIGATION.items():
        target = PurePosixPath(section, "index.html")
        href = posixpath.relpath(target, page.url.parent)
        current = ""
        if section == active_section:
            current = ' aria-current="page"' if target == page.url else ' aria-current="location"'
        navigation.append(f'<li><a href="{href}"{current}>{label}</a></li>')

    scripts = f'<script defer src="{root}assets/js/pathway.js"></script>'
    if has_math:
        scripts += MATH_SCRIPTS.format(root=root)
    if "data-statistical-experiment=" in body:
        scripts += f'<script type="module" src="{root}assets/js/statistical/main.js"></script>'
    section_title = NAVIGATION.get(page.section, page.section.replace("-", " ").title())
    if is_home:
        section_title = "An open thermodynamics resource"
    elif page.section == "concepts":
        section_title = book.eyebrow(page)
    elif page.section == "lectures":
        section_title = "Textbook · Lecture Library"

    return layout.substitute(
        root=root, title=html.escape(page.title), description=html.escape(page.description),
        section=html.escape(section_title),
        navigation="".join(navigation), header_class="hero" if is_home else "pagehead",
        scripts=scripts,
        body=body.replace("{{root}}", root),
    )


def make_bodies(pages, lectures, articles, knowledge, history, learning, book, course):
    tour = Tour(ROOT / "content", knowledge.pathways)
    values = knowledge.entries()
    values["book"] = book.contents(lambda key: knowledge.pathways[key]["title"])
    values["laboratory"] = book.laboratory(knowledge)
    values.update(history.entries(knowledge))
    values["search_form"] = search_form()
    values["course_weeks"] = course.overview()
    topics = read_topics(ROOT / "content")
    for name in ROUNDS:
        values[f"self_check_{name}"] = self_check(topics, name, knowledge, MARKDOWN)
    values["lectures"] = "".join(card(item.url.name, item.title, item.description) for item in lectures)
    for section in ("problems", "workbooks"):
        values[f"{section}_catalog"] = catalog(
            learning.values(), knowledge.pages, section, lambda item: book.part_of_activity(item, knowledge))
    bodies = {}
    for page in pages:
        body = page.body
        if page.url in learning:
            body = book.came_from(page) + learning_body(learning[page.url], MARKDOWN, knowledge, tour)
        elif page.url in articles:
            backlink = ('<a href="index.html">← People of Thermodynamics</a>' if page.section == "people" else
                        '<a href="index.html">← Lecture Library</a>' if page in lectures else
                        '<a href="{{root}}textbook/index.html">← Textbook</a>')
            extras = {"closing": book.closing(page), "polish": book.introduce} if page.section == "concepts" else {}
            body = f'<p class="backlink">{backlink}</p>' + article_body(page, book.came_from(page), **extras)
        else:
            for key, value in values.items():
                body = body.replace("{{" + key + "}}", value)
        bodies[page.url] = knowledge.experiments(body, page) + history.notes(page, knowledge)
    search = PurePosixPath("search/index.html")
    # Leave the reasoning of the self-check out of the search index.
    self_checks = {PurePosixPath(f"workbooks/{name}.html"): " ".join(topic["title"] for topic in topics)
                   for name in ("ready-for-thermodynamics", "ready-for-thermodynamics-again")}
    search_bodies = {**bodies, **self_checks, **{url: item.search_body(MARKDOWN) for url, item in learning.items()}}
    bodies[search] = bodies[search].replace("{{search_results}}", search_results(pages, search_bodies, knowledge))
    return bodies


def main():
    pages_dir = ROOT / "pages"
    pages = [read_page(path, pages_dir) for path in sorted(pages_dir.rglob("*.html"))]
    lectures = [
        read_page(path, ROOT) for path in sorted((ROOT / "lectures").glob("*.md"))
        if path.name != "AGENTS.md"
    ]
    concepts = [
        read_page(path, ROOT) for path in sorted((ROOT / "concepts").glob("*.md"))
        if path.name != "AGENTS.md"
    ]
    stories = [
        read_page(path, ROOT) for path in sorted((ROOT / "people").glob("*.md"))
        if path.name != "AGENTS.md"
    ]
    history = History(ROOT, Page, stories)
    pages.extend(lectures + concepts + stories + history.pages)
    articles = {page.url for page in lectures + concepts + stories + history.pages}
    collection = [read_learning(path, MARKDOWN)
                  for path in sorted((ROOT / "content" / "learning").glob("*.md"))
                  if path.name != "AGENTS.md"]
    learning = {item.url: item for item in collection}
    pages.extend(item.page(Page) for item in collection)
    registry = {page.url: page for page in pages}
    if len(registry) != len(pages):
        raise ValueError("Multiple sources render to the same page")
    knowledge = Knowledge(
        ROOT / "content", registry, Page, history,
        register=lambda resources, associations: register_learning(collection, resources, associations),
        markdown=MARKDOWN,
    )
    if any(page.url in registry for page in knowledge.pathway_pages):
        raise ValueError("A generated pathway conflicts with an existing page")
    pages.extend(knowledge.pathway_pages)
    course = Course(ROOT / "content" / "courses" / "chme-303.json", "CHME 303", knowledge, MARKDOWN, Page)
    pages.extend(course.pages)
    book = Book(ROOT, registry, {
        key: [knowledge.resource(step["resource"])[0].url for step in pathway["steps"]]
        for key, pathway in knowledge.pathways.items()
    })
    bodies = make_bodies(pages, lectures, articles, knowledge, history, learning, book, course)
    for url, fragment in knowledge.fragments:
        if f'id="{html.escape(fragment)}"' not in bodies[url]:
            raise ValueError(f"Unknown fragment for resource: {url}#{fragment}")
    if OUTPUT.exists() and (OUTPUT.is_symlink() or not (OUTPUT / ".nojekyll").is_file()):
        raise ValueError(f"{OUTPUT} is reserved for generated site output")

    layout = Template((BUILD / "layout.html").read_text(encoding="utf-8"))
    with TemporaryDirectory(prefix="_build-", dir=ROOT) as staging:
        destination = Path(staging) / "_site"
        for name in ("assets", "downloads"):
            shutil.copytree(ROOT / name, destination / name)
        for page in pages:
            path = destination / page.url
            path.parent.mkdir(parents=True, exist_ok=True)
            body = bodies[page.url] + knowledge.context(page)
            if page in lectures:
                body += lecture_navigation(page, lectures)
            path.write_text(render(page, body, page.url in articles or page.url in learning or 'class="math' in body, layout, book),
                            encoding="utf-8", newline="\n")
        (destination / ".nojekyll").touch()
        if OUTPUT.exists():
            shutil.rmtree(OUTPUT)
        shutil.copytree(destination, OUTPUT)
    print(f"Built {len(pages)} pages in {OUTPUT}")


if __name__ == "__main__":
    main()
