const nav = document.querySelector(".site-nav");
const navToggle = document.querySelector(".nav-toggle");
const pageName = document.body.dataset.page;

document.querySelectorAll(".site-nav a").forEach(link => {
  link.classList.toggle("is-active", link.dataset.page === pageName);
});

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const reflectionSteps = [
  {
    key: "barriers",
    name: "Barrier Selection",
    title: "What makes returning to\nwork difficult for you?",
    copy: "Select up to 3 barriers that feel most relevant to your situation.",
    panel: "Your selected barriers",
    note: "You can change your choices before continuing.",
    max: 3,
    items: [
      ["childcare", "Childcare responsibilities", "Managing childcare while preparing to return to work."],
      ["flexible", "Flexible work options", "Limited access to flexible hours or remote work arrangements."],
      ["confidence", "Loss of confidence", "Feeling unsure about your ability or career identity."],
      ["skills", "Skills gap", "Concern that your knowledge or skills are no longer current."],
      ["energy", "Limited time & energy", "Difficulty finding the time or energy for job preparation."],
      ["financial", "Financial pressure", "Pressure to return due to money concerns and financial needs."],
      ["supportgap", "Lack of support", "Not enough support from family, workplace, or services."],
      ["isolation", "Social isolation", "Feeling disconnected from professional networks."],
      ["bias", "Bias against career gaps", "Worry about being judged for taking a career break."]
    ]
  },
  {
    key: "emotions",
    name: "Emotions",
    title: "Name what the barrier\nis asking from you.",
    copy: "Connect each barrier with a feeling, without turning it into self-blame.",
    panel: "Emotional signals",
    note: "Research highlighted guilt, frustration, anxiety, self-doubt, and fear of judgement as moments where users get stuck.",
    max: 3,
    items: [
      ["guilt", "Guilt", "Feeling responsible for everything at home and at work."],
      ["anxiety", "Anxiety", "Worrying that one decision may affect family stability."],
      ["frustration", "Frustration", "Knowing you can work, but feeling blocked by structure."],
      ["selfdoubt", "Self-doubt", "Questioning your professional value after time away."],
      ["judgement", "Fear of judgement", "Worrying colleagues or employers will misread the career break."],
      ["overwhelm", "Emotional overload", "Too many decisions competing for limited energy."],
      ["belonging", "Loss of belonging", "Feeling out of place between parent and professional roles."],
      ["motivation", "Motivation drop", "Wanting to act, then losing momentum before starting."],
      ["freeze", "Decision freeze", "Needing reassurance before choosing the next step."]
    ]
  },
  {
    key: "impacts",
    name: "Impact",
    title: "See how it affects\nyour next step.",
    copy: "Select the behaviour pattern that feels closest to what happens after the emotion appears.",
    panel: "Practical impact",
    note: "Survey and interview findings showed emotions can delay applications, reduce motivation, and lead users to avoid visible career actions.",
    max: 3,
    items: [
      ["delay", "Delayed applications", "Putting off submitting applications even when roles look relevant."],
      ["avoidcv", "Avoided CV update", "Leaving the CV untouched because the gap feels hard to explain."],
      ["motivationloss", "Loss of motivation", "Losing energy after imagining judgement or rejection."],
      ["selfexclude", "Self-excluding from roles", "Deciding not to apply before an employer has responded."],
      ["networking", "Postponed networking", "Avoiding messages, events, or professional contact."],
      ["safeoptions", "Choosing safer options", "Considering roles below skill level to reduce pressure."],
      ["reassurance", "Seeking reassurance first", "Needing validation before taking a practical step."],
      ["microstep", "Breaking goals smaller", "Moving only when the next action feels very small."],
      ["familydelay", "Waiting for family support", "Delaying action until childcare or partner support is clearer."]
    ]
  },
  {
    key: "supports",
    name: "Support",
    title: "Suggested supports that\nmake the plan lighter.",
    copy: "These supports are generated from your barriers, emotions, and impact choices.",
    panel: "Recommended supports",
    note: "The system recommends support based on your earlier selections, so you do not need to choose again.",
    max: 3,
    items: [
      ["reset", "Quick mood reset", "A two-minute grounding prompt before job-search decisions.", "guide.html"],
      ["steps", "Step-by-step guidance", "A structured process that breaks goals into small actions.", "journal.html"],
      ["journal", "Reflective journaling", "A private space to name what happened and what you need.", "journal.html"],
      ["partner", "Partner/family conversation", "A script for asking for practical support clearly.", "toolkit.html"],
      ["flexible", "Flexible work checklist", "Questions and filters for work options before applying.", "resources.html"],
      ["peer", "Peer validation", "Stories from women who returned gradually.", "stories.html"],
      ["mentor", "Mentoring or coaching", "Lightweight guidance for CV, confidence, and planning.", "mentoring.html"],
      ["childcare", "Childcare resource planning", "Tools to make hidden scheduling work visible.", "toolkit.html"],
      ["progress", "Progress record", "A simple record of small wins and next steps.", "journal.html"]
    ]
  }
].map(step => ({
  ...step,
  items: step.items.map(([id, title, copy, target]) => ({ id, title, copy, target }))
}));

