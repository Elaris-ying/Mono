const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const pageLinks = document.querySelectorAll('[data-page]');
const pages = document.querySelectorAll('.page');
const toast = document.querySelector('.toast');
const taskCheckboxes = document.querySelectorAll('.task-checkbox');
const tipButtons = document.querySelectorAll('[data-tip]');

function showPage(pageId) {
  const targetPage = document.getElementById(pageId);

  if (!targetPage) {
    return;
  }

  pages.forEach((page) => {
    page.classList.toggle('active-page', page.id === pageId);
  });

  document.querySelectorAll('.nav-link[data-page]').forEach((link) => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  navLinks?.classList.remove('open');
  navToggle?.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(message) {
  if (!toast || !message) {
    return;
  }

  toast.textContent = message;
  toast.classList.add('show');

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 3600);
}

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

pageLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const pageId = link.dataset.page;

    if (!pageId) {
      return;
    }

    event.preventDefault();
    history.pushState(null, '', `#${pageId}`);
    showPage(pageId);
  });
});

taskCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener('change', () => {
    const card = checkbox.closest('.task-card');
    card?.classList.toggle('completed', checkbox.checked);

    const completedCount = document.querySelectorAll('.task-checkbox:checked').length;

    if (checkbox.checked) {
      showToast(`Nice. ${completedCount} micro-step${completedCount === 1 ? '' : 's'} completed today.`);
    }
  });
});

tipButtons.forEach((button) => {
  button.addEventListener('click', () => {
    showToast(button.dataset.tip);
  });
});

window.addEventListener('popstate', () => {
  const pageId = window.location.hash.replace('#', '') || 'home';
  showPage(pageId);
});

const initialPage = window.location.hash.replace('#', '') || 'home';
showPage(initialPage);
