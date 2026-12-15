import React from 'react';
import { ClipboardList, Mail, MapPin, Phone } from 'lucide-react';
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
              <MapPin size={14} strokeWidth={2} className="mr-2" /> Pau, Pyrénées-Atlantiques (64000)<br />
              <Phone size={14} strokeWidth={2} className="mr-2" /> 06 16 63 33 90<br />
              <Mail size={14} strokeWidth={2} className="mr-2" /> contact@futurexpress.fr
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
        <a href="tel:0616633390" className="btn btn-dark"><Phone size={16} strokeWidth={2} className="mr-2" /> Appeler</a>
        <a href="/devis" className="btn btn-primary"><ClipboardList size={16} strokeWidth={2} className="mr-2" /> Devis Express</a>
      </div>
    </footer>
  );
};

export default Footer;