const selectionDefaults = {
  barriers: ["childcare", "confidence", "energy"],
  emotions: ["selfdoubt", "overwhelm", "motivation"],
  impacts: ["delay", "motivationloss", "microstep"],
  supports: ["steps", "partner", "peer"]
};

let currentStep = 0;
let selections = JSON.parse(localStorage.getItem("rebloom-reflection") || "null") || {
  barriers: JSON.parse(localStorage.getItem("rebloom-selected") || "[]"),
  emotions: [],
  impacts: [],
  supports: []
};

function getStepSelection(step = reflectionSteps[currentStep]) {
  const chosen = selections[step.key] || [];
  return chosen.length ? chosen : selectionDefaults[step.key];
}

function getSelectedItems(step = reflectionSteps[currentStep]) {
  const ids = getStepSelection(step);
  return ids.map(id => step.items.find(item => item.id === id)).filter(Boolean);
}

function recommendSupportIds() {
  const chosen = {
    barriers: selections.barriers || selectionDefaults.barriers,
    emotions: selections.emotions || selectionDefaults.emotions,
    impacts: selections.impacts || selectionDefaults.impacts
  };
  const scores = {
    reset: 0,
    steps: 1,
    journal: 0,
    partner: 0,
    flexible: 0,
    peer: 0,
    mentor: 0,
    childcare: 0,
    progress: 0
  };

  chosen.barriers.forEach(id => {
    if (id === "childcare") { scores.childcare += 3; scores.partner += 2; }
    if (id === "flexible") { scores.flexible += 3; scores.steps += 1; }
    if (id === "confidence" || id === "bias") { scores.peer += 2; scores.mentor += 2; scores.journal += 1; }
    if (id === "skills") { scores.mentor += 2; scores.progress += 1; }
    if (id === "energy" || id === "financial") { scores.steps += 2; scores.progress += 2; }
    if (id === "supportgap") { scores.partner += 3; scores.mentor += 1; }
    if (id === "isolation") { scores.peer += 3; scores.journal += 1; }
  });

  chosen.emotions.forEach(id => {
    if (id === "anxiety" || id === "overwhelm" || id === "freeze") { scores.reset += 3; scores.steps += 1; }
    if (id === "guilt" || id === "selfdoubt" || id === "belonging") { scores.journal += 2; scores.peer += 2; }
    if (id === "judgement") { scores.peer += 2; scores.mentor += 2; }
    if (id === "motivation" || id === "frustration") { scores.progress += 2; scores.steps += 2; }
  });

  chosen.impacts.forEach(id => {
    if (id === "delay" || id === "microstep") { scores.steps += 3; scores.progress += 2; }
    if (id === "avoidcv" || id === "selfexclude") { scores.mentor += 3; scores.journal += 1; }
    if (id === "motivationloss") { scores.progress += 3; scores.reset += 1; }
    if (id === "networking") { scores.peer += 2; scores.mentor += 1; }
    if (id === "reassurance") { scores.peer += 2; scores.reset += 1; }
    if (id === "familydelay") { scores.partner += 3; scores.childcare += 2; }
  });

  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id]) => id);
}

function syncRecommendedSupports() {
  selections.supports = recommendSupportIds();
}

function saveSelections() {
  localStorage.setItem("rebloom-reflection", JSON.stringify(selections));
  localStorage.setItem("rebloom-selected", JSON.stringify(selections.barriers || []));
}

