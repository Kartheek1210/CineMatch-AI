import React from 'react';
import { Play, Info, Star, Clock, ChevronRight } from 'lucide-react';
import { useMovieImage } from '../utils/useMovieImage';

export default function HeroSection({ movie, onSelectMovie }) {
  const { poster, backdrop } = useMovieImage(movie);

  if (!movie) return <div className="hero-skeleton" />;

  const year = (movie.release_date && movie.release_date !== 'Unknown') ? movie.release_date.split('-')[0] : 'N/A';
  const voteAverage = movie.vote_average != null ? movie.vote_average : 0;
  const genresList = movie.genres_list || [];
  const overview = movie.overview || '';
  const title = movie.title || 'Untitled Movie';
  const tagline = movie.tagline || '';
  const runtime = movie.runtime || 0;

  const scoreColor = voteAverage >= 8 ? '#10b981' : voteAverage >= 7 ? '#f59e0b' : '#94a3b8';

  return (
    <div className="hero-wrap fade-in">
      {/* Backdrop Layer */}
      <div
        className="hero-backdrop"
        style={{ backgroundImage: `url(${backdrop})` }}
      >
        <div className="hero-bg-fade-x" />
        <div className="hero-bg-fade-y" />
        <div className="hero-noise" />
      </div>

      {/* Poster + Content Layout */}
      <div className="hero-layout">
        {/* Floating Movie Poster */}
        <div className="hero-poster-col">
          <div className="hero-poster-frame">
            <img src={poster} alt={title} className="hero-poster-img" />
            <div className="hero-poster-shine" />
          </div>
          <div className="hero-poster-glow" />
        </div>

        {/* Text Content */}
        <div className="hero-content-col">
          <div className="hero-label">
            <span className="hero-label-dot" />
            Popular Today
          </div>

          <h1 className="hero-title">{title}</h1>

          {tagline && (
            <p className="hero-tagline">"{tagline}"</p>
          )}

          {/* Metadata Row */}
          <div className="hero-meta-row">
            <div className="hero-score" style={{ color: scoreColor }}>
              <Star size={14} fill={scoreColor} stroke={scoreColor} />
              <span>{voteAverage.toFixed(1)}</span>
              <span className="hero-score-max">/10</span>
            </div>
            <span className="hero-meta-sep">·</span>
            <span className="hero-meta-item">{year}</span>
            {runtime > 0 && (
              <>
                <span className="hero-meta-sep">·</span>
                <span className="hero-meta-item">
                  <Clock size={12} />
                  {Math.floor(runtime / 60)}h {runtime % 60}m
                </span>
              </>
            )}
            {genresList.length > 0 && (
              <>
                <span className="hero-meta-sep">·</span>
                <div className="hero-genres">
                  {genresList.slice(0, 2).map((g, i) => (
                    <span key={i} className="hero-genre-chip">{g}</span>
                  ))}
                </div>
              </>
            )}
          </div>

          {overview && (
            <p className="hero-overview">
              {overview.length > 220 ? `${overview.slice(0, 220)}…` : overview}
            </p>
          )}

          {/* CTA Buttons */}
          <div className="hero-actions">
            <button
              className="hero-btn-primary"
              onClick={() => onSelectMovie(movie)}
            >
              <Play size={16} fill="white" />
              <span>View Details</span>
            </button>
            <button
              className="hero-btn-secondary"
              onClick={() => onSelectMovie(movie)}
            >
              <Info size={16} />
              <span>More Info</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        /* ===== HERO SECTION ===== */
        .hero-wrap {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          min-height: 480px;
          border: 1px solid rgba(255,255,255,0.06);
          box-shadow: 0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04);
        }

        /* Backdrop */
        .hero-backdrop {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center 20%;
          transform: scale(1.04);
          transition: transform 8s ease;
          filter: brightness(0.45) saturate(1.2);
          z-index: 0;
        }

        .hero-wrap:hover .hero-backdrop {
          transform: scale(1.0);
        }

        .hero-bg-fade-x {
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg,
            rgba(5,7,9,0.98) 0%,
            rgba(5,7,9,0.85) 35%,
            rgba(5,7,9,0.35) 65%,
            rgba(5,7,9,0.05) 100%
          );
        }

        .hero-bg-fade-y {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg,
            rgba(5,7,9,0) 30%,
            rgba(5,7,9,0.7) 80%,
            rgba(5,7,9,0.98) 100%
          );
        }

        .hero-noise {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E");
          opacity: 0.5;
          z-index: 1;
          pointer-events: none;
        }

        /* Layout */
        .hero-layout {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: flex-end;
          gap: 40px;
          padding: 48px 48px 44px;
          min-height: 480px;
        }

        /* Poster Column */
        .hero-poster-col {
          flex-shrink: 0;
          position: relative;
          align-self: flex-end;
        }

        .hero-poster-frame {
          position: relative;
          width: 170px;
          border-radius: 14px;
          overflow: hidden;
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.12),
            0 8px 32px rgba(0,0,0,0.8),
            0 24px 60px rgba(0,0,0,0.5);
          transform: translateY(0);
          transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease;
        }

        .hero-wrap:hover .hero-poster-frame {
          transform: translateY(-6px);
          box-shadow:
            0 0 0 1px rgba(124,58,237,0.3),
            0 16px 48px rgba(0,0,0,0.8),
            0 0 30px rgba(124,58,237,0.2);
        }

        .hero-poster-img {
          width: 100%;
          aspect-ratio: 2/3;
          object-fit: cover;
          display: block;
        }

        .hero-poster-shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(255,255,255,0.08) 0%,
            transparent 50%
          );
          pointer-events: none;
        }

        .hero-poster-glow {
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          width: 120px;
          height: 40px;
          background: rgba(124,58,237,0.4);
          filter: blur(20px);
          border-radius: 50%;
        }

        /* Content Column */
        .hero-content-col {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding-bottom: 4px;
        }

        .hero-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.72rem;
          font-family: var(--font-title);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--color-primary-light);
          background: rgba(124,58,237,0.12);
          border: 1px solid rgba(124,58,237,0.2);
          padding: 5px 12px;
          border-radius: 20px;
          width: fit-content;
        }

        .hero-label-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--color-primary-light);
          box-shadow: 0 0 6px var(--color-primary-light);
          animation: pulse-dot 2s ease-in-out infinite;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.8); }
        }

        .hero-title {
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          line-height: 1.05;
          color: #fff;
          text-shadow: 0 2px 20px rgba(0,0,0,0.5);
        }

        .hero-tagline {
          font-size: 1rem;
          font-style: italic;
          color: var(--text-secondary);
          opacity: 0.85;
          font-weight: 400;
          line-height: 1.5;
        }

        /* Metadata */
        .hero-meta-row {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .hero-score {
          display: flex;
          align-items: center;
          gap: 5px;
          font-family: var(--font-title);
          font-weight: 800;
          font-size: 1rem;
        }

        .hero-score-max {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--text-muted);
        }

        .hero-meta-sep {
          color: var(--text-faint);
          font-size: 1.1rem;
          line-height: 1;
        }

        .hero-meta-item {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.88rem;
          font-family: var(--font-title);
          font-weight: 500;
          color: var(--text-secondary);
        }

        .hero-genres {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .hero-genre-chip {
          font-size: 0.72rem;
          font-family: var(--font-title);
          font-weight: 600;
          letter-spacing: 0.04em;
          color: var(--text-secondary);
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          padding: 3px 10px;
          border-radius: 20px;
        }

        /* Overview */
        .hero-overview {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--text-secondary);
          max-width: 580px;
        }

        /* CTA Buttons */
        .hero-actions {
          display: flex;
          gap: 14px;
          margin-top: 4px;
          flex-wrap: wrap;
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 13px 28px;
          background: var(--gradient-brand);
          color: #fff;
          border: none;
          border-radius: 12px;
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 0.92rem;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4,0,0.2,1);
          box-shadow: 0 6px 24px rgba(124,58,237,0.4);
          letter-spacing: 0.01em;
        }

        .hero-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(124,58,237,0.55);
        }

        .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 24px;
          background: rgba(255,255,255,0.06);
          color: var(--text-primary);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.92rem;
          cursor: pointer;
          transition: all 0.2s ease;
          backdrop-filter: blur(8px);
          letter-spacing: 0.01em;
        }

        .hero-btn-secondary:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.18);
          transform: translateY(-2px);
        }

        /* Skeleton */
        .hero-skeleton {
          height: 480px;
          border-radius: 20px;
          background: var(--bg-elevated);
          animation: skeleton-pulse 1.5s ease-in-out infinite;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .hero-layout {
            padding: 32px 28px;
            flex-direction: column;
            align-items: flex-start;
            gap: 24px;
          }
          .hero-poster-col { display: none; }
          .hero-title { font-size: clamp(1.8rem, 5vw, 2.6rem); }
        }

        @media (max-width: 600px) {
          .hero-layout { padding: 24px 20px; min-height: 380px; }
          .hero-actions { gap: 10px; }
          .hero-btn-primary, .hero-btn-secondary { padding: 11px 20px; font-size: 0.85rem; }
        }
      `}</style>
    </div>
  );
}
