import { useState } from 'react';
import type { CapsuleLook } from '@/data/capsule';
import { EditorialImage } from './EditorialImage';

interface EditorialMediaFrameProps {
  look: CapsuleLook;
  variant: 'hero' | 'strip' | 'modal';
  priority?: 'high' | 'low' | 'auto';
  className?: string;
}

/**
 * Renders the real SNIDEL x BABYMONSTER RUKA & ASA editorial photography.
 * Uses right-anchored portrait framing on desktop Hero so 3:4 portraits never clip faces
 * while preserving the left editorial typography column on airy ivory/pastel studio tones.
 */
export function EditorialMediaFrame({
  look,
  variant,
  priority,
  className = '',
}: EditorialMediaFrameProps) {
  const [imageMissing, setImageMissing] = useState(false);

  const src = variant === 'strip' ? look.stripImage : look.image;
  const objPos = variant === 'strip' ? look.stripObjectPosition : look.objectPosition;

  if (!imageMissing) {
    if (variant === 'hero') {
      return (
        <div
          className={`relative h-full w-full overflow-hidden ${className}`}
          style={{ backgroundColor: look.heroBgHex }}
        >
          {/* Soft ambient blurred backdrop tint on the left so portrait sits seamlessly */}
          <img
            src={src}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
          />

          {/* Crisp right-aligned full-height portrait frame */}
          <div className="hero-media-frame absolute inset-y-0 right-0 w-full lg:w-[62%]">
            <EditorialImage
              src={src}
              alt={look.imageAlt}
              eager
              priority={priority ?? 'auto'}
              onErrorFallback={() => setImageMissing(true)}
              style={{ objectPosition: objPos }}
              className="hero-media-img h-full w-full object-cover will-change-transform"
            />
          </div>

          {/* Soft ivory/pastel editorial scrim ensuring crisp WCAG contrast on the left column */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `linear-gradient(90deg, ${look.heroBgHex}FA 0%, ${look.heroBgHex}E6 32%, ${look.heroBgHex}70 50%, transparent 70%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 md:h-28"
            style={{
              background: `linear-gradient(to top, ${look.heroBgHex}EB 0%, ${look.heroBgHex}99 48%, transparent 100%)`,
            }}
          />
        </div>
      );
    }

    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#EAE1D5] ${className}`}
      >
        <EditorialImage
          src={src}
          alt={look.imageAlt}
          eager={variant === 'modal'}
          onErrorFallback={() => setImageMissing(true)}
          style={{ objectPosition: objPos }}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  // Fallback art-direction frame if an image path is unavailable
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center bg-[#EAE1D5] p-6 text-center ${className}`}
      role="img"
      aria-label={look.imageAlt}
    >
      <div className="border border-[#D4C9BC] bg-[#FAF7F2] p-5">
        <p className="font-display text-2xl text-[#1F1B1A] uppercase">
          {look.titleLine1} {look.titleLine2}
        </p>
        <p className="mt-1 font-mono text-xs text-[#7A6658]">{src}</p>
      </div>
    </div>
  );
}
