import React from 'react';
import { Star, Trash2, ArrowLeft, BrainCircuit, Activity, Heart, Award } from 'lucide-react';
import MovieImage from './MovieImage';

export default function RatingsMatrixPage({
  userRatings,
  movies,
  onRemoveRating,
  onClearAllRatings,
  setActiveTab,
  onSelectMovie
}) {
  const ratedEntries = Object.entries(userRatings);
  const ratedCount = ratedEntries.length;

  // 1. Dynamic Matrix Stats Calculations
  // Calculate average rating
  const avgRating = ratedCount > 0 
    ? (ratedEntries.reduce((sum, [_, r]) => sum + r, 0) / ratedCount).toFixed(1) 
    : '0.0';

  // Calculate favorite genre based on rated movies in history
  let favoriteGenre = 'None Seeded';
  if (ratedCount > 0) {
    const genreCounts = {};
    ratedEntries.forEach(([title]) => {
      // Find this movie in the main browse list to get its genres
      const matchedMovie = movies.find(m => m.title.toLowerCase() === title.toLowerCase());
      if (matchedMovie && matchedMovie.genres_list) {
        matchedMovie.genres_list.forEach(g => {
          genreCounts[g] = (genreCounts[g] || 0) + 1;
        });
      }
    });
    
    const sortedGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]);
    if (sortedGenres.length > 0) {
      favoriteGenre = sortedGenres[0][0];
    }
  }

  // Map dynamic cinematic persona profiles based on favorite genres!
  const getPersona = (genre) => {
    if (genre === 'None Seeded') return 'Trainee Critic';
    const personas = {
      'Science Fiction': 'Sci-Fi Visionary',
      'Action': 'Action Specialist',
      'Adventure': 'Explorer Critic',
      'Drama': 'Dramatic Scholar',
      'Crime': 'Noir Enthusiast',
      'Thriller': 'Suspense Critic',
      'Comedy': 'Humorist Reviewer',
      'Animation': 'Animation Scholar',
      'Family': 'Family Critic',
      'Romance': 'Romantic Dreamer'
    };
    return personas[genre] || `${genre} Connoisseur`;
  };

  return (
    <div className="matrix-page-container fade-in">
      {/* Return to Dashboard header */}
      <div className="matrix-page-header">
        <button className="back-btn glass-panel" onClick={() => setActiveTab('dashboard')}>
          <ArrowLeft size={16} />
          <span>Back to Discover</span>
        </button>
        <h1 className="matrix-page-title">
          📊 AI <span className="gradient-text">Ratings Matrix</span>
        </h1>
      </div>

      {/* AI Telemetry Stats Hub */}
      <div className="telemetry-grid">
        <div className="telemetry-card glass-panel">
          <BrainCircuit className="telemetry-icon purple" size={24} />
          <div className="telemetry-info">
            <span className="telemetry-label">ML Profile Persona</span>
            <h3 className="telemetry-value">{getPersona(favoriteGenre)}</h3>
          </div>
        </div>
        
        <div className="telemetry-card glass-panel">
          <Activity className="telemetry-icon cyan" size={24} />
          <div className="telemetry-info">
            <span className="telemetry-label">Training Points Logged</span>
            <h3 className="telemetry-value">{ratedCount} movies</h3>
          </div>
        </div>

        <div className="telemetry-card glass-panel">
          <Star className="telemetry-icon yellow" size={24} />
          <div className="telemetry-info">
            <span className="telemetry-label">Average Matrix Rating</span>
            <h3 className="telemetry-value">{avgRating} ★</h3>
          </div>
        </div>

        <div className="telemetry-card glass-panel">
          <Award className="telemetry-icon pink" size={24} />
          <div className="telemetry-info">
            <span className="telemetry-label">Preferred Vibe</span>
            <h3 className="telemetry-value">{favoriteGenre}</h3>
          </div>
        </div>
      </div>

      {/* Main Workspace Section */}
      <div className="matrix-workspace glass-panel">
        <div className="workspace-header">
          <h2>Active Matrix Elements</h2>
          {ratedCount > 0 && (
            <button className="reset-matrix-btn" onClick={onClearAllRatings}>
              Reset AI Training weights
            </button>
          )}
        </div>

        {ratedCount > 0 ? (
          <div className="rated-posters-grid">
            {ratedEntries.map(([title, rating], idx) => {
              // Find matching movie object to render official poster art!
              const matchedMovie = movies.find(m => m.title.toLowerCase() === title.toLowerCase());
              
              // Fallback skeleton if not actively cached in browse list
              const movieObj = matchedMovie || { title: title, genres_list: ['Drama'] };
              
              return (
                <div key={title} className="matrix-movie-card fade-in" style={{ animationDelay: `${idx * 0.04}s` }}>
                  <div className="matrix-poster-wrapper">
                    <MovieImage movie={movieObj} type="poster" alt={title} className="matrix-poster-img" />
                    
                    {/* Floating star count */}
                    <div className="matrix-card-score">
                      <span>{rating} ★</span>
                    </div>

                    {/* Quick remove overlay */}
                    <div className="matrix-card-overlay">
                      <button className="remove-card-btn" onClick={() => onRemoveRating(title)}>
                        <Trash2 size={16} />
                        <span>Delete Weight</span>
                      </button>
                      {matchedMovie && (
                        <button className="view-card-btn" onClick={() => onSelectMovie(matchedMovie)}>
                          View Info
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="matrix-card-details">
                    <h4>{title}</h4>
                    <span>Rating: {rating} ★</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="matrix-empty-state">
            <BrainCircuit size={64} className="matrix-empty-icon animate-pulse" />
            <h3>Your Recommendation Matrix is Untrained</h3>
            <p>
              We couldn't detect any training points in your browser rating index. Head back to the discover dashboard, click any movie poster card, and log a 5-star rating to compile your hybrid recommendations!
            </p>
            <button className="neon-btn empty-action-btn" onClick={() => setActiveTab('dashboard')}>
              Go to Discover Dashboard
            </button>
          </div>
        )}
      </div>

      <style>{`
        .matrix-page-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .matrix-page-header {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .back-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: rgba(255,255,255,0.03);
          color: var(--text-white);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 8px;
          cursor: pointer;
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.85rem;
          transition: all 0.2s;
        }
        .back-btn:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.15);
          transform: translateX(-3px);
        }
        .matrix-page-title {
          font-size: 1.8rem;
          font-family: var(--font-title);
          font-weight: 800;
        }
        
        /* Telemetry Stats Hub */
        .telemetry-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }
        .telemetry-card {
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 20px;
          background: rgba(17, 22, 34, 0.45);
        }
        .telemetry-icon {
          padding: 10px;
          border-radius: 12px;
          background: rgba(255,255,255,0.03);
        }
        .telemetry-icon.purple { color: #a78bfa; background: rgba(167, 139, 250, 0.1); }
        .telemetry-icon.cyan { color: #22d3ee; background: rgba(34, 211, 238, 0.1); }
        .telemetry-icon.yellow { color: #fbbf24; background: rgba(251, 191, 36, 0.1); }
        .telemetry-icon.pink { color: #f472b6; background: rgba(244, 114, 182, 0.1); }
        
        .telemetry-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .telemetry-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }
        .telemetry-value {
          font-size: 1.15rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: var(--text-white);
        }
        
        /* Workspace grid */
        .matrix-workspace {
          padding: 30px;
          background: rgba(17, 22, 34, 0.55);
        }
        .workspace-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .workspace-header h2 {
          font-size: 1.35rem;
          font-family: var(--font-title);
          font-weight: 700;
        }
        .reset-matrix-btn {
          background: rgba(239, 68, 68, 0.1);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.25);
          padding: 8px 18px;
          border-radius: 8px;
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .reset-matrix-btn:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.4);
          transform: translateY(-1px);
        }
        
        /* Graphic Poster Grid */
        .rated-posters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 24px;
        }
        .matrix-movie-card {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: rgba(22, 28, 45, 0.2);
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.03);
          transition: all 0.25s;
        }
        .matrix-movie-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.08);
        }
        .matrix-poster-wrapper {
          position: relative;
          padding-top: 150%;
          overflow: hidden;
          border-radius: 10px;
        }
        .matrix-poster-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .matrix-movie-card:hover .matrix-poster-img {
          transform: scale(1.06);
        }
        .matrix-card-score {
          position: absolute;
          top: 8px;
          right: 8px;
          background: rgba(8, 11, 17, 0.85);
          backdrop-filter: blur(4px);
          color: #fbbf24;
          padding: 3px 8px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: 700;
          border: 1px solid rgba(255,255,255,0.05);
          z-index: 5;
        }
        .matrix-card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(4, 6, 10, 0.85);
          backdrop-filter: blur(4px);
          opacity: 0;
          transition: all 0.25s ease;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 10px;
          padding: 12px;
          z-index: 6;
        }
        .matrix-movie-card:hover .matrix-card-overlay {
          opacity: 1;
        }
        .remove-card-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: background 0.2s;
          width: 100%;
          justify-content: center;
        }
        .remove-card-btn:hover {
          background: #dc2626;
        }
        .view-card-btn {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          width: 100%;
          justify-content: center;
          transition: all 0.2s;
        }
        .view-card-btn:hover {
          background: rgba(255,255,255,0.2);
        }
        .matrix-card-details {
          padding: 2px 4px 10px 4px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .matrix-card-details h4 {
          font-size: 0.85rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          color: var(--text-white);
        }
        .matrix-card-details span {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        
        /* Empty State */
        .matrix-empty-state {
          padding: 60px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          max-width: 500px;
          margin: 0 auto;
        }
        .matrix-empty-icon {
          color: var(--color-primary);
          filter: drop-shadow(0 0 10px rgba(139,92,246,0.3));
        }
        .matrix-empty-state h3 {
          font-size: 1.3rem;
          font-family: var(--font-title);
          font-weight: 700;
        }
        .matrix-empty-state p {
          font-size: 0.88rem;
          line-height: 1.6;
          color: var(--text-grey);
        }
        .empty-action-btn {
          margin-top: 10px;
          padding: 10px 22px;
          font-size: 0.88rem;
        }
      `}</style>
    </div>
  );
}
