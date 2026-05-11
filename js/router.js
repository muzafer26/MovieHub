export async function initRouter() {
  const routes = {
    '/':          () => import('./pages/home.js').then(m => m.render()),
    '/browse':    () => import('./pages/browse.js').then(m => m.render()),
    '/watchlist': () => import('./pages/watchlist.js').then(m => m.render()),
  };

  const appElement = document.getElementById('app');

  async function route() {
    let hash = location.hash.replace('#', '') || '/';
    
    // Extract base path (ignoring query params)
    const basePath = hash.split('?')[0];
    
    let handler = routes[basePath];
    
    // Fallback/pattern match for paths like /movie/123
    if (!handler) {
      if (basePath.startsWith('/movie/')) {
        handler = () => import('./pages/detail.js').then(m => m.render('movie'));
      } else if (basePath.startsWith('/tv/')) {
        handler = () => import('./pages/detail.js').then(m => m.render('tv'));
      } else if (basePath === '/search') {
        handler = () => import('./pages/search-results.js').then(m => m.render());
      } else {
        // 404
        appElement.innerHTML = `<h2>404 - Not Found</h2>`;
        return;
      }
    }

    try {
      appElement.innerHTML = '';
      const content = await handler();
      if (content) {
        appElement.appendChild(content);
      }
      
      // Update lucide icons
      if (window.lucide) {
        window.lucide.createIcons();
      }
    } catch (err) {
      console.error("Routing error:", err);
      appElement.innerHTML = `<h2 style="color:red;text-align:center;padding:2rem;">Error loading page</h2>`;
    }
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('load', route);
  
  // Initial route
  route();
}
