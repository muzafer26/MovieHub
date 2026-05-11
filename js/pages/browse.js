import { discover } from '../api/tmdb.js';
import { createCard } from '../components/card.js';

export async function render() {
  const container = document.createElement('div');
  container.className = 'container section';

  const header = document.createElement('div');
  header.className = 'section-header';
  header.innerHTML = `<h1 class="section-title">Browse Movies</h1>`;
  
  const grid = document.createElement('div');
  grid.className = 'card-grid';

  container.appendChild(header);
  container.appendChild(grid);

  // Initial fetch (can be improved with infinite scroll later)
  try {
    const data = await discover('movie', { sort_by: 'popularity.desc' });
    
    data.results.forEach(item => {
      grid.appendChild(createCard(item));
    });

  } catch (err) {
    grid.innerHTML = `<p>Error loading content.</p>`;
    console.error(err);
  }

  return container;
}
