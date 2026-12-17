import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { EDITIONS, type CapsuleLook, type EditionId } from '@/data/capsule';
import { prefersReducedMotion, ScrollTrigger } from '@/lib/motion';
import { Navbar } from '@/components/Navbar';
import { HeroCarousel } from '@/components/HeroCarousel';
import { MarqueeStrip } from '@/components/MarqueeStrip';
import { RunwayShowcase } from '@/components/RunwayShowcase';
import { LookbookArchive } from '@/components/LookbookArchive';
import { CraftShowcase } from '@/components/CraftShowcase';
import { TypeCollisionCta } from '@/components/TypeCollisionCta';
import { BackCoverFooter } from '@/components/BackCoverFooter';
import { QuickViewDialog } from '@/components/QuickViewDialog';
import {
  LiquidDropOverlay,
  type DropOrigin,
  type LiquidRippleEvent,
} from '@/components/LiquidDropOverlay';

type ViewTransitionHandle = {
  ready: Promise<void>;
  finished: Promise<void>;
};

export function App() {
  const [editionId, setEditionId] = useState<EditionId>('1023');
  const [heroIndex, setHeroIndex] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);
  const [quickViewLook, setQuickViewLook] = useState<CapsuleLook | null>(null);
  const [ripple, setRipple] = useState<LiquidRippleEvent | null>(null);
  const rippleTimerRef = useRef<number | null>(null);

  const edition = EDITIONS[editionId];

  useEffect(() => {
    const onScroll = () => {
      // Keep navbar transparent & slide-adaptive throughout #hero, switch to glass past #hero
      setNavScrolled(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rippleTimerRef.current !== null) {
        window.clearTimeout(rippleTimerRef.current);
      }
    };
  }, []);

  const handleChangeEdition = useCallback(
    (nextId: EditionId, origin?: DropOrigin) => {
      if (nextId === editionId) return;

      const commitEdition = () => {
        setEditionId(nextId);
        setHeroIndex(0);
        setQuickViewLook(null);
      };

      const scheduleScrollRefresh = () => {
        window.requestAnimationFrame(() => ScrollTrigger.refresh());
        window.setTimeout(() => ScrollTrigger.refresh(), 280);
      };

      if (prefersReducedMotion()) {
        commitEdition();
        scheduleScrollRefresh();
        return;
      }

      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? 36;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      const tintHex = nextId === '1201' ? '#EBC8CF' : '#CBDCE8';

      if (rippleTimerRef.current !== null) {
        window.clearTimeout(rippleTimerRef.current);
      }

      const scheduleRippleClear = () => {
        rippleTimerRef.current = window.setTimeout(() => {
          setRipple(null);
          rippleTimerRef.current = null;
        }, 950);
      };

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => ViewTransitionHandle;
      };
      const startVT =
        typeof doc.startViewTransition === 'function' ? doc.startViewTransition : undefined;

      if (startVT) {
        const nextRipple: LiquidRippleEvent = {
          id: Date.now(),
          x,
          y,
          radius,
          tintHex,
        };
        scheduleRippleClear();

        const vt = startVT.call(document, () => {
          flushSync(() => {
            commitEdition();
            setRipple(nextRipple);
          });
        });

        vt.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${radius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 780,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {
            // Ignore aborted transition if user switches again mid-flight
          });

        vt.finished
          .then(() => {
            ScrollTrigger.refresh();
          })
          .catch(() => {
            ScrollTrigger.refresh();
          });
        return;
      }

      setRipple({
        id: Date.now(),
        x,
        y,
        radius,
        tintHex,
        fallbackWash: true,
      });
      scheduleRippleClear();
      commitEdition();
      scheduleScrollRefresh();
    },
    [editionId]
  );

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    const timeout = window.setTimeout(() => ScrollTrigger.refresh(), 280);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [editionId]);

  const activeHeroLook = edition.heroLooks[heroIndex] ?? edition.heroLooks[0];

  return (
    <div className="min-h-dvh bg-[#FAF7F2] text-[#1F1B1A]">
      <Navbar
        scrolled={navScrolled}
        heroInk={activeHeroLook.heroInkClass}
        editionId={editionId}
        officialUrl={edition.officialUrl}
        onChangeEdition={handleChangeEdition}
      />

      <main>
        <HeroCarousel
          key={`hero-${editionId}`}
          looks={edition.heroLooks}
          officialUrl={edition.officialUrl}
          activeIndex={heroIndex}
          onChangeIndex={setHeroIndex}
          onQuickView={setQuickViewLook}
        />

        <MarqueeStrip items={edition.marqueeItems} />

        <RunwayShowcase
          key={`runway-${editionId}`}
          editionId={editionId}
          onChangeEdition={handleChangeEdition}
        />

        <LookbookArchive
          key={`archive-${editionId}`}
          photos={edition.archive}
          subtitle={edition.archiveSubtitle}
          editionId={editionId}
          onChangeEdition={handleChangeEdition}
        />

        <CraftShowcase />

        <TypeCollisionCta
          officialUrl={edition.officialUrl}
          eyebrow={edition.eyebrow}
        />
      </main>

      <BackCoverFooter
        officialUrl={edition.officialUrl}
        editionLabel={edition.shortLabel}
      />

      <QuickViewDialog look={quickViewLook} onClose={() => setQuickViewLook(null)} />
      <LiquidDropOverlay event={ripple} />
    </div>
  );
}

export default App;
