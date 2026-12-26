# Scientific articles

- Use Markdown with first-line `<!-- Title | Description -->`, H2/H3 headings and established math delimiters. Read the target article and only needed prerequisites/related sections; use registry IDs to locate them.
- Motivate physically, derive clearly, distinguish exact relations, models and approximations, define symbols and units, explain limits and relevant physical consequences. Preserve existing depth and wording unless revision is requested.
- Register substantial section concepts without splitting coherent derivations. Preserve heading anchors and URLs; to reword a published heading, keep its anchor with `## New title {#old-anchor}`. Use existing experiment embeds and reference/people associations when available.
- Check affected equations, references, units and rendered math; use shared conventions. Do not add unrelated advanced theory. Record deferred investigations instead.
- Place each article in `content/book.json`. The build writes its neighbors and branches, so end the source with the last section. Use $k_BT$, $\mathcal Z$ for the compressibility factor, and $Z$ for the partition function.
