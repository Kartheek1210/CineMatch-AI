import React, { useState } from 'react';
import { Film, Lock, User, AlertCircle, Eye, EyeOff } from 'lucide-react';
import loginBg from '../assets/login_bg.png';

export default function LoginPage({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (username.trim() === 'admin' && password === 'admin123') {
      setLoading(true);
      setTimeout(() => {
        onLoginSuccess('Admin User');
        setLoading(false);
      }, 900);
    } else {
      setShake(true);
      setError('Invalid credentials. Use admin / admin123');
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <div className="lp-root">
      {/* Background */}
      <div className="lp-bg" style={{ backgroundImage: `url(${loginBg})` }} />
      <div className="lp-bg-overlay" />
      <div className="lp-bg-grid" />

      {/* Ambient orbs */}
      <div className="lp-orb lp-orb-1" />
      <div className="lp-orb lp-orb-2" />

      {/* Center Card */}
      <div className="lp-center">
        <div className={`lp-card ${shake ? 'lp-shake' : ''}`}>

          {/* Logo */}
          <div className="lp-logo">
            <div className="lp-logo-icon">
              <Film size={22} />
            </div>
            <div className="lp-logo-text">
              <span className="lp-brand">Cine<span className="gradient-text">Match</span></span>
              <span className="lp-tagline">Premium AI Cinema Platform</span>
            </div>
          </div>

          <div className="lp-divider" />

          <div className="lp-header">
            <h1 className="lp-title">Administrator Login</h1>
            <p className="lp-desc">Sign in to access the full platform dashboard.</p>
          </div>

          {/* Credentials hint */}
          <div className="lp-hint">
            <span className="lp-hint-label">Demo Credentials</span>
            <code className="lp-hint-cred">admin</code>
            <span className="lp-hint-slash">/</span>
            <code className="lp-hint-cred">admin123</code>
          </div>

          {/* Error */}
          {error && (
            <div className="lp-error fade-in">
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form className="lp-form" onSubmit={handleSubmit} noValidate>
            <div className="lp-field">
              <label className="lp-label" htmlFor="login-username">Username</label>
              <div className="lp-input-wrap">
                <User size={15} className="lp-input-icon" />
                <input
                  id="login-username"
                  type="text"
                  className="lp-input"
                  placeholder="Enter username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="lp-field">
              <label className="lp-label" htmlFor="login-password">Password</label>
              <div className="lp-input-wrap">
                <Lock size={15} className="lp-input-icon" />
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  className="lp-input"
                  placeholder="Enter password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="lp-eye-btn"
                  onClick={() => setShowPass(v => !v)}
                  tabIndex={-1}
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="lp-submit-btn"
              disabled={loading || !username || !password}
            >
              {loading ? (
                <>
                  <div className="lp-spinner" />
                  <span>Authenticating…</span>
                </>
              ) : (
                <span>Sign In to CineMatch</span>
              )}
            </button>
          </form>

          <p className="lp-footer-note">
            Secured administrative interface · Session expires on logout
          </p>
        </div>
      </div>

      <style>{`
        /* Root */
        .lp-root {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        /* Backgrounds */
        .lp-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          filter: brightness(0.25) saturate(1.3);
          z-index: 0;
          transform: scale(1.05);
        }

        .lp-bg-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse 90% 70% at 50% 50%,
            rgba(5,7,9,0.3) 0%,
            rgba(5,7,9,0.92) 100%
          );
          z-index: 1;
        }

        .lp-bg-grid {
          position: absolute;
          inset: 0;
          z-index: 2;
          background-image:
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 80% 80% at center, black, transparent);
        }

        /* Orbs */
        .lp-orb {
          position: absolute;
          z-index: 1;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }

        .lp-orb-1 {
          width: 400px;
          height: 400px;
          top: -100px;
          left: -100px;
          background: rgba(124,58,237,0.15);
          animation: float-orb 8s ease-in-out infinite;
        }

        .lp-orb-2 {
          width: 300px;
          height: 300px;
          bottom: -80px;
          right: -80px;
          background: rgba(6,182,212,0.12);
          animation: float-orb 10s ease-in-out infinite reverse;
        }

        @keyframes float-orb {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -30px); }
        }

        /* Center layout */
        .lp-center {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 420px;
          padding: 24px;
        }

        /* Card */
        .lp-card {
          background: rgba(9,12,20,0.88);
          backdrop-filter: blur(32px) saturate(180%);
          -webkit-backdrop-filter: blur(32px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px;
          padding: 40px;
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.04),
            0 24px 64px rgba(0,0,0,0.7),
            0 0 80px rgba(124,58,237,0.1);
          animation: fadeInUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        .lp-shake {
          animation: shake 0.5s cubic-bezier(0.36,0.07,0.19,0.97) both !important;
        }

        @keyframes shake {
          10%, 90% { transform: translateX(-3px); }
          20%, 80% { transform: translateX(4px); }
          30%, 50%, 70% { transform: translateX(-5px); }
          40%, 60% { transform: translateX(5px); }
        }

        /* Logo */
        .lp-logo {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 24px;
        }

        .lp-logo-icon {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          background: var(--gradient-brand);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
          box-shadow: 0 6px 20px rgba(124,58,237,0.4);
        }

        .lp-logo-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .lp-brand {
          font-family: var(--font-title);
          font-weight: 800;
          font-size: 1.45rem;
          letter-spacing: -0.03em;
          color: var(--text-white);
          line-height: 1;
        }

        .lp-tagline {
          font-size: 0.7rem;
          font-family: var(--font-title);
          font-weight: 600;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .lp-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
          margin-bottom: 24px;
        }

        .lp-header {
          margin-bottom: 18px;
        }

        .lp-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-white);
          margin-bottom: 6px;
        }

        .lp-desc {
          font-size: 0.88rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        /* Hint */
        .lp-hint {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          background: rgba(124,58,237,0.08);
          border: 1px solid rgba(124,58,237,0.15);
          border-radius: 10px;
          margin-bottom: 18px;
          flex-wrap: wrap;
        }

        .lp-hint-label {
          font-size: 0.72rem;
          font-family: var(--font-title);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--color-primary-light);
        }

        .lp-hint-cred {
          font-family: 'Courier New', monospace;
          font-size: 0.8rem;
          color: var(--text-white);
          background: rgba(255,255,255,0.06);
          padding: 2px 8px;
          border-radius: 5px;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .lp-hint-slash {
          color: var(--text-faint);
        }

        /* Error */
        .lp-error {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 14px;
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.2);
          border-radius: 10px;
          color: #fca5a5;
          font-size: 0.85rem;
          font-family: var(--font-title);
          font-weight: 500;
          margin-bottom: 18px;
        }

        /* Form */
        .lp-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .lp-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .lp-label {
          font-size: 0.75rem;
          font-family: var(--font-title);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          padding-left: 2px;
        }

        .lp-input-wrap {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 0 14px;
          height: 48px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .lp-input-wrap:focus-within {
          border-color: rgba(124,58,237,0.5);
          box-shadow: 0 0 0 3px rgba(124,58,237,0.1);
        }

        .lp-input-icon {
          color: var(--text-muted);
          flex-shrink: 0;
          transition: color 0.2s;
        }

        .lp-input-wrap:focus-within .lp-input-icon {
          color: var(--color-primary-light);
        }

        .lp-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-white);
          font-family: var(--font-body);
          font-size: 0.92rem;
          font-weight: 400;
          min-width: 0;
        }

        .lp-input::placeholder { color: var(--text-faint); }

        .lp-eye-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          border-radius: 5px;
          transition: color 0.18s;
          flex-shrink: 0;
        }

        .lp-eye-btn:hover { color: var(--text-primary); }

        /* Submit */
        .lp-submit-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          height: 50px;
          background: var(--gradient-brand);
          color: white;
          border: none;
          border-radius: 13px;
          font-family: var(--font-title);
          font-weight: 700;
          font-size: 0.95rem;
          cursor: pointer;
          letter-spacing: 0.01em;
          transition: all 0.22s cubic-bezier(0.4,0,0.2,1);
          box-shadow: 0 6px 24px rgba(124,58,237,0.35);
          margin-top: 4px;
        }

        .lp-submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(124,58,237,0.5);
        }

        .lp-submit-btn:active:not(:disabled) { transform: translateY(0); }

        .lp-submit-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .lp-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.25);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.65s linear infinite;
        }

        /* Footer note */
        .lp-footer-note {
          text-align: center;
          font-size: 0.7rem;
          color: var(--text-faint);
          margin-top: 20px;
          font-family: var(--font-title);
          letter-spacing: 0.02em;
        }
      `}</style>
    </div>
  );
}
