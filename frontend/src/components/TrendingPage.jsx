import React, { useState, useEffect } from 'react';
import { TrendingUp, Flame, DollarSign, Award, RefreshCw, BarChart2 } from 'lucide-react';
import MovieImage from './MovieImage';
import MovieCard from './MovieCard';

export default function TrendingPage({ movies, onSelectMovie }) {
  const [activeSubTab, setActiveSubTab] = useState('popular'); // 'popular', 'boxoffice', 'critics'
  const [sortedMovies, setSortedMovies] = useState([]);

  useEffect(() => {
    if (!movies || movies.length === 0) return;

    let sorted = [...movies];
    if (activeSubTab === 'popular') {
      sorted = sorted.sort((a, b) => b.popularity - a.popularity);
    } else if (activeSubTab === 'boxoffice') {
      // Simulate/Show revenue values from dataset
      // We will sort by popularity + vote count to represent box office weight
      sorted = sorted.sort((a, b) => b.popularity * b.vote_count - a.popularity * a.vote_count);
    } else if (activeSubTab === 'critics') {
      sorted = sorted.sort((a, b) => b.vote_average - a.vote_average);
    }
    setSortedMovies(sorted.slice(0, 10));
  }, [activeSubTab, movies]);

  // Simulated Box Office Data based on Movie IDs (For highly realistic visual metrics!)
  const getBoxOfficeData = (id) => {
    // Standard mock multiplier so it matches movie size
    const hash = id % 300;
    const budget = (50 + hash * 0.8).toFixed(1);
    const revenue = (budget * (1.2 + (hash % 5) * 0.7)).toFixed(1);
    const roi = (((revenue - budget) / budget) * 100).toFixed(0);
    return { budget, revenue, roi };
  };

  return (
    <div className="trending-page-container fade-in">
      {/* Top Graphic Header */}
      <div className="trending-hero glass-panel">
        <div className="trending-hero-content">
          <div className="hero-trend-badge animate-bounce">
            <Flame size={14} />
            <span>GLOBAL CHARTS UPDATED</span>
          </div>
          <h1>World <span className="gradient-text-cool">Box Office & Trends</span></h1>
          <p>
            Real-time analytics tracking cinematic popularity metrics, critical scores, and simulated global revenue vectors compiled from the TMDB matrix indexes.
          </p>
        </div>
        <TrendingUp className="trending-watermark" size={140} />
      </div>

      {/* Subtab Navigation Selector */}
      <div className="trending-nav-bar glass-panel">
        <button 
          className={`trend-tab ${activeSubTab === 'popular' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('popular')}
        >
          <Flame size={16} />
          <span>Cinematic Heavyweights</span>
        </button>
        <button 
          className={`trend-tab ${activeSubTab === 'boxoffice' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('boxoffice')}
        >
          <DollarSign size={16} />
          <span>Box Office & ROI Metrics</span>
        </button>
        <button 
          className={`trend-tab ${activeSubTab === 'critics' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('critics')}
        >
          <Award size={16} />
          <span>Critics Selection</span>
        </button>
      </div>

      {/* Graphic Grid Content */}
      <div className="trending-workspace">
        {sortedMovies.length > 0 ? (
          activeSubTab === 'boxoffice' ? (
            /* Dedicated Box Office Page View with detailed Financial Progress Bars! */
            <div className="financial-analytics-list">
              {sortedMovies.map((movie, idx) => {
                const { budget, revenue, roi } = getBoxOfficeData(movie.id);
                
                return (
                  <div 
                    key={movie.id} 
                    className="financial-row-card glass-panel fade-in"
                    onClick={() => onSelectMovie(movie)}
                    style={{ animationDelay: `${idx * 0.05}s` }}
                  >
                    <div className="financial-rank">#{idx + 1}</div>
                    <MovieImage movie={movie} type="poster" alt={movie.title} className="financial-poster" />
                    
                    <div className="financial-details">
                      <h3>{movie.title}</h3>
                      <span className="financial-genre">{movie.genres_list.join(' / ')}</span>
                    </div>

                    {/* Financial Progress Meters */}
                    <div className="financial-meters">
                      <div className="meter-row">
                        <div className="meter-label">
                          <span>Budget Matrix</span>
                          <strong>${budget}M</strong>
                        </div>
                        <div className="meter-bar-bg">
                          <div className="meter-bar budget" style={{ width: `${Math.min(100, (budget/350)*100)}%` }}></div>
                        </div>
                      </div>
                      
                      <div className="meter-row">
                        <div className="meter-label">
                          <span>Global Revenue</span>
                          <strong className="revenue-color">${revenue}M</strong>
                        </div>
                        <div className="meter-bar-bg">
                          <div className="meter-bar revenue" style={{ width: `${Math.min(100, (revenue/1500)*100)}%` }}></div>
                        </div>
                      </div>
                    </div>

                    <div className="financial-roi">
                      <span className="roi-label">ROI Ratio</span>
                      <h4 className={`roi-value ${roi > 150 ? 'profit' : ''}`}>+{roi}%</h4>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Regular Grid View for Popular and Critics lists */
            <div className="movies-grid">
              {sortedMovies.map((movie, idx) => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  onSelectMovie={onSelectMovie} 
                  index={idx}
                />
              ))}
            </div>
          )
        ) : (
          <div className="trending-loading">Assembling charts...</div>
        )}
      </div>

      <style>{`
        .trending-page-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .trending-hero {
          position: relative;
          padding: 40px;
          border-radius: 16px;
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(13, 17, 28, 0.8) 100%);
          border-color: rgba(6, 182, 212, 0.25);
          overflow: hidden;
        }
        .trending-hero-content {
          max-width: 600px;
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .hero-trend-badge {
          background: var(--gradient-cool);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.78rem;
          font-weight: 700;
          color: white;
          width: fit-content;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.35);
        }
        .trending-hero-content h1 {
          font-size: 2.2rem;
          font-family: var(--font-title);
          font-weight: 800;
        }
        .trending-hero-content p {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-grey);
        }
        .trending-watermark {
          position: absolute;
          right: 40px;
          bottom: -20px;
          color: rgba(6, 182, 212, 0.05);
          z-index: 1;
        }
        
        /* Navigation tabs bar */
        .trending-nav-bar {
          display: flex;
          padding: 6px;
          background: rgba(17, 22, 34, 0.45);
          gap: 8px;
        }
        .trend-tab {
          flex: 1;
          background: transparent;
          border: none;
          color: var(--text-grey);
          padding: 12px;
          border-radius: 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.92rem;
          transition: all 0.25s ease;
        }
        .trend-tab:hover {
          color: white;
          background: rgba(255,255,255,0.02);
        }
        .trend-tab.active {
          background: var(--gradient-cool);
          color: white;
          box-shadow: 0 4px 15px rgba(6, 182, 212, 0.25);
        }
        
        /* Financial Row Cards Layout */
        .financial-analytics-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .financial-row-card {
          display: flex;
          align-items: center;
          padding: 16px 30px;
          background: rgba(17, 22, 34, 0.55);
          border: 1px solid rgba(255,255,255,0.03);
          border-radius: 12px;
          cursor: pointer;
          gap: 24px;
          transition: all 0.25s;
        }
        .financial-row-card:hover {
          transform: translateX(4px);
          border-color: rgba(6, 182, 212, 0.25);
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        }
        .financial-rank {
          font-size: 1.45rem;
          font-family: var(--font-title);
          font-weight: 800;
          color: var(--color-secondary);
          width: 40px;
          text-align: center;
        }
        .financial-poster {
          width: 50px;
          height: 75px;
          object-fit: cover;
          border-radius: 6px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.4);
          border: 1px solid rgba(255,255,255,0.05);
        }
        .financial-details {
          flex: 1 1 200px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 150px;
        }
        .financial-details h3 {
          font-size: 1.15rem;
          font-family: var(--font-body);
          font-weight: 600;
          color: white;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .financial-genre {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        
        .financial-meters {
          flex: 2 1 300px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-width: 250px;
        }
        .meter-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .meter-label {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .meter-label strong {
          color: white;
        }
        .meter-label strong.revenue-color {
          color: var(--color-secondary);
        }
        .meter-bar-bg {
          height: 6px;
          background: rgba(255,255,255,0.04);
          border-radius: 3px;
          overflow: hidden;
          width: 100%;
        }
        .meter-bar {
          height: 100%;
          border-radius: 3px;
        }
        .meter-bar.budget {
          background: #a78bfa;
        }
        .meter-bar.revenue {
          background: var(--gradient-cool);
        }
        
        .financial-roi {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
          width: 100px;
        }
        .roi-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }
        .roi-value {
          font-size: 1.25rem;
          font-family: var(--font-title);
          font-weight: 800;
          color: var(--text-white);
        }
        .roi-value.profit {
          color: #10b981;
        }
        
        .trending-loading {
          padding: 60px;
          text-align: center;
          color: var(--text-muted);
        }
        @media (max-width: 768px) {
          .financial-row-card {
            flex-direction: column;
            align-items: flex-start;
            padding: 20px;
            gap: 16px;
          }
          .financial-rank {
            align-self: flex-end;
          }
          .financial-meters {
            width: 100%;
            min-width: unset;
          }
          .financial-roi {
            align-self: flex-end;
            align-items: flex-end;
          }
        }
      `}</style>
    </div>
  );
}
