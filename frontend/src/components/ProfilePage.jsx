import React, { useEffect, useState } from 'react';
import { User, Award, Shield, BarChart3, Palette, Check, RefreshCw } from 'lucide-react';

export default function ProfilePage({ userRatings, movies, onClearAllRatings }) {
  // Available neon theme configurations
  const themes = [
    {
      id: 'purple',
      name: 'Purple Nebula',
      primary: '#8b5cf6',
      accent: '#c084fc',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
      glow: '0 0 15px rgba(139, 92, 246, 0.4)'
    },
    {
      id: 'crimson',
      name: 'Crimson Flame',
      primary: '#f43f5e',
      accent: '#fda4af',
      gradient: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
      glow: '0 0 15px rgba(244, 63, 94, 0.4)'
    },
    {
      id: 'cyan',
      name: 'Ocean Cyan',
      primary: '#06b6d4',
      accent: '#67e8f9',
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)',
      glow: '0 0 15px rgba(6, 182, 212, 0.4)'
    },
    {
      id: 'emerald',
      name: 'Emerald Aurora',
      primary: '#10b981',
      accent: '#6ee7b7',
      gradient: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
      glow: '0 0 15px rgba(16, 185, 129, 0.4)'
    }
  ];

  const [activeThemeId, setActiveThemeId] = useState(() => {
    return localStorage.getItem('cinematch_theme_id') || 'purple';
  });

  const applyTheme = (themeId) => {
    const theme = themes.find(t => t.id === themeId) || themes[0];
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.primary);
    root.style.setProperty('--color-accent', theme.accent);
    root.style.setProperty('--gradient-primary', theme.gradient);
    root.style.setProperty('--glow-shadow', theme.glow);
    localStorage.setItem('cinematch_theme_id', themeId);
    setActiveThemeId(themeId);
  };

  useEffect(() => {
    // Reapply theme on mount
    applyTheme(activeThemeId);
  }, []);

  // Calculate dynamic stats
  const ratingsArray = Object.entries(userRatings);
  const totalRatings = ratingsArray.length;
  
  const averageRating = totalRatings > 0 
    ? (ratingsArray.reduce((sum, [_, r]) => sum + r, 0) / totalRatings).toFixed(1) 
    : 'N/A';

  // Determine Favorite Genre dynamically based on rated movies!
  const getFavoriteGenre = () => {
    if (totalRatings === 0) return 'N/A';
    const genreCounts = {};
    
    ratingsArray.forEach(([title, rating]) => {
      // Find movie in full dataset to extract genres
      const movie = movies.find(m => m.title.toLowerCase() === title.toLowerCase());
      if (movie && movie.genres_list) {
        movie.genres_list.forEach(g => {
          genreCounts[g] = (genreCounts[g] || 0) + 1;
        });
      }
    });

    const sortedGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]);
    return sortedGenres.length > 0 ? sortedGenres[0][0] : 'Drama';
  };

  const favoriteGenre = getFavoriteGenre();

  // Generate dynamic genre distribution mapping for a CSS graph
  const getGenreChartData = () => {
    const genreCounts = {};
    ratingsArray.forEach(([title, rating]) => {
      const movie = movies.find(m => m.title.toLowerCase() === title.toLowerCase());
      if (movie && movie.genres_list) {
        movie.genres_list.forEach(g => {
          genreCounts[g] = (genreCounts[g] || 0) + 1;
        });
      }
    });
    
    // Sort genres and take top 5
    return Object.entries(genreCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        percent: totalRatings > 0 ? (count / totalRatings) * 100 : 0
      }));
  };

  const genreChartData = getGenreChartData();

  return (
    <div className="profile-page-container fade-in">
      <div className="page-header">
        <h2 className="section-title">👤 Administrative Profile & Taste Hub</h2>
        <p className="section-subtitle">Manage system accent themes, view mathematical affinity telemetry, and review profile credentials.</p>
      </div>

      <div className="profile-layout-grid">
        {/* Left Side: Avatar Card */}
        <div className="avatar-side-card glass-panel text-center">
          <div className="avatar-glow-ring">
            <User className="avatar-display-icon" size={48} />
          </div>
          
          <h3 className="profile-name">CineMatch Administrator</h3>
          <span className="profile-role">
            <Shield size={12} className="shield-icon" /> System Director
          </span>

          <hr className="profile-card-divider" />

          {/* Seed Meta List */}
          <div className="profile-meta-list">
            <div className="meta-row">
              <label>Administrative Login</label>
              <span>admin</span>
            </div>
            <div className="meta-row">
              <label>System Privilege</label>
              <span className="text-primary font-bold">FULL ROOT ACCESS</span>
            </div>
            <div className="meta-row">
              <label>Joined Node Session</label>
              <span>Active Runtime</span>
            </div>
          </div>
        </div>

        {/* Middle: Theme Switcher & System Telemetry */}
        <div className="profile-middle-flow">
          {/* Custom Theme Switcher Card */}
          <div className="theme-switcher-card glass-panel">
            <h3 className="section-sub-title"><Palette size={16} /> Global Accent Theme Matrix</h3>
            <p className="box-note">Inject custom color parameters directly into CSS custom variables. All button glows, overlays, and charts will hot-reload instantly!</p>
            
            <div className="theme-options-grid">
              {themes.map(t => (
                <button 
                  key={t.id} 
                  className={`theme-selection-btn ${activeThemeId === t.id ? 'active' : ''}`}
                  onClick={() => applyTheme(t.id)}
                  style={{ '--theme-primary': t.primary }}
                >
                  <div className="theme-btn-preview" style={{ background: t.gradient }}>
                    {activeThemeId === t.id && <Check size={16} className="theme-check-icon" />}
                  </div>
                  <span className="theme-btn-name">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick System Reset / DB clear */}
          {totalRatings > 0 && (
            <div className="ratings-reset-card glass-panel">
              <h3 className="section-sub-title text-danger">⚠️ Reset Cinematic Preferences</h3>
              <p className="box-note">Permanently clear all {totalRatings} ratings logged in this administrative session. This will reset the hybrid ML recommendation matrices to their cold-start seed parameters.</p>
              <button className="neon-btn reset-ratings-btn" onClick={onClearAllRatings}>
                <RefreshCw size={14} />
                <span>Clear Preference History</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Analytical Telemetry charts */}
        <div className="profile-charts-side glass-panel">
          <h3 className="section-sub-title"><BarChart3 size={16} /> Cinematic Affinity Telemetry</h3>
          <p className="box-note">Interactive analysis derived from your historical ratings. Larger bars reflect stronger interest vectors.</p>

          <div className="telemetry-shelf">
            {/* Stat Pills Grid */}
            <div className="stat-pills-grid">
              <div className="stat-pill glass-panel">
                <span className="stat-label">Total Rated</span>
                <span className="stat-value">{totalRatings}</span>
              </div>
              <div className="stat-pill glass-panel">
                <span className="stat-label">Avg Rating Given</span>
                <span className="stat-value text-gold">{averageRating} ★</span>
              </div>
              <div className="stat-pill glass-panel">
                <span className="stat-label">Affinity Core</span>
                <span className="stat-value text-primary">{favoriteGenre}</span>
              </div>
            </div>

            {/* CSS Horizontal Bar Chart of Favorite Genres */}
            <div className="genre-chart-container">
              <h4 className="chart-title">Affinity Rank by Genre</h4>
              
              {totalRatings > 0 ? (
                <div className="genre-bars-flow">
                  {genreChartData.map(bar => (
                    <div className="genre-bar-row" key={bar.name}>
                      <div className="bar-row-label">
                        <span>{bar.name}</span>
                        <span className="bar-count-tag">{bar.count} ratings</span>
                      </div>
                      <div className="bar-track">
                        <div 
                          className="bar-fill" 
                          style={{ width: `${bar.percent}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-chart-note">
                  <BarChart3 size={32} className="warn-icon" />
                  <p>No telemetry recorded yet. Log ratings in the Discover tab to build your visual cinematic taste profile!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .profile-page-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 30px;
          color: var(--text-white);
        }
        .page-header {
          text-align: left;
        }
        .section-title {
          font-size: 1.8rem;
          font-family: var(--font-title);
          font-weight: 850;
        }
        .section-subtitle {
          font-size: 0.95rem;
          color: var(--text-muted);
          margin-top: 4px;
        }
        
        .profile-layout-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1.3fr;
          gap: 30px;
          align-items: start;
        }
        
        /* Avatar Card */
        .avatar-side-card {
          padding: 40px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: rgba(22, 28, 45, 0.35);
        }
        .avatar-glow-ring {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          border: 3px solid var(--color-primary);
          box-shadow: var(--glow-shadow);
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(13, 17, 28, 0.8);
          margin-bottom: 20px;
          animation: avatar-float 3s infinite ease-in-out;
        }
        @keyframes avatar-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .avatar-display-icon {
          color: var(--color-accent);
        }
        .profile-name {
          font-size: 1.25rem;
          font-family: var(--font-title);
          font-weight: 800;
        }
        .profile-role {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--color-accent);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          background: rgba(139, 92, 246, 0.08);
          border: 1px solid rgba(139, 92, 246, 0.2);
          padding: 3px 10px;
          border-radius: 12px;
          margin-top: 6px;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .shield-icon {
          color: var(--color-accent);
        }
        .profile-card-divider {
          width: 80%;
          border: none;
          border-top: 1px solid rgba(255,255,255,0.06);
          margin: 24px 0;
        }
        .profile-meta-list {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .meta-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
        }
        .meta-row label {
          color: var(--text-muted);
          font-weight: 500;
        }
        .meta-row span {
          color: var(--text-white);
          font-weight: 600;
        }
        .text-primary {
          color: var(--color-accent) !important;
        }
        
        /* Middle Flow */
        .profile-middle-flow {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        .theme-switcher-card {
          padding: 24px;
          background: rgba(22, 28, 45, 0.25);
        }
        .section-sub-title {
          font-size: 1.1rem;
          font-family: var(--font-title);
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--color-accent);
        }
        .box-note {
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-top: 4px;
          margin-bottom: 20px;
          line-height: 1.5;
        }
        
        .theme-options-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .theme-selection-btn {
          background: rgba(8, 11, 17, 0.4);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 12px;
          padding: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.2s ease;
          width: 100%;
          text-align: left;
        }
        .theme-selection-btn:hover {
          border-color: rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.02);
        }
        .theme-selection-btn.active {
          border-color: var(--theme-primary);
          background: rgba(139, 92, 246, 0.04);
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.05);
        }
        .theme-btn-preview {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .theme-check-icon {
          color: white;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
        }
        .theme-btn-name {
          font-family: var(--font-title);
          font-weight: 650;
          font-size: 0.88rem;
          color: var(--text-white);
        }
        
        .ratings-reset-card {
          padding: 24px;
          background: rgba(239, 68, 68, 0.03);
          border-color: rgba(239, 68, 68, 0.15);
        }
        .text-danger {
          color: #f87171 !important;
        }
        .reset-ratings-btn {
          background: transparent !important;
          border: 1px solid rgba(239, 68, 68, 0.4) !important;
          color: #fca5a5 !important;
          height: 38px;
          padding: 0 18px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }
        .reset-ratings-btn:hover {
          background: rgba(239, 68, 68, 0.1) !important;
          box-shadow: 0 0 10px rgba(239, 68, 68, 0.15) !important;
        }
        
        /* Charts side panel */
        .profile-charts-side {
          padding: 24px;
          background: rgba(22, 28, 45, 0.25);
        }
        .telemetry-shelf {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        
        .stat-pills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        .stat-pill {
          background: rgba(8, 11, 17, 0.4);
          padding: 12px 10px;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          border-color: rgba(255,255,255,0.03);
        }
        .stat-label {
          font-size: 0.65rem;
          color: var(--text-muted);
          font-weight: 700;
          text-transform: uppercase;
        }
        .stat-value {
          font-size: 1.05rem;
          font-family: var(--font-title);
          font-weight: 800;
        }
        .text-gold { color: #fbbf24; }
        
        .genre-chart-container {
          background: rgba(8, 11, 17, 0.3);
          border-radius: 12px;
          padding: 20px;
          border: 1px solid rgba(255,255,255,0.03);
        }
        .chart-title {
          font-size: 0.85rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: var(--text-grey);
          text-transform: uppercase;
          margin-bottom: 16px;
          letter-spacing: 0.05em;
        }
        
        .genre-bars-flow {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .genre-bar-row {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .bar-row-label {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
          font-weight: 600;
        }
        .bar-count-tag {
          font-size: 0.72rem;
          color: var(--text-muted);
        }
        .bar-track {
          height: 8px;
          background: rgba(255,255,255,0.04);
          border-radius: 10px;
          overflow: hidden;
          width: 100%;
        }
        .bar-fill {
          height: 100%;
          background: var(--gradient-primary);
          box-shadow: var(--glow-shadow);
          border-radius: 10px;
          transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .empty-chart-note {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 10px;
          color: var(--text-muted);
          font-size: 0.82rem;
          padding: 20px 0;
        }
        .warn-icon {
          color: rgba(139, 92, 246, 0.25);
        }
        
        @media (max-width: 1100px) {
          .profile-layout-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
