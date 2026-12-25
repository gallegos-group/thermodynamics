"""Check the sources, build the site, and run every test suite with one command.

python tools/check.py                       run everything
python tools/check.py --quick               source checks and inventory only
python tools/check.py --inventory FILE      also write the full inventory as JSON

The exit status is 0 only when every step ran and passed.
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "_site"
REGISTRIES = ("knowledge", "people", "references", "pathways", "future-investigations")
INVESTIGATION_FIELDS = ("id", "title", "concepts", "motivation", "scope", "status")
SECTION_ID = re.compile(r'<(?:h2|h3|section|article)\b[^>]*\sid="([^"]+)"')


def load_json(text, name, problems):
    """Parse JSON and report repeated keys, which json.loads silently overwrites."""
    def unique(pairs):
        for key, count in Counter(key for key, _ in pairs).items():
            if count > 1:
                problems.append(f"{name}: key '{key}' appears {count} times in one object")
        return dict(pairs)
    return json.loads(text, object_pairs_hook=unique)


def load_sources(root):
    """Return the registries and learning headers, with any problems found while reading."""
    problems = []
    data = {}
    for name in REGISTRIES:
        path = root / "content" / f"{name}.json"
        try:
            data[name] = load_json(path.read_text(encoding="utf-8"), f"content/{name}.json", problems)
        except (OSError, ValueError) as error:
            problems.append(f"content/{name}.json: {error}")
    learning = {}
    for path in markdown_sources(root / "content" / "learning"):
        name = path.relative_to(root).as_posix()
        header = path.read_text(encoding="utf-8").partition("---\n")[2].partition("\n---\n")[0]
        try:
            learning[path.stem] = load_json(header, name, problems)
        except ValueError as error:
            problems.append(f"{name}: {error}")
    data["learning"] = learning
    return data, problems


def markdown_sources(directory):
    return [path for path in sorted(directory.glob("*.md")) if path.name != "AGENTS.md"]


def registry_problems(data):
    """Find registry mistakes that the site build does not report."""
    problems = []
    resources = data["knowledge"]["resources"]
    concepts = {key for key, item in resources.items() if item["kind"] == "concept"}

    pairs = Counter(tuple(sorted((c["from"], c["to"]))) for c in data["knowledge"]["connections"])
    for (first, second), count in pairs.items():
        if count > 1:
            problems.append(f"content/knowledge.json: {first} and {second} are connected {count} times")

    name = "content/future-investigations.json"
    records = data["future-investigations"]
    for key, count in Counter(record.get("id") for record in records).items():
        if count > 1:
            problems.append(f"{name}: ID '{key}' is used {count} times")
    for record in records:
        for field in INVESTIGATION_FIELDS:
            if not record.get(field):
                problems.append(f"{name}: '{record.get('id')}' has no {field}")
        for concept in record.get("concepts", []):
            if concept not in concepts:
                problems.append(f"{name}: '{record.get('id')}' links to unknown concept '{concept}'")
    return problems


def unregistered_sources(root, resources):
    """Find articles and lab pages that no registry entry points to."""
    registered = {item["page"] for item in resources.values()}
    sources = [*markdown_sources(root / "concepts"), *markdown_sources(root / "lectures")]
    pages = {path: path.relative_to(root).with_suffix(".html").as_posix() for path in sources}
    for path in sorted((root / "pages" / "lab").glob("*.html")):
        if path.name != "index.html":
            pages[path] = path.relative_to(root / "pages").as_posix()
    return [f"{path.relative_to(root).as_posix()}: not registered in content/knowledge.json"
            for path, page in pages.items() if page not in registered]


def make_inventory(root, data):
    knowledge = data["knowledge"]
    resources = knowledge["resources"]
    by_kind = defaultdict(list)
    for key, item in resources.items():
        by_kind[item["kind"]].append(key)
    concept_articles = markdown_sources(root / "concepts")
    lectures = markdown_sources(root / "lectures")
    articles = {path.relative_to(root).with_suffix(".html").as_posix(): path
                for path in [*concept_articles, *lectures]}

    # Several concepts can share one article, so report coverage for the whole article.
    linked = defaultdict(set)
    for concept, targets in knowledge["associations"].items():
        linked[resources[concept]["page"]].update(resources[key]["kind"] for key in targets)
    for item in data["learning"].values():
        for concept in item.get("concepts", []):
            if concept in resources:
                linked[resources[concept]["page"]].add("practice")
    for page, path in articles.items():
        if "{{experiment:" in path.read_text(encoding="utf-8"):
            linked[page].add("experiment")
    return {
        "counts": {
            "concept articles": len(concept_articles),
            "lecture articles": len(lectures),
            "concepts": len(by_kind["concept"]),
            "experiments": len(by_kind["experiment"]),
            "connections": len(knowledge["connections"]),
            "learning activities": len(data["learning"]),
            "people": len(data["people"]),
            "references": len(data["references"]),
            "pathways": len(data["pathways"]),
            "future investigations": len(data["future-investigations"]),
        },
        "articles": {page: path.relative_to(root).as_posix() for page, path in articles.items()},
        "resources": resources,
        "connections": knowledge["connections"],
        "learning": {key: {field: item.get(field) for field in ("title", "format", "level", "concepts", "labs")}
                     for key, item in data["learning"].items()},
        "people": {key: person["name"] for key, person in data["people"].items()},
        "references": {key: record["title"] for key, record in data["references"].items()},
        "articles without practice": [page for page in articles if "practice" not in linked[page]],
        "articles without an experiment": [page for page in articles if "experiment" not in linked[page]],
    }


def built_sections(site):
    """Map each published page to the section anchors that links can target."""
    return {path.relative_to(site).as_posix(): SECTION_ID.findall(path.read_text(encoding="utf-8"))
            for path in sorted(site.rglob("*.html"))}


def run(command):
    """Return a failure message, or None when the command succeeds."""
    result = subprocess.run(command, cwd=ROOT, capture_output=True, text=True,
                            encoding="utf-8", errors="replace")
    if result.returncode == 0:
        return None
    lines = (result.stdout + result.stderr).strip().splitlines()
    return "\n".join(lines[-25:]) or f"exit status {result.returncode}"


def report(name, status, detail=""):
    print(f"{status:<8} {name}")
    for line in detail.splitlines():
        print(f"           {line}")


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--quick", action="store_true", help="skip the build and the test suites")
    parser.add_argument("--inventory", type=Path, metavar="FILE", help="write the full inventory as JSON")
    args = parser.parse_args()
    sys.stdout.reconfigure(errors="replace")  # Windows pipes may not support every character.
    outcomes = []

    def step(name, failure):
        outcomes.append(not failure)
        report(name, "FAILED" if failure else "passed", failure or "")
        return not failure

    data, problems = load_sources(ROOT)
    inventory = None
    if all(name in data for name in REGISTRIES):
        problems += registry_problems(data)
        problems += unregistered_sources(ROOT, data["knowledge"]["resources"])
        inventory = make_inventory(ROOT, data)
    step("Source registries", "\n".join(problems))

    if not args.quick:
        built = step("Site build", run([sys.executable, "_build/build.py"]))
        if built:
            step("Python and built-site tests", run([sys.executable, "-m", "unittest", "discover", "-s", "tests"]))
            if inventory:
                inventory["counts"]["published pages"] = sum(1 for _ in SITE.rglob("*.html"))
                inventory["page sections"] = built_sections(SITE)
        else:
            outcomes.append(False)
            report("Python and built-site tests", "NOT RUN", "The build failed, so _site/ may be out of date.")
        node = shutil.which("node")
        for name, script in (("Numerical suites", "run-model-checks.mjs"),
                             ("Numerical feedback", "learning-checks.mjs")):
            if node:
                step(name, run([node, f"tests/{script}"]))
            else:
                outcomes.append(False)
                report(name, "NOT RUN", "Install Node 22.7 or later and make sure it is on PATH.")

    if inventory:
        print("\nInventory")
        for name, count in inventory["counts"].items():
            print(f"{count:>6} {name}")
        for name in ("articles without practice", "articles without an experiment"):
            print(f"{len(inventory[name]):>6} {name}")
            for page in inventory[name]:
                print(f"         {page}")
        if args.inventory:
            args.inventory.write_text(json.dumps(inventory, indent=2, ensure_ascii=False) + "\n",
                                      encoding="utf-8", newline="\n")
            print(f"\nWrote {args.inventory}")
    elif args.inventory:
        print("\nNo inventory was written because a registry could not be read.")

    passed = all(outcomes)
    scope = "Source checks" if args.quick else "All checks"
    print(f"\n{scope} passed." if passed else "\nSome checks failed or did not run.")
    return 0 if passed else 1


if __name__ == "__main__":
    sys.exit(main())
