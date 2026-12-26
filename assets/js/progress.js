// Done marks for guided pathways. They stay in this browser and nothing is sent anywhere.
(() => {
  const siteRoot = new URL("./", document.querySelector(".brand").href);
  const storageKey = pathway => "thermodynamics-progress:" + siteRoot.pathname + ":" + pathway;
  const read = pathway => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey(pathway)));
      return new Set(Array.isArray(saved) ? saved : []);
    } catch {
      return new Set();
    }
  };
  try {
    localStorage.getItem("thermodynamics-progress");
  } catch {
    return; // Without storage the pathway works as a plain list.
  }

  function mark(container, pathway, stop, text, changed) {
    const label = document.createElement("label");
    label.className = "pathway-done";
    const box = document.createElement("input");
    box.type = "checkbox";
    label.append(box, " " + text);
    box.addEventListener("change", () => {
      const done = read(pathway);
      if (box.checked) done.add(stop);
      else done.delete(stop);
      try {
        localStorage.setItem(storageKey(pathway), JSON.stringify([...done]));
      } catch {
        // The mark lasts until the page is closed.
      }
      changed?.();
    });
    container.append(label);
    return () => { box.checked = read(pathway).has(stop); };
  }

  const updates = [];
  const page = document.querySelector("[data-progress]");
  if (page) {
    const pathway = page.dataset.progress;
    const steps = [...page.querySelectorAll("[data-pathway-step]")];
    const summary = document.createElement("p");
    summary.className = "pathway-progress";
    summary.setAttribute("role", "status");
    page.querySelector(".pathway-steps, .pathway-stage").before(summary);
    const count = () => {
      const done = read(pathway);
      const open = steps.find(step => !done.has(step.id));
      const total = steps.length;
      summary.textContent = `${total - steps.filter(step => !done.has(step.id)).length} of ${total} stops done. `;
      if (open) {
        const link = document.createElement("a");
        link.href = "#" + open.id;
        link.textContent = done.size ? "Continue with the next open stop" : "Go to the first stop";
        summary.append(link);
      }
    };
    for (const step of steps) updates.push(mark(step, pathway, step.id, "Done", count));
    updates.push(count);
  }
  for (const stop of document.querySelectorAll("[data-progress-stop]")) {
    updates.push(mark(stop, stop.dataset.progressStop, stop.dataset.stop,
      "I can explain this stop with everything closed"));
  }
  const refresh = () => updates.forEach(update => update());
  refresh();
  window.addEventListener("pageshow", refresh);
})();
