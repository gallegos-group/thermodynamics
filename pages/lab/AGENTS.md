# Laboratory pages

- Use existing experiment registry IDs and shared embed/component implementations; article and standalone views must use the same science. Keep page fragments thin.
- Define physical assumptions, controls, units, valid domains, expected results and fallback text. Accessible labels, text outputs, keyboard support and small-screen behavior are required.
- Test the affected model independently of rendering, then relevant embeds and standalone views. Avoid loading unrelated experiment code where the architecture supports selective imports.
