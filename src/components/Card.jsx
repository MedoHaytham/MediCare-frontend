import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({
  children,
  to,
  onClick,
  hover = true,
  className = '',
  padding = 'p-6',
}) => {
  const baseStyles = `bg-white rounded-xl border border-border-color ${padding} transition-all duration-300 ${
    hover ? 'card-zoom hover:shadow-lg' : ''
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={`block ${baseStyles}`}>
        {children}
      </Link>
    );
  }

  return (
    <div className={baseStyles} onClick={onClick} role={onClick ? 'button' : undefined}>
      {children}
    </div>
  );
};

export default Card;
