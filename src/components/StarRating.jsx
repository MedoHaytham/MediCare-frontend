import React from 'react';
import { FiStar } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

const StarRating = ({ rating, size = 'sm', showValue = true }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(<FaStar key={i} className={`text-yellow-400 ${sizeClasses[size]}`} />);
    } else if (i === fullStars && hasHalf) {
      stars.push(<FaStarHalfAlt key={i} className={`text-yellow-400 ${sizeClasses[size]}`} />);
    } else {
      stars.push(<FiStar key={i} className={`text-gray-300 ${sizeClasses[size]}`} />);
    }
  }

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">{stars}</div>
      {showValue && <span className="text-sm text-gray-500 ml-1">({rating})</span>}
    </div>
  );
};

export default StarRating;
