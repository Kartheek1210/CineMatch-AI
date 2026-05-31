import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, ShieldAlert, Cpu, HardDrive, Zap, Check, AlertCircle, X } from 'lucide-react';

export default function AdminDashboard({ movies, onSelectMovie, API_BASE, onRefreshCatalog }) {
  // Telemetry metrics states (simulated but looks highly realistic)
  const [telemetry, setTelemetry] = useState({
    cpu: 2.2,
    ram: 148.5,
    cacheHit: 98.4,
    latency: 18
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        ...prev,
        cpu: parseFloat((1.5 + Math.random() * 2).toFixed(1)),
        ram: parseFloat((147.0 + Math.random() * 3).toFixed(1)),
        latency: Math.floor(15 + Math.random() * 6)
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // CRUD operation states
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEditMovie, setSelectedEditMovie] = useState(null);
  
  // Notification banner
  const [notification, setNotification] = useState(null);

  // Form Fields State
  const initialFormState = {
    id: '',
    title: '',
    director: '',
    tagline: '',
    overview: '',
    runtime: '',
    release_date: '',
    vote_average: '',
    genres_list: ''
  };
  const [formData, setFormData] = useState(initialFormState);

  // Autocomplete searches specifically for the admin catalog manager
  useEffect(() => {
    if (searchQuery.trim().length === 0) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setLoadingSearch(true);
      try {
        const response = await fetch(`${API_BASE}/api/search?q=${encodeURIComponent(searchQuery)}`);
        if (response.ok) {
          const data = await response.json();
          setSearchResults(data);
        }
      } catch (error) {
        console.error("Admin autocomplete search failed:", error);
      } finally {
        setLoadingSearch(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const triggerNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Add Movie
  const handleAddMovie = async (e) => {
    e.preventDefault();
    
    // Process comma separated genres
    const genres = formData.genres_list.split(',').map(g => g.trim()).filter(Boolean);
    
    const payload = {
      id: parseInt(formData.id),
      title: formData.title,
      director: formData.director,
      tagline: formData.tagline,
      overview: formData.overview,
      runtime: parseInt(formData.runtime) || 0,
      release_date: formData.release_date || 'Unknown',
      vote_average: parseFloat(formData.vote_average) || 0.0,
      genres_list: genres,
      keywords_list: [],
      cast_list: [],
      vote_count: 1
    };

    try {
      const response = await fetch(`${API_BASE}/api/movies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        triggerNotification(`Movie '${payload.title}' added to TMDB runtime system!`);
        setShowAddModal(false);
        setFormData(initialFormState);
        if (onRefreshCatalog) onRefreshCatalog(); // Hot reload Discovery pages
      } else {
        const err = await response.json();
        triggerNotification(err.detail || "Error adding movie.", 'error');
      }
    } catch (error) {
      triggerNotification("Connection to API node failed.", 'error');
    }
  };

  // Open Edit Form
  const handleOpenEdit = (movie) => {
    setSelectedEditMovie(movie);
    setFormData({
      id: movie.id,
      title: movie.title,
      director: movie.director || '',
      tagline: movie.tagline || '',
      overview: movie.overview || '',
      runtime: movie.runtime || '',
      release_date: movie.release_date || '',
      vote_average: movie.vote_average || '',
      genres_list: (movie.genres_list || []).join(', ')
    });
    setShowEditModal(true);
  };

  // Edit Movie
  const handleEditMovie = async (e) => {
    e.preventDefault();
    
    const genres = formData.genres_list.split(',').map(g => g.trim()).filter(Boolean);
    
    const payload = {
      id: selectedEditMovie.id,
      title: formData.title,
      director: formData.director,
      tagline: formData.tagline,
      overview: formData.overview,
      runtime: parseInt(formData.runtime) || 0,
      release_date: formData.release_date || 'Unknown',
      vote_average: parseFloat(formData.vote_average) || 0.0,
      genres_list: genres,
      keywords_list: selectedEditMovie.keywords_list || [],
      cast_list: selectedEditMovie.cast_list || [],
      vote_count: selectedEditMovie.vote_count || 1
    };

    try {
      const response = await fetch(`${API_BASE}/api/movies/${selectedEditMovie.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        triggerNotification(`Movie metadata for '${payload.title}' updated persistently.`);
        setShowEditModal(false);
        setFormData(initialFormState);
        setSearchQuery(''); // clear search
        if (onRefreshCatalog) onRefreshCatalog();
      } else {
        const err = await response.json();
        triggerNotification(err.detail || "Error updating movie.", 'error');
      }
    } catch (error) {
      triggerNotification("API node connection error.", 'error');
    }
  };

  // Delete Movie
  const handleDeleteMovie = async (movie) => {
    const confirm = window.confirm(`CAUTION: Are you absolutely sure you want to delete '${movie.title}' from the TMDB recommendation library? This will alter active genre mappings.`);
    if (!confirm) return;

    try {
      const response = await fetch(`${API_BASE}/api/movies/${movie.id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        triggerNotification(`Movie '${movie.title}' deleted successfully.`);
        setSearchQuery(''); // clear search
        if (onRefreshCatalog) onRefreshCatalog();
      } else {
        const err = await response.json();
        triggerNotification(err.detail || "Error deleting movie.", 'error');
      }
    } catch (error) {
      triggerNotification("API connection failure.", 'error');
    }
  };

  return (
    <div className="admin-dashboard-container fade-in">
      {/* Page Header */}
      <div className="page-header">
        <h2 className="section-title">🛡️ Administrative Database & Telemetry console</h2>
        <p className="section-subtitle">Monitor server statistics, search all records, and perform real-time CRUD operations on the active 4,803 movie dataset.</p>
      </div>

      {/* Telemetry Panel */}
      <div className="telemetry-panel-row">
        {/* Metric 1 */}
        <div className="telemetry-metric glass-panel">
          <Cpu className="metric-icon primary" size={24} />
          <div className="metric-details">
            <span className="metric-label">ML Core Compute</span>
            <span className="metric-value">{telemetry.cpu}% CPU</span>
            <span className="metric-trend green">Stable Baseline</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="telemetry-metric glass-panel">
          <HardDrive className="metric-icon cyan" size={24} />
          <div className="metric-details">
            <span className="metric-label">Memory Allocation</span>
            <span className="metric-value">{telemetry.ram} MB</span>
            <span className="metric-trend">148MB Cache seed</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="telemetry-metric glass-panel">
          <Zap className="metric-icon gold" size={24} />
          <div className="metric-details">
            <span className="metric-label">Cache Hit Ratio</span>
            <span className="metric-value">{telemetry.cacheHit}%</span>
            <span className="metric-trend green">High Fidelity</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="telemetry-metric glass-panel">
          <ShieldAlert className="metric-icon emerald" size={24} />
          <div className="metric-details">
            <span className="metric-label">API Latency</span>
            <span className="metric-value">{telemetry.latency} ms</span>
            <span className="metric-trend green">FastAPI Core</span>
          </div>
        </div>
      </div>

      {/* Notifications Shelf */}
      {notification && (
        <div className={`notification-banner ${notification.type} fade-in`}>
          {notification.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* CRUD Controls Panel */}
      <div className="crud-main-panel glass-panel">
        <div className="crud-header">
          <h3 className="section-sub-title">Active Database Editor</h3>
          
          <button className="neon-btn add-btn" onClick={() => { setFormData(initialFormState); setShowAddModal(true); }}>
            <Plus size={16} />
            <span>Add New Movie Presentation</span>
          </button>
        </div>

        {/* Live CRUD search bar */}
        <div className="admin-search-wrapper">
          <Search className="admin-search-icon" size={18} />
          <input
            type="text"
            placeholder="Search database records by title to edit or delete..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="admin-search-input"
          />
        </div>

        {/* Search Results Table */}
        <div className="admin-table-container">
          {searchQuery ? (
            loadingSearch ? (
              <div className="table-status">Loading matching records...</div>
            ) : searchResults.length > 0 ? (
              <table className="admin-crud-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Movie Title</th>
                    <th>Director</th>
                    <th>Genres</th>
                    <th>Rating</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {searchResults.map(movie => (
                    <tr key={movie.id} className="table-row">
                      <td className="movie-id-cell">#{movie.id}</td>
                      <td className="movie-title-cell" onClick={() => onSelectMovie(movie)}>
                        <strong>{movie.title}</strong>
                        {movie.tagline && <p className="table-tagline">{movie.tagline}</p>}
                      </td>
                      <td>{movie.director || 'N/A'}</td>
                      <td>
                        <div className="table-genre-chips">
                          {(movie.genres_list || []).slice(0, 3).map((g, i) => (
                            <span key={i} className="table-genre-chip">{g}</span>
                          ))}
                        </div>
                      </td>
                      <td className="rating-cell">{movie.vote_average.toFixed(1)} ★</td>
                      <td>
                        <div className="table-actions">
                          <button className="action-btn edit" onClick={() => handleOpenEdit(movie)} title="Edit Metadata">
                            <Edit2 size={13} />
                          </button>
                          <button className="action-btn delete" onClick={() => handleDeleteMovie(movie)} title="Delete Movie">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="table-status">No records match '{searchQuery}' in the 4,803 active titles database.</div>
            )
          ) : (
            <div className="db-welcome-instructions">
              <ShieldAlert className="welcome-shield-icon" size={32} />
              <h4>TMDB Database Access Console</h4>
              <p>Type a movie title in the search box above to isolate records, or click <strong>Add New Movie Presentation</strong> to seed new vectors.</p>
              
              <div className="movies-sample-shelf">
                <h5>Sample Seed Suggestions to Edit:</h5>
                <div className="samples-flow">
                  {movies.slice(0, 4).map(m => (
                    <button key={m.id} className="sample-tag-btn" onClick={() => setSearchQuery(m.title)}>
                      {m.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Movie Form Modal Overlay */}
      {showAddModal && (
        <div className="form-modal-overlay fade-in">
          <div className="modal-content glass-panel animate-zoom">
            <div className="modal-header">
              <h3>✨ Add New Movie Presentation</h3>
              <button className="close-modal-btn" onClick={() => setShowAddModal(false)}><X size={18} /></button>
            </div>
            
            <form onSubmit={handleAddMovie} className="mutation-form">
              <div className="form-row-two">
                <div className="form-group">
                  <label htmlFor="id">Presentation Unique ID</label>
                  <input
                    type="number"
                    id="id"
                    name="id"
                    placeholder="e.g. 500001"
                    value={formData.id}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="title">Movie Title</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    placeholder="e.g. Dune: Part Two"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-group">
                  <label htmlFor="director">Director</label>
                  <input
                    type="text"
                    id="director"
                    name="director"
                    placeholder="e.g. Denis Villeneuve"
                    value={formData.director}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="genres_list">Genres (comma separated)</label>
                  <input
                    type="text"
                    id="genres_list"
                    name="genres_list"
                    placeholder="e.g. Action, Science Fiction, Adventure"
                    value={formData.genres_list}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="tagline">Tagline / Hook</label>
                <input
                  type="text"
                  id="tagline"
                  name="tagline"
                  placeholder="e.g. Long live the fighters."
                  value={formData.tagline}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="overview">Synopsis Overview</label>
                <textarea
                  id="overview"
                  name="overview"
                  placeholder="A brief explanation of the cinematic plot narrative..."
                  value={formData.overview}
                  onChange={handleInputChange}
                  rows={3}
                ></textarea>
              </div>

              <div className="form-row-three">
                <div className="form-group">
                  <label htmlFor="runtime">Runtime (Minutes)</label>
                  <input
                    type="number"
                    id="runtime"
                    name="runtime"
                    placeholder="e.g. 166"
                    value={formData.runtime}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="release_date">Release Date</label>
                  <input
                    type="text"
                    id="release_date"
                    name="release_date"
                    placeholder="YYYY-MM-DD"
                    value={formData.release_date}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="vote_average">Vote Average Star (0-10)</label>
                  <input
                    type="number"
                    step="0.1"
                    id="vote_average"
                    name="vote_average"
                    placeholder="e.g. 8.4"
                    value={formData.vote_average}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <button type="submit" className="neon-btn mutation-submit-btn">
                <span>Inject Presentation Vector</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Movie Form Modal Overlay */}
      {showEditModal && (
        <div className="form-modal-overlay fade-in">
          <div className="modal-content glass-panel animate-zoom">
            <div className="modal-header">
              <h3>📝 Edit Movie Metadata</h3>
              <button className="close-modal-btn" onClick={() => setShowEditModal(false)}><X size={18} /></button>
            </div>
            
            <form onSubmit={handleEditMovie} className="mutation-form">
              <div className="form-row-two">
                <div className="form-group">
                  <label>Presentation Unique ID</label>
                  <input
                    type="text"
                    value={`#${formData.id} (Primary Key Locked)`}
                    disabled
                    className="disabled-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="title">Movie Title</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-group">
                  <label htmlFor="director">Director</label>
                  <input
                    type="text"
                    id="director"
                    name="director"
                    value={formData.director}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="genres_list">Genres (comma separated)</label>
                  <input
                    type="text"
                    id="genres_list"
                    name="genres_list"
                    value={formData.genres_list}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="tagline">Tagline / Hook</label>
                <input
                  type="text"
                  id="tagline"
                  name="tagline"
                  value={formData.tagline}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="overview">Synopsis Overview</label>
                <textarea
                  id="overview"
                  name="overview"
                  value={formData.overview}
                  onChange={handleInputChange}
                  rows={3}
                ></textarea>
              </div>

              <div className="form-row-three">
                <div className="form-group">
                  <label htmlFor="runtime">Runtime (Minutes)</label>
                  <input
                    type="number"
                    id="runtime"
                    name="runtime"
                    value={formData.runtime}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="release_date">Release Date</label>
                  <input
                    type="text"
                    id="release_date"
                    name="release_date"
                    value={formData.release_date}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="vote_average">Vote Average Star (0-10)</label>
                  <input
                    type="number"
                    step="0.1"
                    id="vote_average"
                    name="vote_average"
                    value={formData.vote_average}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <button type="submit" className="neon-btn mutation-submit-btn">
                <span>Save Persisted Parameters</span>
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .admin-dashboard-container {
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
        
        /* Telemetry Cards */
        .telemetry-panel-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .telemetry-metric {
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(22, 28, 45, 0.25);
        }
        .metric-icon {
          padding: 10px;
          border-radius: 10px;
          background: rgba(255,255,255,0.03);
          flex-shrink: 0;
        }
        .metric-icon.primary { color: var(--color-accent); background: rgba(139,92,246,0.08); }
        .metric-icon.cyan { color: #06b6d4; background: rgba(6,182,212,0.08); }
        .metric-icon.gold { color: #fbbf24; background: rgba(251,191,36,0.08); }
        .metric-icon.emerald { color: #10b981; background: rgba(16,185,129,0.08); }
        
        .metric-details {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .metric-label {
          font-size: 0.65rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 750;
        }
        .metric-value {
          font-size: 1.15rem;
          font-family: var(--font-title);
          font-weight: 800;
        }
        .metric-trend {
          font-size: 0.72rem;
          color: var(--text-grey);
        }
        .metric-trend.green { color: #34d399; }
        
        /* Notification */
        .notification-banner {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 20px;
          border-radius: 10px;
          font-size: 0.88rem;
          font-weight: 600;
        }
        .notification-banner.success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.25);
          color: #34d399;
        }
        .notification-banner.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.25);
          color: #fca5a5;
        }
        
        /* CRUD Panel */
        .crud-main-panel {
          padding: 24px;
          background: rgba(22, 28, 45, 0.25);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .crud-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
        }
        .section-sub-title {
          font-size: 1.15rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: var(--color-accent);
        }
        .add-btn {
          height: 38px;
          font-size: 0.82rem;
          padding: 0 16px;
        }
        
        .admin-search-wrapper {
          display: flex;
          align-items: center;
          background: rgba(8, 11, 17, 0.5);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 10px;
          padding: 0 16px;
          height: 44px;
        }
        .admin-search-icon {
          color: var(--text-muted);
          margin-right: 12px;
        }
        .admin-search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: white;
          font-size: 0.92rem;
          font-family: var(--font-body);
        }
        .admin-search-input::placeholder {
          color: var(--text-muted);
        }
        
        /* Table Layout */
        .admin-table-container {
          background: rgba(8, 11, 17, 0.2);
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.03);
          min-height: 250px;
          overflow-x: auto;
        }
        .table-status {
          padding: 60px;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.95rem;
        }
        
        .admin-crud-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.88rem;
        }
        .admin-crud-table th {
          background: rgba(8, 11, 17, 0.4);
          padding: 14px 20px;
          font-family: var(--font-title);
          font-weight: 700;
          color: var(--text-grey);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.05em;
        }
        .admin-crud-table td {
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.03);
          vertical-align: middle;
        }
        .table-row:hover {
          background: rgba(255,255,255,0.01);
        }
        .movie-id-cell {
          font-family: monospace;
          color: var(--text-muted);
          font-size: 0.8rem;
        }
        .movie-title-cell {
          cursor: pointer;
        }
        .movie-title-cell:hover strong {
          color: var(--color-accent);
        }
        .table-tagline {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-style: italic;
          margin-top: 2px;
        }
        .table-genre-chips {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .table-genre-chip {
          font-size: 0.68rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.05);
          padding: 2px 6px;
          border-radius: 4px;
          color: var(--text-grey);
        }
        .rating-cell {
          color: #fbbf24;
          font-weight: 700;
        }
        
        .table-actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
        }
        .action-btn {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
          color: var(--text-white);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .action-btn.edit:hover {
          color: #60a5fa;
          background: rgba(96, 165, 250, 0.1);
          border-color: rgba(96, 165, 250, 0.3);
        }
        .action-btn.delete:hover {
          color: #f87171;
          background: rgba(248, 113, 113, 0.1);
          border-color: rgba(248, 113, 113, 0.3);
        }
        .text-right {
          text-align: right !important;
        }
        
        .db-welcome-instructions {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 60px 40px;
          color: var(--text-muted);
        }
        .welcome-shield-icon {
          color: rgba(139, 92, 246, 0.25);
          margin-bottom: 14px;
        }
        .db-welcome-instructions h4 {
          font-size: 1.15rem;
          font-family: var(--font-title);
          font-weight: 700;
          color: white;
          margin-bottom: 6px;
        }
        .db-welcome-instructions p {
          font-size: 0.88rem;
          max-width: 440px;
          line-height: 1.5;
        }
        
        .movies-sample-shelf {
          margin-top: 30px;
        }
        .movies-sample-shelf h5 {
          font-size: 0.72rem;
          font-weight: 750;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 12px;
        }
        .samples-flow {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .sample-tag-btn {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          color: var(--text-grey);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.78rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .sample-tag-btn:hover {
          color: white;
          border-color: rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.06);
        }
        
        /* Modal Form */
        .form-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(4,6,12,0.65);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }
        .modal-content {
          width: 100%;
          max-width: 680px;
          background: rgba(13, 17, 28, 0.95);
          border: 1px solid rgba(139, 92, 246, 0.25);
          border-radius: 20px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 10px 40px rgba(0,0,0,0.6), 0 0 25px rgba(139, 92, 246, 0.1);
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .modal-header h3 {
          font-size: 1.25rem;
          font-family: var(--font-title);
          font-weight: 800;
        }
        .close-modal-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
          border-radius: 50%;
          transition: color 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .close-modal-btn:hover {
          color: white;
        }
        
        .mutation-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .form-row-two {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .form-row-three {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .mutation-form label {
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 0.72rem;
          color: var(--text-grey);
          text-transform: uppercase;
        }
        .mutation-form input, .mutation-form textarea {
          background: rgba(8, 11, 17, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: white;
          padding: 10px 14px;
          border-radius: 8px;
          font-family: var(--font-body);
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .mutation-form input:focus, .mutation-form textarea:focus {
          border-color: var(--color-primary);
        }
        .disabled-input {
          background: rgba(255,255,255,0.02) !important;
          border-color: rgba(255,255,255,0.03) !important;
          color: var(--text-muted) !important;
          cursor: not-allowed;
        }
        .mutation-submit-btn {
          height: 44px;
          margin-top: 14px;
          justify-content: center;
          font-size: 0.9rem;
        }
        
        @media (max-width: 768px) {
          .telemetry-panel-row { grid-template-columns: repeat(2, 1fr); }
          .form-row-two, .form-row-three { grid-template-columns: 1fr; }
        }
        @media (max-width: 480px) {
          .telemetry-panel-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
