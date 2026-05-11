const RAPIDAPI_KEY = '8ab112d3c2mshfbe36b468fc6b76p1ba206jsn7d4cae69406f';
const BASE_URL = 'https://streaming-availability.p.rapidapi.com';

const cache = new Map();

export async function getStreamingAvailability(tmdbId, type, country = 'in') {
  const cacheKey = `${tmdbId}_${type}_${country}`;
  
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  const tmdbType = type === 'movie' ? 'movie' : 'show';

  try {
    const res = await fetch(`${BASE_URL}/shows/${tmdbType}/${tmdbId}`, {
      headers: {
        'x-rapidapi-key': RAPIDAPI_KEY,
        'x-rapidapi-host': 'streaming-availability.p.rapidapi.com'
      }
    });
    
    if (!res.ok) throw new Error(`RapidAPI error ${res.status}`);
    
    const data = await res.json();
    
    cache.set(cacheKey, data);
    // 24hr cache as per PRD
    setTimeout(() => cache.delete(cacheKey), 24 * 60 * 60 * 1000);
    
    return data;
  } catch (err) {
    console.error('Streaming Availability Error:', err);
    return null;
  }
}
