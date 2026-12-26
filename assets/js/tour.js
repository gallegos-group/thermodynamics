// Copy guide texts, and remember in this browser which stops of the tour are done.
(() => {
  const key = "thermodynamics-tour:" + new URL("./", document.querySelector(".brand").href).pathname;

  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  };

  for (const button of document.querySelectorAll("[data-copy]")) {
    const text = document.getElementById(button.dataset.copy);
    const status = button.parentElement.querySelector('[role="status"]');
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text.textContent);
        status.textContent = "Copied. Paste it into a new chat.";
      } catch {
        // Without access to the clipboard, select the text for a manual copy.
        text.closest("details").open = true;
        getSelection().selectAllChildren(text);
        status.textContent = "The text is selected. Copy it with your keyboard or menu.";
      }
    });
  }

  for (const box of document.querySelectorAll("input[data-tour-stop]")) {
    const stop = box.dataset.tourStop;
    box.disabled = false;
    box.checked = read().includes(stop);
    box.addEventListener("change", () => {
      const stops = read().filter(other => other !== stop);
      if (box.checked) stops.push(stop);
      try {
        localStorage.setItem(key, JSON.stringify(stops));
      } catch {
        // The tour works without a saved record.
      }
    });
  }

  const progress = document.querySelector("[data-tour-progress]");
  if (progress) {
    const steps = [...document.querySelectorAll("[data-stop]")];
    const show = () => {
      const done = read();
      for (const step of steps) step.classList.toggle("tour-finished", done.includes(step.dataset.stop));
      const next = steps.find(step => !done.includes(step.dataset.stop));
      const count = steps.filter(step => done.includes(step.dataset.stop)).length;
      progress.hidden = count === 0;
      progress.querySelector("span").textContent = `You have finished ${count} of ${steps.length} stops.`;
      const link = progress.querySelector("a");
      link.hidden = !next;
      if (next) {
        const target = next.querySelector("h3 a");
        link.href = target.href;
        link.textContent = "Go on with " + target.textContent;
      }
    };
    show();
    // The browser may restore this page after a stop was marked as done.
    addEventListener("pageshow", show);
  }
})();
