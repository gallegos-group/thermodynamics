const filters = document.querySelector("#people-filters");
const directory = document.querySelector("#people-directory");
const status = document.querySelector("#people-status");
const normalize = (value) => value.normalize("NFD").replace(/\p{Mark}/gu, "").toLowerCase();
const people = Array.from(directory.querySelectorAll("[data-person]"), (card) => ({
  card,
  nameOrder: Number(card.dataset.order),
  birth: Number(card.dataset.birth),
  categories: card.dataset.categories.split(" "),
  text: normalize(card.textContent + " " + card.dataset.aliases),
}));

function updateDirectory() {
  const form = new FormData(filters);
  const terms = normalize(form.get("query")).trim().split(/\s+/);
  const category = form.get("category");
  const chronological = form.get("order") === "birth";
  let count = 0;
  people.sort((a, b) => (chronological ? a.birth - b.birth : 0) || a.nameOrder - b.nameOrder);
  for (const person of people) {
    const visible = (!category || person.categories.includes(category))
      && terms.every((term) => person.text.includes(term));
    person.card.hidden = !visible;
    count += Number(visible);
    directory.append(person.card);
  }
  status.textContent = count === 1 ? "1 person" : `${count} people`;
}

filters.addEventListener("input", updateDirectory);
filters.addEventListener("submit", (event) => event.preventDefault());
filters.hidden = false;
updateDirectory();
