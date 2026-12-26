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

Run `python tools/check.py` in the configured environment with Node 22.7 or later. It builds the site and runs every test suite, including the standalone numerical checker tests in `tests/learning-checks.mjs`. Inspect the page and its catalog entry, follow theory and laboratory links, and try the check as well as the written solution. The build derives registry entries and reciprocal theory links from each header. Use the filename ID in an optional pathway excursion in `content/pathways.json` when it supports that step. The existing registry continues to own scientific relationships and lab identities.

## Activities that use an AI

Students may use an AI in any activity. Some activities are built around it. The aim is that the understanding ends up with the student, as [Learning with an AI](../concepts/learning-with-an-ai.md) explains. Follow the same pattern so that students meet one routine throughout the book.

1. **Guess.** Ask for a prediction with a reason before the AI is mentioned.
2. **Known case.** Have the student work out, by hand, one case that will test the result. Put it before the brief.
3. **Brief.** Give the AI a task whose result can be checked, such as a small program, a plot, or a rival explanation. Show a sample brief in the solution, in a blockquote. Have it ask for the choices that were left open.
4. **Test and question.** Use the known case first, then one thing that it cannot notice. Ask for a question that would expose a wrong reason without giving away the answer.
5. **Close.** End with an explanation written with everything closed, then a changed situation to predict. The solution says what a complete explanation contains.

Supply a program in `downloads/working-with-ai/` or a text that replaces the AI, so that nobody needs an account. Say plainly that a supplied text or a planted mistake was written for the exercise. Do not present it as the output of an AI, and do not name a product. A planted mistake should be one that a careful person could make, should survive the obvious tests, and should teach physics when it is found. Add the values that the workbook quotes to `tests/test_downloads.py`.

In an article, a short section named `Work with an AI` is enough. Give one task to hand over, one known case, and one changed situation to answer with everything closed. Leave it out where the best task is to think.

## Stops of the pathway from one sum

The pathway `thermodynamics-from-one-sum` takes one textbook law at each stop. The workbook opens with what a textbook gives, asks for a guess, and leads through the four moves: list the states, weigh them, add, ask. A part `test` compares the result with a measurement and says what the agreement does not show. The last part has the ID `close`, asks for an explanation with everything closed, and ends its solution with what is still missing, which the next stop supplies. Add the calculation of every numerical check to `tests/one-sum-models.mjs`.

## Stops of the AI-guided tour

The pathway `ai-guided-tour` in `content/pathways.json` orders the stops. A step that opens a new leg carries a `leg` with a title and a text. The introduction lives in `content/pathways/ai-guided-tour.html`.

A stop is a workbook that follows the pattern above, with two more conditions. Its first part asks for a guess that needs no AI, because the guide text appears right after it. Its last part has the ID `close`.

Each stop needs a file with the same name in `content/guides/`. `opening.txt` there holds the rules that all stops share, and the build adds the list of parts from the workbook. The guide has four headings. `QUESTION` is one physical question. `FACTS` holds checked results, planted mistakes, and what each test cannot notice, so that the AI does not depend on its memory. `PATH` leads from the guess to the parts of the page and names the most common wrong turns. `FINISH` asks for the explanation with everything closed. Write plain text without TeX, and change a number in the guide whenever it changes in the workbook.

## Activities guided by an experiment

The pathway [guided-by-experiments](../content/pathways.json) consists of investigations with one shape. Follow it when you add a stop.

1. **Guess.** Ask for a prediction with a reason. The reply lists guesses that sound right, without saying which one is.
2. **Measure.** Embed one experiment with `{{experiment:id}}`. The reply says what the data show, and no more.
3. **Explain.** Let the student try rival explanations on their own readings. A knob must have a physical meaning.
4. **Attack.** Ask for a rival cause, a deciding test, or a prediction of something not yet measured.
5. **Close.** Ask for an explanation with everything closed. The reply ends with the question that the next stop takes up.

Titles, descriptions, and objectives must not give away the result. `### Solution: Your label` replaces the words "Show the solution". `{{notebook:id|Label}}` on its own line gives a field that the browser remembers, and `{{notebook-pages}}` shows all notes and saves them as a file. Notes never leave the browser.

The instruments are defined in `assets/js/statistical/bench-models.js`. An instrument has settings, a true value, the size of its noise, ways to draw the data, and explanations with knobs. State in `source` where its numbers come from, and say so plainly if they are invented. Add the intended explanation and its rivals to `tests/bench-models.mjs`, which checks that noisy readings can tell them apart.

## Equations of state and real data

The workbooks of the pathway `equations-of-state-and-real-data` follow guess, one case by hand, compare, decide, close. The points live in `assets/js/statistical/equation-data.js`, and each set has a `kind`: `measured`, `reference`, or `simulated`. Never call a reference value a measurement. Compare a new measured set with a reference equation before you add it, and name its source. Add an equation to `equations` in `equation-models.js`, and rebuild the CSV files in `downloads/equations-of-state/` when a point changes. Quoted numbers are recalculated in `tests/equation-models.mjs`.

## The self-check before the class

The questions live in `content/self-check.json`, grouped by skill. Each skill names the `guide` section that repairs it and has two rounds: `first` with two questions and `again` with one. A question has either a number (`label`, `target`, `abs_tol`, `rel_tol`) or `choices` with the index of the `answer`. Wrong choices should be mistakes that people make, and the `reasoning` should show where they come from. Add an independent calculation of every number to `tests/self-check.mjs`. Test only what the book assumes, and nothing that it teaches.
