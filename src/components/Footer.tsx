import React from 'react';
import { servicesLinks, zonesLinks, infoLinks } from '@/data/navigation';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>FuturExpress - Transport Routier Légers</h4>
            <p style={{ marginBottom: '16px', fontSize: '0.95rem' }}>
              Transport public routier léger de marchandises (&lt; 3,5t). Inscrit au Registre des Transporteurs de Nouvelle-Aquitaine.
            </p>
            <p style={{ fontSize: '0.9rem' }}>
              📍 Pau, Pyrénées-Atlantiques (64000)<br />
              📞 06 16 63 33 90<br />
              ✉️ contact@futurexpress.fr
            </p>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {servicesLinks.map(link => (
                <li key={link.href}><a href={link.href}>{link.name}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Zones d'intervention</h4>
            <ul>
              {zonesLinks.map(link => (
                <li key={link.href}><a href={link.href}>{link.name}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Informations</h4>
            <ul>
              {infoLinks.map(link => (
                <li key={link.href}><a href={link.href}>{link.name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; <span className="dynamic-year">{currentYear}</span> FuturExpress. Tous droits réservés.
        </div>
      </div>

      <div className="mobile-sticky-bar">
        <a href="tel:0616633390" className="btn btn-dark">📞 Appeler</a>
        <a href="/devis" className="btn btn-primary">📋 Devis Express</a>
      </div>
    </footer>
  );
};

export default Footer;
