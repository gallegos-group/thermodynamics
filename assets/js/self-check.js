import { checkNumber } from "./workbook.js";

// Turn the answers of one skill into advice. A right answer that was a guess still asks for a review.
export function advise(answers) {
  const right = answers.filter(answer => answer.verdict === "correct");
  if (right.length === answers.length) return right.every(answer => answer.sure) ? "ready" : "refresh";
  return right.length ? "refresh" : "begin";
}

export function judge(raw, rule) {
  if (raw.trim() === "") return "open";
  if (rule.answer !== undefined) return raw === rule.answer ? "correct" : "incorrect";
  return checkNumber(raw, Number(rule.target), Number(rule.absTol), Number(rule.relTol));
}

const GROUPS = [
  ["begin", "Work through these sections", "Read the whole section with a pencil, and do the example and the “Try it”."],
  ["refresh", "Refresh these", "Something here slipped or was a guess. Read “The usual mistake” first, then the “Try it”."],
  ["ready", "You can rely on these", "No review needed. Come back if a step in the book surprises you."],
];
const VERDICTS = {
  correct: "This agrees.",
  incorrect: "This does not agree yet. Read the reasoning, and find the step where the two ways part.",
  invalid: "This is not a number that the page can read. Use a form like 0.5 or 1.5e23.",
  open: "You left this open. That is useful to know, too.",
};

function start(form) {
  const key = `thermodynamics-self-check:${form.dataset.selfCheck}:${new URL("./", document.querySelector(".brand").href).pathname}`;
  const questions = [...form.querySelectorAll("[data-question]")];
  const result = document.querySelector(".self-check-result");
  const value = question => new FormData(form).get(question.dataset.question) ?? "";
  const unsure = question => form.elements[`${question.dataset.question}-unsure`];

  const save = reviewed => {
    try {
      localStorage.setItem(key, JSON.stringify({ reviewed, answers: Object.fromEntries(
        questions.map(question => [question.dataset.question, [value(question), unsure(question).checked]])) }));
    } catch {
      // The self-check works without a saved record.
    }
  };

  const hideResult = () => {
    result.hidden = true;
    for (const question of questions) {
      question.querySelector(".self-check-verdict").hidden = true;
      question.querySelector("details").hidden = true;
      question.querySelector("details").open = false;
      delete question.dataset.verdict;
    }
  };

  const review = () => {
    const lists = { begin: [], refresh: [], ready: [] };
    for (const section of form.querySelectorAll("[data-topic]")) {
      const answers = [...section.querySelectorAll("[data-question]")].map(question => {
        const verdict = judge(value(question), question.dataset);
        const text = question.querySelector(".self-check-verdict");
        question.dataset.verdict = verdict;
        text.textContent = VERDICTS[verdict];
        text.hidden = false;
        question.querySelector("details").hidden = false;
        return { verdict, sure: !unsure(question).checked };
      });
      lists[advise(answers)].push(section);
    }
    const output = result.querySelector("div");
    output.replaceChildren();
    const add = (parent, tag, text) => {
      const element = document.createElement(tag);
      element.textContent = text;
      parent.append(element);
      return element;
    };
    for (const [name, title, advice] of GROUPS) {
      if (!lists[name].length) continue;
      add(output, "h3", title);
      add(output, "p", advice);
      const list = add(output, "ul", "");
      for (const section of lists[name]) {
        const link = add(add(list, "li", ""), "a", section.dataset.topic);
        link.href = section.dataset.guide;
      }
    }
    add(output, "p", lists.begin.length + lists.refresh.length
      ? "The reasoning now stands under each question. You can change an answer and ask for a new list at any time."
      : "Nothing on the list. Begin with the book, and enjoy it.");
    result.hidden = false;
  };

  hideResult();
  for (const element of form.querySelectorAll(".self-check-unsure, .self-check-actions")) element.hidden = false;
  for (const element of form.querySelectorAll(".self-check-review")) element.hidden = true;

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    for (const question of questions) {
      const [answer, guessed] = saved?.answers?.[question.dataset.question] ?? ["", false];
      const field = form.elements[question.dataset.question];
      if (field) field.value = answer;
      unsure(question).checked = guessed;
    }
    if (saved?.reviewed) review();
  } catch {
    // Begin with an empty form if the saved record cannot be read.
  }

  form.addEventListener("input", () => save(!result.hidden));
  form.addEventListener("submit", event => {
    event.preventDefault();
    review();
    save(true);
    result.querySelector("h2").focus();
  });
  form.addEventListener("reset", event => {
    event.preventDefault();
    for (const question of questions) {
      for (const input of question.querySelectorAll("input")) {
        if (input.type === "text") input.value = "";
        else input.checked = false;
      }
    }
    hideResult();
    try {
      localStorage.removeItem(key);
    } catch {
      // Nothing was saved.
    }
    form.querySelector("input").focus();
  });
}

if (typeof document !== "undefined") {
  for (const form of document.querySelectorAll("[data-self-check]")) start(form);
}
