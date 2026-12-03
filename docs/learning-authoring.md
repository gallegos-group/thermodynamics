# Author an independent learning resource

Add one UTF-8 Markdown file in `content/learning/`. Its filename stem is the stable registry ID. The build uses it as the URL slug unless the header supplies a different `slug`, as the migrated compression workbook does. Keep both stable after publication. Use `problem` for independent practice, `example` for visible worked reasoning, `workbook` for guided steps, and `investigation` for a guided computational study tied to an existing experiment. Problems publish under `problems/`. The other formats publish under `workbooks/`.

## Source format

- Open and close the header with a line containing `---`. Between them use a JSON object with `title`, `description`, `format`, `level`, `audience`, `topic`, `objectives`, `prerequisites` and `concepts`. Choose `foundational`, `intermediate` or `advanced` for level. Independently choose `undergraduate`, `graduate` or `shared` for audience. Use an existing topic spelling to group related resources in the catalog.
- Give objectives and prerequisites as lists of plain strings. Use an empty prerequisite list if none is needed. List one or more existing concept IDs in `concepts`. Optional `labs` lists experiment IDs, including for grouped specimens where the registry supplies the exact anchor. Investigations require at least one lab. Use the prompt to specify parameters, observations, comparison, and a question to interpret.
- Start with optional introductory Markdown, then write one or more `## [part-id] Plain heading` sections. Write the prompt below each heading. Add zero or more `### Hint: Plain label` sections, then a required `### Solution` with reasoning. Each part and check ID must be unique within the page. Use lowercase letters, digits and hyphens. Use ordinary Markdown, `$...$` for inline equations and `$$` on separate lines for display equations. Solutions use native disclosures except in worked examples.
- Optional `checks` maps part IDs to lists of numerical checks. Each check requires `id`, `label`, `target`, `abs_tol`, `rel_tol` and `feedback`. Include the quantity and units in the label. Use decimal or scientific notation for finite JSON numbers and set both tolerances explicitly. A result passes when the absolute error is at most the larger of the absolute tolerance and the relative tolerance times the absolute target. For zero targets use an absolute tolerance, or set both tolerances to zero for exact input. Sign and exponent notation are accepted. Put proof, explanation, and interpretation in the worked solution.
- Keep targets and solutions out of titles, descriptions, objectives and prompts when they are intended as answers. The search index uses those student-facing fields and topic/level/format labels. Check data and worked solutions are still visible in the page source and are intended for self-study.

## Complete example

Save this example as `content/learning/constant-pressure-work.md` to generate `problems/constant-pressure-work.html`. This example stays in the guide until an author chooses to publish it.

```markdown
---
{
  "title": "Work during a constant-pressure expansion",
  "description": "Use the work sign convention to calculate a boundary transfer.",
  "format": "problem",
  "level": "foundational",
  "audience": "shared",
  "topic": "Work and heat",
  "objectives": ["Compute signed boundary work and interpret its direction."],
  "prerequisites": ["Pressure-volume work and the into-system sign convention."],
  "concepts": ["isothermal-work"],
  "checks": {
    "work": [
      {
        "id": "signed-work",
        "label": "Signed work into the gas (J)",
        "target": -200,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "Expansion transfers work out. Convert liters to cubic meters."
      }
    ]
  }
}
---

## [work] Find the signed work

A gas expands reversibly from 1 L to 3 L at 100 kPa. Compute the work into
the gas in joules and state the direction of the transfer.

### Hint: Use the volume change

The pressure is constant. A kilopascal times a liter equals one joule.

### Solution

The work into the gas is $W=-P(V_f-V_i)=-(100\,\mathrm{kPa})(2\,\mathrm{L})
=-200\,\mathrm{J}$. The gas delivers work to its surroundings.
```

## Preview and connect

Build with `python _build/build.py` in the configured environment, then run `python -m unittest discover -s tests`. Run the standalone numerical checker tests with `node --experimental-default-type=module tests/learning-checks.mjs` on Node 22 or later. Inspect the page and its catalog entry, follow theory and laboratory links, and try the check as well as the written solution. The build derives registry entries and reciprocal theory links from each header. Use the filename ID in an optional pathway excursion in `content/pathways.json` when it supports that step. The existing registry continues to own scientific relationships and lab identities.
