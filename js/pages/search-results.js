import { search as fetchSearch } from '../api/tmdb.js';
import { createCard } from '../components/card.js';

export async function render() {
  const container = document.createElement('div');
  container.className = 'container section';

  const header = document.createElement('div');
  header.className = 'section-header';
  
  // Extract query from hash e.g. #/search?q=inception
  let q = '';
  const queryStr = location.hash.split('?')[1];
  if (queryStr) {
    const params = new URLSearchParams(queryStr);
    q = params.get('q') || '';
  }

  header.innerHTML = `<h1 class="section-title">Search Results for "${q}"</h1>`;
  
  const grid = document.createElement('div');
  grid.className = 'card-grid';

  container.appendChild(header);
  container.appendChild(grid);

  if (!q) {
    grid.innerHTML = `<p>Please enter a search term.</p>`;
    return container;
  }

  try {
    const data = await fetchSearch(q);
    
    // Filter out people for now
    const results = data.results.filter(item => item.media_type !== 'person');

    if (results.length === 0) {
      grid.innerHTML = `<p style="padding: 2rem 0; color: var(--color-text-secondary);">No movies or TV shows found.</p>`;
    } else {
      results.forEach(item => {
        grid.appendChild(createCard(item));
      });
    }

  } catch (err) {
    grid.innerHTML = `<p>Error loading search results.</p>`;
    console.error(err);
  }

  return container;
}