function renderReflection() {
  const grid = document.getElementById("choice-grid");
  if (!grid) return;

  const step = reflectionSteps[currentStep];
  if (step.key === "supports") {
    syncRecommendedSupports();
    saveSelections();
  }
  document.getElementById("step-title").innerHTML = step.title.replace("\n", "<br>");
  document.getElementById("step-copy").textContent = step.copy;
  document.getElementById("step-number").textContent = currentStep + 1;
  document.getElementById("step-name").textContent = step.name;
  document.getElementById("panel-title").textContent = step.panel;
  document.getElementById("panel-note").textContent = step.note;
  document.getElementById("progress-fill").style.width = `${(currentStep + 1) * 25}%`;
  document.getElementById("back-step").style.visibility = currentStep === 0 ? "hidden" : "visible";
  document.getElementById("continue-step").textContent = currentStep === reflectionSteps.length - 1 ? "Open Suggested Support" : "Continue";

  const chosen = selections[step.key] || [];
  grid.dataset.step = step.key;
  grid.dataset.mode = step.key === "supports" ? "auto" : "choice";
  grid.innerHTML = step.items.map(item => {
    const order = chosen.indexOf(item.id) + 1;
    const tag = step.key === "supports" ? "article" : "button";
    return `<${tag} ${tag === "button" ? 'type="button"' : ""} class="choice-card${order ? " is-selected is-recommended" : ""}" data-id="${item.id}" data-order="${order || ""}">
      <strong>${item.title}</strong><span>${item.copy}</span>
    </${tag}>`;
  }).join("");

  grid.querySelectorAll(".choice-card").forEach(card => {
    card.addEventListener("click", () => {
      if (step.key === "supports") return;
      const selectedForStep = selections[step.key] || [];
      const id = card.dataset.id;
      if (selectedForStep.includes(id)) {
        selections[step.key] = selectedForStep.filter(item => item !== id);
      } else if (selectedForStep.length < step.max) {
        selections[step.key] = [...selectedForStep, id];
      }
      saveSelections();
      renderReflection();
    });
  });

  document.getElementById("selection-list").innerHTML = getSelectedItems(step).map((item, index) => (
    `<li data-order="${index + 1}">${item.title}</li>`
  )).join("");
}

function firstSuggestedSupportTarget() {
  syncRecommendedSupports();
  const supportStep = reflectionSteps.find(step => step.key === "supports");
  const first = supportStep.items.find(item => item.id === selections.supports[0]);
  return first?.target || "journal.html";
}

function animateStepChange(direction, update) {
  const screen = document.querySelector(".app-screen");
  if (!screen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }
  screen.classList.remove("slide-in-left", "slide-in-right");
  screen.classList.add(direction === "next" ? "slide-out-left" : "slide-out-right");
  window.setTimeout(() => {
    update();
    screen.classList.remove("slide-out-left", "slide-out-right");
    screen.classList.add(direction === "next" ? "slide-in-right" : "slide-in-left");
  }, 180);
  window.setTimeout(() => {
    screen.classList.remove("slide-in-left", "slide-in-right");
  }, 430);
}

const continueStep = document.getElementById("continue-step");
if (continueStep) {
  continueStep.addEventListener("click", () => {
    if (currentStep < reflectionSteps.length - 1) {
      animateStepChange("next", () => {
        currentStep += 1;
        renderReflection();
      });
    } else {
      syncRecommendedSupports();
      saveSelections();
      window.location.href = firstSuggestedSupportTarget();
    }
  });
}

const backStep = document.getElementById("back-step");
if (backStep) {
  backStep.addEventListener("click", () => {
    animateStepChange("back", () => {
      currentStep = Math.max(0, currentStep - 1);
      renderReflection();
    });
  });
}

function planItemsFor(key) {
  const step = reflectionSteps.find(item => item.key === key);
  return getSelectedItems(step);
}

function renderPlan() {
  if (!document.getElementById("plan-barriers")) return;
  const barriers = planItemsFor("barriers");
  const emotions = planItemsFor("emotions");
  const impacts = planItemsFor("impacts");
  const supports = planItemsFor("supports");
  const focus = supports[0] || { title: "Step-by-step guidance", copy: "Break goals into small actions." };

  document.getElementById("plan-focus").textContent = focus.title;
  document.getElementById("plan-focus-copy").textContent = focus.copy;
  document.getElementById("script-output").textContent = `When I notice ${emotions[0].title.toLowerCase()}, I can choose ${focus.title.toLowerCase()} before deciding what to do next.`;
  document.getElementById("plan-barriers").innerHTML = barriers.map(item => `<li>${item.title}</li>`).join("");
  document.getElementById("task-list").innerHTML = [
    `Use: ${focus.title}.`,
    `Name the impact: ${impacts[0].title}.`,
    "Save one small action before opening job listings."
  ].map((task, index) => `<label><input type="checkbox" ${index === 0 ? "checked" : ""}> <span>${task}</span></label>`).join("");
}

const journalTypes = [
  ["signal", "Signal"],
  ["tiny-action", "Tiny action"],
  ["support", "Support need"],
  ["win", "Small win"]
];

function storedJournalEntries() {
  return JSON.parse(localStorage.getItem("rebloom-journal") || "[]");
}

