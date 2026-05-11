const TMDB_KEY = '5151e49edc33012d4a835ffde081cd15';
const BASE = 'https://api.themoviedb.org/3';
const IMG = 'https://image.tmdb.org/t/p/';

const cache = new Map();

export async function tmdb(endpoint, params = {}) {
  const url = new URL(BASE + endpoint);
  url.searchParams.set('api_key', TMDB_KEY);
  url.searchParams.set('language', 'en-US');
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) {
      url.searchParams.set(k, v);
    }
  });

  const key = url.toString();
  if (cache.has(key)) return cache.get(key);

  try {
    const res = await fetch(key);
    if (!res.ok) throw new Error(`TMDB error ${res.status}`);
    const data = await res.json();
    cache.set(key, data);
    // 5 min TTL
    setTimeout(() => cache.delete(key), 5 * 60 * 1000);
    return data;
  } catch (err) {
    console.error("TMDB Fetch Error:", err);
    throw err;
  }
}

export const getTrending  = () => tmdb('/trending/all/week');
export const getPopular   = (type) => tmdb(`/${type}/popular`);
export const getTopRated  = (type) => tmdb(`/${type}/top_rated`);
export const getDetail    = (type, id) => tmdb(`/${type}/${id}`, { append_to_response: 'videos,credits,recommendations,images' });
export const discover     = (type, filters) => tmdb(`/discover/${type}`, filters);
export const search       = (query) => tmdb('/search/multi', { query });
export const getGenres    = (type) => tmdb(`/genre/${type}/list`);
export const getWatchProviders = (type, id) => tmdb(`/${type}/${id}/watch/providers`);

export const imgUrl = (path, size='w500') => path ? `${IMG}${size}${path}` : '';
