# Thermodynamics

A static teaching website for CHME 303 and CHME 501 at New Mexico State University. The Python build wraps HTML page fragments and Markdown lectures in a shared layout. GitHub Pages serves the resulting files directly.

## Build and preview

From the `thermodynamics/` directory, use Python 3.10 or later. On Windows PowerShell:

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python _build/build.py
.venv\Scripts\python -m http.server 8000 --bind 127.0.0.1 --directory _site
```

On macOS and Linux, use `.venv/bin/python` for the last three commands. Open <http://127.0.0.1:8000/>. After editing, rerun the build and refresh the browser. The build replaces the generated `_site/` directory. The preview uses local assets for navigation and demonstrations. MathJax and the preferred web fonts load from CDNs.

To preview a repository subpath, serve the source directory with `python -m http.server 8000 --bind 127.0.0.1` and open <http://127.0.0.1:8000/_site/>. Relative URLs let the same build run at either address.

## Author content

- **Pages.** Add an HTML fragment under `pages/<section>/`. The first line must be `<!-- Title | Short page description. -->`. The layout supplies the document, title, page heading, landmarks, and navigation. The fragment’s path becomes its published path, minus `pages/`. Use `{{root}}` in a local URL when linking from the site root, such as `{{root}}downloads/worksheet.pdf`.
- **Lectures.** Add one file to `lectures/` using the same metadata comment. Start the body with an H2 (`##`), use H3 (`###`) for subsections, and give each heading a descriptive label. Use `$...$` for inline LaTeX and put matching `$$` delimiters on their own lines for display math. The build discovers lectures by filename, uses that order for the library and previous/next links, and generates heading IDs and the table of contents. Numeric filename prefixes set the order. Published URLs retain the filename with an `.html` extension. The [sample source](lectures/01-ideal-gas.md) shows the format.
- **Schedules.** Add dated HTML pages under `pages/courses/schedules/chme-303/` or `pages/courses/schedules/chme-501/`, for example `2027-spring.html`. Link each term from the matching schedule index. Keep course overviews and reusable materials in their respective permanent sections.
- **Downloads.** Place PDFs, presentations (`.pptx`), Python (`.py`), Julia (`.jl`), and Jupyter notebooks (`.ipynb`) in `downloads/`. Files are copied as-is. Link with the HTML `download` attribute and name the format in the link. Include any runtime requirements alongside the link.
- **Demonstrations.** Add a page under `pages/lab/` and a page-specific deferred script under `assets/js/`. Link the page from the lab index. The ideal-gas sample uses native controls, a live text result, and a canvas chart.

## Deploy to GitHub Pages

Use `thermodynamics/` as the root of its own GitHub repository. After publication is approved, commit and push the sources to the default branch. On GitHub, select **Settings → Pages → Build and deployment → Source → GitHub Actions**. Open **Actions → Publish to GitHub Pages → Run workflow**, then choose the branch to publish. The workflow builds and uploads `_site/`, and the deployment reports the site URL. Repeat the manual run after pushing changes you want to publish. The workflow is manually triggered, so a push by itself does not publish.

With a repository named `thermodynamics`, the normal project-site address is `https://<owner>.github.io/thermodynamics/`. The same output also works at a root domain. See [GitHub’s custom Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
