import { useEffect, useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={menuOpen ? 'menu-open' : ''}>
      <a className="site-brand" href="#s0" onClick={closeMenu}>
        <span>Poorvansh Tonk</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-controls="site-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {menuOpen
            ? <path d="m6 6 12 12M18 6 6 18" />
            : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
        <span>{menuOpen ? 'Close' : 'Menu'}</span>
      </button>
      <nav id="site-navigation" aria-label="Main">
        <a href="#s1" onClick={closeMenu}>About</a>
        <a href="#s2" onClick={closeMenu}>Journey</a>
        <a href="#s3" onClick={closeMenu}>Work</a>
        <a href="#s4" onClick={closeMenu}>Toolkit</a>
        <a href="#s5" onClick={closeMenu}>Beyond</a>
        <a href="#s6" onClick={closeMenu}>Contact</a>
        <a className="nav-resume" href="/Poorvansh_Tonk_Resume.pdf" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Resume</a>
      </nav>
      <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
