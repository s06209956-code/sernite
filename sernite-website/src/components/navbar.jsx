import { useState } from 'react';
import './navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary navigation">
        <div className="nav-container">
          <a href="/" className="nav-logo" onClick={closeMenu}>
            SERNITE<span>.</span>
          </a>

          <ul
            id="mobile-navigation"
            className={`nav-links ${menuOpen ? 'active' : ''}`}
          >
            <li><a href="/" onClick={closeMenu}>Home</a></li>
            <li><a href="#services" onClick={closeMenu}>Services</a></li>
            <li><a href="#about" onClick={closeMenu}>About Us</a></li>
            <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
            <li><a href="#blog" onClick={closeMenu}>Blog</a></li>
          </ul>

          <div className="nav-actions">
            <a href="#contact" className="nav-button" onClick={closeMenu}>
              Let&apos;s Talk →
            </a>

            <button
              className={`menu-toggle ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;