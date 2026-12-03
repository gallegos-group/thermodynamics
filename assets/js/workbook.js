for (const form of document.querySelectorAll("form[data-answer]")) {
  const input = form.querySelector("input");
  const status = form.querySelector('[role="status"]');
  form.hidden = false;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const error = Math.abs(input.valueAsNumber - Number(form.dataset.answer));
    status.textContent = error <= Number(form.dataset.tolerance)
      ? "That agrees with the reversible work calculation."
      : "Try again. Check the sign and convert from joules to kilojoules.";
  });
}
