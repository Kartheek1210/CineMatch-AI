import React, { useState } from 'react';
import { Star, Play, Plus } from 'lucide-react';
import MovieImage from './MovieImage';

export default function MovieCard({ movie, onSelectMovie, index, ratingScore }) {
  const [imgError, setImgError] = useState(false);

  const year = (movie.release_date && movie.release_date !== 'Unknown')
    ? movie.release_date.split('-')[0]
    : 'N/A';

  const delay = index !== undefined ? `${Math.min(index * 0.04, 0.5)}s` : '0s';
  const voteAverage = movie.vote_average != null ? movie.vote_average : 0;
  const genresList = movie.genres_list || [];

  const scoreColor = voteAverage >= 8
    ? '#10b981'
    : voteAverage >= 7
      ? '#f59e0b'
      : voteAverage >= 6
        ? '#94a3b8'
        : '#ef4444';

  return (
    <div
      className="mcard fade-in"
      onClick={() => onSelectMovie(movie)}
      style={{ animationDelay: delay }}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onSelectMovie(movie)}
    >
      {/* Poster */}
      <div className="mcard-poster">
        {/* Skeleton placeholder */}
        <div className="mcard-skeleton" />

        <MovieImage
          movie={movie}
          type="poster"
          alt={movie.title || 'Movie'}
          className="mcard-img"
          loading="lazy"
          onError={() => setImgError(true)}
        />

        {/* Score badge */}
        <div className="mcard-score" style={{ color: scoreColor }}>
          <Star size={10} fill={scoreColor} stroke={scoreColor} />
          <span>{voteAverage.toFixed(1)}</span>
        </div>

        {/* Hover overlay */}
        <div className="mcard-overlay">
          <div className="mcard-overlay-inner">
            <button className="mcard-play-btn" aria-label="View details">
              <Play size={16} fill="white" />
            </button>
            <div className="mcard-overlay-info">
              <span className="mcard-overlay-year">{year}</span>
              <h4 className="mcard-overlay-title">{movie.title || 'Untitled'}</h4>
              <div className="mcard-overlay-genres">
                {genresList.slice(0, 2).map((g, i) => (
                  <span key={i} className="mcard-overlay-genre">{g}</span>
                ))}
              </div>
              {ratingScore && (
                <div className="mcard-collab-score">
                  AI Score: {ratingScore.toFixed(1)} ★
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Card footer */}
      <div className="mcard-footer">
        <h4 className="mcard-title">{movie.title || 'Untitled'}</h4>
        <div className="mcard-sub">
          <span className="mcard-year">{year}</span>
          {genresList[0] && <span className="mcard-genre">{genresList[0]}</span>}
        </div>
      </div>

      <style>{`
        .mcard {
          flex: 0 0 180px;
          width: 180px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 0;
          border-radius: 12px;
          overflow: hidden;
          background: var(--bg-elevated);
          border: 1px solid var(--border-subtle);
          transition: transform 0.3s cubic-bezier(0.22,1,0.36,1),
                      box-shadow 0.3s ease,
                      border-color 0.3s ease;
          outline: none;
        }

        .mcard:hover, .mcard:focus-visible {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(124,58,237,0.3);
          border-color: rgba(124,58,237,0.25);
          z-index: 2;
        }

        /* Poster */
        .mcard-poster {
          position: relative;
          width: 100%;
          padding-top: 150%;
          overflow: hidden;
          background: var(--bg-secondary);
        }

        .mcard-skeleton {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            var(--bg-secondary) 0%,
            var(--bg-elevated) 50%,
            var(--bg-secondary) 100%
          );
          background-size: 200% 200%;
          animation: skeleton-pulse 1.8s ease-in-out infinite;
          z-index: 0;
        }

        .mcard-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
          transition: transform 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.3s;
        }

        .mcard:hover .mcard-img {
          transform: scale(1.08);
        }

        /* Score badge */
        .mcard-score {
          position: absolute;
          top: 9px;
          right: 9px;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 3px;
          background: rgba(5,7,9,0.85);
          backdrop-filter: blur(6px);
          padding: 3px 7px;
          border-radius: 20px;
          font-size: 0.72rem;
          font-family: var(--font-title);
          font-weight: 700;
          border: 1px solid rgba(255,255,255,0.07);
        }

        /* Overlay */
        .mcard-overlay {
          position: absolute;
          inset: 0;
          z-index: 3;
          background: linear-gradient(
            180deg,
            transparent 30%,
            rgba(5,7,9,0.98) 100%
          );
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: flex-end;
        }

        .mcard:hover .mcard-overlay { opacity: 1; }

        .mcard-overlay-inner {
          width: 100%;
          padding: 16px 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          transform: translateY(8px);
          transition: transform 0.3s cubic-bezier(0.22,1,0.36,1);
        }

        .mcard:hover .mcard-overlay-inner { transform: translateY(0); }

        .mcard-play-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: white;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #080b11;
          transition: transform 0.2s;
          flex-shrink: 0;
          box-shadow: 0 4px 16px rgba(0,0,0,0.5);
        }

        .mcard-play-btn:hover { transform: scale(1.1); }

        .mcard-overlay-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .mcard-overlay-year {
          font-size: 0.7rem;
          font-family: var(--font-title);
          font-weight: 600;
          color: var(--color-secondary);
          letter-spacing: 0.04em;
        }

        .mcard-overlay-title {
          font-size: 0.9rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: white;
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .mcard-overlay-genres {
          display: flex;
          gap: 4px;
          flex-wrap: wrap;
        }

        .mcard-overlay-genre {
          font-size: 0.62rem;
          color: var(--text-muted);
          font-family: var(--font-title);
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .mcard-collab-score {
          font-size: 0.7rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: #f59e0b;
          letter-spacing: 0.02em;
        }

        /* Footer */
        .mcard-footer {
          padding: 11px 12px 13px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          background: var(--bg-elevated);
          border-top: 1px solid var(--border-subtle);
        }

        .mcard-title {
          font-size: 0.85rem;
          font-family: var(--font-title);
          font-weight: 600;
          color: var(--text-white);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.3;
        }

        .mcard-sub {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.72rem;
          color: var(--text-muted);
          font-family: var(--font-title);
          font-weight: 500;
        }

        .mcard-year { color: var(--text-muted); }

        .mcard-genre {
          padding: 1px 7px;
          background: rgba(124,58,237,0.1);
          border: 1px solid rgba(124,58,237,0.15);
          border-radius: 4px;
          color: #a78bfa;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.03em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 90px;
        }

        @media (max-width: 480px) {
          .mcard { flex: 0 0 145px; width: 145px; }
          .mcard-title { font-size: 0.8rem; }
        }
      `}</style>
    </div>
  );
}
