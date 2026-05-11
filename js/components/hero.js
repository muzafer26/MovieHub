import { imgUrl } from '../api/tmdb.js';

export function createHero(items) {
  const container = document.createElement('div');
  container.className = 'hero';

  // We only use the top 5 for hero
  const heroItems = items.slice(0, 5);
  let currentIndex = 0;
  let interval;

  const bgContainer = document.createElement('div');
  bgContainer.className = 'hero-bg';
  const img = document.createElement('img');
  bgContainer.appendChild(img);

  const gradient = document.createElement('div');
  gradient.className = 'hero-gradient';

  const content = document.createElement('div');
  content.className = 'hero-content';

  container.appendChild(bgContainer);
  container.appendChild(gradient);
  container.appendChild(content);

  function renderCurrent() {
    const item = heroItems[currentIndex];
    const type = item.media_type || (item.name ? 'tv' : 'movie');
    const title = item.title || item.name;
    const date = item.release_date || item.first_air_date;
    const year = date ? date.split('-')[0] : '';
    const rating = item.vote_average ? item.vote_average.toFixed(1) : 'NR';
    
    // Crossfade trick: append new image, fade it in, remove old
    const newImg = document.createElement('img');
    newImg.src = imgUrl(item.backdrop_path, 'original');
    newImg.style.opacity = '0';
    newImg.style.position = 'absolute';
    newImg.style.inset = '0';
    bgContainer.appendChild(newImg);
    
    setTimeout(() => {
      newImg.style.opacity = '1';
    }, 50);

    setTimeout(() => {
      while (bgContainer.children.length > 1) {
        bgContainer.removeChild(bgContainer.firstChild);
      }
      newImg.style.position = 'relative';
    }, 1050);

    content.innerHTML = `
      <h1 class="hero-title">${title}</h1>
      <div class="hero-meta">
        <span class="rating">★ ${rating}</span>
        <span>${year}</span>
        <span>${type === 'tv' ? 'TV Series' : 'Movie'}</span>
      </div>
      <p class="hero-overview">${item.overview || ''}</p>
      <div class="hero-actions">
        <button class="btn btn-primary" onclick="location.hash='#/${type}/${item.id}'">
          <i data-lucide="play"></i> Watch Now
        </button>
        <button class="btn btn-ghost" onclick="location.hash='#/${type}/${item.id}'">
          <i data-lucide="info"></i> More Info
        </button>
      </div>
    `;

    if (window.lucide) {
      window.lucide.createIcons({ root: content });
    }
  }

  function startRotation() {
    interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % heroItems.length;
      renderCurrent();
    }, 5000);
  }

  function stopRotation() {
    clearInterval(interval);
  }

  // Initial render
  if (heroItems.length > 0) {
    renderCurrent();
    startRotation();
  }

  // Cleanup on removed
  const observer = new MutationObserver((mutations) => {
    if (!document.body.contains(container)) {
      stopRotation();
      observer.disconnect();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  return container;
}
