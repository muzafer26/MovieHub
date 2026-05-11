const THEME_KEY = 'moviehub_theme';
const COUNTRY_KEY = 'moviehub_country';

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'dark';
}

export function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
  document.documentElement.setAttribute('data-theme', theme);
  window.dispatchEvent(new CustomEvent('themeChange', { detail: { theme } }));
}

export function toggleTheme() {
  const current = getTheme();
  setTheme(current === 'dark' ? 'light' : 'dark');
}

export function getCountry() {
  return localStorage.getItem(COUNTRY_KEY) || 'IN'; // Default to India as per PRD
}

export function setCountry(code) {
  localStorage.setItem(COUNTRY_KEY, code.toUpperCase());
  window.dispatchEvent(new CustomEvent('countryChange', { detail: { country: code } }));
}

export function initPreferences() {
  document.documentElement.setAttribute('data-theme', getTheme());
}
