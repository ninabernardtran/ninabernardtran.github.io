// Tab navigation
const pages = [...document.querySelectorAll('.page')];
const tabs = [...document.querySelectorAll('.tab')];

function showPage(id) {
  if (!pages.some((page) => page.id === id)) id = 'about';
  pages.forEach((page) => page.classList.toggle('active', page.id === id));
  tabs.forEach((tab) => {
    tab.setAttribute('aria-selected', String(tab.dataset.page === id));
  });
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    showPage(tab.dataset.page);
    history.replaceState(null, '', '#' + tab.dataset.page);
  });
});
showPage(location.hash.slice(1));
addEventListener('hashchange', () => showPage(location.hash.slice(1)));

// Light / dark theme toggle
const themeButton = document.getElementById('theme');

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  themeButton.textContent = isDark ? '☀ Light' : '☾ Dark';
  themeButton.setAttribute('aria-label', 'Switch to ' + (isDark ? 'light' : 'dark') + ' mode');
}

themeButton.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  try {
    localStorage.setItem('nina-theme', nextTheme);
  } catch (error) {
    // The switch still works if browser storage is unavailable.
  }
  updateThemeButton();
});
updateThemeButton();
  
  // Respect reduced-motion settings for decorative video previews.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function syncVideoMotion() {
    document.querySelectorAll('.card-video').forEach((video) => {
      if (reducedMotion.matches) {
        video.pause();
        video.controls = true;
      } else {
        video.controls = false;
        video.play().catch(() => {});
      }
    });
  }
  reducedMotion.addEventListener('change', syncVideoMotion);
  syncVideoMotion();
