import React from 'react';
import { Link } from 'react-router-dom';

const Logo: React.FC = () => {
  return (
    <Link to="/" className="logo">
      <div className="logo-icon">F</div>
      <div>
        FUTUR<span className="blue">EXPRESS</span>
        <small>Transport & Logistique</small>
      </div>
    </Link>
  );
};

export default Logo;
