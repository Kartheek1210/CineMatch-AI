import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, TrendingUp } from 'lucide-react';
import MovieCard from './MovieCard';

export default function RecommendationRow({ title, movies, onSelectMovie, loading, isCollaborative }) {
  const rowRef = useRef(null);

  const scroll = (dir) => {
    if (!rowRef.current) return;
    const amount = rowRef.current.clientWidth * 0.72;
    rowRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <div className="rec-row-wrap">
      <div className="rec-row-header">
        <div className="rec-row-title-group">
          {isCollaborative ? (
            <Sparkles className="rec-row-icon collaborative" size={18} />
          ) : (
            <TrendingUp className="rec-row-icon content" size={18} />
          )}
          <h2 className="rec-row-title">
            {isCollaborative
              ? <span className="gradient-text">{title}</span>
              : title
            }
          </h2>
        </div>
        <div className="rec-row-nav">
          <button className="rec-nav-btn" onClick={() => scroll('left')} aria-label="Scroll left">
            <ChevronLeft size={18} />
          </button>
          <button className="rec-nav-btn" onClick={() => scroll('right')} aria-label="Scroll right">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="rec-scroll-track">
        <div className="rec-scroll-row" ref={rowRef}>
          {loading
            ? Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="rec-card-skel">
                  <div className="rec-skel-poster" />
                  <div className="rec-skel-line" style={{ width: '80%' }} />
                  <div className="rec-skel-line" style={{ width: '55%' }} />
                </div>
              ))
            : movies && movies.length > 0
              ? movies.map((movie, idx) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onSelectMovie={onSelectMovie}
                    index={idx}
                    ratingScore={isCollaborative ? movie.predicted_rating : null}
                  />
                ))
              : (
                  <div className="rec-empty">
                    No recommendations found. Rate some movies to power the engine!
                  </div>
                )
          }
        </div>
      </div>

      <style>{`
        .rec-row-wrap {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .rec-row-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 2px;
        }

        .rec-row-title-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .rec-row-icon.collaborative { color: var(--color-primary-light); }
        .rec-row-icon.content { color: var(--color-secondary); }

        .rec-row-title {
          font-size: 1.25rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: var(--text-white);
        }

        .rec-row-nav {
          display: flex;
          gap: 6px;
        }

        .rec-nav-btn {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border-subtle);
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.18s ease;
        }

        .rec-nav-btn:hover {
          background: rgba(124,58,237,0.12);
          border-color: rgba(124,58,237,0.25);
          color: var(--text-white);
          transform: scale(1.05);
        }

        .rec-scroll-track {
          overflow: hidden;
          margin: 0 -12px;
          padding: 0 12px;
        }

        .rec-scroll-row {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding: 6px 4px 16px;
          scrollbar-width: none;
        }

        .rec-scroll-row::-webkit-scrollbar { display: none; }

        /* Skeleton */
        .rec-card-skel {
          flex: 0 0 180px;
          width: 180px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-radius: 12px;
          border: 1px solid var(--border-subtle);
          overflow: hidden;
          background: var(--bg-elevated);
        }

        .rec-skel-poster {
          width: 100%;
          padding-top: 150%;
          background: rgba(255,255,255,0.04);
          animation: skeleton-pulse 1.6s ease-in-out infinite;
        }

        .rec-skel-line {
          height: 10px;
          background: rgba(255,255,255,0.04);
          border-radius: 4px;
          margin: 0 12px;
          animation: skeleton-pulse 1.6s ease-in-out infinite;
        }

        .rec-skel-line:last-child { margin-bottom: 14px; }

        /* Empty */
        .rec-empty {
          padding: 48px 32px;
          background: rgba(13,17,30,0.3);
          border: 1px dashed var(--border-soft);
          border-radius: 14px;
          color: var(--text-muted);
          font-size: 0.88rem;
          text-align: center;
          width: 100%;
        }

        @media (max-width: 480px) {
          .rec-card-skel { flex: 0 0 145px; width: 145px; }
          .rec-row-title { font-size: 1.1rem; }
        }
      `}</style>
    </div>
  );
}
