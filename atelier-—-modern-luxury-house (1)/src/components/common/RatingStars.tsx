import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
}

export const RatingStars: React.FC<RatingStarsProps> = ({ 
  rating, 
  count, 
  size = 'sm',
  showNumber = true 
}) => {
  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4;

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5 text-[#C5A059]">
        {[...Array(5)].map((_, i) => {
          const isFilled = i < fullStars;
          const isHalf = i === fullStars && hasHalfStar;
          return (
            <Star
              key={i}
              className={`${starSizes[size]} ${
                isFilled || isHalf ? 'fill-[#C5A059] text-[#C5A059]' : 'text-neutral-300 dark:text-neutral-600'
              }`}
            />
          );
        })}
      </div>
      {showNumber && (
        <span className="text-xs font-semibold text-neutral-800 tracking-tight">
          {rating.toFixed(1)}
        </span>
      )}
      {count !== undefined && (
        <span className="text-xs text-neutral-500 font-normal">
          ({count})
        </span>
      )}
    </div>
  );
};