function saveJournalEntries(entries) {
  localStorage.setItem("rebloom-journal", JSON.stringify(entries));
}

function renderJournalEntries(filter = "all") {
  const list = document.getElementById("journal-list");
  if (!list) return;
  const entries = storedJournalEntries();
  const visible = filter === "all" ? entries : entries.filter(entry => entry.type === filter);
  if (!visible.length) {
    list.innerHTML = `<article class="journal-empty">No saved entries yet.</article>`;
    return;
  }
  list.innerHTML = visible.map(entry => {
    const type = journalTypes.find(item => item[0] === entry.type)?.[1] || "Note";
    return `<article class="journal-entry">
      <div><span class="pill pill-blue">${type}</span><time>${entry.date}</time></div>
      <h3>${entry.title}</h3>
      <p>${entry.body}</p>
    </article>`;
  }).join("");
}

const journalForm = document.getElementById("journal-form");
if (journalForm) {
  renderJournalEntries();
  journalForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(journalForm);
    const title = String(data.get("title") || "").trim();
    const body = String(data.get("body") || "").trim();
    const type = String(data.get("type") || "signal");
    if (!title || !body) return;
    const entries = storedJournalEntries();
    entries.unshift({
      id: Date.now(),
      type,
      title,
      body,
      date: new Date().toLocaleDateString("en-AU", { day: "2-digit", month: "short", year: "numeric" })
    });
    saveJournalEntries(entries);
    journalForm.reset();
    renderJournalEntries(document.querySelector(".filter-button.is-active")?.dataset.filter || "all");
  });
}

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("is-active", item === button));
    renderJournalEntries(button.dataset.filter);
  });
});

const resources = {
  parenting: ["Parenting Support", "Build a Childcare Routine That Works", "Create a simple daily structure around childcare, personal time, and gentle work preparation.", [["Flexible Work Checklist", "Prepare before job searching."], ["Shared Childcare Planner", "Make hidden workload visible."], ["Morning routine tips", "Plan childcare, meals, and personal preparation."]]],
  job: ["Job Guidance", "Update one section of your CV", "Start with one role, one skill, or one sentence. No full rewrite needed.", [["Career-gap Script", "Describe your break with confidence."], ["Interview Warm-up", "Prepare two short answers."], ["Industry Quick Update", "Read what changed recently."]]],
  wellbeing: ["Wellbeing", "A 2-minute anxiety reset", "A short grounding exercise before making decisions or applying for work.", [["Confidence Reset Guide", "Short prompts for hard days."], ["Body Signal Check", "Separate anxiety from ability."], ["Gentle decision timer", "Choose one small next action."]]],
  family: ["Family Communication", "Family Support Script", "Ask for practical help clearly and make invisible workload easier to discuss.", [["Conversation Guide", "Start a calm support discussion."], ["Common Misunderstandings", "What family may overlook."], ["Support Circle Map", "Identify who can help with what."]]]
};

let activeTopic = "parenting";

function renderResources() {
  const featured = document.getElementById("featured-guide");
  if (!featured) return;
  const [label, title, copy, guides] = resources[activeTopic];
  featured.innerHTML = `<span class="module-icon">+</span><h3>${title}</h3><p>${copy}</p><a class="button button-secondary" href="guide.html">Open guide</a>`;
  document.getElementById("recommended-guides").innerHTML = guides.map(guide => `<article><strong>${guide[0]}</strong><p>${guide[1]}</p></article>`).join("");
  renderModuleResults();
}

function renderModuleResults() {
  const target = document.getElementById("module-results");
  if (!target) return;
  const query = (document.getElementById("resource-search")?.value || "").toLowerCase();
  const modules = Object.entries(resources).flatMap(([topic, data]) => data[3].map(guide => ({ topic, label: data[0], title: guide[0], copy: guide[1] })));
  target.innerHTML = modules.filter(module => !query || `${module.label} ${module.title} ${module.copy}`.toLowerCase().includes(query)).map(module => `
    <article>
      <span class="module-tag module-tag-${module.topic}">${module.label}</span>
      <div><strong>${module.title}</strong><p>${module.copy}</p></div>
      <a href="guide.html">Read →</a>
    </article>
  `).join("");
}

document.querySelectorAll(".topic-button").forEach(button => {
  button.addEventListener("click", () => {
    activeTopic = button.dataset.topic;
    document.querySelectorAll(".topic-button").forEach(item => item.classList.toggle("is-active", item === button));
    renderResources();
  });
});

document.getElementById("resource-search")?.addEventListener("input", renderModuleResults);

renderReflection();
renderPlan();
renderResources();
renderJournalEntries();
