import React, { useState } from 'react';
import Logo from './Logo';
import Navigation from './Navigation';
import Button from './Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header>
      <div className="header-top">
        <div className="container">
          <div>🛡️ Transporteur routier agréé (&lt; 3,5t) — Assuré Responsabilité Civile &amp; Marchandises</div>
          <div>📍 Siège &amp; Dépôt : Pau (64000) | ✉️ contact@futurexpress.fr</div>
        </div>
      </div>
      <div className="header-main">
        <div className="container">
          <Logo />
          <Navigation isOpen={isMenuOpen} />
          <div className="header-cta">
            <button
              className="mobile-menu-btn"
              aria-label="Menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              ☰
            </button>
          </div>
          {/* Floating CTA button could be added here or as a global component */}
        </div>
      </div>
    </header>
  );
};

export default Header;
