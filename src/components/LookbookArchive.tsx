import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LOOKBOOK_ARCHIVE, type EditionId, type LookbookPhoto } from '@/data/capsule';
import { EDITORIAL_EASE } from '@/lib/motion';
import { ArchiveMorphCard } from './ArchiveMorphCard';
import { EditionSwitcher } from './EditionSwitcher';
import { EditorialImage } from './EditorialImage';
import type { DropOrigin } from './LiquidDropOverlay';

type ArchiveFilter = 'ALL' | 'DUO' | 'ASA' | 'RUKA';
const ARCHIVE_FILTERS: ArchiveFilter[] = ['ALL', 'DUO', 'ASA', 'RUKA'];

const TAG_BADGE_COLORS: Record<LookbookPhoto['tag'], string> = {
  DUO: '#CBDCE8',
  ASA: '#EBC8CF',
  RUKA: '#DDD4EC',
};

interface LookbookArchiveProps {
  photos?: LookbookPhoto[];
  subtitle?: string;
  editionId: EditionId;
  onChangeEdition: (id: EditionId, origin?: DropOrigin) => void;
}

export function LookbookArchive({
  photos: sourcePhotos = LOOKBOOK_ARCHIVE,
  subtitle = 'SNIDEL Official Campaign · My Select Editorial',
  editionId,
  onChangeEdition,
}: LookbookArchiveProps) {
  const [filter, setFilter] = useState<ArchiveFilter>('ALL');
  const [activePhoto, setActivePhoto] = useState<LookbookPhoto | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const photos =
    filter === 'ALL' ? sourcePhotos : sourcePhotos.filter((p) => p.tag === filter);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activePhoto && !dialog.open) {
      dialog.showModal();
    } else if (!activePhoto && dialog.open) {
      dialog.close();
    }
  }, [activePhoto]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inside) setActivePhoto(null);
  };

  return (
    <section id="archive" className="border-t border-[#D4C9BC] bg-[#F3EDE4] px-[5vw] py-20">
      <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
        <div>
          <span className="block text-[11px] font-medium tracking-[0.26em] text-[#7A6658] uppercase">
            {subtitle}
          </span>
          <h2
            className="mt-2 font-display font-normal leading-[0.9] text-[#1F1B1A] uppercase"
            style={{ fontSize: 'clamp(2.8rem, 5.4vw, 4.8rem)' }}
          >
            Lookbook <span className="font-light italic text-[#7A6658]">Archive</span>
          </h2>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <EditionSwitcher variant="section" editionId={editionId} onChange={onChangeEdition} />

          <div role="tablist" aria-label="Filter lookbook photos" className="flex flex-wrap gap-2">
            {ARCHIVE_FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${
                    active
                      ? 'border-[#1F1B1A] bg-[#1F1B1A] text-[#FAF7F2]'
                      : 'border-[#D4C9BC] bg-[#FAF7F2]/80 text-[#4A4340] hover:border-[#1F1B1A] hover:text-[#1F1B1A]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {photos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.52,
                delay: Math.min((idx % 4) * 0.05, 0.18),
                ease: EDITORIAL_EASE,
              }}
            >
              <ArchiveMorphCard
                photo={photo}
                badgeColor={TAG_BADGE_COLORS[photo.tag]}
                onSelect={setActivePhoto}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal (<dialog closedby="any">) */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-label={activePhoto ? activePhoto.caption : 'Lookbook preview'}
        onClose={() => setActivePhoto(null)}
        onClick={handleBackdropClick}
        className="editorial-dialog m-auto max-h-[92dvh] max-w-[min(92vw,760px)] border border-[#D4C9BC] bg-[#FAF7F2] p-0 text-[#1F1B1A]"
      >
        {activePhoto && (
          <div className="relative flex flex-col">
            <div className="flex items-center justify-between border-b border-[#D4C9BC]/80 bg-white px-5 py-3">
              <div className="flex items-center gap-3">
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-[#1F1B1A] uppercase"
                  style={{ backgroundColor: TAG_BADGE_COLORS[activePhoto.tag] }}
                >
                  {activePhoto.tag}
                </span>
                <span className="text-xs font-semibold tracking-[0.1em] text-[#1F1B1A]">
                  {activePhoto.caption}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setActivePhoto(null)}
                className="cursor-pointer rounded-full border border-[#D4C9BC] p-1.5 text-[#1F1B1A] transition-colors hover:border-[#1F1B1A] hover:bg-[#1F1B1A] hover:text-[#FAF7F2]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <EditorialImage
              src={activePhoto.src}
              alt={activePhoto.caption}
              eager
              className="max-h-[82dvh] w-full bg-[#F3EDE4] object-contain"
            />
          </div>
        )}
      </dialog>
    </section>
  );
}
