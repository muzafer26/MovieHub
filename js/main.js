import { initRouter } from './router.js';
import { initPreferences, toggleTheme } from './store/preferences.js';

async function initHeader() {
  const headerContainer = document.getElementById('header-container');
  // Dynamic import header to keep main.js clean
  const headerModule = await import('./components/header.js');
  headerContainer.appendChild(headerModule.renderHeader());
}

function initApp() {
  initPreferences();
  initHeader().then(() => {
    initRouter();
  });
}

// Start the application
initApp();
