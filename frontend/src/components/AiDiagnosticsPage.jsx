import React from 'react';
import { BrainCircuit, Cpu, ShieldAlert, Sparkles, HelpCircle } from 'lucide-react';

export default function AiDiagnosticsPage({ userRatings, movies }) {
  const ratedCount = Object.keys(userRatings).length;

  // 1. Core Taste Vector Math simulation
  // Simulate coordinates for 2D embedding space mapping based on ratings
  const getCoordinates = (title, rating) => {
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
      hash += title.charCodeAt(i);
    }
    // Map coordinate between 50 and 350
    const x = 70 + (hash % 260) + (rating - 3) * 15;
    const y = 60 + ((hash * 7) % 180) - (rating - 3) * 10;
    return { x, y };
  };

  // Simulate neighborhood profiles and coordinate clusters
  const simulatedNeighbors = [
    { name: 'SciFi_Geek_1', x: 280, y: 80, correlation: 0.82, color: '#3b82f6' },
    { name: 'SciFi_Geek_2', x: 260, y: 100, correlation: 0.74, color: '#60a5fa' },
    { name: 'Romance_Lover_1', x: 100, y: 200, correlation: 0.45, color: '#ec4899' },
    { name: 'Romance_Lover_2', x: 120, y: 220, correlation: 0.38, color: '#f472b6' },
    { name: 'Crime_Buff_1', x: 80, y: 80, correlation: 0.62, color: '#f59e0b' },
    { name: 'Crime_Buff_2', x: 110, y: 90, correlation: 0.58, color: '#fbbf24' },
    { name: 'Animation_Fan_1', x: 300, y: 210, correlation: 0.71, color: '#10b981' },
    { name: 'Action_Junkie_1', x: 200, y: 70, correlation: 0.79, color: '#a78bfa' }
  ];

  // Derive dynamic keyword weight rankings based on rated genres
  const getKeywordAttractions = () => {
    if (ratedCount === 0) return [];
    
    // Seed standard cinematic keywords
    const keywords = [
      { tag: 'future space', weight: 40 },
      { tag: 'nonlinear timeline', weight: 30 },
      { tag: 'dc comics', weight: 20 },
      { tag: 'organized crime', weight: 25 },
      { tag: 'tragic romance', weight: 15 },
      { tag: 'pixar animation', weight: 18 },
      { tag: 'subconscious dreams', weight: 22 }
    ];

    // Scale weights based on rated count to simulate training progress
    return keywords.map(k => {
      const scale = 1 + (ratedCount * 0.15) + (k.tag.length % 3) * 0.2;
      return { tag: k.tag, weight: Math.min(100, Math.round(k.weight * scale)) };
    });
  };

  const keywords = getKeywordAttractions();

  return (
    <div className="diagnostics-page-container fade-in">
      
      {/* Top Banner */}
      <div className="diagnostics-hero glass-panel">
        <div className="hero-trend-badge animate-pulse">
          <Cpu size={14} />
          <span>REAL-TIME HYBRID TELEMETRY ACTIVE</span>
        </div>
        <h1>AI Diagnostics & <span className="gradient-text">Lab Center</span></h1>
        <p>
          Deep inspection into your recommendation profile matrix. Map neural vector coordinates, explore keyword attraction factors, and monitor mathematical correlations against our simulated taste profiles.
        </p>
      </div>

      {/* Main Grid: Left Side Neural Coordinates | Right Side Telemetry stats */}
      <div className="diagnostics-content-grid">
        
        {/* 1. Taste Vector Projection Plane (Animated SVG!) */}
        <div className="diagnostics-card glass-panel projection-panel">
          <div className="card-heading">
            <BrainCircuit className="heading-icon text-purple" size={18} />
            <h3>Taste Vector Space Embedding Map</h3>
            <span className="coordinate-pill">2D PCA Embedding</span>
          </div>

          <div className="canvas-wrapper">
            <svg viewBox="0 0 400 300" className="vector-plane">
              {/* Grid Background Lines */}
              <line x1="200" y1="0" x2="200" y2="300" className="plane-grid-axis" />
              <line x1="0" y1="150" x2="400" y2="150" className="plane-grid-axis" />
              <circle cx="200" cy="150" r="60" className="plane-grid-ring" />
              <circle cx="200" cy="150" r="120" className="plane-grid-ring" />

              {/* Neural link connections from Active User to nearest simulated profiles */}
              {ratedCount > 0 && simulatedNeighbors.slice(0, 4).map((neighbor, i) => (
                <line
                  key={i}
                  x1="200"
                  y1="150"
                  x2={neighbor.x}
                  y2={neighbor.y}
                  className="neural-link-line"
                  stroke={neighbor.color}
                  strokeDasharray="4,4"
                />
              ))}

              {/* Simulated Neighbor nodes */}
              {simulatedNeighbors.map((n, i) => (
                <g key={i}>
                  <circle cx={n.x} cy={n.y} r="5" fill={n.color} className="neighbor-node" />
                  <text x={n.x + 8} y={n.y + 4} className="node-label">{n.name.split('_')[0]}</text>
                </g>
              ))}

              {/* Active User node in the center (pulsating glow) */}
              <circle cx="200" cy="150" r="9" className="active-user-glow" />
              <circle cx="200" cy="150" r="6" fill="#8b5cf6" className="active-user-node" />
              <text x="212" y="154" className="node-label active-node">Active_User</text>
            </svg>
          </div>
          <div className="plane-caption">
            <span>Graph plots multidimensional distance vectors between your taste node and neighboring profiles.</span>
          </div>
        </div>

        {/* Right Column: Telemetry Weights and Keyword Affinity */}
        <div className="diagnostics-right-flow">
          
          {/* Keyword Attraction Index */}
          <div className="diagnostics-card glass-panel">
            <div className="card-heading">
              <Sparkles className="heading-icon text-cyan" size={18} />
              <h3>Neural Tag Attraction Indexes</h3>
            </div>
            
            {ratedCount > 0 ? (
              <div className="keywords-weights-flow">
                {keywords.map((k) => (
                  <div key={k.tag} className="weight-telemetry-row">
                    <div className="weight-label">
                      <span>#{k.tag}</span>
                      <strong>{k.weight}% Force</strong>
                    </div>
                    <div className="bar-bg">
                      <div 
                        className="bar-fill cyan" 
                        style={{ width: `${k.weight}%`, background: 'var(--gradient-cool)' }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="diagnostics-empty-card">
                <ShieldAlert className="warning-icon" size={24} />
                <span>RATING REQUIRED: Rate movies in Discover to populate preference vector weights!</span>
              </div>
            )}
          </div>

          {/* Neighborhood Correlation Progress Indicators */}
          <div className="diagnostics-card glass-panel">
            <div className="card-heading">
              <BrainCircuit className="heading-icon text-pink" size={18} />
              <h3>Neighborhood Taste Correlation Index</h3>
            </div>
            
            <div className="neighbors-telemetry-flow">
              {simulatedNeighbors.slice(0, 4).map((n) => {
                // Adjust correlation index slightly based on rated movies to look dynamic!
                const correlationIndex = ratedCount > 0 
                  ? Math.min(0.99, n.correlation + (ratedCount * 0.02) - 0.05).toFixed(2)
                  : '0.00';
                  
                return (
                  <div key={n.name} className="weight-telemetry-row">
                    <div className="weight-label">
                      <span>{n.name} Profile Similarity</span>
                      <strong>Score: {correlationIndex}</strong>
                    </div>
                    <div className="bar-bg">
                      <div 
                        className="bar-fill pink" 
                        style={{ width: `${correlationIndex * 100}%`, background: 'var(--gradient-primary)' }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .diagnostics-page-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .diagnostics-hero {
          padding: 40px;
          border-radius: 16px;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(13, 17, 28, 0.8) 100%);
          border-color: rgba(139, 92, 246, 0.25);
        }
        .diagnostics-hero h1 {
          font-size: 2.2rem;
          font-family: var(--font-title);
          font-weight: 800;
          margin-top: 8px;
        }
        .diagnostics-hero p {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-grey);
          max-width: 700px;
        }
        
        .diagnostics-content-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 30px;
          align-items: start;
        }
        
        .diagnostics-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          background: rgba(17, 22, 34, 0.45);
        }
        .card-heading {
          display: flex;
          align-items: center;
          gap: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding-bottom: 14px;
        }
        .card-heading h3 {
          font-size: 1.1rem;
          font-family: var(--font-title);
          font-weight: 700;
          flex: 1;
        }
        .heading-icon.text-purple { color: #a78bfa; }
        .heading-icon.text-cyan { color: #22d3ee; }
        .heading-icon.text-pink { color: #f472b6; }
        
        .coordinate-pill {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
          padding: 3px 8px;
          border-radius: 4px;
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 600;
        }
        
        /* Interactive Vector Map */
        .canvas-wrapper {
          width: 100%;
          background: #06090e;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.03);
          aspect-ratio: 4/3;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .vector-plane {
          width: 90%;
          height: 90%;
        }
        .plane-grid-axis {
          stroke: rgba(255,255,255,0.05);
          stroke-width: 1;
        }
        .plane-grid-ring {
          fill: none;
          stroke: rgba(255,255,255,0.02);
          stroke-width: 1;
        }
        .neural-link-line {
          stroke-width: 1.2;
          opacity: 0.45;
          animation: pulse-line 3s infinite ease-in-out;
        }
        @keyframes pulse-line {
          0%, 100% { opacity: 0.25; stroke-width: 1; }
          50% { opacity: 0.6; stroke-width: 1.8; }
        }
        .neighbor-node {
          filter: drop-shadow(0 0 4px rgba(255,255,255,0.3));
        }
        .node-label {
          font-family: var(--font-title);
          font-size: 0.65rem;
          fill: var(--text-muted);
          font-weight: 500;
        }
        .node-label.active-node {
          font-size: 0.72rem;
          font-weight: 700;
          fill: white;
          filter: drop-shadow(0 0 5px rgba(139,92,246,0.5));
        }
        .active-user-glow {
          fill: rgba(139, 92, 246, 0.2);
          animation: node-glow 2s infinite ease-in-out;
        }
        @keyframes node-glow {
          0%, 100% { transform: scale(1) translate(0, 0); opacity: 0.4; }
          50% { transform: scale(1.15) translate(-13.5px, -10px); opacity: 0.8; }
        }
        .plane-caption {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-align: center;
          line-height: 1.5;
        }
        
        /* Right flow and telemetry bars */
        .diagnostics-right-flow {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        .keywords-weights-flow, .neighbors-telemetry-flow {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .weight-telemetry-row {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .weight-label {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
          color: var(--text-grey);
        }
        .weight-label strong {
          color: white;
        }
        .bar-bg {
          height: 6px;
          background: rgba(255,255,255,0.04);
          border-radius: 3px;
          overflow: hidden;
          width: 100%;
        }
        .bar-fill {
          height: 100%;
          border-radius: 3px;
        }
        
        .diagnostics-empty-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          text-align: center;
          gap: 12px;
          border: 1px dashed rgba(239, 68, 68, 0.2);
          border-radius: 12px;
          background: rgba(239, 68, 68, 0.02);
          color: #fca5a5;
          font-size: 0.82rem;
          line-height: 1.5;
        }
        .warning-icon {
          animation: pulse-glow 2s infinite;
        }
        
        @media (max-width: 900px) {
          .diagnostics-content-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
