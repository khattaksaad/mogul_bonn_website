import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const ORDER_URL = 'https://bestell.jetzt/mogul';
const GIFT_CARD_URL = 'https://leaf-order.eu/m/mogul-gutscheine';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  // prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">MOGUL</Link>

        <div className={`nav-links${menuOpen ? ' mobile-open' : ''}`}>
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/speisekarte" className="nav-link">Speisekarte</Link>
          <Link to="/galerie" className="nav-link">Galerie</Link>
          <Link to="/catering" className="nav-link">Catering</Link>
          <a
            href={GIFT_CARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            Gutscheine
          </a>
          <Link to="/kontakt" className="nav-link">Kontakt</Link>
        </div>

        {/* CTA buttons */}
        <div className="nav-actions">
          {/* Online Order → forwards to bestell.jetzt */}
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta-order"
            aria-label="Online bestellen"
          >
            Bestellen
          </a>

          {/* Table Reservation */}
          <Link
            to="/reservieren"
            className="nav-cta btn"
            aria-label="Tisch reservieren"
          >
            Reservieren
          </Link>
        </div>

        <button
          className={`nav-hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menü"
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
