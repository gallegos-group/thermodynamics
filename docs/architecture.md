# Architecture

Repository structure reconciled with the completed R001 implementation in commit `b405530`.

| Source | Responsibility |
|---|---|
| concepts/, lectures/ | Markdown articles, title/description comment, H2/H3; published paths preserved |
| pages/ | HTML fragments; paths relative to pages/ become public paths |
| content/knowledge.json | Resource IDs, page/anchor targets, connections, associations, browse orders |
| content/book.json | Order of parts and articles, branches that leave an article (story, AI workbook, workbook with real data, side trail, depth, advanced), and names that link to biographies |
| content/pathways.json | Ordered learning steps and objectives. `guided` on a pathway adds done marks and links between its stops. A step may carry a `leg` (opens a group), `notes` (pairs of label and Markdown), and `links` (pairs of label and resource IDs) |
| content/pathways/ | Optional introductions, as HTML fragments, for pathways |
| content/courses/chme-303.json | The sixteen weeks of CHME 303: questions, reading, class plan, Friday workbook, decision, and project step. Text is inline Markdown, and `[[id]]`, `[[id#section]]`, or `[[id#section\|label]]` links to a resource |
| _build/course.py, pages/courses/chme-303/ | One page for each week and the list of weeks, the course overview, and the design project |
| content/self-check.json | Questions, answers, and reasoning of the ungraded self-check, by skill. `first` and `again` are its two rounds, and `guide` names the section to review |
| content/guides/ | Plain guide texts for the stops of the AI-guided tour |
| content/learning/ | Canonical Markdown and metadata for problems, examples, workbooks, and investigations |
| content/future-investigations.json | Source-only backlog |
| content/people.json, content/references.json | Authoritative biography and bibliography records |
| people/, content/stories.json | History stories and the resources each one connects |
| _build/history.py | Registers R001 resources and generates biographies, bibliography, timeline, notes, and reciprocal relationships |
| pages/people/, pages/references/, assets/images/history/ | Directory and library fragments and attributed artwork |
| _build/build.py | Discover, parse, render, stage full static build |
| _build/book.py | Contents page, previous and next links, branches, biography links, and the order of the laboratory and activity catalogs |
| _build/knowledge.py | Registry resolution, context, search, pathways, experiment embeds |
| _build/learning.py, assets/js/workbook.js | Learning-source validation and rendering, catalog and prompt-only search content, shared numerical feedback |
| _build/tour.py, assets/js/tour.js | Position, navigation, and done marks of all guided pathways, and the guide texts of the AI-guided tour |
| _build/selfcheck.py, assets/js/self-check.js | Validation and rendering of the self-check, and the list of sections to review. Answers stay in the browser |
| _build/layout.html, assets/css/site.css | Shared layout and visual styles |
| assets/js/statistical/bench-models.js, bench-experiments.js | Simulated instruments with noise and rival explanations, and the shared bench that takes readings, fits, and shows what is left over |
| assets/js/statistical/simulation-models.js, simulation-data.js, simulation-experiments.js | Monte Carlo and molecular dynamics of Lennard-Jones molecules, fits to long runs with the published coexistence data, and the four experiments of the page Simulate a liquid |
| assets/js/statistical/freezing-models.js, freezing-data.js, freezing-experiments.js | Melting, ideal and simple nonideal solubility, eutectics, brines, extraction, and a glass-forming liquid, the measured data they are compared with, and the six experiments of the page Freezing and dissolving |
| assets/js/statistical/cell-models.js, cell-data.js, cell-experiments.js | Concentration cells, membrane voltages, insertion electrodes as a lattice gas, and a hydrogen fuel cell with three losses, the measured or fitted data they are compared with, and the five experiments of the page Voltage and current |
| assets/js/statistical/equation-data.js, equation-models.js, equation-experiments.js | Measured, reference, and simulated points with their sources, one interface for eight equations of state (pure fluids and binary mixtures), and the five experiments that use them. The CSV files in downloads/equations-of-state/ hold the same points |
| assets/js/notebook.js | Notes on activity pages, kept in the browser |
| assets/js/statistical/ | Pure models, UI, experiment dispatcher |
| tests/ | Numerical regression modules, numerical feedback checks, built-site link, history, and learning checks, and source-check tests |
| tools/check.py | One command for source checks, the build, all test suites, and the resource inventory |
| downloads/ | Educational downloadable artifacts |
| _site/ | Generated, ignored; never edit |

Current build: Python >=3.10, pinned markdown-it-py and mdit-py-plugins; MathJax and fonts via CDN. GitHub Actions builds and publishes on main. README contains runnable setup. Existing article anchors are derived from headings; preserve them until explicit anchor support is implemented. `{{experiment:resource-id}}` embeds shared widgets; `{{root}}` resolves relative paths in HTML. Every article must appear in `content/book.json`. Do not write previous and next links by hand. The build adds them, together with the branches and a link from the first mention of a person to the biography. Search currently embeds body text in directory HTML. Current dispatcher imports all families.

M001 A1 adds repository-only guidance. M001 A2 adds the maintenance command in `tools/check.py`. CI changes, metadata migrations, explicit anchors, and selective loading are future work subject to separate approval. Benchmark concrete costs before changing the architecture.
