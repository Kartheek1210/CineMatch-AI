import React, { useState, useEffect } from 'react';
import { X, Star, Calendar, Clock, User, Heart } from 'lucide-react';
import { useMovieImage } from '../utils/useMovieImage';
import MovieImage from './MovieImage';
import MovieCard from './MovieCard';

export default function MovieDetailModal({ movie, onClose, onRateMovie, userRating, onSelectMovie }) {
  const [similarMovies, setSimilarMovies] = useState([]);
  const [loadingSimilar, setLoadingSimilar] = useState(false);
  const [hoveredStar, setHoveredStar] = useState(0);

  const { poster, backdrop } = useMovieImage(movie);
  const year = (movie.release_date && movie.release_date !== 'Unknown') ? movie.release_date.split('-')[0] : 'N/A';
  const voteAverage = movie.vote_average !== undefined && movie.vote_average !== null ? movie.vote_average : 0;
  const genresList = movie.genres_list || [];
  const overview = movie.overview || 'No synopsis available for this title.';
  const title = movie.title || 'Untitled Movie';
  const tagline = movie.tagline || '';
  const runtime = movie.runtime || 0;
  const castList = movie.cast_list || [];
  const voteCount = movie.vote_count || 0;
  const popularity = movie.popularity || 0;

  useEffect(() => {
    // Lock scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Fetch similar movies for this ID
    const fetchSimilar = async () => {
      setLoadingSimilar(true);
      try {
        const response = await fetch(`http://localhost:8000/api/recommend/content/${movie.id}?limit=6`);
        if (response.ok) {
          const data = await response.json();
          setSimilarMovies(data);
        }
      } catch (error) {
        console.error("Error loading similar movies in modal:", error);
      } finally {
        setLoadingSimilar(false);
      }
    };

    fetchSimilar();

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [movie]);

  return (
    <div className="modal-backdrop fade-in" onClick={onClose}>
      <div className="modal-container glass-panel" onClick={(e) => e.stopPropagation()}>
        {/* Backdrop Banner Header */}
        <div className="modal-backdrop-header" style={{ backgroundImage: `url(${backdrop})` }}>
          <div className="modal-header-overlay"></div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Details Section */}
        <div className="modal-content-grid">
          {/* Left Column: Poster & Rating Selector */}
          <div className="modal-left-col">
            <img src={poster} alt={title} className="modal-poster" />
            
            {/* Real-time Star Rating box */}
            <div className="rating-box glass-panel">
              <h4 className="rating-box-title">Rate This Movie</h4>
              <div className="star-row">
                {Array.from({ length: 5 }).map((_, idx) => {
                  const starValue = idx + 1;
                  const isActive = starValue <= (hoveredStar || userRating || 0);
                  return (
                    <button
                      key={idx}
                      className="star-btn"
                      onMouseEnter={() => setHoveredStar(starValue)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => onRateMovie(movie, starValue)}
                    >
                      <Star 
                        className={`modal-star ${isActive ? 'active' : ''}`} 
                        fill={isActive ? '#fbbf24' : 'none'} 
                      />
                    </button>
                  );
                })}
              </div>
              {userRating ? (
                <div className="rating-feedback success">
                  Your Rating: <strong>{userRating} ★</strong>
                </div>
              ) : (
                <div className="rating-feedback">Select stars to log in matrix</div>
              )}
            </div>
          </div>

          {/* Right Column: Title, Metadata, Cast, and Similar Row */}
          <div className="modal-right-col">
            <div className="modal-meta-top">
              <span className="modal-year-badge">{year}</span>
              <span className="meta-item"><Clock size={14} /> {runtime} min</span>
              {movie.director && (
                <span className="meta-item"><User size={14} /> Dir: {movie.director}</span>
              )}
            </div>
            
            <h1 className="modal-movie-title">{title}</h1>
            {tagline && <p className="modal-movie-tagline">"{tagline}"</p>}
            
            <div className="modal-genres-shelf">
              {genresList.map((g, i) => (
                <span key={i} className="modal-genre-chip">{g}</span>
              ))}
            </div>

            <div className="modal-section">
              <h3 className="section-title">Synopsis</h3>
              <p className="synopsis-text">{overview}</p>
            </div>

            {castList.length > 0 && (
              <div className="modal-section">
                <h3 className="section-title">Starring</h3>
                <div className="cast-list-row">
                  {castList.map((actor, i) => (
                    <span key={i} className="actor-badge">{actor}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Core Stats Shelf */}
            <div className="modal-stats-shelf">
              <div className="stat-card">
                <span className="stat-label">IMDb Rating</span>
                <span className="stat-value">⭐ {voteAverage.toFixed(1)}/10</span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Popularity</span>
                <span className="stat-value">📈 {popularity.toFixed(0)}</span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Vote Count</span>
                <span className="stat-value">👥 {voteCount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Similar Movies Carousel Row */}
        <div className="modal-similar-section">
          <h3 className="similar-title">More Like This</h3>
          <div className="modal-similar-row">
            {loadingSimilar ? (
              <div className="similar-loading">Loading similar titles...</div>
            ) : similarMovies.length > 0 ? (
              similarMovies.map((sim, i) => (
                <div key={sim.id} className="similar-card-wrapper" onClick={() => onSelectMovie(sim)}>
                  <MovieImage movie={sim} type="poster" className="similar-poster" alt={sim.title} />
                  <div className="similar-meta">
                    <span className="similar-card-title">{sim.title}</span>
                    <span className="similar-card-rating">⭐ {sim.vote_average.toFixed(1)}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="similar-empty">No similar recommendations available.</div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(4, 6, 10, 0.85);
          backdrop-filter: blur(20px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          z-index: 100;
          overflow-y: auto;
        }
        .modal-container {
          width: 100%;
          max-width: 950px;
          border-radius: 20px;
          overflow: hidden;
          background: #0d121f;
          border: 1px solid rgba(255, 255, 255, 0.08);
          animation: modalSlideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          margin-top: auto;
          margin-bottom: auto;
        }
        @keyframes modalSlideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .modal-backdrop-header {
          height: 280px;
          background-size: cover;
          background-position: center 30%;
          position: relative;
        }
        .modal-header-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(180deg, rgba(13, 18, 31, 0) 40%, #0d121f 100%);
        }
        .modal-close-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(8, 11, 17, 0.7);
          border: 1px solid rgba(255,255,255,0.1);
          color: var(--text-white);
          width: 38px;
          height: 38px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          z-index: 10;
        }
        .modal-close-btn:hover {
          background: var(--color-accent);
          color: white;
          transform: rotate(90deg);
        }
        
        .modal-content-grid {
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 32px;
          padding: 0 40px 30px 40px;
          margin-top: -100px;
          position: relative;
          z-index: 5;
        }
        
        /* Left Column */
        .modal-left-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .modal-poster {
          width: 100%;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.6);
          border: 1px solid rgba(255,255,255,0.06);
          object-fit: cover;
          height: 390px;
        }
        .rating-box {
          padding: 16px;
          text-align: center;
          background: rgba(17, 22, 34, 0.5);
        }
        .rating-box-title {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-white);
          margin-bottom: 10px;
        }
        .star-row {
          display: flex;
          justify-content: center;
          gap: 6px;
        }
        .star-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 2px;
        }
        .modal-star {
          width: 24px;
          height: 24px;
          color: rgba(255,255,255,0.2);
          stroke: rgba(255,255,255,0.3);
          transition: all 0.2s;
        }
        .modal-star.active {
          color: #fbbf24;
          stroke: #fbbf24;
          transform: scale(1.1);
        }
        .rating-feedback {
          margin-top: 8px;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .rating-feedback.success {
          color: var(--color-secondary);
          font-weight: 500;
        }
        
        /* Right Column */
        .modal-right-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding-top: 60px;
        }
        .modal-meta-top {
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 0.9rem;
          color: var(--text-grey);
        }
        .modal-year-badge {
          background: rgba(6, 182, 212, 0.15);
          color: var(--color-secondary);
          border: 1px solid rgba(6, 182, 212, 0.2);
          padding: 2px 8px;
          border-radius: 4px;
          font-weight: 600;
        }
        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .modal-movie-title {
          font-size: 2.5rem;
          font-family: var(--font-title);
          font-weight: 800;
          line-height: 1.1;
          color: var(--text-white);
        }
        .modal-movie-tagline {
          font-size: 1rem;
          font-style: italic;
          color: var(--text-primary);
          opacity: 0.9;
        }
        .modal-genres-shelf {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .modal-genre-chip {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.05);
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-grey);
        }
        
        .modal-section {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .section-title {
          font-size: 1rem;
          font-family: var(--font-title);
          font-weight: 600;
          color: var(--text-white);
          border-left: 3px solid var(--color-primary);
          padding-left: 8px;
        }
        .synopsis-text {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-grey);
        }
        
        .cast-list-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .actor-badge {
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.15);
          color: #d8b4fe;
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 0.85rem;
          font-weight: 500;
        }
        
        .modal-stats-shelf {
          display: flex;
          gap: 16px;
          margin-top: 10px;
        }
        .stat-card {
          flex: 1;
          background: rgba(22, 28, 45, 0.35);
          border: 1px solid rgba(255,255,255,0.03);
          border-radius: 8px;
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .stat-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }
        .stat-value {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-white);
        }
        
        /* Similar Movies Row */
        .modal-similar-section {
          padding: 20px 40px 40px 40px;
          background: #090d16;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .similar-title {
          font-size: 1.15rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: var(--text-white);
          margin-bottom: 16px;
        }
        .modal-similar-row {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .modal-similar-row::-webkit-scrollbar {
          display: none;
        }
        .similar-card-wrapper {
          flex: 0 0 100px;
          width: 100px;
          cursor: pointer;
          transition: transform 0.25s ease;
        }
        .similar-card-wrapper:hover {
          transform: translateY(-4px);
        }
        .similar-poster {
          width: 100%;
          height: 140px;
          object-fit: cover;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.3);
          border: 1px solid rgba(255,255,255,0.05);
        }
        .similar-meta {
          padding-top: 4px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .similar-card-title {
          font-size: 0.75rem;
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          color: var(--text-white);
        }
        .similar-card-rating {
          font-size: 0.7rem;
          color: #fbbf24;
          font-weight: 700;
        }
        .similar-loading, .similar-empty {
          color: var(--text-muted);
          font-size: 0.9rem;
          padding: 20px;
          width: 100%;
          text-align: center;
        }
        
        @media (max-width: 768px) {
          .modal-backdrop {
            padding: 10px;
          }
          .modal-content-grid {
            grid-template-columns: 1fr;
            padding: 20px;
            margin-top: -60px;
            gap: 20px;
          }
          .modal-poster {
            max-width: 200px;
            height: 300px;
            margin: 0 auto;
          }
          .modal-right-col {
            padding-top: 0;
          }
          .modal-movie-title {
            font-size: 1.8rem;
          }
          .modal-stats-shelf {
            flex-wrap: wrap;
          }
          .modal-similar-section {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}
