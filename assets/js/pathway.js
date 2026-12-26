(() => {
  const siteRoot = new URL("./", document.querySelector(".brand").href);
  const key = "thermodynamics-pathway:" + siteRoot.pathname;
  const pathway = document.querySelector("[data-pathway]");
  const banner = document.querySelector(".pathway-return");

  try {
    if (pathway) {
      sessionStorage.removeItem(key);
      pathway.addEventListener("click", event => {
        const link = event.target.closest("[data-pathway-step] a");
        if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const step = link.closest("[data-pathway-step]");
        const url = new URL(location.href);
        url.hash = step.id;
        try {
          sessionStorage.setItem(key, url.href);
        } catch {
          // Static return links are also available on every pathway resource.
        }
      });
      return;
    }

    const saved = sessionStorage.getItem(key);
    if (!saved) return;
    const url = new URL(saved);
    if (url.origin !== siteRoot.origin || !["pathways/", "courses/"].some(folder => url.pathname.startsWith(siteRoot.pathname + folder))) return;

    const link = banner.querySelector("a");
    link.href = url.href;
    banner.hidden = false;
    banner.querySelector("button").addEventListener("click", () => {
      sessionStorage.removeItem(key);
      banner.hidden = true;
      document.getElementById("main").focus();
    });
  } catch {
    // The pathway and its resource links work when session storage is blocked.
  }
})();
