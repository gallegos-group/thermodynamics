# Development workflow

## Ownership

The project owner and ChatGPT lead scientific direction, derivations, historical research, and pedagogy. Codex critically reviews scientific and technical inputs and leads repository-aware engineering, implementation, accessibility, testing, and maintainability. The owner defines scope and accepts material scientific or product decisions.

## Delegation levels

1. **Level 1 — Prepared integration.** Apply prepared changes mechanically within narrow scope and run focused checks.
2. **Level 2 — Intelligent implementation.** Review scientific inputs critically and make directly related engineering improvements with tests and judgment within a coherent objective.
3. **Level 3 — Independent engineering.** Investigate and make substantial implementation decisions within explicitly authorized boundaries. Triage using evidence and improve shared architecture where authorized.

## Handoff

Use one coherent objective per package and split work by dependency and test boundary. Identify the delegation level, relevant resources, prepared inputs, provenance, acceptance checks, boundaries, and stopping conditions. Optional work is authorized only when it fits the level and scope. Major new science, external research, new assets or dependencies, CI changes, and deployment require appropriate authorization. Mark missing facts and scientific uncertainty. Reuse verified assets and preserve their provenance.

## Execution

1. Inspect working tree, applicable instructions, target files and direct dependencies. Use lookup tooling once available. Do not re-audit unrelated areas.
2. Implement within the package’s delegation level. Verify suspected defects and favor shared fixes. Record material scientific uncertainty and continue independent work where possible.
3. Use focused validation while editing; run the defined final gate once after the final change. Rerun a failed check when fixed, not all unrelated checks repeatedly. Use the repository's current CI and deployment workflow. CI changes require separate authorization.
4. Stop on acceptance or when remaining in-scope work is explicitly blocked. Report changed paths, verification coverage, pending items and checks not run. Obtain explicit approval before pushing or deploying.

## Assets and dependencies

For a separately approved asset task, keep a small manifest of approved asset URLs, local paths, author, license, attribution, optional checksum and status. Download only specified assets using a bounded batch command; reuse verified local files, skip existing matches, use timeouts and limited retries. Record failures for a separate asset task. Do not replace missing portraits with invented imagery. Reuse a persistent local environment and browser setup if available; install only missing declared dependencies. Never bypass sandbox, permission or licensing controls.

## Computational audit

When comparison would inform a decision, record wall time, available usage metrics, context peak, research calls, and validation results for comparable tasks. Cache percentage alone does not measure savings. Keep audit reporting lightweight.
