import { toggleTheme, getTheme } from '../store/preferences.js';
import { getWatchlist } from '../store/watchlist.js';
import { initSearch } from './search.js';

export function renderHeader() {
  const header = document.createElement('header');
  header.className = 'app-header';

  header.innerHTML = `
    <div class="header-left">
      <a href="#/" class="brand-logo">MOVIEHUB</a>
      <nav class="nav-links">
        <a href="#/" data-route="/">Home</a>
        <a href="#/browse" data-route="/browse">Browse</a>
      </nav>
    </div>
    <div class="header-right">
      <button class="icon-btn" aria-label="Search">
        <i data-lucide="search"></i>
      </button>
      <a href="#/watchlist" class="icon-btn" aria-label="Watchlist">
        <i data-lucide="bookmark"></i>
      </a>
      <button class="icon-btn theme-toggle" aria-label="Toggle Theme">
        <i data-lucide="${getTheme() === 'dark' ? 'sun' : 'moon'}"></i>
      </button>
    </div>
  `;

  // Init Search
  initSearch(header);

  // Theme toggle
  const themeToggle = header.querySelector('.theme-toggle');
  themeToggle.addEventListener('click', () => {
    toggleTheme();
    themeToggle.innerHTML = `<i data-lucide="${getTheme() === 'dark' ? 'sun' : 'moon'}"></i>`;
    if (window.lucide) window.lucide.createIcons({ root: themeToggle });
  });

  // Active state for links based on hash
  const updateActiveLink = () => {
    const hash = location.hash.replace('#', '') || '/';
    header.querySelectorAll('.nav-links a').forEach(a => {
      const route = a.getAttribute('data-route');
      if (route === '/' && hash === '/') {
        a.classList.add('active');
      } else if (route !== '/' && hash.startsWith(route)) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  };

  window.addEventListener('hashchange', updateActiveLink);
  // Initial call
  setTimeout(updateActiveLink, 0);

  return header;
}
