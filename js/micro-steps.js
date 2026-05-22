const microSteps = document.querySelectorAll(".micro-step");

function setStepComplete(step, isComplete) {
  const check = step.querySelector(".step-check");
  const status = step.querySelector(".step-status");
  step.classList.toggle("is-complete", isComplete);
  check?.classList.toggle("is-checked", isComplete);
  check?.setAttribute("aria-pressed", String(isComplete));
  if (status && isComplete) {
    status.textContent = "Done";
    status.className = "step-status step-status-done";
  }
}

microSteps.forEach(step => {
  const check = step.querySelector(".step-check");
  const status = step.querySelector(".step-status");

  check?.addEventListener("click", () => {
    const nextState = !step.classList.contains("is-complete");
    setStepComplete(step, nextState);
  });

  status?.addEventListener("click", () => {
    setStepComplete(step, true);
  });
});
