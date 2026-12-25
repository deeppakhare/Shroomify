import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Camera,
  CheckCircle,
  MessageSquare,
  PenLine,
  Star,
  ThumbsUp,
  X,
} from 'lucide-react';
import { Product, Review } from '../types';
import { useShop } from '../context/ShopContext';
import { SmartImage } from './SmartImage';
import { StarRating } from './StarRating';

type ReviewSort = 'recent' | 'highest' | 'lowest' | 'helpful';
type RatingFilter = 'all' | 1 | 2 | 3 | 4 | 5;

const SORT_LABELS: Record<ReviewSort, string> = {
  recent: 'Most recent',
  highest: 'Highest rated',
  lowest: 'Lowest rated',
  helpful: 'Most helpful',
};

const RATING_LABELS = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
const MAX_PHOTO_BYTES = 1024 * 1024;
const INITIAL_VISIBLE = 4;

function reviewTimestamp(review: Review): number {
  const raw = review.date || '';
  const parsed = new Date(raw.includes('T') ? raw : `${raw}T00:00:00`);
  const time = parsed.getTime();
  return Number.isNaN(time) ? 0 : time;
}

function formatReviewDate(raw: string): string {
  if (!raw) return '';
  const parsed = new Date(raw.includes('T') ? raw : `${raw}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function initialsOf(name: string): string {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
  return initials || 'S';
}

const chipClass = (active: boolean) =>
  `px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
    active
      ? 'bg-emerald-700 text-white border-emerald-700'
      : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-400 hover:text-emerald-800'
  }`;

/**
 * Full reviews experience for a product: rating summary + histogram, filter/sort
 * controls, verified purchase badges, photo reviews, helpful votes persisted in
 * localStorage and a validated review form with optional photo upload.
 */
export const ProductReviews: React.FC<{ product: Product }> = ({ product }) => {
  const { user, orders, addReview, helpfulReviewIds, toggleReviewHelpful } = useShop();
  const allReviews = useMemo(() => product.reviewsList ?? [], [product.reviewsList]);

  const [ratingFilter, setRatingFilter] = useState<RatingFilter>('all');
  const [withPhotosOnly, setWithPhotosOnly] = useState(false);
  const [sortBy, setSortBy] = useState<ReviewSort>('recent');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const [formRating, setFormRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [commentError, setCommentError] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset the whole reviews panel when navigating between products.
  useEffect(() => {
    setRatingFilter('all');
    setWithPhotosOnly(false);
    setSortBy('recent');
    setVisibleCount(INITIAL_VISIBLE);
    setFormRating(5);
    setHoverRating(0);
    setComment('');
    setPhoto(null);
    setCommentError(null);
    setPhotoError(null);
  }, [product.id]);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
  }, [ratingFilter, withPhotosOnly, sortBy]);

  const writtenCount = allReviews.length;

  const ratingCounts = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    allReviews.forEach((review) => {
      const star = Math.max(1, Math.min(5, Math.round(review.rating)));
      counts[star] += 1;
    });
    return counts;
  }, [allReviews]);

  const photoCount = useMemo(
    () => allReviews.filter((review) => Boolean(review.imageUrl)).length,
    [allReviews]
  );

  const filteredReviews = useMemo(() => {
    const list = allReviews.filter((review) => {
      if (ratingFilter !== 'all' && Math.round(review.rating) !== ratingFilter) return false;
      if (withPhotosOnly && !review.imageUrl) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'highest') {
        return b.rating - a.rating || reviewTimestamp(b) - reviewTimestamp(a);
      }
      if (sortBy === 'lowest') {
        return a.rating - b.rating || reviewTimestamp(b) - reviewTimestamp(a);
      }
      if (sortBy === 'helpful') {
        return (
          (b.helpfulCount ?? 0) - (a.helpfulCount ?? 0) ||
          reviewTimestamp(b) - reviewTimestamp(a)
        );
      }
      return reviewTimestamp(b) - reviewTimestamp(a);
    });
  }, [allReviews, ratingFilter, withPhotosOnly, sortBy]);

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose an image file (JPG, PNG, WebP).');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError('Photo must be 1 MB or smaller so reviews stay fast to load.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(typeof reader.result === 'string' ? reader.result : null);
      setPhotoError(null);
    };
    reader.onerror = () => setPhotoError('Could not read that photo. Please try another image.');
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;

    const trimmed = comment.trim();
    if (trimmed.length < 10) {
      setCommentError('Please write at least 10 characters so your review helps other shoppers.');
      return;
    }
    setCommentError(null);

    const verifiedPurchase = orders.some(
      (order) =>
        order.userId === user.id && order.items.some((item) => item.id === product.id)
    );

    addReview(product.id, {
      id: `r${Date.now()}`,
      userId: user.id,
      userName: user.name,
      rating: formRating,
      comment: trimmed,
      date: new Date().toISOString().split('T')[0],
      imageUrl: photo ?? undefined,
      verified: verifiedPurchase,
    });

    setFormRating(5);
    setHoverRating(0);
    setComment('');
    setPhoto(null);
    setCommentError(null);
    setPhotoError(null);
    setRatingFilter('all');
    setWithPhotosOnly(false);
    setSortBy('recent');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Rating summary + histogram */}
        <div className="lg:col-span-5 rounded-2xl border border-stone-200 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Overall Rating
          </p>
          <div className="mt-2.5 flex items-end gap-3">
            <span className="text-4xl font-bold text-stone-900 leading-none">
              {product.rating.toFixed(1)}
            </span>
            <div className="pb-0.5">
              <StarRating rating={product.rating} size={16} hideValue />
              <p className="text-xs text-stone-500 mt-1">
                {product.reviews.toLocaleString('en-IN')} shopper ratings
              </p>
            </div>
          </div>

          {writtenCount > 0 ? (
            <div className="mt-5 space-y-1">
              {([5, 4, 3, 2, 1] as const).map((star) => {
                const count = ratingCounts[star];
                const percent = Math.round((count / writtenCount) * 100);
                const active = ratingFilter === star;
                return (
                  <button
                    key={star}
                    type="button"
                    disabled={count === 0}
                    onClick={() => setRatingFilter(active ? 'all' : star)}
                    aria-pressed={active}
                    aria-label={`${star} star reviews: ${count} (${percent}%)`}
                    className={`w-full flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-xs transition-colors ${
                      count === 0
                        ? 'opacity-50 cursor-default'
                        : active
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <span className="w-7 text-left font-semibold">{star}★</span>
                    <span className="flex-1 h-1.5 rounded-full bg-stone-200 overflow-hidden">
                      <span
                        className="block h-full rounded-full bg-amber-400"
                        style={{ width: `${percent}%` }}
                      />
                    </span>
                    <span className="w-5 text-right tabular-nums">{count}</span>
                  </button>
                );
              })}
              <p className="text-[11px] text-stone-500 pt-2">
                Breakdown from {writtenCount} written{' '}
                {writtenCount === 1 ? 'review' : 'reviews'}
                {photoCount > 0 ? ` · ${photoCount} with photos` : ''}. Tap a row to filter.
              </p>
            </div>
          ) : (
            <p className="mt-4 text-xs text-stone-500">
              No written reviews yet — be the first to share your experience.
            </p>
          )}
        </div>

        {/* Review form */}
        <div className="lg:col-span-7 rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="text-base font-bold text-stone-900 flex items-center gap-2">
              <PenLine className="h-4 w-4 text-emerald-700" /> Share Your Review
            </h4>
            {user && (
              <span className="text-[11px] text-stone-500">
                Posting as <strong className="text-stone-700">{user.name}</strong>
              </span>
            )}
          </div>

          {user ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <p id="review-rating-label" className="text-xs font-semibold text-stone-700 mb-1">
                  Your rating
                </p>
                <div
                  className="flex items-center gap-1"
                  role="radiogroup"
                  aria-labelledby="review-rating-label"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={formRating === star}
                      aria-label={`${star} star${star > 1 ? 's' : ''} — ${RATING_LABELS[star]}`}
                      onClick={() => setFormRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-0.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                    >
                      <Star
                        size={24}
                        className={
                          star <= (hoverRating || formRating)
                            ? 'text-amber-400 fill-current'
                            : 'text-stone-300'
                        }
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-semibold text-amber-700">
                    {RATING_LABELS[hoverRating || formRating]}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="review-comment" className="text-xs font-semibold text-stone-700">
                    Your review
                  </label>
                  <span className="text-[11px] text-stone-400">{comment.length}/600</span>
                </div>
                <textarea
                  id="review-comment"
                  rows={3}
                  maxLength={600}
                  value={comment}
                  onChange={(event) => {
                    setComment(event.target.value);
                    if (commentError) setCommentError(null);
                  }}
                  aria-invalid={Boolean(commentError)}
                  aria-describedby={commentError ? 'review-comment-error' : 'review-comment-hint'}
                  placeholder="How was the freshness, flavour, packaging or harvest? (minimum 10 characters)"
                  className={`w-full border rounded-xl p-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 transition-colors ${
                    commentError
                      ? 'border-red-400 bg-red-50/40 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-stone-300 focus:ring-emerald-500/30 focus:border-emerald-600'
                  }`}
                />
                {commentError ? (
                  <p
                    id="review-comment-error"
                    role="alert"
                    className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 mt-px" />
                    <span>{commentError}</span>
                  </p>
                ) : (
                  <p id="review-comment-hint" className="mt-1.5 text-[11px] text-stone-500">
                    Reviews appear publicly with your account name.
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-stone-700 mb-1.5">
                  Add a photo{' '}
                  <span className="font-normal text-stone-400">(optional, up to 1 MB)</span>
                </p>
                <div className="flex items-center gap-3">
                  <input
                    ref={fileInputRef}
                    id="review-photo"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handlePhotoChange}
                  />
                  <label
                    htmlFor="review-photo"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 bg-stone-50 hover:bg-stone-100 text-xs font-semibold text-stone-700 cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-emerald-600"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    {photo ? 'Change photo' : 'Upload photo'}
                  </label>
                  {photo && (
                    <span className="relative inline-flex">
                      <SmartImage
                        src={photo}
                        alt="Selected review photo preview"
                        widths={[96]}
                        sizes="48px"
                        className="h-12 w-12 rounded-xl object-cover border border-stone-200"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPhoto(null);
                          setPhotoError(null);
                        }}
                        aria-label="Remove selected photo"
                        className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-stone-900 text-white flex items-center justify-center shadow-xs hover:bg-rose-600 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                </div>
                {photoError && (
                  <p
                    role="alert"
                    className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 mt-px" />
                    <span>{photoError}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
              >
                <PenLine className="h-4 w-4" /> Post Review
              </button>
            </form>
          ) : (
            <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 text-sm text-stone-600">
              <p className="flex items-start gap-2">
                <MessageSquare className="h-4 w-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                <span>
                  <Link
                    to="/login"
                    className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
                  >
                    Sign in
                  </Link>{' '}
                  to rate this product and share photos with other mushroom lovers.
                </span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Review list + filters */}
      <div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-base font-bold text-stone-900">
              {writtenCount > 0 ? `Written Reviews (${writtenCount})` : 'Customer Reviews'}
            </h4>
            {writtenCount > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={withPhotosOnly}
                    onChange={(event) => setWithPhotosOnly(event.target.checked)}
                    className="h-3.5 w-3.5 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  With photos{' '}
                  {photoCount > 0 && <span className="text-stone-400">({photoCount})</span>}
                </label>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as ReviewSort)}
                  aria-label="Sort reviews"
                  className="px-2.5 py-1.5 text-xs bg-white border border-stone-300 rounded-lg text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                >
                  {(Object.keys(SORT_LABELS) as ReviewSort[]).map((key) => (
                    <option key={key} value={key}>
                      {SORT_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {writtenCount > 0 && (
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter reviews by rating"
            >
              <button
                type="button"
                onClick={() => setRatingFilter('all')}
                aria-pressed={ratingFilter === 'all'}
                className={chipClass(ratingFilter === 'all')}
              >
                All ({writtenCount})
              </button>
              {([5, 4, 3, 2, 1] as const).map((star) => {
                const count = ratingCounts[star];
                if (count === 0) return null;
                const active = ratingFilter === star;
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRatingFilter(active ? 'all' : star)}
                    aria-pressed={active}
                    className={chipClass(active)}
                  >
                    {star}★ ({count})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {writtenCount === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-500 text-center">
            No written reviews yet. Be the first to share your experience!
          </p>
        ) : filteredReviews.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-stone-300 bg-white p-6 text-center">
            <p className="text-sm text-stone-600">
              No {ratingFilter !== 'all' ? `${ratingFilter}-star ` : ''}reviews
              {withPhotosOnly ? ' with photos' : ''} yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setRatingFilter('all');
                setWithPhotosOnly(false);
              }}
              className="mt-3 text-xs font-semibold text-emerald-700 hover:underline"
            >
              Clear review filters
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {filteredReviews.slice(0, visibleCount).map((review) => {
              const verified =
                Boolean(review.verified) ||
                orders.some(
                  (order) =>
                    order.userId === review.userId &&
                    order.items.some((item) => item.id === product.id)
                );
              const voted = helpfulReviewIds.includes(review.id);
              const helpfulCount = (review.helpfulCount ?? 0) + (voted ? 1 : 0);
              const isOwn = Boolean(user && review.userId === user.id);

              return (
                <article
                  key={review.id}
                  className="bg-white border border-stone-200 p-4 sm:p-5 rounded-2xl"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center flex-shrink-0"
                      >
                        {initialsOf(review.userName)}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="text-sm font-bold text-stone-900 truncate">
                            {review.userName}
                          </span>
                          {isOwn && (
                            <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                              You
                            </span>
                          )}
                          {verified && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                              <CheckCircle className="h-2.5 w-2.5" /> Verified purchase
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center gap-2">
                          <StarRating rating={review.rating} size={12} hideValue />
                          <span className="text-[11px] text-stone-400">
                            {formatReviewDate(review.date)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-stone-700 leading-relaxed whitespace-pre-line">
                    {review.comment}
                  </p>

                  {review.imageUrl && (
                    <div className="mt-3">
                      <SmartImage
                        src={review.imageUrl}
                        alt={`Photo from ${review.userName}'s review`}
                        widths={[160, 320]}
                        sizes="80px"
                        className="w-20 h-20 object-cover rounded-xl border border-stone-200"
                      />
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-stone-400">
                      Was this review helpful?
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleReviewHelpful(review.id)}
                      aria-pressed={voted}
                      aria-label={`${
                        voted ? 'Remove your helpful vote' : 'Mark review as helpful'
                      } (${helpfulCount} ${helpfulCount === 1 ? 'vote' : 'votes'})`}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                        voted
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-400 hover:text-emerald-800'
                      }`}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" /> Helpful
                      {helpfulCount > 0 && <span>{helpfulCount}</span>}
                    </button>
                  </div>
                </article>
              );
            })}

            {filteredReviews.length > visibleCount && (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + INITIAL_VISIBLE)}
                className="w-full py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-sm font-semibold text-stone-700 transition-colors"
              >
                Show more reviews ({filteredReviews.length - visibleCount} remaining)
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
