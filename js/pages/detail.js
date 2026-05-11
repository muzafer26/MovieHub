import { getDetail, imgUrl, getWatchProviders } from '../api/tmdb.js';
import { createTrailerModal } from '../components/modal.js';
import { getCountry } from '../store/preferences.js';

export async function render(type) {
  const container = document.createElement('div');
  container.className = 'detail-page';

  // Extract ID from hash e.g. #/movie/123
  const hashParts = location.hash.split('/');
  const id = hashParts[hashParts.length - 1];

  if (!id) {
    container.innerHTML = `<div class="container section"><h2>Invalid ID</h2></div>`;
    return container;
  }

  try {
    const data = await getDetail(type, id);
    
    // Build hero
    const hero = document.createElement('div');
    hero.className = 'hero';
    
    const bgContainer = document.createElement('div');
    bgContainer.className = 'hero-bg';
    bgContainer.innerHTML = `<img src="${imgUrl(data.backdrop_path, 'original')}" alt="Backdrop">`;
    
    const gradient = document.createElement('div');
    gradient.className = 'hero-gradient';
    
    const content = document.createElement('div');
    content.className = 'hero-content';
    
    const title = data.title || data.name;
    const year = (data.release_date || data.first_air_date || '').split('-')[0];
    const rating = data.vote_average ? data.vote_average.toFixed(1) : 'NR';
    const runtime = data.runtime ? `${data.runtime}m` : (data.episode_run_time && data.episode_run_time[0] ? `${data.episode_run_time[0]}m` : '');
    const genres = data.genres.map(g => g.name).join(', ');
    
    content.innerHTML = `
      <h1 class="hero-title">${title}</h1>
      <p style="font-style: italic; color: var(--color-text-secondary); margin-bottom: 8px;">${data.tagline || ''}</p>
      <div class="hero-meta">
        <span class="rating">★ ${rating}</span>
        <span>${year}</span>
        ${runtime ? `<span>${runtime}</span>` : ''}
        <span style="color: var(--color-text-secondary); font-size: var(--text-sm);">${genres}</span>
      </div>
      <p class="hero-overview">${data.overview}</p>
      <div class="hero-actions" style="margin-bottom: var(--spacing-lg);">
        <button class="btn btn-primary" id="watch-now-btn">
          <i data-lucide="play"></i> Watch Trailer
        </button>
      </div>
      <div id="streaming-badges" style="display: flex; gap: var(--spacing-sm); flex-wrap: wrap;"></div>
    `;

    hero.appendChild(bgContainer);
    hero.appendChild(gradient);
    hero.appendChild(content);
    container.appendChild(hero);

    // Fetch and render Streaming badges via TMDB
    const badgesContainer = content.querySelector('#streaming-badges');
    getWatchProviders(type, id).then(providerData => {
      const country = getCountry();
      if (providerData && providerData.results && providerData.results[country]) {
        const providers = providerData.results[country];
        if (providers.flatrate && providers.flatrate.length > 0) {
          let badgesHTML = '';
          providers.flatrate.forEach(p => {
            badgesHTML += `
              <div title="Watch on ${p.provider_name}" style="display: inline-flex; align-items: center; background: var(--color-bg-secondary); padding: 4px 12px 4px 4px; border-radius: var(--border-radius-pill); font-size: var(--text-xs); font-weight: 600; color: white; border: 1px solid var(--color-border);">
                <img src="${imgUrl(p.logo_path, 'w45')}" alt="${p.provider_name}" style="height: 20px; width: 20px; border-radius: 50%; object-fit: cover; margin-right: 6px;">
                ${p.provider_name}
              </div>
            `;
          });
          badgesContainer.innerHTML = `<span style="font-size: var(--text-sm); color: var(--color-text-secondary); margin-right: 8px; align-self: center;">Available on: </span>` + badgesHTML;
        } else {
          badgesContainer.innerHTML = `<span style="font-size: var(--text-xs); color: var(--color-text-muted);">Not available for streaming in your region.</span>`;
        }
      } else {
        badgesContainer.innerHTML = `<span style="font-size: var(--text-xs); color: var(--color-text-muted);">Streaming info not found for your region.</span>`;
      }
    }).catch(err => console.error(err));


    // Cast section
    if (data.credits && data.credits.cast && data.credits.cast.length > 0) {
      const castSection = document.createElement('section');
      castSection.className = 'container section';
      castSection.innerHTML = `
        <div class="section-header"><h2 class="section-title">Top Cast</h2></div>
        <div class="horizontal-scroll">
          ${data.credits.cast.slice(0, 10).map(actor => `
            <div style="flex: 0 0 120px; text-align: center;">
              <div style="width: 120px; height: 120px; border-radius: 50%; overflow: hidden; margin-bottom: 8px; background: var(--color-bg-secondary);">
                <img src="${imgUrl(actor.profile_path, 'w185')}" style="width:100%;height:100%;object-fit:cover;" onerror="this.src='https://via.placeholder.com/185x185/1a1a1a/ffffff?text=${encodeURIComponent(actor.name)}'">
              </div>
              <div style="font-weight: 500; font-size: var(--text-sm);">${actor.name}</div>
              <div style="color: var(--color-text-secondary); font-size: var(--text-xs);">${actor.character}</div>
            </div>
          `).join('')}
        </div>
      `;
      container.appendChild(castSection);
    }

    // Trailer modal handler
    const trailerBtn = content.querySelector('#watch-now-btn');
    trailerBtn.addEventListener('click', () => {
      const video = data.videos?.results?.find(v => v.site === 'YouTube' && v.type === 'Trailer');
      if (video) {
        createTrailerModal(video.key);
      } else {
        alert('No trailer available.');
      }
    });

  } catch (err) {
    container.innerHTML = `<div class="container section"><h2>Failed to load details.</h2></div>`;
    console.error(err);
  }

  return container;
}
