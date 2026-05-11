import { search, imgUrl } from '../api/tmdb.js';

export function initSearch(headerElement) {
  // Replace the search icon button with a search bar wrapper
  const rightControls = headerElement.querySelector('.header-right');
  const searchBtn = rightControls.querySelector('[aria-label="Search"]');
  
  const searchWrapper = document.createElement('div');
  searchWrapper.style.position = 'relative';
  searchWrapper.style.display = 'flex';
  searchWrapper.style.alignItems = 'center';

  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = 'Search... (Press "/")';
  searchInput.className = 'search-input';
  searchInput.style.padding = 'var(--spacing-xs) var(--spacing-sm) var(--spacing-xs) 32px';
  searchInput.style.borderRadius = 'var(--border-radius-pill)';
  searchInput.style.border = '1px solid var(--color-border)';
  searchInput.style.background = 'var(--color-bg-elevated)';
  searchInput.style.color = 'var(--color-text-primary)';
  searchInput.style.outline = 'none';
  searchInput.style.width = '200px';
  searchInput.style.transition = 'all 0.2s';
  searchInput.style.fontFamily = 'var(--font-body)';

  const searchIcon = document.createElement('i');
  searchIcon.setAttribute('data-lucide', 'search');
  searchIcon.style.position = 'absolute';
  searchIcon.style.left = '8px';
  searchIcon.style.width = '16px';
  searchIcon.style.height = '16px';
  searchIcon.style.color = 'var(--color-text-secondary)';

  const suggestionsPanel = document.createElement('div');
  suggestionsPanel.className = 'search-suggestions';
  suggestionsPanel.style.position = 'absolute';
  suggestionsPanel.style.top = '100%';
  suggestionsPanel.style.right = '0';
  suggestionsPanel.style.marginTop = 'var(--spacing-xs)';
  suggestionsPanel.style.width = '300px';
  suggestionsPanel.style.background = 'var(--color-bg-elevated)';
  suggestionsPanel.style.borderRadius = 'var(--border-radius-md)';
  suggestionsPanel.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
  suggestionsPanel.style.border = '1px solid var(--color-border)';
  suggestionsPanel.style.display = 'none';
  suggestionsPanel.style.flexDirection = 'column';
  suggestionsPanel.style.zIndex = '1000';
  suggestionsPanel.style.overflow = 'hidden';

  searchWrapper.appendChild(searchIcon);
  searchWrapper.appendChild(searchInput);
  searchWrapper.appendChild(suggestionsPanel);

  // Replace button with wrapper
  rightControls.replaceChild(searchWrapper, searchBtn);
  if (window.lucide) window.lucide.createIcons({ root: searchWrapper });

  // Global hotkey
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  let searchTimer;

  const hideSuggestions = () => {
    suggestionsPanel.style.display = 'none';
  };

  const renderSuggestions = (results, query) => {
    if (results.length === 0) {
      suggestionsPanel.innerHTML = `<div style="padding: var(--spacing-sm); color: var(--color-text-secondary); text-align: center;">No results found</div>`;
      suggestionsPanel.style.display = 'flex';
      return;
    }

    suggestionsPanel.innerHTML = '';
    
    results.forEach(item => {
      const type = item.media_type || (item.name ? 'tv' : 'movie');
      if (type === 'person') return; // Skip people for now to keep it simple

      const title = item.title || item.name;
      const date = item.release_date || item.first_air_date;
      const year = date ? date.split('-')[0] : '';
      
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.alignItems = 'center';
      row.style.padding = 'var(--spacing-sm)';
      row.style.gap = 'var(--spacing-sm)';
      row.style.cursor = 'pointer';
      row.style.borderBottom = '1px solid var(--color-border)';
      
      row.onmouseover = () => { row.style.background = 'var(--color-bg-hover)'; };
      row.onmouseout = () => { row.style.background = 'transparent'; };
      
      row.onclick = () => {
        hideSuggestions();
        searchInput.value = '';
        window.location.hash = `/${type}/${item.id}`;
      };

      row.innerHTML = `
        <img src="${imgUrl(item.poster_path, 'w92')}" style="width: 40px; height: 60px; object-fit: cover; border-radius: var(--border-radius-sm);" onerror="this.src='https://via.placeholder.com/40x60/1a1a1a/ffffff?text=${encodeURIComponent(title)}'">
        <div style="flex: 1; overflow: hidden;">
          <div style="font-weight: 500; font-size: var(--text-sm); white-space: nowrap; text-overflow: ellipsis; overflow: hidden;">${title}</div>
          <div style="font-size: var(--text-xs); color: var(--color-text-secondary);">${year} &bull; ${type.toUpperCase()}</div>
        </div>
      `;
      suggestionsPanel.appendChild(row);
    });

    const seeAll = document.createElement('div');
    seeAll.style.padding = 'var(--spacing-sm)';
    seeAll.style.textAlign = 'center';
    seeAll.style.color = 'var(--color-accent)';
    seeAll.style.cursor = 'pointer';
    seeAll.style.fontWeight = '500';
    seeAll.textContent = 'See all results';
    seeAll.onclick = () => {
      hideSuggestions();
      window.location.hash = `/search?q=${encodeURIComponent(query)}`;
    };
    
    seeAll.onmouseover = () => { seeAll.style.background = 'var(--color-bg-hover)'; };
    seeAll.onmouseout = () => { seeAll.style.background = 'transparent'; };

    suggestionsPanel.appendChild(seeAll);
    suggestionsPanel.style.display = 'flex';
  };

  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    const q = e.target.value.trim();
    
    if (q.length < 2) {
      return hideSuggestions();
    }

    searchTimer = setTimeout(async () => {
      try {
        const data = await search(q);
        renderSuggestions(data.results.slice(0, 5), q);
      } catch (err) {
        console.error(err);
      }
    }, 300);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = searchInput.value.trim();
      if (q.length >= 2) {
        hideSuggestions();
        window.location.hash = `/search?q=${encodeURIComponent(q)}`;
      }
    }
  });

  // Close suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (!searchWrapper.contains(e.target)) {
      hideSuggestions();
    }
  });
}
