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

BUILD = Path(__file__).resolve().parent
ROOT = BUILD.parent
OUTPUT = ROOT / "_site"
NAVIGATION = {
    "": "Home",
    "courses": "Courses",
    "lectures": "Lecture Library",
    "lab": "Computational Laboratory",
    "problems": "Problem Library",
    "references": "References",
    "about": "About",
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


def lecture_body(lecture, lectures):
    tokens = MARKDOWN.parse(lecture.body)
    sections = {}
    for index, token in enumerate(tokens):
        if token.type != "heading_open":
            continue
        if token.tag not in ("h2", "h3"):
            raise ValueError(f"{lecture.url}: use ## and ### for lecture headings")
        inline = tokens[index + 1]
        label = "".join(
            child.content if child.type != "softbreak" else " "
            for child in inline.children or []
            if child.type in {"text", "code_inline", "math_inline", "image", "softbreak"}
        ).strip()
        base = re.sub(r"[^\w]+", "-", label.lower()).strip("-") or "section"
        anchor = base
        suffix = 2
        while anchor in sections or anchor == "main":
            anchor = f"{base}-{suffix}"
            suffix += 1
        token.attrSet("id", anchor)
        sections[anchor] = (label, token.tag)

    toc = "".join(
        f'<li class="{level}"><a href="#{html.escape(anchor)}">{html.escape(label)}</a></li>'
        for anchor, (label, level) in sections.items()
    )
    index = lectures.index(lecture)
    neighbors = "".join(
        f'<a rel="{direction}" href="{html.escape(other.url.name)}">'
        f'{caption} · {html.escape(other.title)}</a>'
        for direction, caption, other in (
            [("prev", "Previous lecture", lectures[index - 1])] if index else []
        ) + (
            [("next", "Next lecture", lectures[index + 1])] if index + 1 < len(lectures) else []
        )
    )
    article = MARKDOWN.renderer.render(tokens, MARKDOWN.options, {})
    return f"""
    <p class="backlink"><a href="index.html">← Lecture Library</a></p>
    <div class="docs">
      <nav class="toc" aria-label="On this page">
        <strong>On this page</strong><ul>{toc}</ul>
      </nav>
      <article class="prose">{article}</article>
    </div>
    <nav class="lecture-nav" aria-label="Lecture navigation">
      <a href="index.html">All lectures</a>{neighbors}
    </nav>
    """


def render(page, lectures, layout):
    root = "../" * (len(page.url.parts) - 1)
    is_lecture = page in lectures
    body = lecture_body(page, lectures) if is_lecture else page.body
    if page.url == PurePosixPath("lectures/index.html"):
        cards = "".join(card(lecture.url.name, lecture.title, lecture.description)
                        for lecture in lectures)
        body = body.replace("{{lectures}}", cards)

    is_home = page.section == ""
    actions = ""
    if is_home:
        actions = ('<div class="btns"><a class="btn primary" href="courses/index.html">Explore courses</a>'
                   '<a class="btn ghost" href="lectures/index.html">Browse lectures</a></div>')

    navigation = []
    for section, label in NAVIGATION.items():
        target = PurePosixPath(section, "index.html")
        href = posixpath.relpath(target, page.url.parent)
        current = ""
        if section == page.section:
            current = ' aria-current="page"' if target == page.url else ' aria-current="location"'
        navigation.append(f'<li><a href="{href}"{current}>{label}</a></li>')

    return layout.substitute(
        root=root, title=html.escape(page.title), description=html.escape(page.description),
        section=html.escape(NAVIGATION[page.section] if not is_home else
                            "Chemical & Materials Engineering"),
        navigation="".join(navigation), header_class="hero" if is_home else "pagehead",
        actions=actions, scripts=MATH_SCRIPTS.format(root=root) if is_lecture else "",
        body=body.replace("{{root}}", root),
    )


def main():
    pages_dir = ROOT / "pages"
    pages = [read_page(path, pages_dir) for path in sorted(pages_dir.rglob("*.html"))]
    lecture_sources = ROOT / "lectures"
    lectures = [
        read_page(path, ROOT)
        for path in sorted(lecture_sources.glob("*.md"))
    ]
    urls = [page.url for page in pages + lectures]
    if len(urls) != len(set(urls)):
        raise ValueError("Multiple sources render to the same page")
    if OUTPUT.exists() and (OUTPUT.is_symlink() or not (OUTPUT / ".nojekyll").is_file()):
        raise ValueError(f"{OUTPUT} is reserved for generated site output")

    layout = Template((BUILD / "layout.html").read_text(encoding="utf-8"))
    with TemporaryDirectory(prefix="_build-", dir=ROOT) as staging:
        destination = Path(staging) / "_site"
        for name in ("assets", "downloads"):
            shutil.copytree(ROOT / name, destination / name)
        for page in pages + lectures:
            path = destination / page.url
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(render(page, lectures, layout), encoding="utf-8", newline="\n")
        (destination / ".nojekyll").touch()
        if OUTPUT.exists():
            shutil.rmtree(OUTPUT)
        shutil.copytree(destination, OUTPUT)
    print(f"Built {len(urls)} pages in {OUTPUT}")


if __name__ == "__main__":
    main()
