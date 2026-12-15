import React from 'react';
import Button from './Button';

interface HeroProps {
  title: React.ReactNode;
  subtitle: string;
  showButtons?: boolean;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle, showButtons = true }) => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {showButtons && (
            <div className="hero-buttons">
              <Button href="/devis" variant="primary" className="btn-lg">
                📋 Demander un devis express
              </Button>
              <Button href="tel:0616633390" variant="outline" className="btn-lg">
                📞 06 16 63 33 90
              </Button>
            </div>
          )}
          <div className="hero-badges">
            <div className="badge">⚡ Intervention 24/7</div>
            <div className="badge">🛡️ Marchandises assurées</div>
            <div className="badge">📍 Nouvelle-Aquitaine</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
