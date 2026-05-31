import React from 'react';
import { Sliders, ChevronLeft, ChevronRight, Sparkles, Grid3X3 } from 'lucide-react';
import SearchBar from './SearchBar';
import HeroSection from './HeroSection';
import RecommendationRow from './RecommendationRow';
import MovieCard from './MovieCard';

export default function Dashboard({
  movies,
  featuredMovie,
  collabRecs,
  contentRecs,
  highestRatedMovieTitle,
  userRatings,
  loadingBrowse,
  loadingCollab,
  activeGenre,
  onGenreSelect,
  genres,
  onSelectMovie,
  page,
  totalPages,
  onPageChange,
  sortBy,
  onSortChange
}) {
  const ratedCount = Object.keys(userRatings).length;

  return (
    <div className="dash-wrap fade-in">

      {/* Search & Genre Filter */}
      <div className="dash-filter-block">
        <SearchBar
          onSelectMovie={onSelectMovie}
          activeGenre={activeGenre}
          onGenreSelect={onGenreSelect}
          genres={genres}
        />
      </div>

      {/* Hero Feature */}
      {!activeGenre && featuredMovie && (
        <section className="dash-hero-section">
          <HeroSection movie={featuredMovie} onSelectMovie={onSelectMovie} />
        </section>
      )}

      {/* Collaborative Filtering Row */}
      <section>
        {ratedCount > 0 ? (
          <RecommendationRow
            title="AI Personalized For You"
            movies={collabRecs}
            onSelectMovie={onSelectMovie}
            loading={loadingCollab}
            isCollaborative={true}
          />
        ) : (
          <div className="collab-cta-card">
            <div className="cta-icon-wrap">
              <Sparkles size={28} />
            </div>
            <div className="cta-text">
              <h3>Unlock Your AI Recommendations</h3>
              <p>
                Rate any movie below to activate our collaborative filtering engine —
                it compares your taste against 50 curated profiles to predict your next favourite film.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Content-Based Similarity Row */}
      {ratedCount > 0 && contentRecs.length > 0 && (
        <section>
          <RecommendationRow
            title={`More Like "${highestRatedMovieTitle}"`}
            movies={contentRecs}
            onSelectMovie={onSelectMovie}
            loading={loadingCollab}
            isCollaborative={false}
          />
        </section>
      )}

      {/* Main Catalog Browse */}
      <section className="dash-browse-section">
        <div className="browse-header">
          <div className="browse-header-left">
            <Grid3X3 size={18} className="browse-icon" />
            <h2 className="browse-title">
              {activeGenre ? (
                <>
                  <span className="browse-genre-label">{activeGenre}</span>
                  <span className="browse-title-suffix"> Films</span>
                </>
              ) : 'Explore Catalog'}
            </h2>
            {totalPages > 1 && (
              <span className="browse-count-pill">
                Pg {page}/{totalPages}
              </span>
            )}
          </div>

          {/* Sort Selector */}
          <div className="sort-control glass-panel">
            <Sliders size={13} className="sort-icon" />
            <select
              value={sortBy}
              onChange={e => onSortChange(e.target.value)}
              className="sort-select"
            >
              <option value="popularity">Most Popular</option>
              <option value="vote_average">Top Rated</option>
              <option value="release_date">Newest</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {loadingBrowse ? (
          <div className="browse-skeleton-grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="card-skeleton-item">
                <div className="skel-poster" />
                <div className="skel-line skel-w80" />
                <div className="skel-line skel-w50" />
              </div>
            ))}
          </div>
        ) : movies && movies.length > 0 ? (
          <div className="movies-grid">
            {movies.map((movie, idx) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onSelectMovie={onSelectMovie}
                index={idx}
              />
            ))}
          </div>
        ) : (
          <div className="browse-empty">
            <p>No movies found for the selected filter.</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination-row">
            <button
              className="page-arrow-btn"
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="page-pills">
              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                let p;
                if (totalPages <= 7) {
                  p = i + 1;
                } else if (page <= 4) {
                  p = i + 1;
                } else if (page >= totalPages - 3) {
                  p = totalPages - 6 + i;
                } else {
                  p = page - 3 + i;
                }
                return (
                  <button
                    key={p}
                    className={`page-pill ${p === page ? 'active' : ''}`}
                    onClick={() => onPageChange(p)}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <button
              className="page-arrow-btn"
              onClick={() => onPageChange(page + 1)}
              disabled={page === totalPages}
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </section>

      <style>{`
        .dash-wrap {
          display: flex;
          flex-direction: column;
          gap: 36px;
          width: 100%;
        }

        .dash-filter-block { width: 100%; }
        .dash-hero-section { width: 100%; }

        /* CTA Card */
        .collab-cta-card {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding: 28px 32px;
          background: linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(9,12,20,0.6) 100%);
          border: 1px solid rgba(124,58,237,0.18);
          border-radius: 16px;
          backdrop-filter: blur(12px);
        }

        .cta-icon-wrap {
          width: 52px;
          height: 52px;
          flex-shrink: 0;
          border-radius: 14px;
          background: var(--gradient-brand);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 6px 20px rgba(124,58,237,0.35);
        }

        .cta-text {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .cta-text h3 {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-white);
        }

        .cta-text p {
          font-size: 0.9rem;
          line-height: 1.65;
          color: var(--text-secondary);
          max-width: 600px;
        }

        /* Browse Section */
        .dash-browse-section {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .browse-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }

        .browse-header-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .browse-icon {
          color: var(--color-primary-light);
          flex-shrink: 0;
        }

        .browse-title {
          font-size: 1.35rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: var(--text-white);
        }

        .browse-genre-label {
          background: var(--gradient-brand);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .browse-title-suffix {
          color: var(--text-white);
        }

        .browse-count-pill {
          font-size: 0.72rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: var(--text-muted);
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border-subtle);
          padding: 3px 10px;
          border-radius: 20px;
        }

        .sort-control {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px;
          border-radius: 10px;
          background: rgba(13,17,30,0.5);
          border: 1px solid var(--border-soft);
          cursor: pointer;
        }

        .sort-icon { color: var(--text-muted); flex-shrink: 0; }

        .sort-select {
          background: transparent;
          border: none;
          color: var(--text-primary);
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.82rem;
          cursor: pointer;
          outline: none;
          padding: 0;
        }

        .sort-select option {
          background: var(--bg-elevated);
          color: var(--text-white);
        }

        /* Movies Grid */
        .movies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(178px, 1fr));
          gap: 20px;
        }

        /* Skeleton Grid */
        .browse-skeleton-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(178px, 1fr));
          gap: 20px;
        }

        .card-skeleton-item {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--border-subtle);
        }

        .skel-poster {
          width: 100%;
          padding-top: 150%;
          background: var(--bg-elevated);
          animation: skeleton-pulse 1.6s ease-in-out infinite;
        }

        .skel-line {
          height: 10px;
          background: var(--bg-elevated);
          border-radius: 4px;
          animation: skeleton-pulse 1.6s ease-in-out infinite;
          margin: 0 12px;
        }

        .skel-line:last-child { margin-bottom: 14px; }
        .skel-w80 { width: 80%; }
        .skel-w50 { width: 50%; }

        /* Browse Empty */
        .browse-empty {
          padding: 80px 40px;
          text-align: center;
          background: rgba(13,17,30,0.3);
          border: 1px dashed var(--border-soft);
          border-radius: 16px;
          color: var(--text-muted);
          font-size: 0.95rem;
        }

        /* Pagination */
        .pagination-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          padding-top: 8px;
        }

        .page-arrow-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border-soft);
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.18s ease;
          flex-shrink: 0;
        }

        .page-arrow-btn:hover:not(:disabled) {
          background: rgba(124,58,237,0.12);
          border-color: rgba(124,58,237,0.25);
          color: var(--text-white);
        }

        .page-arrow-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .page-pills {
          display: flex;
          gap: 4px;
        }

        .page-pill {
          min-width: 38px;
          height: 38px;
          border-radius: 10px;
          background: transparent;
          border: 1px solid var(--border-subtle);
          color: var(--text-muted);
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.82rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 8px;
          transition: all 0.18s ease;
        }

        .page-pill:hover {
          color: var(--text-white);
          background: rgba(255,255,255,0.04);
        }

        .page-pill.active {
          background: var(--gradient-brand);
          border-color: transparent;
          color: white;
          box-shadow: 0 4px 14px rgba(124,58,237,0.35);
        }

        @media (max-width: 480px) {
          .movies-grid, .browse-skeleton-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 14px;
          }
          .browse-header { flex-wrap: wrap; }
        }
      `}</style>
    </div>
  );
}
