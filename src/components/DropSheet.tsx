import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { CapsuleLook, EditFilter, EditionId } from '@/data/capsule';
import {
  EDITORIAL_EASE,
  gsap,
  GSAP_EDITORIAL_EASE,
  prefersReducedMotion,
  useGSAP,
} from '@/lib/motion';
import { DropMorphCard } from './DropMorphCard';
import { EditionSwitcher } from './EditionSwitcher';
import type { DropOrigin } from './LiquidDropOverlay';

interface DropSheetProps {
  looks: CapsuleLook[];
  subtitle: string;
  editionId: EditionId;
  onChangeEdition: (id: EditionId, origin?: DropOrigin) => void;
  onQuickView: (look: CapsuleLook) => void;
}

const FILTERS: EditFilter[] = ['ALL', 'ASA EDIT', 'RUKA EDIT', 'DUO EDIT'];

export function DropSheet({
  looks,
  subtitle,
  editionId,
  onChangeEdition,
  onQuickView,
}: DropSheetProps) {
  const [activeFilter, setActiveFilter] = useState<EditFilter>('ALL');
  const sectionRef = useRef<HTMLElement>(null);

  const visibleLooks =
    activeFilter === 'ALL' ? looks : looks.filter((item) => item.editLabel === activeFilter);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from('.drop-header-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: GSAP_EDITORIAL_EASE,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.drop-header',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.drop-card', {
        y: 44,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: GSAP_EDITORIAL_EASE,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.drop-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.drop-footer', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: GSAP_EDITORIAL_EASE,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.drop-footer',
          start: 'top 92%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [editionId] }
  );

  return (
    <section ref={sectionRef} id="collections" className="bg-[#FAF7F2] pt-24 pb-20">
      {/* 3-Column SNIDEL Collections Header */}
      <div className="drop-header grid grid-cols-1 items-end gap-6 px-[5vw] pb-14 md:grid-cols-[1fr_1.35fr_1.15fr]">
        <div className="drop-header-reveal">
          <span className="block text-[11px] font-medium tracking-[0.26em] text-[#7A6658] uppercase">
            AW26 · Look Index · Issue {editionId}
          </span>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#4A4340]">{subtitle}</p>
        </div>

        <h2
          className="drop-header-reveal font-display font-normal leading-[0.88] tracking-[0.02em] text-[#1F1B1A] uppercase md:text-center"
          style={{ fontSize: 'clamp(3.3rem, 6.2vw, 5.8rem)' }}
        >
          The{' '}
          <br className="hidden md:inline" />
          <span className="font-light italic text-[#7A6658]">Drop</span> Sheet
        </h2>

        <div className="drop-header-reveal flex flex-col items-start gap-3.5 md:items-end">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-5xl font-normal leading-none text-[#9E5A69] tabular-nums">
              0{visibleLooks.length}
            </span>
            <span className="text-[11px] font-medium tracking-[0.2em] text-[#7A6658] uppercase leading-tight">
              Curated Looks
              <br />
              Archive
            </span>
          </div>

          <EditionSwitcher variant="section" editionId={editionId} onChange={onChangeEdition} />

          <div role="tablist" aria-label="Filter looks by edit" className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${
                    selected
                      ? 'border-[#1F1B1A] bg-[#1F1B1A] text-[#FAF7F2]'
                      : 'border-[#D4C9BC] bg-white/70 text-[#4A4340] hover:border-[#1F1B1A] hover:text-[#1F1B1A]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Empty State Guardrail */}
      {visibleLooks.length === 0 ? (
        <div className="mx-[5vw] border border-[#E5DDD3] bg-white p-12 text-center">
          <p className="font-display text-3xl tracking-wide text-[#1F1B1A] uppercase">
            No Looks Match This Filter
          </p>
          <p className="mt-2 text-xs text-[#4A4340]">
            Reset to view all 0{looks.length} silhouettes in Issue {editionId}.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('ALL')}
            className="mt-6 cursor-pointer rounded-full border border-[#1F1B1A] px-6 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#1F1B1A] uppercase hover:bg-[#1F1B1A] hover:text-[#FAF7F2]"
          >
            Show All Looks
          </button>
        </div>
      ) : (
        /* 4-Column Morph Card Grid */
        <div className="drop-grid grid grid-cols-1 gap-6 px-[5vw] sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visibleLooks.map((look) => (
              <motion.div
                key={look.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="drop-card"
              >
                <DropMorphCard look={look} onQuickView={onQuickView} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Collections Bottom Strip */}
      <div className="drop-footer flex flex-wrap items-center justify-between gap-4 px-[5vw] pt-10 text-xs tracking-[0.2em] uppercase">
        <span className="text-[#7A6658]">
          0{looks.length} Editorial Silhouettes · Non-Commercial Lookbook Study
        </span>
        <a
          href="#archive"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-3 font-semibold text-[#1F1B1A] transition-[gap,color] duration-300 hover:gap-6 hover:text-[#9E5A69]"
        >
          <span>View Full Lookbook Archive</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
