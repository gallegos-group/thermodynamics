// Notes that a reader writes on activity pages. They stay in this browser.
(() => {
  const siteRoot = new URL("./", document.querySelector(".brand").href);
  const key = "thermodynamics-notebook:" + siteRoot.pathname;
  const page = decodeURIComponent(location.pathname.slice(siteRoot.pathname.length));
  let notes = {};
  let kept = true;
  try {
    notes = JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    kept = false;
  }

  for (const box of document.querySelectorAll("[data-notebook]")) {
    const area = box.querySelector("textarea");
    const status = box.querySelector("p");
    const saved = () => { status.textContent = kept ? "Kept in this browser only." : "This browser does not keep notes. Copy them before you leave."; };
    area.value = notes[page]?.entries?.[area.id]?.text ?? "";
    area.disabled = false;
    saved();
    area.addEventListener("input", () => {
      // Another tab may have written in the meantime.
      try { notes = JSON.parse(localStorage.getItem(key)) || {}; } catch { /* Keep the notes of this page. */ }
      const entry = notes[page] ??= { entries: {} };
      entry.title = document.querySelector("h1").textContent;
      entry.entries[area.id] = { label: box.querySelector("label").textContent, text: area.value };
      try { localStorage.setItem(key, JSON.stringify(notes)); kept = true; } catch { kept = false; }
      saved();
    });
  }

  const pages = document.querySelector("[data-notebook-pages]");
  if (!pages) return;
  const filled = Object.values(notes).map(({ title, entries }) => ({ title, entries: Object.values(entries).filter(({ text }) => text.trim()) }))
    .filter(({ entries }) => entries.length);
  const list = pages.querySelector("div");
  if (!filled.length) {
    list.textContent = "Your notebook is still empty in this browser.";
    return;
  }
  for (const { title, entries } of filled) {
    const section = document.createElement("section"), heading = document.createElement("h3");
    heading.textContent = title;
    section.append(heading);
    for (const { label, text } of entries) {
      const line = document.createElement("p"), name = document.createElement("strong");
      name.textContent = label + " ";
      line.append(name, text);
      section.append(line);
    }
    list.append(section);
  }
  const button = pages.querySelector("button");
  button.hidden = false;
  button.addEventListener("click", () => {
    const text = filled.map(({ title, entries }) => `${title}\n\n${entries.map(entry => `${entry.label}\n${entry.text}`).join("\n\n")}`).join("\n\n\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text + "\n"], { type: "text/plain" }));
    link.download = "my-thermodynamics-notebook.txt";
    link.click();
    URL.revokeObjectURL(link.href);
  });
})();
