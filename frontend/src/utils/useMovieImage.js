import { useState, useEffect } from 'react';
import { getMovieImages } from './movieAssets';

// Shared in-memory cache to prevent redundant API calls for the same movie!
const posterCache = {};

export function useMovieImage(movie) {
  const defaultImages = getMovieImages(movie);
  const [images, setImages] = useState(defaultImages);

  useEffect(() => {
    if (!movie) return;

    // Check cache first
    if (posterCache[movie.id]) {
      setImages(posterCache[movie.id]);
      return;
    }

    // Set defaults first
    setImages(defaultImages);

    // Only try to fetch from TMDB if it's not a pre-mapped movie
    const isPreMapped = [
      19995, 157336, 27205, 155, 24428, 597, 680, 278, 550, 11, 
      862, 12, 85, 238, 313369, 1726, 807, 274, 14160, 109445
    ].includes(movie.id);
    
    if (isPreMapped) return;

    let active = true;

    const fetchPoster = async () => {
      try {
        const query = encodeURIComponent(movie.title);
        // Free public demo TMDB key commonly used for educational and sandbox queries
        const url = `https://api.themoviedb.org/3/search/movie?api_key=15d1a227547ad6b6a15d93339071b7f8&query=${query}`;
        const res = await fetch(url);
        
        if (res.ok) {
          const data = await res.json();
          if (data.results && data.results.length > 0) {
            const firstResult = data.results[0];
            const posterPath = firstResult.poster_path;
            const backdropPath = firstResult.backdrop_path;

            const fetchedImages = {
              poster: posterPath ? `https://image.tmdb.org/t/p/w500${posterPath}` : defaultImages.poster,
              backdrop: backdropPath ? `https://image.tmdb.org/t/p/original${backdropPath}` : defaultImages.backdrop
            };

            // Cache it
            posterCache[movie.id] = fetchedImages;

            if (active) {
              setImages(fetchedImages);
            }
          }
        }
      } catch (err) {
        console.warn("Failed to fetch real TMDB poster, falling back to Unsplash:", err);
      }
    };

    fetchPoster();

    return () => {
      active = false;
    };
  }, [movie]);

  return images;
}
