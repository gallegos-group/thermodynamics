# Static generator and templates

- Preserve dependency-light Python, relative links and public URLs. Never edit generated output. Keep rendering, metadata resolution and validation separate when useful; avoid framework migration.
- Build deterministic indexes once and reuse them. Validate inputs with source-specific diagnostics. Preserve output safeguards and staging; do not assume partial builds are safe without dependency tracking.
- Changes to generator code or templates require a full build, internal link/anchor checks and representative rendering comparisons. Check root and repository subpath, JS-disabled navigation and affected resource types.
