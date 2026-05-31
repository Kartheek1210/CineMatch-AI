import React, { useState } from 'react';
import { Sparkles, Calendar, Clock, Ticket, ShoppingBag, Plus, Minus, Check, ShieldAlert } from 'lucide-react';
import { useMovieImage } from '../utils/useMovieImage';

export default function CinemaBookingPage({ movies, onSelectMovie }) {
  const [selectedMovie, setSelectedMovie] = useState(movies[0] || null);
  const [selectedShowtime, setSelectedShowtime] = useState('09:00 PM (IMAX Laser)');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [snacks, setSnacks] = useState({
    popcorn: 0,
    soda: 0,
    nachos: 0
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  const showtimes = [
    '02:00 PM (IMAX 3D)',
    '05:30 PM (Dolby Cinema)',
    '09:00 PM (IMAX Laser)'
  ];

  const snackPrices = {
    popcorn: 7.50,
    soda: 4.50,
    nachos: 8.00
  };

  // Generate seat grid (5 rows, 10 columns)
  const rows = ['A', 'B', 'C', 'D', 'E'];
  const cols = Array.from({ length: 10 }, (_, i) => i + 1);

  // Pre-seed some reserved seats based on movie ID hash to make it look realistic!
  const isSeatReserved = (row, col) => {
    if (!selectedMovie) return false;
    const hash = (selectedMovie.id + row.charCodeAt(0) * col) % 7;
    return hash === 0 || hash === 3;
  };

  const handleSeatClick = (seatCode) => {
    if (selectedSeats.includes(seatCode)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatCode));
    } else {
      setSelectedSeats([...selectedSeats, seatCode]);
    }
  };

  const updateSnack = (item, direction) => {
    setSnacks(prev => ({
      ...prev,
      [item]: Math.max(0, prev[item] + direction)
    }));
  };

  const calculateTotal = () => {
    const seatsCost = selectedSeats.length * 15.50;
    const snacksCost = 
      snacks.popcorn * snackPrices.popcorn + 
      snacks.soda * snackPrices.soda + 
      snacks.nachos * snackPrices.nachos;
    return {
      seats: seatsCost,
      snacks: snacksCost,
      grand: seatsCost + snacksCost
    };
  };

  const handleConfirmBooking = () => {
    if (selectedSeats.length === 0) return;
    const totals = calculateTotal();
    const bookingId = 'TX-' + Math.floor(100000 + Math.random() * 900000);
    
    setBookingConfirmed({
      id: bookingId,
      movie: selectedMovie,
      showtime: selectedShowtime,
      seats: selectedSeats,
      snacks: { ...snacks },
      cost: totals.grand,
      date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
    });
  };

  const resetBooking = () => {
    setBookingConfirmed(null);
    setSelectedSeats([]);
    setSnacks({ popcorn: 0, soda: 0, nachos: 0 });
  };

  const totals = calculateTotal();
  const selectedImages = useMovieImage(selectedMovie);
  const backdrop = selectedMovie ? selectedImages.backdrop : '';

  return (
    <div className="cinema-booking-container fade-in">
      <div className="page-header">
        <h2 className="section-title">🎬 Virtual IMAX Showtimes & Ticket Crypt</h2>
        <p className="section-subtitle">Select showtimes, reserve leather recliner seats, order concessions, and print your digital ticket stubs!</p>
      </div>

      {!bookingConfirmed ? (
        <div className="booking-grid">
          {/* Left panel: Movie Selector & Seats Grid */}
          <div className="booking-left glass-panel">
            {/* Movie Dropdown Selector */}
            <div className="form-group">
              <label>Select Film Presentation</label>
              <select 
                className="movie-picker-select" 
                value={selectedMovie ? selectedMovie.id : ''} 
                onChange={(e) => {
                  const m = movies.find(movie => movie.id === parseInt(e.target.value));
                  setSelectedMovie(m);
                  setSelectedSeats([]); // reset seats
                }}
              >
                {movies.map(m => (
                  <option key={m.id} value={m.id}>{m.title} ({m.vote_average.toFixed(1)} ★)</option>
                ))}
              </select>
            </div>

            {/* Movie details summary */}
            {selectedMovie && (
              <div className="movie-mini-card" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,11,17,0.92) 30%, rgba(8,11,17,0.4) 100%), url(${backdrop})` }}>
                <div className="mini-card-details">
                  <h3>{selectedMovie.title}</h3>
                  <p className="mini-tagline">{selectedMovie.tagline || 'Experience the spectacular story on the big screen.'}</p>
                  <div className="mini-meta">
                    <span>{selectedMovie.runtime} mins</span>
                    <span className="bullet">•</span>
                    <span>{selectedMovie.genres_list.slice(0, 2).join(', ')}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Showtime Picker */}
            <div className="showtime-shelf">
              <label className="shelf-label">Select Showtime Schedule</label>
              <div className="showtime-chips">
                {showtimes.map(t => (
                  <button 
                    key={t} 
                    className={`showtime-chip ${selectedShowtime === t ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedShowtime(t);
                      setSelectedSeats([]);
                    }}
                  >
                    <Clock size={14} />
                    <span>{t}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Seat Map */}
            <div className="seat-map-section">
              <h3 className="section-sub-title"><Ticket size={16} /> Choose Virtual Recliner Seats ($15.50 ea)</h3>
              
              {/* Screen visualization */}
              <div className="theater-screen-wrapper">
                <div className="theater-screen"></div>
                <span className="screen-label">IMAX NEON LASER SCREEN</span>
              </div>

              {/* Grid map */}
              <div className="seats-grid">
                {rows.map(row => (
                  <div className="seat-row" key={row}>
                    <span className="row-letter">{row}</span>
                    <div className="row-seats">
                      {cols.map(col => {
                        const seatCode = `${row}${col}`;
                        const reserved = isSeatReserved(row, col);
                        const selected = selectedSeats.includes(seatCode);
                        
                        return (
                          <button
                            key={col}
                            disabled={reserved}
                            className={`seat-node ${reserved ? 'reserved' : ''} ${selected ? 'selected' : ''}`}
                            onClick={() => handleSeatClick(seatCode)}
                            title={`Seat ${seatCode} ${reserved ? '(Reserved)' : '(Available)'}`}
                          >
                            {col}
                          </button>
                        );
                      })}
                    </div>
                    <span className="row-letter">{row}</span>
                  </div>
                ))}
              </div>

              {/* Legend shelf */}
              <div className="seats-legend">
                <div className="legend-item"><span className="legend-dot available"></span> <span>Available</span></div>
                <div className="legend-item"><span className="legend-dot selected"></span> <span>Selected</span></div>
                <div className="legend-item"><span className="legend-dot reserved"></span> <span>Reserved / Locked</span></div>
              </div>
            </div>
          </div>

          {/* Right panel: Concessions, Receipt Summary */}
          <div className="booking-right">
            {/* Concession Stand */}
            <div className="concession-box glass-panel">
              <h3 className="section-sub-title"><ShoppingBag size={16} /> Cine-Concessions Stand</h3>
              <p className="box-note">Add premium cinema combos directly to your reservation barcode!</p>
              
              <div className="snack-list">
                {/* Popcorn */}
                <div className="snack-item">
                  <div className="snack-info">
                    <span className="snack-emoji">🍿</span>
                    <div>
                      <h4>Jumbo Popcorn</h4>
                      <p>Warm theater butter popcorn ($7.50)</p>
                    </div>
                  </div>
                  <div className="snack-controls">
                    <button className="ctrl-btn" onClick={() => updateSnack('popcorn', -1)}><Minus size={12} /></button>
                    <span className="ctrl-count">{snacks.popcorn}</span>
                    <button className="ctrl-btn" onClick={() => updateSnack('popcorn', 1)}><Plus size={12} /></button>
                  </div>
                </div>

                {/* Soda */}
                <div className="snack-item">
                  <div className="snack-info">
                    <span className="snack-emoji">🥤</span>
                    <div>
                      <h4>Neon Soda</h4>
                      <p>Refillable fountain drink ($4.50)</p>
                    </div>
                  </div>
                  <div className="snack-controls">
                    <button className="ctrl-btn" onClick={() => updateSnack('soda', -1)}><Minus size={12} /></button>
                    <span className="ctrl-count">{snacks.soda}</span>
                    <button className="ctrl-btn" onClick={() => updateSnack('soda', 1)}><Plus size={12} /></button>
                  </div>
                </div>

                {/* Nachos */}
                <div className="snack-item">
                  <div className="snack-info">
                    <span className="snack-emoji">🧀</span>
                    <div>
                      <h4>Loaded Nachos</h4>
                      <p>Jalapeños and hot cheese dip ($8.00)</p>
                    </div>
                  </div>
                  <div className="snack-controls">
                    <button className="ctrl-btn" onClick={() => updateSnack('nachos', -1)}><Minus size={12} /></button>
                    <span className="ctrl-count">{snacks.nachos}</span>
                    <button className="ctrl-btn" onClick={() => updateSnack('nachos', 1)}><Plus size={12} /></button>
                  </div>
                </div>
              </div>
            </div>

            {/* Receipt Summary Box */}
            <div className="receipt-box glass-panel">
              <h3 className="section-sub-title">Reservation Invoice Summary</h3>
              
              <div className="receipt-details">
                {selectedSeats.length > 0 ? (
                  <div className="invoice-rows">
                    <div className="invoice-line">
                      <span>Seats ({selectedSeats.join(', ')})</span>
                      <span>${totals.seats.toFixed(2)}</span>
                    </div>
                    {totals.snacks > 0 && (
                      <div className="invoice-line">
                        <span>Concessions Combo</span>
                        <span>${totals.snacks.toFixed(2)}</span>
                      </div>
                    )}
                    <hr className="receipt-divider" />
                    <div className="invoice-line grand-total">
                      <span>Total Invoice</span>
                      <span className="total-glow">${totals.grand.toFixed(2)}</span>
                    </div>
                  </div>
                ) : (
                  <div className="empty-invoice">
                    <ShieldAlert size={28} className="warn-icon" />
                    <p>No seats selected yet. Choose seats from the IMAX screen layout grid map to proceed!</p>
                  </div>
                )}
              </div>

              <button 
                className="neon-btn checkout-btn" 
                disabled={selectedSeats.length === 0}
                onClick={handleConfirmBooking}
              >
                <Sparkles size={16} />
                <span>Confirm Booking & Issue Barcode</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Confirmed Ticket Presentation */
        <div className="ticket-presentation-overlay fade-in">
          <div className="ticket-stub-wrapper">
            
            {/* The Cinematic Ticket */}
            <div className="neon-ticket-stub glass-panel">
              <div className="ticket-neon-border-top"></div>
              
              <div className="ticket-body">
                {/* Header */}
                <div className="ticket-header">
                  <div className="ticket-branding">
                    <h3>CineMatch IMAX Cinema</h3>
                    <span>VIP GOLD CLASS PASS</span>
                  </div>
                  <div className="ticket-code-badge">{bookingConfirmed.id}</div>
                </div>

                <hr className="ticket-dotted-divider" />

                {/* Show details */}
                <div className="ticket-show-details">
                  <div className="detail-column">
                    <label>FILM PRESENTATION</label>
                    <span className="film-title-stub">{bookingConfirmed.movie.title}</span>
                  </div>
                </div>

                <div className="ticket-grid-meta">
                  <div className="meta-box">
                    <label>SHOW DATE</label>
                    <span>{bookingConfirmed.date}</span>
                  </div>
                  <div className="meta-box">
                    <label>SHOWTIME</label>
                    <span>{bookingConfirmed.showtime}</span>
                  </div>
                  <div className="meta-box">
                    <label>SEATS RECLINED</label>
                    <span className="seats-highlight">{bookingConfirmed.seats.join(', ')}</span>
                  </div>
                  <div className="meta-box">
                    <label>HALL / THEATER</label>
                    <span>IMAX THEATER 4</span>
                  </div>
                </div>

                {/* Concession summary */}
                {(bookingConfirmed.snacks.popcorn > 0 || bookingConfirmed.snacks.soda > 0 || bookingConfirmed.snacks.nachos > 0) && (
                  <div className="ticket-concessions">
                    <label>CONCESSIONS LINKED</label>
                    <span>
                      {[
                        bookingConfirmed.snacks.popcorn > 0 ? `${bookingConfirmed.snacks.popcorn}x Popcorn` : null,
                        bookingConfirmed.snacks.soda > 0 ? `${bookingConfirmed.snacks.soda}x Fountain Soda` : null,
                        bookingConfirmed.snacks.nachos > 0 ? `${bookingConfirmed.snacks.nachos}x Nachos` : null
                      ].filter(Boolean).join(', ')}
                    </span>
                  </div>
                )}

                <hr className="ticket-dotted-divider" />

                {/* Barcode and Footer */}
                <div className="ticket-footer">
                  <div className="barcode-container">
                    <div className="simulated-barcode"></div>
                    <span className="barcode-numeric">{bookingConfirmed.id}-IMAX-T4</span>
                  </div>
                  <div className="ticket-price-badge">
                    <label>GRAND TOTAL</label>
                    <span className="price-num">${bookingConfirmed.cost.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Back button shelf */}
            <div className="ticket-success-shelf">
              <div className="success-banner">
                <Check className="check-icon-success" size={24} />
                <div>
                  <h4>Booking Confirmed!</h4>
                  <p>Present this glassmorphic ticket barcode at our theater gate for entry.</p>
                </div>
              </div>
              <button className="btn-secondary-glow reset-btn" onClick={resetBooking}>
                Book Another Screening
              </button>
            </div>

          </div>
        </div>
      )}

      <style>{`
        .cinema-booking-container {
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
        
        .booking-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 30px;
          align-items: start;
        }
        
        .booking-left {
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          background: rgba(22, 28, 45, 0.35);
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .form-group label {
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 0.82rem;
          color: var(--text-grey);
          text-transform: uppercase;
        }
        .movie-picker-select {
          background: rgba(8, 11, 17, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          padding: 10px 16px;
          border-radius: 10px;
          font-family: var(--font-body);
          font-size: 1rem;
          cursor: pointer;
          outline: none;
          transition: border-color 0.2s;
        }
        .movie-picker-select:focus {
          border-color: var(--color-primary);
        }
        .movie-picker-select option {
          background: #080b11;
          color: white;
        }
        
        .movie-mini-card {
          border-radius: 12px;
          padding: 24px;
          background-size: cover;
          background-position: center;
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 4px 15px rgba(0,0,0,0.4);
        }
        .mini-card-details h3 {
          font-size: 1.25rem;
          font-family: var(--font-title);
          font-weight: 800;
        }
        .mini-tagline {
          font-size: 0.85rem;
          color: #d8b4fe;
          font-style: italic;
          margin-top: 4px;
        }
        .mini-meta {
          display: flex;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--text-grey);
          margin-top: 10px;
        }
        
        .showtime-shelf {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .shelf-label {
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 0.82rem;
          color: var(--text-grey);
          text-transform: uppercase;
        }
        .showtime-chips {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .showtime-chip {
          background: rgba(8, 11, 17, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.07);
          color: var(--text-grey);
          padding: 10px 18px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-title);
          font-weight: 600;
          font-size: 0.85rem;
          transition: all 0.2s;
        }
        .showtime-chip:hover {
          color: white;
          background: rgba(255,255,255,0.04);
        }
        .showtime-chip.active {
          background: rgba(139, 92, 246, 0.12);
          border-color: rgba(139, 92, 246, 0.4);
          color: #d8b4fe;
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.15);
        }
        
        .seat-map-section {
          margin-top: 10px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .section-sub-title {
          font-size: 1.1rem;
          font-family: var(--font-title);
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #c084fc;
        }
        
        .theater-screen-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }
        .theater-screen {
          width: 90%;
          height: 6px;
          background: linear-gradient(90deg, transparent 0%, rgba(139, 92, 246, 0.8) 25%, rgba(139, 92, 246, 0.8) 75%, transparent 100%);
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.6);
          border-radius: 20px;
        }
        .screen-label {
          font-size: 0.68rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
        }
        
        .seats-grid {
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: center;
          padding: 10px 0;
          overflow-x: auto;
          width: 100%;
        }
        .seat-row {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        .row-letter {
          font-family: var(--font-title);
          font-weight: 800;
          font-size: 0.82rem;
          color: var(--text-muted);
          width: 15px;
          text-align: center;
        }
        .row-seats {
          display: flex;
          gap: 6px;
        }
        .seat-node {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          background: rgba(22, 28, 45, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-muted);
          font-size: 0.72rem;
          font-weight: 650;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .seat-node:hover:not(:disabled) {
          border-color: var(--color-primary);
          color: white;
          background: rgba(139, 92, 246, 0.1);
        }
        .seat-node.selected {
          background: var(--gradient-primary);
          border-color: transparent;
          color: white;
          box-shadow: var(--glow-shadow);
          animation: pulse-glow 1.5s infinite;
        }
        .seat-node:disabled {
          background: rgba(239, 68, 68, 0.12);
          border-color: rgba(239, 68, 68, 0.3);
          color: #f87171;
          cursor: not-allowed;
        }
        
        .seats-legend {
          display: flex;
          justify-content: center;
          gap: 20px;
          font-size: 0.78rem;
          color: var(--text-grey);
          margin-top: 10px;
          flex-wrap: wrap;
        }
        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 3px;
        }
        .legend-dot.available { background: rgba(22, 28, 45, 0.5); border: 1px solid rgba(255, 255, 255, 0.1); }
        .legend-dot.selected { background: var(--color-primary); }
        .legend-dot.reserved { background: rgba(239, 68, 68, 0.25); border: 1px solid rgba(239, 68, 68, 0.5); }
        
        /* Concession stand */
        .booking-right {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        .concession-box {
          padding: 24px;
          background: rgba(22, 28, 45, 0.25);
        }
        .box-note {
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-top: 4px;
          margin-bottom: 20px;
        }
        .snack-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .snack-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(8, 11, 17, 0.35);
          padding: 12px 16px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.03);
        }
        .snack-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .snack-emoji {
          font-size: 1.6rem;
        }
        .snack-info h4 {
          font-size: 0.92rem;
          font-weight: 600;
        }
        .snack-info p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .snack-controls {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ctrl-btn {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          color: var(--text-white);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .ctrl-btn:hover {
          background: var(--color-primary);
          border-color: transparent;
        }
        .ctrl-count {
          font-size: 0.85rem;
          font-weight: 700;
          width: 15px;
          text-align: center;
        }
        
        /* Receipt Invoice */
        .receipt-box {
          padding: 24px;
          background: rgba(22, 28, 45, 0.25);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .receipt-details {
          background: rgba(8, 11, 17, 0.4);
          border-radius: 10px;
          padding: 16px;
          min-height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .invoice-rows {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .invoice-line {
          display: flex;
          justify-content: space-between;
          font-size: 0.88rem;
          color: var(--text-grey);
        }
        .receipt-divider {
          border: none;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin: 6px 0;
        }
        .invoice-line.grand-total {
          font-weight: 750;
          font-size: 1.05rem;
          color: white;
          font-family: var(--font-title);
        }
        .total-glow {
          color: #c084fc;
          text-shadow: 0 0 10px rgba(192, 132, 252, 0.4);
        }
        .empty-invoice {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 10px;
          color: var(--text-muted);
          font-size: 0.8rem;
          padding: 10px;
        }
        .warn-icon {
          color: rgba(139, 92, 246, 0.3);
        }
        .checkout-btn {
          width: 100%;
          height: 46px;
          justify-content: center;
        }
        
        /* Ticket stub wrapper */
        .ticket-presentation-overlay {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          padding: 20px 0;
        }
        .ticket-stub-wrapper {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 100%;
          max-width: 580px;
        }
        
        /* Glassmorphic ticket stub */
        .neon-ticket-stub {
          background: rgba(13, 17, 28, 0.85);
          border: 1px solid rgba(139, 92, 246, 0.25);
          border-radius: 20px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 10px 40px rgba(0,0,0,0.5), 0 0 25px rgba(139, 92, 246, 0.15);
        }
        .ticket-neon-border-top {
          height: 6px;
          background: var(--gradient-primary);
          box-shadow: 0 2px 10px rgba(139, 92, 246, 0.5);
        }
        .ticket-body {
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .ticket-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .ticket-branding h3 {
          font-size: 1.15rem;
          font-family: var(--font-title);
          font-weight: 800;
          color: white;
          letter-spacing: -0.01em;
        }
        .ticket-branding span {
          font-size: 0.65rem;
          font-weight: 700;
          color: #a78bfa;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .ticket-code-badge {
          background: rgba(139, 92, 246, 0.15);
          border: 1px solid rgba(139, 92, 246, 0.3);
          color: #d8b4fe;
          font-family: var(--font-title);
          font-weight: 750;
          font-size: 0.85rem;
          padding: 6px 12px;
          border-radius: 6px;
          letter-spacing: 0.05em;
        }
        .ticket-dotted-divider {
          border: none;
          border-top: 1px dashed rgba(255, 255, 255, 0.15);
          margin: 4px 0;
        }
        .ticket-show-details {
          display: flex;
          flex-direction: column;
        }
        .detail-column label {
          font-size: 0.65rem;
          color: var(--text-muted);
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .film-title-stub {
          font-size: 1.45rem;
          font-family: var(--font-title);
          font-weight: 850;
          color: white;
          margin-top: 4px;
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.1);
        }
        .ticket-grid-meta {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px 20px;
        }
        .meta-box {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .meta-box label {
          font-size: 0.62rem;
          color: var(--text-muted);
          font-weight: 700;
          letter-spacing: 0.05em;
        }
        .meta-box span {
          font-size: 0.85rem;
          font-weight: 650;
          color: white;
        }
        .seats-highlight {
          color: #c084fc !important;
          font-weight: 750 !important;
        }
        .ticket-concessions {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .ticket-concessions label {
          font-size: 0.62rem;
          color: var(--text-muted);
          font-weight: 700;
          letter-spacing: 0.05em;
        }
        .ticket-concessions span {
          font-size: 0.8rem;
          color: var(--text-grey);
        }
        .ticket-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 10px;
        }
        .barcode-container {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .simulated-barcode {
          width: 180px;
          height: 48px;
          background: linear-gradient(90deg, 
            black 0px, black 3px, transparent 3px, transparent 5px, 
            black 5px, black 6px, transparent 6px, transparent 10px,
            black 10px, black 12px, transparent 12px, transparent 14px,
            black 14px, black 18px, transparent 18px, transparent 20px,
            black 20px, black 21px, transparent 21px, transparent 24px,
            black 24px, black 28px, transparent 28px, transparent 30px,
            black 30px, black 31px, transparent 31px, transparent 35px,
            black 35px, black 38px, transparent 38px, transparent 40px,
            black 40px, black 44px, transparent 44px, transparent 46px,
            black 46px, black 48px, transparent 48px
          );
          background-size: 48px 48px;
          background-repeat: repeat-x;
          filter: invert(1) contrast(5); /* Make it neon white/glassy */
          opacity: 0.8;
        }
        .barcode-numeric {
          font-family: monospace;
          font-size: 0.65rem;
          color: var(--text-muted);
          text-align: center;
          letter-spacing: 0.2em;
        }
        .ticket-price-badge {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }
        .ticket-price-badge label {
          font-size: 0.65rem;
          color: var(--text-muted);
          font-weight: 700;
        }
        .price-num {
          font-size: 1.45rem;
          font-family: var(--font-title);
          font-weight: 800;
          color: #c084fc;
          text-shadow: 0 0 10px rgba(192, 132, 252, 0.4);
        }
        
        .ticket-success-shelf {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .success-banner {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 12px;
          padding: 16px 20px;
        }
        .check-icon-success {
          color: #34d399;
          background: rgba(52, 211, 153, 0.15);
          padding: 4px;
          border-radius: 50%;
        }
        .success-banner h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: #34d399;
        }
        .success-banner p {
          font-size: 0.8rem;
          color: var(--text-grey);
        }
        .reset-btn {
          height: 44px;
          width: 100%;
        }
        
        @media (max-width: 900px) {
          .booking-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
