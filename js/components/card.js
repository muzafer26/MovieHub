import { imgUrl, getWatchProviders } from '../api/tmdb.js';
import { isInWatchlist, addToWatchlist, removeFromWatchlist } from '../store/watchlist.js';
import { getCountry } from '../store/preferences.js';

export function createCard(item) {
  const type = item.media_type || (item.name ? 'tv' : 'movie');
  const id = item.id;
  const title = item.title || item.name;
  const date = item.release_date || item.first_air_date;
  const year = date ? date.split('-')[0] : '';
  const rating = item.vote_average ? item.vote_average.toFixed(1) : 'NR';
  const posterPath = item.poster_path;
  
  const inList = isInWatchlist(id, type);
  
  const ratingClass = rating >= 7.5 ? 'rating-high' : rating >= 5 ? 'rating-mid' : 'rating-low';

  const el = document.createElement('div');
  el.className = 'movie-card';
  el.onclick = () => {
    window.location.hash = `/${type}/${id}`;
  };

  const img = document.createElement('img');
  img.src = imgUrl(posterPath, 'w342');
  img.alt = title;
  img.loading = 'lazy';
  // Fallback if no image
  img.onerror = () => {
    img.src = 'https://via.placeholder.com/342x513/1a1a1a/ffffff?text=' + encodeURIComponent(title);
  };

  const overlay = document.createElement('div');
  overlay.className = 'card-overlay';
  
  overlay.innerHTML = `
    <h3 class="card-title">${title}</h3>
    <div class="card-meta">
      <span>${year}</span>
      <span class="badge" style="background: rgba(255,255,255,0.2)">${type === 'tv' ? 'TV' : 'MOVIE'}</span>
    </div>
    <div class="card-providers" style="display: flex; gap: 4px; margin-bottom: var(--spacing-sm); flex-wrap: wrap;"></div>
    <div class="card-actions">
      <div class="rating-circle ${ratingClass}">
        ${rating}
      </div>
      <button class="icon-btn watchlist-btn" title="${inList ? 'Remove from Watchlist' : 'Add to Watchlist'}" aria-label="Watchlist">
        <i data-lucide="${inList ? 'bookmark-check' : 'bookmark'}"></i>
      </button>
    </div>
  `;

  const providersContainer = overlay.querySelector('.card-providers');
  
  // Fetch providers async
  getWatchProviders(type, id).then(data => {
    const country = getCountry();
    if (data && data.results && data.results[country]) {
      const providers = data.results[country];
      // Collect flatrate (streaming) providers
      if (providers.flatrate) {
        const toShow = providers.flatrate.slice(0, 3); // show max 3 on card
        let html = '';
        toShow.forEach(p => {
          html += `<img src="${imgUrl(p.logo_path, 'w45')}" alt="${p.provider_name}" title="${p.provider_name}" style="width: 20px; height: 20px; border-radius: 4px; object-fit: cover;">`;
        });
        if (providers.flatrate.length > 3) {
          html += `<span style="font-size: 10px; color: var(--color-text-secondary); display: flex; align-items: center;">+${providers.flatrate.length - 3}</span>`;
        }
        providersContainer.innerHTML = html;
      }
    }
  }).catch(err => console.error(err));

  // Prevent routing when clicking watchlist button
  const watchlistBtn = overlay.querySelector('.watchlist-btn');
  watchlistBtn.onclick = (e) => {
    e.stopPropagation();
    if (isInWatchlist(id, type)) {
      removeFromWatchlist(id, type);
      watchlistBtn.innerHTML = `<i data-lucide="bookmark"></i>`;
    } else {
      addToWatchlist({ ...item, type });
      watchlistBtn.innerHTML = `<i data-lucide="bookmark-check"></i>`;
    }
    // Re-initialize icon for this button
    if (window.lucide) {
      window.lucide.createIcons({ root: watchlistBtn });
    }
  };

  el.appendChild(img);
  el.appendChild(overlay);

  return el;
}
