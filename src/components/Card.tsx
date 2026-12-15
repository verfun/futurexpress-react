import React from 'react';

interface CardProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  linkText?: string;
  linkHref?: string;
  rating?: string;
  author?: string;
  authorRole?: string;
}

const Card: React.FC<CardProps> = ({
  icon,
  title,
  description,
  linkText,
  linkHref,
  rating,
  author,
  authorRole
}) => {
  return (
    <div className="card">
      {rating && <div style={{ color: '#FFB800', fontSize: '1.2rem', marginBottom: '10px' }}>{rating}</div>}
      {icon && <div className="card-icon">{icon}</div>}
      {title && <h3>{title}</h3>}
      {description && (
        <p style={rating ? { fontStyle: 'italic', marginBottom: '16px', lineHeight: '1.6' } : {}}>{description}</p>
      )}
      {author && (
        <>
          <strong>{author}</strong><br />
          <small style={{ color: 'var(--gris-texte)' }}>{authorRole}</small>
        </>
      )}
      {linkText && linkHref && (
        <a href={linkHref} className="card-link">
          {linkText} &rarr;
        </a>
      )}
    </div>
  );
};

export default Card;
