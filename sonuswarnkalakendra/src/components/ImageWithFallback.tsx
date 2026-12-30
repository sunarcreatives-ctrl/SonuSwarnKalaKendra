import React, { useEffect, useState } from 'react';

interface ImageWithFallbackProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string | null;
  fallbackSrc?: string;
}

/**
 * Reserves the image's layout space immediately, paints a lightweight skeleton,
 * then fades the real image in after the browser has decoded it.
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
  const [loaded, setLoaded] = useState(false);
  const resolvedSrc = !src || errored ? fallbackSrc : src;

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
  }, [resolvedSrc]);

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
          if (!errored && fallbackSrc !== resolvedSrc) {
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
