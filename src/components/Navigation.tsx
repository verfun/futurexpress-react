import React from 'react';
import { NavLink } from 'react-router-dom';
import { navLinks } from '@/data/navigation';

interface NavigationProps {
  className?: string;
  isOpen?: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ className = '', isOpen = false }) => {
  return (
    <nav className={`main-nav ${isOpen ? 'active' : ''} ${className}`}>
      <ul>
        {navLinks.map((link) => (
          <li key={link.href}>
            <NavLink
              to={link.href}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
