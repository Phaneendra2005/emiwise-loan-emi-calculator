import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function BrandLogo() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 17.5L9.5 12L13.5 16L20 8.5"
          stroke="#B68C55"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="8.5" r="2" fill="#B68C55" />
        <path
          d="M4 7.5H10.5M4 11H8"
          stroke="#F7F8FA"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand-group">
          <a href="#top" className="brand-link" aria-label="EMIWISE Home">
            <BrandLogo />
            <span className="brand-name">EMIWISE</span>
          </a>
          <span className="tool-badge">Financial Planning Tool</span>
        </div>

        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#calculator" className="nav-link">
            Calculator
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <a
          href="#calculator"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          Calculator
        </a>
        <a
          href="#about"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          About
        </a>
      </nav>
    </header>
  );
}
