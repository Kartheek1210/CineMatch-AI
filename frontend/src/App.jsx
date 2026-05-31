import React, { useState, useEffect } from 'react';
import { Film, User, LogOut } from 'lucide-react';
import Dashboard from './components/Dashboard';
import MovieDetailModal from './components/MovieDetailModal';
import RatingsMatrixPage from './components/RatingsMatrixPage';
import LoginPage from './components/LoginPage';
import TrendingPage from './components/TrendingPage';
import AiDiagnosticsPage from './components/AiDiagnosticsPage';
import CinemaBookingPage from './components/CinemaBookingPage';
import ProfilePage from './components/ProfilePage';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  // Session Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState('');

  // Navigation tab state: 'dashboard', 'trending', 'ratings', 'diagnostics', 'booking', 'profile', or 'admin'
  const [activeTab, setActiveTab] = useState('dashboard');

  // Core browse movie library states
  const [movies, setMovies] = useState([]);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [genres, setGenres] = useState([]);
  const [activeGenre, setActiveGenre] = useState(null);
  const [sortBy, setSortBy] = useState('popularity');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingBrowse, setLoadingBrowse] = useState(false);

  // Recommendations and User ratings states
  const [collabRecs, setCollabRecs] = useState([]);
  const [contentRecs, setContentRecs] = useState([]);
  const [userRatings, setUserRatings] = useState({});
  const [highestRatedMovieTitle, setHighestRatedMovieTitle] = useState('');
  const [loadingCollab, setLoadingCollab] = useState(false);

  // Focus modal states
  const [selectedMovie, setSelectedMovie] = useState(null);

  // API base URL
  const API_BASE = 'http://localhost:8000';

  // 1. Initial boot: verify session authentication and fetch ratings/catalog
  useEffect(() => {
    const cachedUser = localStorage.getItem('cinematch_user');
    if (cachedUser) {
      setIsLoggedIn(true);
      setUser(cachedUser);
    }
    fetchInitialData();
  }, []);

  // 2. Fetch paginated catalog when page, genre, or sort changes
  useEffect(() => {
    fetchBrowseCatalog();
  }, [page, activeGenre, sortBy]);

  // 3. Trigger recommendations refetch whenever user ratings change!
  useEffect(() => {
    fetchRecommendations();
  }, [userRatings]);

  const fetchInitialData = async () => {
    setLoadingBrowse(true);
    try {
      // Fetch ratings
      const ratingsRes = await fetch(`${API_BASE}/api/ratings`);
      if (ratingsRes.ok) {
        const ratingsData = await ratingsRes.json();
        setUserRatings(ratingsData);
      }
      
      // Fetch initial catalog
      const catalogRes = await fetch(`${API_BASE}/api/movies?page=1&limit=12`);
      if (catalogRes.ok) {
        const catalogData = await catalogRes.json();
        setMovies(catalogData.movies);
        setGenres(catalogData.genres);
        setTotalPages(Math.ceil(catalogData.total / catalogData.limit));
        
        // Featured pick of the day (highest popularity on initial load)
        if (catalogData.movies && catalogData.movies.length > 0) {
          setFeaturedMovie(catalogData.movies[0]);
        }
      }
    } catch (error) {
      console.error("CineMatch boot error (Ensure FastAPI backend is running!):", error);
    } finally {
      setLoadingBrowse(false);
    }
  };

  const fetchBrowseCatalog = async () => {
    setLoadingBrowse(true);
    try {
      const genreQuery = activeGenre ? `&genre=${encodeURIComponent(activeGenre)}` : '';
      const response = await fetch(
        `${API_BASE}/api/movies?page=${page}&limit=12&sort_by=${sortBy}${genreQuery}`
      );
      if (response.ok) {
        const data = await response.json();
        setMovies(data.movies);
        setTotalPages(Math.ceil(data.total / data.limit));
      }
    } catch (error) {
      console.error("Error fetching browse catalog:", error);
    } finally {
      setLoadingBrowse(false);
    }
  };

  const fetchRecommendations = async () => {
    const ratedCount = Object.keys(userRatings).length;
    if (ratedCount === 0) {
      setCollabRecs([]);
      setContentRecs([]);
      setHighestRatedMovieTitle('');
      return;
    }

    setLoadingCollab(true);
    try {
      // 1. Fetch AI Collaborative Recommendations
      const collabRes = await fetch(`${API_BASE}/api/recommend/collaborative?limit=10`);
      if (collabRes.ok) {
        const collabData = await collabRes.json();
        setCollabRecs(collabData);
      }

      // 2. Locate highest rated movie in history to generate Content-Similarity rows
      const sortedRatings = Object.entries(userRatings).sort((a, b) => b[1] - a[1]);
      const highestRatedTitle = sortedRatings[0][0];
      setHighestRatedMovieTitle(highestRatedTitle);

      // Search movie ID for this title to query similarities
      const searchRes = await fetch(`${API_BASE}/api/search?q=${encodeURIComponent(highestRatedTitle)}`);
      if (searchRes.ok) {
        const searchData = await searchRes.json();
        const matchedMovie = searchData.find(m => m.title.toLowerCase() === highestRatedTitle.toLowerCase());
        
        if (matchedMovie) {
          const contentRes = await fetch(`${API_BASE}/api/recommend/content/${matchedMovie.id}?limit=10`);
          if (contentRes.ok) {
            const contentData = await contentRes.json();
            setContentRecs(contentData);
          }
        }
      }
    } catch (error) {
      console.error("Error fetching recommendations matrix:", error);
    } finally {
      setLoadingCollab(false);
    }
  };

  const handleRateMovie = async (movie, rating) => {
    try {
      const response = await fetch(`${API_BASE}/api/rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ movie_title: movie.title, rating: rating })
      });

      if (response.ok) {
        const data = await response.json();
        // Update local rating state immediately to trigger re-computation
        setUserRatings(data.current_ratings);
      }
    } catch (error) {
      console.error("Error rating movie:", error);
    }
  };

  const handleRemoveRating = async (title) => {
    try {
      // Workaround: 1) Clear all ratings 2) Re-post everything except deleted title
      const clearRes = await fetch(`${API_BASE}/api/ratings/clear`, { method: 'POST' });
      if (clearRes.ok) {
        const updatedRatings = { ...userRatings };
        delete updatedRatings[title];
        
        // Re-post remaining
        for (const [movieTitle, rating] of Object.entries(updatedRatings)) {
          await fetch(`${API_BASE}/api/rate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ movie_title: movieTitle, rating: rating })
          });
        }
        
        // Set local state
        setUserRatings(updatedRatings);
      }
    } catch (error) {
      console.error("Error removing individual rating:", error);
    }
  };

  const handleClearAllRatings = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/ratings/clear`, { method: 'POST' });
      if (response.ok) {
        setUserRatings({});
        setCollabRecs([]);
        setContentRecs([]);
      }
    } catch (error) {
      console.error("Error resetting AI ratings matrix:", error);
    }
  };

  const handleGenreSelect = (genre) => {
    setActiveGenre(genre);
    setPage(1); // Reset page to 1 on genre change
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    setPage(1); // Reset page to 1 on sort change
  };

  const handleLoginSuccess = (username) => {
    localStorage.setItem('cinematch_user', username);
    setUser(username);
    setIsLoggedIn(true);
    setActiveTab('dashboard'); // Redirect to Discover catalog
  };

  const handleLogout = () => {
    localStorage.removeItem('cinematch_user');
    setUser('');
    setIsLoggedIn(false);
  };

  const handleRefreshCatalog = () => {
    fetchInitialData();
    fetchBrowseCatalog();
  };

  const ratedCount = Object.keys(userRatings).length;

  // Render Login Gate overlay if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  // Switchboard render selection helper
  const renderMainContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            movies={movies}
            featuredMovie={featuredMovie}
            collabRecs={collabRecs}
            contentRecs={contentRecs}
            highestRatedMovieTitle={highestRatedMovieTitle}
            userRatings={userRatings}
            loadingBrowse={loadingBrowse}
            loadingCollab={loadingCollab}
            activeGenre={activeGenre}
            onGenreSelect={handleGenreSelect}
            genres={genres}
            onSelectMovie={setSelectedMovie}
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
            sortBy={sortBy}
            onSortChange={handleSortChange}
          />
        );
      case 'trending':
        return (
          <TrendingPage
            movies={movies}
            onSelectMovie={setSelectedMovie}
          />
        );
      case 'ratings':
        return (
          <RatingsMatrixPage
            userRatings={userRatings}
            movies={movies}
            onRemoveRating={handleRemoveRating}
            onClearAllRatings={handleClearAllRatings}
            setActiveTab={setActiveTab}
            onSelectMovie={setSelectedMovie}
          />
        );
      case 'diagnostics':
        return (
          <AiDiagnosticsPage
            userRatings={userRatings}
            movies={movies}
          />
        );
      case 'booking':
        return (
          <CinemaBookingPage
            movies={movies}
            onSelectMovie={setSelectedMovie}
          />
        );
      case 'profile':
        return (
          <ProfilePage
            userRatings={userRatings}
            movies={movies}
            onClearAllRatings={handleClearAllRatings}
          />
        );
      case 'admin':
        return (
          <AdminDashboard
            movies={movies}
            onSelectMovie={setSelectedMovie}
            API_BASE={API_BASE}
            onRefreshCatalog={handleRefreshCatalog}
          />
        );
      default:
        return (
          <Dashboard
            movies={movies}
            featuredMovie={featuredMovie}
            collabRecs={collabRecs}
            contentRecs={contentRecs}
            highestRatedMovieTitle={highestRatedMovieTitle}
            userRatings={userRatings}
            loadingBrowse={loadingBrowse}
            loadingCollab={loadingCollab}
            activeGenre={activeGenre}
            onGenreSelect={handleGenreSelect}
            genres={genres}
            onSelectMovie={setSelectedMovie}
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
            sortBy={sortBy}
            onSortChange={handleSortChange}
          />
        );
    }
  };

  return (
    <div className="app-container">
      {/* ===== PROFESSIONAL GLASSMORPHIC NAVBAR ===== */}
      <nav className="glass-navbar">
        <div className="navbar-inner">
          {/* Brand Logo */}
          <div className="nav-logo" onClick={() => setActiveTab('dashboard')}>
            <div className="logo-icon-wrap">
              <Film size={18} />
            </div>
            <span className="logo-wordmark">Cine<span className="gradient-text">Match</span></span>
          </div>

          {/* Nav Tabs */}
          <div className="nav-tabs">
            {[
              { id: 'dashboard', label: 'Discover',  icon: '◈' },
              { id: 'trending',  label: 'Trending',  icon: '↑' },
              { id: 'ratings',   label: 'Ratings',   icon: '★', badge: ratedCount > 0 ? ratedCount : null },
              { id: 'diagnostics', label: 'AI Lab',  icon: '⬡' },
              { id: 'booking',   label: 'Booking',   icon: '◉' },
              { id: 'admin',     label: 'Admin',     icon: '⬙' },
            ].map(({ id, label, icon, badge }) => (
              <button
                key={id}
                className={`nav-tab ${activeTab === id ? 'active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <span className="tab-icon">{icon}</span>
                <span className="tab-label">{label}</span>
                {badge && <span className="tab-badge">{badge}</span>}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="nav-controls">
            <button
              className="nav-profile-btn"
              onClick={() => setActiveTab('profile')}
              title="Profile"
            >
              <div className="profile-avatar">
                <User size={14} />
              </div>
              <div className="profile-info">
                <span className="profile-role">Admin</span>
                <span className="profile-name">{user || 'Admin User'}</span>
              </div>
            </button>
            <button className="nav-logout-btn" onClick={handleLogout} title="Sign Out">
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="page-main-content">
        {renderMainContent()}
      </main>

      {/* Movie Detail Modal */}
      {selectedMovie && (
        <MovieDetailModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onRateMovie={handleRateMovie}
          userRating={userRatings[selectedMovie.title] || 0}
          onSelectMovie={setSelectedMovie}
        />
      )}

      <style>{`
        /* ===== NAVBAR ===== */
        .glass-navbar {
          position: sticky;
          top: 0;
          z-index: 90;
          width: 100%;
          background: rgba(5, 7, 9, 0.85);
          backdrop-filter: blur(24px) saturate(200%);
          -webkit-backdrop-filter: blur(24px) saturate(200%);
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          box-shadow: 0 1px 0 rgba(255,255,255,0.04), 0 4px 24px rgba(0,0,0,0.5);
        }

        .navbar-inner {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 24px;
          height: 64px;
          display: flex;
          align-items: center;
          gap: 32px;
        }

        @media (min-width: 1370px) {
          .navbar-inner {
            padding: 0;
          }
        }

        /* Logo */
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          flex-shrink: 0;
          text-decoration: none;
        }

        .logo-icon-wrap {
          width: 34px;
          height: 34px;
          background: var(--gradient-brand);
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.4);
          flex-shrink: 0;
        }

        .logo-wordmark {
          font-family: var(--font-title);
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: -0.03em;
          color: var(--text-white);
          user-select: none;
        }

        /* Nav Tabs */
        .nav-tabs {
          display: flex;
          align-items: center;
          gap: 2px;
          flex: 1;
        }

        .nav-tab {
          position: relative;
          background: transparent;
          border: none;
          color: var(--text-muted);
          padding: 7px 14px;
          border-radius: 8px;
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.82rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.18s ease;
          white-space: nowrap;
        }

        .tab-icon {
          font-size: 0.75rem;
          opacity: 0.6;
          transition: opacity 0.18s;
        }

        .tab-label {
          letter-spacing: 0.01em;
        }

        .nav-tab:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.04);
        }

        .nav-tab:hover .tab-icon { opacity: 1; }

        .nav-tab.active {
          color: var(--text-white);
          background: rgba(124, 58, 237, 0.12);
        }

        .nav-tab.active .tab-icon {
          opacity: 1;
          color: var(--color-primary-light);
        }

        .nav-tab.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: 50%;
          height: 2px;
          background: var(--gradient-brand);
          border-radius: 2px 2px 0 0;
        }

        .tab-badge {
          background: var(--gradient-brand);
          color: white;
          font-size: 0.65rem;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 10px;
          line-height: 1.5;
          letter-spacing: 0.02em;
        }

        /* Profile & Controls */
        .nav-controls {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          margin-left: auto;
        }

        .nav-profile-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 10px;
          padding: 7px 14px 7px 9px;
          cursor: pointer;
          transition: all 0.2s ease;
          color: var(--text-white);
        }

        .nav-profile-btn:hover {
          background: rgba(124, 58, 237, 0.1);
          border-color: rgba(124, 58, 237, 0.25);
        }

        .profile-avatar {
          width: 28px;
          height: 28px;
          border-radius: 7px;
          background: var(--gradient-brand);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .profile-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1;
          gap: 2px;
        }

        .profile-role {
          font-size: 0.62rem;
          font-family: var(--font-title);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--color-primary-light);
        }

        .profile-name {
          font-size: 0.8rem;
          font-family: var(--font-title);
          font-weight: 600;
          color: var(--text-white);
        }

        .nav-logout-btn {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.06);
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.18s ease;
        }

        .nav-logout-btn:hover {
          color: #ef4444;
          background: rgba(239, 68, 68, 0.08);
          border-color: rgba(239, 68, 68, 0.2);
        }

        /* Responsive Navbar */
        @media (max-width: 1100px) {
          .navbar-inner { gap: 20px; }
          .nav-tab { padding: 7px 10px; font-size: 0.78rem; }
        }

        @media (max-width: 900px) {
          .glass-navbar {
            position: sticky;
          }
          .navbar-inner {
            height: auto;
            padding: 12px 16px;
            flex-wrap: wrap;
            gap: 12px;
          }
          .nav-tabs {
            order: 3;
            width: 100%;
            justify-content: center;
            flex-wrap: wrap;
            gap: 4px;
          }
          .nav-controls {
            margin-left: 0;
          }
          .nav-tab.active::after { display: none; }
        }
      `}</style>
    </div>
  );
}

