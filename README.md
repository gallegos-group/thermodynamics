# Thermodynamics

An open educational resource for exploring matter, energy, and equilibrium from molecular and statistical foundations through engineering applications. Concepts, experiments, workbooks, and references form a permanent knowledge layer. Learning pathways guide readers through that material. CHME 303 and CHME 501 are future course pathways, with semester schedules kept separately.

Scientific investigations can grow unevenly and cross disciplinary boundaries. Develop the permanent knowledge at the depth the question requires, then curate sequences and audience-specific reading depth separately.

Prioritize developments with a clear thermodynamic purpose. The source-only [Future Investigations registry](content/future-investigations.json) records deferred topics by stable ID, title, linked concept IDs, motivation, intended scope, and status. Merge overlapping requests into existing records. The registry is a development backlog and does not generate public pages.

For implementation packages, see the [development workflow](docs/workflow.md) and [handoff template](docs/package-template.md). The [architecture guide](docs/architecture.md) maps sources, registries, and generated output.

## Build and preview on your computer

From the website repository, use Python 3.10 or later. In Windows PowerShell:

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python _build/build.py
.venv\Scripts\python -m http.server 8000 --bind 127.0.0.1 --directory _site
```

On macOS and Linux, use `.venv/bin/python` for the last three commands. Open <http://127.0.0.1:8000/> while the server runs. This address is local to your computer. Rebuild after edits and refresh the browser. Stop the preview with Ctrl+C. MathJax and web fonts load from CDNs.

To check for subpath compatibility, serve the repository directory by omitting `--directory _site` and open <http://127.0.0.1:8000/_site/>. The same relative URLs work at the root or a repository subpath.

## Check your changes

With the environment above and Node 22.7 or later on PATH, run one command from the repository root. In Windows PowerShell:

```powershell
.venv\Scripts\python tools/check.py
```

On macOS and Linux, use `.venv/bin/python`. The command checks the source registries, rebuilds `_site/`, and runs the Python, built-site, and numerical tests. It ends with an inventory of articles, concepts, experiments, and other resources, and lists articles that have no practice or no experiment. A nonzero exit status means that a check failed or could not run.

Add `--quick` to skip the build and tests. Add `--inventory inventory.json` to save the full inventory, including resource IDs and section anchors, for a new development session. Git ignores that file.

## Author and connect content

**Scientific articles.** Put a new concept in `concepts/<stable-slug>.md`. Keep the first line as shown, followed by Markdown. The build supplies the H1, table of contents, shared layout, and connected resources. Use H2 and H3 for sections. Write inline math with `$...$` and display math with matching `$$` delimiters on their own lines. Markdown links resolve relative to the published HTML page. Existing lecture URLs under `lectures/` continue to work and can be registered as concepts. See [the ideal-gas model](concepts/ideal-gas.md).

```markdown
<!-- Concept title | One-sentence explanation of the concept. -->
## Physical motivation

Describe the phenomenon, the assumptions, and the question the theory answers.

## The model

Develop the theory and explain the meaning and units of the quantities involved.
```

**Registry.** Add a resource ID in [knowledge.json](content/knowledge.json) with its kind (`concept`, `workbook`, `experiment`, or `reference`) and published HTML path. The title and description come from the page metadata. For example, the ideal-gas article is registered as `"ideal-gas": {"kind": "concept", "page": "concepts/ideal-gas.html"}`. A connection names two concept IDs using `from` and `to`, describes the scientific relationship, and provides `label` and `reverse` labels for the two directions. Use `associations` to link concepts to experiments, practice, or references. The build renders links on both pages. Edit `browse.map` to choose a small set of concepts for the homepage and `browse.reading` to order the current textbook reading. Both list existing IDs.

**Pathways.** Add a stable slug in [pathways.json](content/pathways.json) with a title, objective, optional prerequisites, and ordered steps. Each step has an `id`, a registered `resource`, and a `prompt`. Add `excursions` or `branches` containing resource IDs. A reference such as `isothermal-work#worked-example` leads to a specific section. The build validates page and section targets and generates return links to pathway steps. With JavaScript and session storage, an active return link follows readers as they explore in the same tab. Keep explanations, derivations, and problems in the knowledge layer so many pathways can reuse them.

