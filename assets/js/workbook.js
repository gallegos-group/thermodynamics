const REAL_NUMBER = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;

export function checkNumber(raw, target, absTolerance, relTolerance) {
  const text = raw.trim();
  const value = Number(text);
  if (!REAL_NUMBER.test(text) || !Number.isFinite(value)) return "invalid";

  let error = Math.abs(value - target);
  let tolerance = Math.max(absTolerance, relTolerance * Math.abs(target));
  if (!Number.isFinite(error)) {
    // Opposite signs near the finite limit can overflow the subtraction.
    error = Math.abs(value / 2 - target / 2);
    tolerance = Math.max(absTolerance / 2, relTolerance * Math.abs(target / 2));
  }
  return error <= tolerance ? "correct" : "incorrect";
}

if (typeof document !== "undefined") {
  for (const form of document.querySelectorAll("form[data-numerical-check]")) {
    const input = form.querySelector("input");
    const status = form.querySelector('[role="status"]');
    const { target, absTol, relTol, feedback } = form.dataset;
    form.addEventListener("submit", event => {
      event.preventDefault();
      const result = checkNumber(input.value, Number(target), Number(absTol), Number(relTol));
      status.textContent = result === "invalid" ? "Enter a finite number in the requested units."
        : result === "correct" ? "Your value agrees with the expected result." : feedback;
    });
    form.hidden = false;
  }
}
