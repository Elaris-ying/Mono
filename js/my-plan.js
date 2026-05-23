const planCards = document.querySelectorAll(".next-card");

planCards.forEach(card => {
  card.addEventListener("click", () => {
    planCards.forEach(item => item.classList.toggle("is-selected", item === card));

    const title = card.querySelector("h3")?.textContent?.trim();
    if (title === "Support Network") {
      window.location.href = "Support & Relational Network.html";
    }
  });
});

const planButtons = document.querySelectorAll(".small-pill-button");

planButtons.forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    const card = button.closest(".next-card");
    if (!card) return;
    planCards.forEach(item => item.classList.toggle("is-selected", item === card));

    const title = card.querySelector("h3")?.textContent?.trim();
    if (title === "Support Network") {
      window.location.href = "Support & Relational Network.html";
    }
  });
});

const taskChecks = document.querySelectorAll(".task-check");

taskChecks.forEach(check => {
  check.addEventListener("click", () => {
    const isChecked = check.classList.toggle("is-checked");
    check.setAttribute("aria-pressed", String(isChecked));
  });
});
