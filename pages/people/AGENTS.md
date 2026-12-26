# People and history

- Use the shared biography layout and authoritative person/reference records in `content/people.json` and `content/references.json`, rendered by `_build/history.py`. Do not duplicate bibliographic or contribution data across pages.
- Verify dates, publication metadata, attribution and portrait licensing. Distinguish historical contributions from modern equations; no invented quotations or portraits. Use rights-documented local images or text fallback.
- Link contributions to real resource IDs and generate reverse links; future connections remain nonclickable until content exists. Preserve the biography's stable published URL.
- Write history stories as Markdown in `people/` and list their people, concepts, experiments and references in `content/stories.json`. A story follows one question through the evidence available at the time. Put each decision to the reader before the reply, and keep replies in `<details>`.
- Add a person when a published article uses their idea, and link each contribution to that article.
- Set `death` to null for a living person, and update it when that changes.
- Tell deaths, war work, and politics from sources, and say where the evidence is unclear.
