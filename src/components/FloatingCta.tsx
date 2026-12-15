import React from 'react';
import { Send } from 'lucide-react';

interface FloatingCtaProps {
  href?: string;
}

const FloatingCta: React.FC<FloatingCtaProps> = ({ href = '/devis' }) => {
  return (
    <a href={href} className="floating-cta-btn" aria-label="Demander un devis">
      <Send size={20} strokeWidth={2} />
      <span>Demander un devis</span>
    </a>
  );
};

export default FloatingCta;
