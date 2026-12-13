import { useEffect, useRef, useState } from 'react';

interface EditorialImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  eager?: boolean;
  priority?: 'high' | 'low' | 'auto';
  onErrorFallback?: () => void;
}

/**
 * Progressive editorial image loader:
 * - Zero CLS (relies on parent fixed aspect-ratio / inset container)
 * - Instant display if already decoded/cached, smooth opacity+scale settle on network load
 * - Explicit decoding="async" + fetchPriority for hero LCP optimization
 */
export function EditorialImage({
  src,
  alt,
  eager = false,
  priority,
  className = '',
  style,
  onErrorFallback,
  ...rest
}: EditorialImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={priority ?? (eager ? 'high' : 'auto')}
      onLoad={() => setLoaded(true)}
      onError={() => {
        setLoaded(true);
        onErrorFallback?.();
      }}
      style={style}
      className={`editorial-img ${loaded ? 'is-loaded' : ''} ${className}`}
      {...rest}
    />
  );
}
