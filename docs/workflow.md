# Development workflow

## Ownership

ChatGPT (with project owner): scientific and historical research, source verification, derivations, educational prose, bibliographic metadata, design and architecture decisions, acceptance criteria. Codex: integrate prepared files, implement specified functionality, reuse components, run relevant checks, fix implementation defects. Deterministic tools: import, generate, index, validate, download approved assets, test and report.

## Handoff

One coherent objective per package; split by dependency and test boundary, not arbitrary file count. Prepare complete content files and metadata against the current schema. Include resource IDs, target paths, required relationships, source provenance, mandatory changes, explicit exclusions, validation, and stopping conditions. Optional enhancements are backlog only. Mark missing content or factual uncertainty; do not assign Codex open-ended research. Reuse existing assets when approved; never fabricate sources or licenses.

## Execution

1. Inspect working tree, applicable instructions, target files and direct dependencies. Use lookup tooling once available. Do not re-audit unrelated areas.
2. Apply prepared changes. For mismatched schema or material scientific uncertainty, report the mismatch or ask for an updated input; do not silently rewrite scientific content.
3. Use focused validation while editing; run the defined final gate once after the final change. Rerun a failed check when fixed, not all unrelated checks repeatedly. Use the repository's current CI and deployment workflow. CI changes require separate authorization.
4. Stop on acceptance or a material blocker. Report changed paths, pass/fail counts, pending items and checks not run. No unsolicited enhancements, pushes or deployment.

## Assets and dependencies

For a separately approved asset task, keep a small manifest of approved asset URLs, local paths, author, license, attribution, optional checksum and status. Download only specified assets using a bounded batch command; reuse verified local files, skip existing matches, use timeouts and limited retries. Record failures for a separate asset task. Do not replace missing portraits with invented imagery. Reuse a persistent local environment and browser setup if available; install only missing declared dependencies. Never bypass sandbox, permission or licensing controls.

## Computational audit

When comparison would inform a decision, record wall time, available usage metrics, context peak, research calls, and validation results for comparable tasks. Cache percentage alone does not measure savings. Keep audit reporting lightweight.
