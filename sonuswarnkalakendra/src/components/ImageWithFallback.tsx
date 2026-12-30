import React, { useEffect, useState } from 'react';

interface ImageWithFallbackProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string | null;
  fallbackSrc?: string;
}

function getOptimizedImageUrl(src: string, width: number): string {
  // Supabase Storage can resize public assets and automatically serve WebP.
  // Keep external URLs, local assets, signed URLs, and non-Storage URLs unchanged.
  if (!src.includes('/storage/v1/object/public/')) return src;
  try {
    const url = new URL(src);
    url.pathname = url.pathname.replace(
      '/storage/v1/object/public/',
      '/storage/v1/render/image/public/',
    );
    url.searchParams.set('width', String(width));
    url.searchParams.set('quality', '75');
    url.searchParams.set('resize', 'contain');
    return url.toString();
  } catch {
    return src;
  }
}

/**
 * Reserves layout space, shows a skeleton, and fades in an optimized image.
 * If Storage transformations are unavailable, retries the original URL.
 */
export function ImageWithFallback({
  src,
  fallbackSrc = '/images/cat-gold-necklace.webp',
  alt,
  className = '',
  width,
  height,
  loading,
  fetchPriority,
  onLoad,
  onError,
  ...rest
}: ImageWithFallbackProps) {
  const [errored, setErrored] = useState(false);
  const [useOriginal, setUseOriginal] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const source = src || fallbackSrc;
  const requestedWidth = typeof width === 'number' ? width : Number(width);
  const targetWidth = Math.min(
    Math.max(Number.isFinite(requestedWidth) ? requestedWidth : 640, 1),
    1600,
  );
  const optimizedSrc = getOptimizedImageUrl(source, targetWidth);
  const resolvedSrc = errored
    ? fallbackSrc
    : useOriginal
      ? source
      : optimizedSrc;

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
    setUseOriginal(false);
  }, [source]);

  return (
    <span
      className="image-skeleton-shell relative block h-full w-full overflow-hidden"
      aria-busy={!loaded}
    >
      {!loaded && (
        <span
          aria-hidden="true"
          className="image-skeleton-shimmer pointer-events-none absolute inset-0 z-[1] block"
        />
      )}
      <img
        src={resolvedSrc}
        alt={alt}
        className={`${className} image-skeleton-image ${loaded ? 'is-image-loaded' : ''}`}
        width={width ?? 640}
        height={height ?? 640}
        loading={loading ?? 'eager'}
        fetchPriority={fetchPriority}
        decoding="async"
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          if (!useOriginal && optimizedSrc !== source) {
            setUseOriginal(true);
            setLoaded(false);
          } else if (!errored && fallbackSrc !== source) {
            setErrored(true);
            setLoaded(false);
          } else {
            setLoaded(true);
          }
          onError?.(event);
        }}
        {...rest}
      />
    </span>
  );
}
