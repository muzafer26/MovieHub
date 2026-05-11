import { getWatchlist } from '../store/watchlist.js';
import { createCard } from '../components/card.js';

export async function render() {
  const container = document.createElement('div');
  container.className = 'container section';

  const header = document.createElement('div');
  header.className = 'section-header';
  
  const list = getWatchlist();
  
  header.innerHTML = `
    <h1 class="section-title">My Watchlist <span style="font-size: var(--text-base); color: var(--color-text-secondary); margin-left: 8px; font-weight: normal; font-family: var(--font-body);">${list.length} Items</span></h1>
  `;
  
  container.appendChild(header);

  if (list.length === 0) {
    const emptyState = document.createElement('div');
    emptyState.style.textAlign = 'center';
    emptyState.style.padding = 'var(--spacing-2xl) 0';
    emptyState.innerHTML = `
      <i data-lucide="film" style="width: 64px; height: 64px; color: var(--color-text-muted); margin-bottom: var(--spacing-md);"></i>
      <h2 style="margin-bottom: var(--spacing-sm);">Your watchlist is empty</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-lg);">Start adding movies and TV shows you want to watch.</p>
      <button class="btn btn-primary" onclick="location.hash='#/browse'">Browse Content</button>
    `;
    container.appendChild(emptyState);
    return container;
  }

  const grid = document.createElement('div');
  grid.className = 'card-grid';

  list.forEach(item => {
    grid.appendChild(createCard(item));
  });

  container.appendChild(grid);

  return container;
}
