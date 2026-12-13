import { useEffect, useState } from 'react';
import { CAPSULE_LOOKS, type CapsuleLook } from '@/data/capsule';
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
  const [heroIndex, setHeroIndex] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);
  const [quickViewLook, setQuickViewLook] = useState<CapsuleLook | null>(null);

  useEffect(() => {
    const onScroll = () => {
      // Keep navbar transparent & slide-adaptive throughout #hero, switch to glass past #hero
      setNavScrolled(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeHeroLook = CAPSULE_LOOKS[heroIndex] ?? CAPSULE_LOOKS[0];

  return (
    <div className="min-h-dvh bg-[#FAF7F2] text-[#1F1B1A]">
      <Navbar scrolled={navScrolled} heroInk={activeHeroLook.heroInkClass} />

      <main>
        <HeroCarousel
          looks={CAPSULE_LOOKS}
          activeIndex={heroIndex}
          onChangeIndex={setHeroIndex}
          onQuickView={setQuickViewLook}
        />

        <MarqueeStrip />

        <DropSheet looks={CAPSULE_LOOKS} onQuickView={setQuickViewLook} />

        <LookbookArchive />

        <CraftShowcase />

        <TypeCollisionCta />
      </main>

      <BackCoverFooter />

      <QuickViewDialog look={quickViewLook} onClose={() => setQuickViewLook(null)} />
    </div>
  );
}

export default App;
