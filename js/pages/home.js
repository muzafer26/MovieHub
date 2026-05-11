import { getTrending, getPopular, getTopRated } from '../api/tmdb.js';
import { createHero } from '../components/hero.js';
import { createRow } from '../components/row.js';

export async function render() {
  const container = document.createElement('div');
  
  try {
    // Show some skeleton loaders if needed, or just fetch directly
    const [trending, popularMovies, popularTv, topRated] = await Promise.all([
      getTrending(),
      getPopular('movie'),
      getPopular('tv'),
      getTopRated('movie')
    ]);

    // 1. Hero
    if (trending.results && trending.results.length > 0) {
      container.appendChild(createHero(trending.results));
    }

    // 2. Rows
    container.appendChild(createRow('Trending This Week', trending.results));
    container.appendChild(createRow('Popular Movies', popularMovies.results));
    container.appendChild(createRow('Popular TV Shows', popularTv.results));
    container.appendChild(createRow('Top Rated Movies', topRated.results));

  } catch (err) {
    container.innerHTML = `<p style="text-align:center; padding: 2rem;">Failed to load homepage data. Check your API keys and network.</p>`;
    console.error(err);
  }

  return container;
}
