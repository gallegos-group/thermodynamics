export const speedOptions = [1, 8, 64, 256].map(
  count => [count, count + (count === 1 ? " attempt per redraw" : " attempts per redraw")]
);

export function playback(root, fields, step, render) {
  let pending = null;
  let previousRender = 0;

  function pause() {
    if (pending !== null) cancelAnimationFrame(pending);
    pending = null;
    fields.play.textContent = "Play";
    fields.step.disabled = false;
  }

  function frame(now) {
    if (!root.isConnected) {
      pause();
      return;
    }
    if (now - previousRender >= 32) {
      const batch = Number(fields.speed.value);
      for (let i = 0; i < batch; i++) step();
      previousRender = now;
      render(batch);
    }
    pending = requestAnimationFrame(frame);
  }

  fields.play.addEventListener("click", () => {
    if (pending !== null) {
      pause();
    } else {
      fields.play.textContent = "Pause";
      fields.step.disabled = true;
      pending = requestAnimationFrame(frame);
    }
  });
  fields.step.addEventListener("click", () => {
    step();
    render();
  });
  window.addEventListener("pagehide", pause);
  return pause;
}