For a concept with its own identity inside a substantial article, register a concept ID with the article's `page`, a heading `anchor` without the hash, a `title`, and a short `description`. That ID links to the section from the search directory, network, pathways, and lab references. A single article can carry several section IDs. Use directional labels to distinguish prerequisites from related ideas and optional extensions.

**Independent learning.** Author problems, worked examples, workbooks, and investigations in `content/learning/` using the [learning authoring guide](docs/learning-authoring.md). Pages, catalog entries, scientific links, and optional checks are generated from each source.

**HTML and interactive resources.** Add an HTML fragment in `pages/<section>/` with the same metadata comment. The path beneath `pages/` becomes the published path. Use `{{root}}` in HTML links to compute a portable URL, for example `{{root}}downloads/ideal_gas.py`. Experiments live under `pages/lab/` with scripts under `assets/js/`. See the [isotherm experiment](pages/lab/ideal-gas.html) for adjustable parameters and an accessible numeric result alongside the plot.

**Downloads and schedules.** Put PDFs, slides, Python, Julia, and Jupyter files in `downloads/`. Link to them with their format and any runtime requirements. Add dated semester pages in `pages/courses/schedules/<course>/` and link them from that schedule index.

**Discovery.** The build generates a site-wide search directory from the titles, descriptions, and text of published pages. JavaScript filters the directory in the browser. The page directory, textbook links, and resource cross-references remain usable without JavaScript. Rebuild to include new pages.

**History stories.** Write each story as Markdown in `people/` and list its people, concepts, experiments, and references in [stories.json](content/stories.json). The build adds it to the People page and links it from every resource it names.

**Historical resources.** Add biographies by stable ID in [people.json](content/people.json) and bibliography records in [references.json](content/references.json). A person's contribution names a year, a description, concept IDs with relationship labels, publication IDs, and optional experiment IDs. Set `timeline` to include the contribution on the People page and `note` to add a collapsible note to the article containing its first concept. The build registers biographies and bibliography sections as ordinary knowledge resources and generates reciprocal links. Record a person-to-person relationship once, with a description of the association. Use IDs from Future Investigations for deferred topics. For local artwork, store the image under `assets/` and record its source, creator, license, credit line, and alternative text with the biography. After building, run `python -m unittest discover -s tests` to verify the historical relationships and generated links at root and repository subpaths.

**Statistical experiments.** A standalone lab page and a Markdown article can each use `{{experiment:resource-id}}` on its own line. Register the lab page and its exact article section under `theory` in `knowledge.json`. The build emits the same accessible component and links the two reading contexts. The implementations live in `assets/js/statistical/`. Pure counting and stochastic models are separate from rendering, and the simulation tracks attempted updates, every histogram observation, and a bounded trace.

Thermal experiments use `"collection": "thermal"` in the registry. Their numerical models are in `thermal-models.js`. The isolated entropy view reuses the fixed-energy swap engine. The explicit and implicit reservoir simulations share browser playback controls while keeping their update rules and sampling statistics separate.

Run all numerical suites with `node tests/run-model-checks.mjs` from the repository root with Node 22.7 or later. With the repository served as in the subpath preview instructions, the same runner can be invoked in the browser console with `await import('/tests/run-model-checks.mjs')`. The runner reports case counts and throws on failure. The test modules stay outside the published site.

Part I is the Packages 001–004 development milestone. The energy-transfer labs use heat and work positive into the system. Changing-gap models use a fixed reference energy for reduced temperature, gap, and all transfers. Grouped lab entries have their own registry anchors so article embeds, search results, and pathway excursions can open the specific experiment.

## Publish to GitHub Pages

In the repository’s Pages settings, select **GitHub Actions** as the source. After local review and approval, push the changes to `main`. Each push to `main` runs the publishing workflow, which builds `_site/` and deploys it to the public website. You can also start the workflow manually from its Actions page. The generated `_site/` directory is excluded from Git. [Pages settings](https://github.com/gallegos-group/thermodynamics/settings/pages) · [Publishing workflow](https://github.com/gallegos-group/thermodynamics/actions/workflows/pages.yml) · [Public website](https://gallegos-group.github.io/thermodynamics/)
