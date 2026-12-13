import { useCallback, useEffect, useState } from 'react';
import { EDITIONS, type CapsuleLook, type EditionId } from '@/data/capsule';
import { ScrollTrigger } from '@/lib/motion';
import { Navbar } from '@/components/Navbar';
import { HeroCarousel } from '@/components/HeroCarousel';
import { MarqueeStrip } from '@/components/MarqueeStrip';
import { DropSheet } from '@/components/DropSheet';
import { LookbookArchive } from '@/components/LookbookArchive';
import { CraftShowcase } from '@/components/CraftShowcase';
import { TypeCollisionCta } from '@/components/TypeCollisionCta';
import { BackCoverFooter } from '@/components/BackCoverFooter';
import { QuickViewDialog } from '@/components/QuickViewDialog';

export function App() {
  const [editionId, setEditionId] = useState<EditionId>('1023');
  const [heroIndex, setHeroIndex] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);
  const [quickViewLook, setQuickViewLook] = useState<CapsuleLook | null>(null);

  const edition = EDITIONS[editionId];

  useEffect(() => {
    const onScroll = () => {
      // Keep navbar transparent & slide-adaptive throughout #hero, switch to glass past #hero
      setNavScrolled(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleChangeEdition = useCallback((nextId: EditionId) => {
    setEditionId((prev) => {
      if (prev === nextId) return prev;
      return nextId;
    });
    setHeroIndex(0);
    setQuickViewLook(null);
    window.requestAnimationFrame(() => ScrollTrigger.refresh());
    window.setTimeout(() => ScrollTrigger.refresh(), 280);
  }, []);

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

        <DropSheet
          key={`drop-${editionId}`}
          looks={edition.looks}
          subtitle={edition.dropSubtitle}
          editionId={editionId}
          onChangeEdition={handleChangeEdition}
          onQuickView={setQuickViewLook}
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
    </div>
  );
}

export default App;
