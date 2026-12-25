import React, { useMemo } from 'react';

export interface SmartImageProps
  extends Omit<
    React.ImgHTMLAttributes<HTMLImageElement>,
    'srcSet' | 'sizes' | 'loading' | 'decoding' | 'fetchPriority'
  > {
  src: string;
  alt: string;
  /** Candidate widths (px) to request from the image CDN. */
  widths?: number[];
  sizes?: string;
  /** Set true for above-the-fold / LCP images (hero, PDP main image). */
  priority?: boolean;
}

/**
 * Builds a responsive `srcSet` for Unsplash-hosted images (which accept a `w`
 * query parameter). Other hosts gracefully fall back to the plain `src`.
 */
export function buildSrcSet(src: string, widths: number[]): string | undefined {
  if (!src || src.startsWith('data:')) return undefined;
  try {
    const url = new URL(src);
    const isUnsplash = /(^|\.)unsplash\.com$/i.test(url.hostname);
    if (!isUnsplash || !url.searchParams.has('w')) return undefined;
    const unique = [...new Set(widths)].sort((a, b) => a - b);
    return unique
      .map((width) => {
        const next = new URL(url.toString());
        next.searchParams.set('w', String(width));
        return `${next.toString()} ${width}w`;
      })
      .join(', ');
  } catch {
    return undefined;
  }
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  widths = [400, 800, 1200],
  sizes = '(min-width: 1280px) 400px, (min-width: 640px) 45vw, 100vw',
  priority = false,
  className,
  ...rest
}) => {
  const srcSet = useMemo(() => buildSrcSet(src, widths), [src, widths]);

  return (
    <img
      src={src}
      alt={alt}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
      {...rest}
    />
  );
};
