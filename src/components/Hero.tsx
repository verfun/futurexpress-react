import React from 'react';
import { ClipboardList, MapPin, Phone, ShieldCheck, Zap } from 'lucide-react';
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
                <ClipboardList size={18} strokeWidth={2} className="mr-2" /> Demander un devis express
              </Button>
              <Button href="tel:0616633390" variant="outline" className="btn-lg">
                <Phone size={18} strokeWidth={2} className="mr-2" /> 06 16 63 33 90
              </Button>
            </div>
          )}
          <div className="hero-badges">
            <div className="badge"><Zap size={14} strokeWidth={2} className="mr-2" /> Intervention 24/7</div>
            <div className="badge"><ShieldCheck size={14} strokeWidth={2} className="mr-2" /> Marchandises assurées</div>
            <div className="badge"><MapPin size={14} strokeWidth={2} className="mr-2" /> Nouvelle-Aquitaine</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
