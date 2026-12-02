# Thermodynamics site conventions

## Architecture

- Work within this independent site. Treat the sibling SoftDFT reference as read-only.
- Use `_build/build.py` and `_build/layout.html` for shared rendering. Keep conventional HTML fragments in `pages/`, Markdown lecture sources in `lectures/`, styles in `assets/css/`, demo scripts in `assets/js/`, and student files in `downloads/`.
- Change source files and regenerate `_site/`. Keep generated files out of version control.
- Keep serving static and dependency-light. Use portable relative URLs and preserve published filenames and heading anchors where practical.
- Keep the GitHub Pages workflow manually triggered. Get explicit user approval before pushing or deploying.

## Visual and accessibility conventions

- Use the shared NMSU crimson (`#8c0b42`), off-white paper (`#faf9f6`), white panels, Newsreader headings, IBM Plex Sans body type, and IBM Plex Mono for code. Use the site CSS variables and existing layouts when adding pages.
- Keep the department and university text links, a consistent navigation bar, readable line lengths, and responsive cards. Maintain the site's independent teaching identity.
- Use one page H1 from the layout, logical heading levels, descriptive link labels, and visible keyboard focus. Give interactive controls visible labels and expose scientific results as text alongside plots. Label variables and units.

## Content conventions

- Keep course descriptions, derivations, problems, and demonstrations reusable across terms. Publish semester information only in `pages/courses/schedules/`.
- Use the metadata comment documented in the README. Write lecture subsections with H2 and H3 headings so the build can generate in-page navigation. State physical assumptions, units, and sign conventions.
- Keep sample material concise. Use stable filenames for downloads and add these through explicit links with recognizable formats.

## Local checks

Run the build after edits. Check new or changed links and fragment targets, preview a nested page and the site under a repository-style subpath, and check mobile layout and keyboard access for changes affecting navigation or interactive pages. For math and demos, verify rendered equations and compare numerical output with a known value.
