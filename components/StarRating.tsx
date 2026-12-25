import React from 'react';
import { Star } from 'lucide-react';

export interface StarRatingProps {
  /** Numeric rating between 0 and 5. */
  rating: number;
  /** Star icon size in px. */
  size?: number;
  className?: string;
  /** Optional visible review count appended after the stars. */
  reviewCount?: number;
  /** Hide the numeric value next to the stars. */
  hideValue?: boolean;
}

/**
 * Fractional 5-star display: a muted row of stars with an amber overlay clipped
 * to the exact rating percentage so 4.6 looks like 4.6 instead of 4 or 5.
 */
export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  size = 14,
  className = '',
  reviewCount,
  hideValue = false,
}) => {
  const clamped = Math.max(0, Math.min(5, Number.isFinite(rating) ? rating : 0));
  const percent = (clamped / 5) * 100;
  const stars = [0, 1, 2, 3, 4];

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      role="img"
      aria-label={`Rated ${clamped.toFixed(1)} out of 5${
        reviewCount !== undefined ? ` from ${reviewCount} reviews` : ''
      }`}
    >
      <span className="relative inline-flex flex-shrink-0" style={{ lineHeight: 0 }}>
        <span className="flex gap-0.5 text-stone-300" aria-hidden="true">
          {stars.map((star) => (
            <Star key={star} size={size} className="fill-current flex-shrink-0" strokeWidth={0} />
          ))}
        </span>
        <span
          className="absolute inset-y-0 left-0 overflow-hidden flex gap-0.5 text-amber-400"
          style={{ width: `${percent}%` }}
          aria-hidden="true"
        >
          {stars.map((star) => (
            <Star key={star} size={size} className="fill-current flex-shrink-0" strokeWidth={0} />
          ))}
        </span>
      </span>
      {!hideValue && (
        <span className="text-xs font-semibold text-stone-700">{clamped.toFixed(1)}</span>
      )}
      {reviewCount !== undefined && (
        <span className="text-xs text-stone-400">({reviewCount})</span>
      )}
    </span>
  );
};
