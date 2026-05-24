const planCards = document.querySelectorAll(".next-card");

function openLinkedPlanCard(card) {
  const title = card.querySelector("h3")?.textContent?.trim();

  if (title === "Identity & Skills Hub") {
    window.location.href = "Identity & Skills Hub.html";
  }

  if (title === "Support Network") {
    window.location.href = "Support & Relational Network.html";
  }
}

planCards.forEach(card => {
  card.addEventListener("click", () => {
    planCards.forEach(item => item.classList.toggle("is-selected", item === card));
    openLinkedPlanCard(card);
  });
});

const planButtons = document.querySelectorAll(".small-pill-button");

planButtons.forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    const card = button.closest(".next-card");
    if (!card) return;
    planCards.forEach(item => item.classList.toggle("is-selected", item === card));
    openLinkedPlanCard(card);
  });
});

const taskChecks = document.querySelectorAll(".task-check");

taskChecks.forEach(check => {
  check.addEventListener("click", () => {
    const isChecked = check.classList.toggle("is-checked");
    check.setAttribute("aria-pressed", String(isChecked));
  });
});
