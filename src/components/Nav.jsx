import { useState } from 'react';

export default function Nav() {
  const [open, setOpen] = useState(false); // the phone menu starts closed

  return (
    <header className="nav">
      <a className="logo" href="/" aria-label="Void home" translate="no">
        <img className="logo-mark" src="/assets/images/logo.svg" alt="" width="20" height="20" />
        <span className="logo-word">VOID</span>
      </a>
      <nav className={open ? 'nav-links open' : 'nav-links'} id="navLinks" aria-label="Main">
        <a href="/events.html">Events</a>
        <a href="/venues.html">Venues</a>
        <a href="/#team">Team</a>
      </nav>
      <div className="nav-actions">
        <a className="btn btn-primary btn-sm" href="/signup.html">Sign Up</a>
        <button
          className="icon-btn nav-toggle"
          id="navToggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
        </button>
      </div>
    </header>
  );
}
