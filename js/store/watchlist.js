const KEY = 'moviehub_watchlist';

export function getWatchlist() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch (e) {
    return [];
  }
}

export function addToWatchlist(item) {
  const list = getWatchlist();
  if (!list.find(i => i.id === item.id && i.type === item.type)) {
    list.unshift({ ...item, addedAt: Date.now(), watched: false });
    localStorage.setItem(KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('watchlistChange'));
  }
}

export function removeFromWatchlist(id, type) {
  const list = getWatchlist().filter(i => !(i.id === id && i.type === type));
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent('watchlistChange'));
}

export function isInWatchlist(id, type) {
  return getWatchlist().some(i => i.id === id && i.type === type);
}

export function markWatched(id, type, watched) {
  const list = getWatchlist().map(i =>
    (i.id === id && i.type === type) ? { ...i, watched } : i
  );
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent('watchlistChange'));
}
