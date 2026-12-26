"""Order the book: parts, neighboring articles, and the branches that leave each article."""
import re
from html import escape
from pathlib import PurePosixPath

from history import registry

# kind: (heading at the end of an article, directory of the target, plural for the contents page)
KINDS = {
    "story": ("The story behind it", "people", "Stories"),
    "ai": ("Work with an AI", "workbooks", "Work with an AI"),
    "data": ("Test it on real data", "workbooks", "Test it on real data"),
    "trail": ("Side trail", "concepts", "Side trails"),
    "depth": ("In depth", "concepts", "In depth"),
    "further": ("Go further", "concepts", "Go further"),
}
CORE = "core-for-chemical-engineers"


class Book:
    def __init__(self, root, registry_of_pages, pathways):
        source = registry(root / "content" / "book.json")
        self.pages = registry_of_pages
        self.pathways = pathways
        self.parts = source["parts"]
        self.branches = source["branches"]
        self.place = {}
        self.neighbors = {}
        for part in self.parts:
            names = [name for section in part["sections"] for name in section["articles"]]
            for number, name in enumerate(names, 1):
                if name in self.place:
                    raise ValueError(f"{name} appears twice in content/book.json")
                self.page(name, "concepts")
                self.place[name] = (part, number, len(names))
        missing = {url.stem for url in self.pages if url.parts[0] == "concepts"} - self.place.keys()
        if missing:
            raise ValueError(f"Articles missing from content/book.json: {sorted(missing)}")
        # The road runs through all parts in order. Parts that stand apart have their own order.
        road = [name for name, (part, _, _) in self.place.items() if not part.get("apart")]
        self.link(road)
        for part in self.parts:
            if part.get("apart") and part["id"] != "depth":
                self.link([name for name, place in self.place.items() if place[0] is part])
        self.origins = {}
        for name, branches in self.branches.items():
            if name not in self.place:
                raise ValueError(f"Unknown article in the branches of content/book.json: {name}")
            for branch in branches:
                if branch["kind"] not in KINDS or not branch["text"]:
                    raise ValueError(f"Invalid branch: {name} to {branch['to']}")
                target = self.page(branch["to"], KINDS[branch["kind"]][1])
                self.origins.setdefault(target.url, []).append(name)
        self.people = {escape(name, quote=False): self.page(key, "people").url for name, key in source["names"].items()}
        names = "|".join(re.escape(name) for name in sorted(self.people, key=len, reverse=True))
        self.names = re.compile(rf"\$\$.*?\$\$|\$[^$]*\$|(?<![\w-])({names})(?![\w])", re.S)
        self.core = {PurePosixPath(url).stem for url in pathways[CORE]}

    def page(self, name, directory):
        url = PurePosixPath(directory, name + ".html")
        if url not in self.pages:
            raise ValueError(f"content/book.json names an unknown page: {url}")
        return self.pages[url]

    def link(self, names):
        for index, name in enumerate(names):
            self.neighbors[name] = (names[index - 1] if index else None,
                                    names[index + 1] if index + 1 < len(names) else None)

    def anchor(self, name, directory="concepts"):
        page = self.page(name, directory)
        return f'<a href="{{{{root}}}}{escape(page.url.as_posix())}">{escape(page.title)}</a>'

    def introduce(self, html):
        """Link the first mention of each person in an article to their biography."""
        met, inside, output = set(), [], []

        def link(match):
            url = self.people.get(match[1]) if match[1] else None
            if not url or url in met:
                return match[0]
            met.add(url)
            return f'<a class="person" href="{{{{root}}}}{escape(url.as_posix())}">{match[1]}</a>'

        for piece in re.split(r"(<[^>]*>)", html):
            tag = re.match(r"<(/?)(a|h2|h3|summary|code|pre)\b", piece)
            if tag and tag[1]:
                inside.pop()
            elif tag:
                inside.append(tag[2])
            output.append(piece if piece.startswith("<") or inside else self.names.sub(link, piece))
        return "".join(output)

    def eyebrow(self, page):
        part, number, count = self.place[page.url.stem]
        return f'{part["title"]} · {number} of {count}'

    def came_from(self, page):
        """Lead a reader of a branch back to the articles that it grows out of."""
        names = self.origins.get(page.url, [])
        if not names:
            return ""
        return f'<p class="came-from">Grows out of {" and ".join(self.anchor(name) for name in names)}.</p>'

    def closing(self, page):
        """Branches first, then the way along the road."""
        name = page.url.stem
        items = "".join(
            f'<li class="branch-{branch["kind"]}"><span>{KINDS[branch["kind"]][0]}</span>'
            f'{self.anchor(branch["to"], KINDS[branch["kind"]][1])}<p>{escape(branch["text"])}</p></li>'
            for branch in self.branches.get(name, [])
        )
        branches = (f'<aside class="branches" aria-labelledby="branches"><h2 id="branches">Branches from here</h2>'
                    f'<ul>{items}</ul></aside>') if items else ""
        previous, following = self.neighbors.get(name, (None, None))
        part = self.place[name][0]
        links = ""
        if previous:
            links += f'<div><span>Previous</span>{self.anchor(previous)}</div>'
        links += f'<div><span>Contents</span><a href="{{{{root}}}}textbook/index.html#{part["id"]}">{escape(part["title"])}</a></div>'
        if following:
            new = self.place[following][0]
            label = "Next" if new is part else "Next, " + new["title"].partition(" — ")[0]
            links += f'<div><span>{escape(label)}</span>{self.anchor(following)}</div>'
        return branches + f'<nav class="book-nav" aria-label="Neighboring articles">{links}</nav>'

    def part_of(self, article):
        """Give the position and title of the part that holds an article."""
        part = self.place[article][0]
        return self.parts.index(part), part["title"]

    def part_of_activity(self, item, knowledge):
        """An activity belongs where the book sends its reader, or else with its first article."""
        origins = self.origins.get(item.url)
        if origins:
            return self.part_of(origins[0])
        places = [knowledge.resource(key)[0].url for key in item.meta["concepts"]]
        # The original lecture develops the ideal-gas article and has no part of its own.
        return self.part_of(next((url.stem for url in places if url.parts[0] == "concepts"), "ideal-gas"))

    def laboratory(self, knowledge):
        """List all experiments under the parts of the book, in reading order."""
        groups = {}
        for key, resource in knowledge.resources.items():
            if "theory" in resource:
                article = knowledge.resource(resource["theory"])[0].url.stem
                groups.setdefault(self.part_of(article), []).append((self.place[article][1], key))
        return "".join(
            f'<h2>{escape(title)}</h2><ol class="reading-list">'
            f'{knowledge.listing(key for _, key in sorted(entries, key=lambda entry: entry[0]))}</ol>'
            for (_, title), entries in sorted(groups.items())
        )

    def contents(self, pathway_title):
        """The contents page of the textbook."""
        output = []
        for part in self.parts:
            output.append(f'<section class="book-part"><h2 id="{part["id"]}">{escape(part["title"])}</h2><p>{escape(part["text"])}</p>')
            side = {}
            for section in part["sections"]:
                if section.get("title"):
                    output.append(f'<h3>{escape(section["title"])}</h3>')
                rows = ""
                for name in section["articles"]:
                    core = ' <span class="core-mark">core</span>' if name in self.core else ""
                    rows += f'<li>{self.anchor(name)}{core}</li>'
                    for branch in self.branches.get(name, []):
                        if branch["kind"] == "further" and part["id"] == "part-9":
                            continue
                        links = side.setdefault(branch["kind"], [])
                        link = self.anchor(branch["to"], KINDS[branch["kind"]][1])
                        if link not in links:
                            links.append(link)
                output.append(f'<ol class="reading-list">{rows}</ol>')
            if side:
                output.append('<dl class="part-branches">' + "".join(
                    f'<div><dt>{KINDS[kind][2]}</dt><dd>{" · ".join(side[kind])}</dd></div>' for kind in KINDS if kind in side
                ) + "</dl>")
            paths = part.get("pathways") or ([part["pathway"]] if part.get("pathway") else [])
            if paths:
                output.append("<p>With experiments and practice: " + " · ".join(
                    f'<a href="{{{{root}}}}pathways/{path}.html">{escape(pathway_title(path))}</a>' for path in paths) + "</p>")
            output.append("</section>")
        return "".join(output)
