import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Star, ChevronRight } from 'lucide-react';
import { getMovieImages } from '../utils/movieAssets';

export default function SearchBar({ onSelectMovie, activeGenre, onGenreSelect, genres }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim().length < 1) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:8000/api/search?q=${encodeURIComponent(query)}`);
        if (res.ok) setSuggestions(await res.json());
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (movie) => {
    onSelectMovie(movie);
    setQuery('');
    setSuggestions([]);
    setFocused(false);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    inputRef.current?.focus();
  };

  return (
    <div className="sb-root" ref={containerRef}>
      {/* Search Bar */}
      <div className={`sb-input-wrap ${focused ? 'focused' : ''}`}>
        <Search className="sb-search-icon" size={18} />
        <input
          ref={inputRef}
          type="text"
          className="sb-input"
          placeholder="Search movies, genres, directors…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          aria-label="Search movies"
          autoComplete="off"
        />
        {query && (
          <button className="sb-clear-btn" onClick={handleClear} aria-label="Clear search">
            <X size={15} />
          </button>
        )}
      </div>

      {/* Autocomplete Dropdown */}
      {focused && (suggestions.length > 0 || loading) && (
        <div className="sb-dropdown glass-panel">
          {loading ? (
            <div className="sb-loading">
              <div className="sb-spinner" />
              <span>Searching…</span>
            </div>
          ) : (
            <ul className="sb-results" role="listbox">
              {suggestions.slice(0, 7).map(movie => {
                const { poster } = getMovieImages(movie);
                const year = (movie.release_date && movie.release_date !== 'Unknown')
                  ? movie.release_date.split('-')[0]
                  : '';
                const voteAverage = movie.vote_average != null ? movie.vote_average : 0;
                const genres = (movie.genres_list || []).slice(0, 2).join(' · ');
                return (
                  <li
                    key={movie.id}
                    className="sb-result-item"
                    onClick={() => handleSelect(movie)}
                    role="option"
                  >
                    <img
                      src={poster}
                      alt={movie.title}
                      className="sb-result-poster"
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                    <div className="sb-result-info">
                      <span className="sb-result-title">{movie.title}</span>
                      <div className="sb-result-meta">
                        {year && <span className="sb-meta-year">{year}</span>}
                        {genres && <span className="sb-meta-genres">{genres}</span>}
                        {voteAverage > 0 && (
                          <span className="sb-meta-score">
                            <Star size={10} fill="#f59e0b" stroke="#f59e0b" />
                            {voteAverage.toFixed(1)}
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronRight size={14} className="sb-result-arrow" />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {/* Genre Filter Chips */}
      <div className="sb-genre-shelf">
        <div className="genre-chips-track">
          <button
            className={`genre-chip ${!activeGenre ? 'genre-chip-active' : ''}`}
            onClick={() => onGenreSelect(null)}
          >
            All
          </button>
          {(genres || []).map(genre => (
            <button
              key={genre}
              className={`genre-chip ${activeGenre === genre ? 'genre-chip-active' : ''}`}
              onClick={() => onGenreSelect(genre === activeGenre ? null : genre)}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .sb-root {
          display: flex;
          flex-direction: column;
          gap: 14px;
          position: relative;
          width: 100%;
        }

        /* Search Input */
        .sb-input-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 16px;
          height: 52px;
          background: rgba(13,17,30,0.7);
          border: 1px solid var(--border-soft);
          border-radius: 14px;
          backdrop-filter: blur(16px);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .sb-input-wrap.focused {
          border-color: rgba(124,58,237,0.4);
          box-shadow: 0 0 0 3px rgba(124,58,237,0.08), 0 4px 20px rgba(0,0,0,0.3);
        }

        .sb-search-icon {
          color: var(--text-muted);
          flex-shrink: 0;
          transition: color 0.2s;
        }

        .sb-input-wrap.focused .sb-search-icon {
          color: var(--color-primary-light);
        }

        .sb-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-white);
          font-family: var(--font-body);
          font-size: 0.95rem;
          font-weight: 400;
          placeholder-color: var(--text-muted);
        }

        .sb-input::placeholder { color: var(--text-muted); }

        .sb-clear-btn {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: rgba(255,255,255,0.06);
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.18s;
          flex-shrink: 0;
        }

        .sb-clear-btn:hover {
          background: rgba(255,255,255,0.12);
          color: var(--text-white);
        }

        /* Dropdown */
        .sb-dropdown {
          position: absolute;
          top: calc(52px + 8px);
          left: 0;
          right: 0;
          z-index: 50;
          background: rgba(9,12,20,0.96) !important;
          border: 1px solid rgba(124,58,237,0.2) !important;
          border-radius: 14px !important;
          overflow: hidden;
          box-shadow: 0 16px 48px rgba(0,0,0,0.7), 0 0 0 1px rgba(124,58,237,0.1) !important;
        }

        .sb-loading {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px 18px;
          color: var(--text-muted);
          font-size: 0.88rem;
        }

        .sb-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(124,58,237,0.2);
          border-top-color: var(--color-primary-light);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          flex-shrink: 0;
        }

        .sb-results {
          list-style: none;
          padding: 6px;
          max-height: 380px;
          overflow-y: auto;
          scrollbar-width: thin;
        }

        .sb-result-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.15s ease;
        }

        .sb-result-item:hover {
          background: rgba(124,58,237,0.1);
        }

        .sb-result-poster {
          width: 38px;
          height: 56px;
          object-fit: cover;
          border-radius: 6px;
          flex-shrink: 0;
          border: 1px solid var(--border-subtle);
          background: var(--bg-elevated);
        }

        .sb-result-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .sb-result-title {
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--text-white);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sb-result-meta {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .sb-meta-year {
          font-size: 0.72rem;
          font-family: var(--font-title);
          font-weight: 600;
          color: var(--color-secondary);
        }

        .sb-meta-genres {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-family: var(--font-title);
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 180px;
        }

        .sb-meta-score {
          display: flex;
          align-items: center;
          gap: 3px;
          font-size: 0.7rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: #f59e0b;
          margin-left: auto;
          flex-shrink: 0;
        }

        .sb-result-arrow {
          color: var(--text-faint);
          flex-shrink: 0;
          transition: color 0.15s;
        }

        .sb-result-item:hover .sb-result-arrow {
          color: var(--color-primary-light);
        }

        /* Genre Chips */
        .sb-genre-shelf {
          width: 100%;
          overflow: hidden;
        }

        .genre-chips-track {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 6px;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .genre-chips-track::-webkit-scrollbar { display: none; }

        .genre-chip {
          flex-shrink: 0;
          padding: 7px 16px;
          border-radius: 22px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          color: var(--text-muted);
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.78rem;
          letter-spacing: 0.02em;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.18s cubic-bezier(0.4,0,0.2,1);
        }

        .genre-chip:hover {
          background: rgba(124,58,237,0.1);
          border-color: rgba(124,58,237,0.2);
          color: var(--text-primary);
          transform: translateY(-1px);
        }

        .genre-chip-active {
          background: var(--gradient-brand) !important;
          border-color: transparent !important;
          color: white !important;
          box-shadow: 0 4px 16px rgba(124,58,237,0.35);
          transform: translateY(-1px);
        }
      `}</style>
    </div>
  );
}
