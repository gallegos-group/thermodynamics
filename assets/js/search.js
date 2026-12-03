const form = document.querySelector(".site-search");
const input = form.querySelector('input[type="search"]');
const results = document.getElementById("search-results");
const status = document.getElementById("search-status");
const pages = Array.from(results.children, item => ({
  item,
  text: item.dataset.search.toLocaleLowerCase()
}));

function filter() {
  const terms = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const { item, text } of pages) {
    const matches = terms.every(term => text.includes(term));
    item.hidden = !matches;
    count += Number(matches);
  }
  status.textContent = count === 1 ? "1 page found" : count + " pages found";
}

input.value = new URLSearchParams(location.search).get("q") || "";
input.addEventListener("input", filter);
form.addEventListener("submit", event => {
  event.preventDefault();
  const url = new URL(location.href);
  const query = input.value.trim();
  if (query) url.searchParams.set("q", query);
  else url.searchParams.delete("q");
  history.replaceState(null, "", url);
  filter();
});
filter();
