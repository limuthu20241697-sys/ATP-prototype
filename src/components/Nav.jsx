// PART 1 (Menula De Pinto) · NAV BAR. The logo, the page links, Sign Up, and the menu button for phones.
import { useEffect, useState } from 'react';

export default function Nav() {
  const [open, setOpen] = useState(false); // the phone menu starts closed
  const [scrolled, setScrolled] = useState(false); // has the page been scrolled down a little?

  // The link for the page you are on is shown as a white pill (aria-current also tells screen readers).
  const page = location.pathname;
  const here = (path) => (page.startsWith(path) ? 'page' : undefined);

  // The nav turns black with a thin line once you scroll down 24px.
  useEffect(() => {
    function handleScroll() {
      setScrolled(scrollY > 24);
    }
    handleScroll();
    addEventListener('scroll', handleScroll, { passive: true });
    return () => removeEventListener('scroll', handleScroll);
  }, []);

  // Escape closes the phone menu and puts the focus back on the menu button.
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        document.getElementById('navToggle').focus();
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  return (
    <header className={scrolled ? 'nav scrolled' : 'nav'}>
      <a className="logo" href="/" aria-label="Void home" translate="no">
        <img className="logo-mark" src="/assets/images/logo.svg" alt="" width="20" height="20" />
        <span className="logo-word">VOID</span>
      </a>
      {/* Clicking a link closes the phone menu */}
      <nav className={open ? 'nav-links open' : 'nav-links'} id="navLinks" aria-label="Main" onClick={(e) => { if (e.target.closest('a')) setOpen(false); }}>
        <a href="/events.html" aria-current={here('/events')}>Events</a>
        <a href="/venues.html" aria-current={here('/venues')}>Venues</a>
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
