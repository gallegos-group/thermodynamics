# Thermodynamics site conventions

## Maintainability and task scope

- Start with the working tree, the target source, the nearest applicable instructions, and direct dependencies. Use targeted file lists, searches, and structured lookups for registry records. Expand inspection when scientific correctness, security, or integration requires it.
- Edit authoritative sources and reuse existing templates, styles, models, and components. Inspect specific generated output for rendering or diagnosis. Keep caches, dependencies, and generated indexes out of the editing surface.
- Use deterministic tools for repetitive transformations and checks. Reuse the local environment and existing validation commands. Keep tool output bounded to summaries, representative results, and actionable failures. Measure costs before claiming savings or proposing performance changes.
- Use the delegation level and boundaries in the approved package. Exercise scientific review and repository-aware engineering judgment at Levels 2 and 3 as defined in the workflow. Flag missing facts, sources, or assets. Major new science, external research, new assets or dependencies, CI changes, and deployment require appropriate authorization. Stop when scoped acceptance checks pass or material blockers are documented.
- Follow the [development workflow](docs/workflow.md) and [package template](docs/package-template.md). Consult [architecture](docs/architecture.md), [conventions](docs/conventions.md), [status](docs/status.md), or [decisions](docs/decisions.md) as relevant. Update status and decisions for material changes.

## Educational model

- Develop permanent thermodynamic knowledge first. Build guided pathways by referencing it. Keep course and semester logistics in the course and schedule areas.
- Follow scientific questions to the depth required for a clear thermodynamic result or application. Develop adjacent mathematics when it materially advances that purpose and keep supporting excursions concise. Uneven coverage is expected. Choose audience depth independently when curating pathways.
- Record worthwhile deferred investigations in `content/future-investigations.json`. Merge by stable ID, use existing resource IDs for concept links, and state motivation, scope, and status. A registry entry does not authorize development or publish a page.
- Start with physical motivation and make molecular and statistical foundations explicit when they clarify the theory. Explain assumptions, approximations, units, and sign conventions. Keep mathematical arguments coherent and give readers meaningful ways to explore related theory, applications, literature, and experiments.
- Use heat and work positive into the system. For cyclic devices, explicitly distinguish signed transfers from positive input, output, and rejection magnitudes. Use a fixed energy scale for labs with changing gaps.
- Keep the collection open to multiple theoretical routes and levels of depth. Add scientific content and curricula only at the requested scope.

## Architecture

- Work inside `thermodynamics/`. The sibling SoftDFT reference is read-only.
- Keep the dependency-light static build, shared layout, and portable relative links. A push to `main` triggers the GitHub Pages deployment. Get explicit approval before pushing or deploying. Regenerate `_site/` from the sources and keep it out of Git.
- Use `concepts/` for new Markdown articles and retain stable existing URLs in `lectures/`. Keep HTML fragments in `pages/`, JS and CSS in `assets/`, and downloadable material in `downloads/`. Keep article titles and descriptions in the source metadata comment.
- Register stable resource IDs, typed concept relationships, and linked resources in `content/knowledge.json`. Define objectives, step IDs, and ordered resource references in `content/pathways.json`. Prefer generated links and reciprocal context for connected material. Preserve existing page paths and heading anchors where practical.
- Maintain R001 biographies in `content/people.json` and bibliography records in `content/references.json`. Use the existing generator for historical pages and reciprocal links. Record a source, credit, license, and alternative text for local images.
- Register substantial concepts inside an article using an anchor, title, and summary on the same page path. Distinguish prerequisites, optional extensions, and related models in relationship labels. Keep the surrounding derivation together.
- Group related lab experiments on a shared page when useful. Give each experiment its own stable anchor and keep the inline and standalone versions on the same implementation.
- Keep the homepage network small and driven by metadata. Support ordinary links, accessible lists, and a searchable page directory. Maintain ordinary links back to pathway steps when optional browser enhancements are unavailable.

## Visual and accessibility conventions

- Use the established crimson `#8c0b42`, off-white `#faf9f6`, white panels, Newsreader headings, IBM Plex Sans body text, and IBM Plex Mono for code. Use shared CSS and an academic, restrained layout with readable narrative widths.
- Prefer diagrams, equations, plots, and meaningful relationships as visuals. Use logical headings, descriptive links, visible focus, accessible controls, and text results alongside scientific visualizations. Keep graphics and interactive controls usable on small screens.
- Share scientific experiment implementations between their laboratory pages and article embeds. Report discrete probability masses and continuous densities with their own labels. Document model assumptions and observable units, and verify stochastic dynamics independently of rendering.

## Local verification

Use focused checks while editing and run the relevant final checks after the last change. For repository-only documentation, check Markdown, paths, and the diff. For changes to published sources or the generator, rebuild and check links and section anchors at the root and under a repository-style subpath. For navigation changes, exercise the map, search, and pathway return on desktop and mobile, including ordinary links without JavaScript. For scientific changes, verify equations in the browser and compare numeric output with a known result. Report checks that were blocked or skipped.
