import { EDITION_LIST, type EditionId } from '@/data/capsule';

interface EditionSwitcherProps {
  editionId: EditionId;
  onChange: (id: EditionId) => void;
  variant?: 'nav' | 'section';
  className?: string;
}

const NAV_SHORT_LABELS: Record<EditionId, string> = {
  '1023': '1023 · SELECT',
  '1201': '1201 · HOLIDAY',
};

export function EditionSwitcher({
  editionId,
  onChange,
  variant = 'section',
  className = '',
}: EditionSwitcherProps) {
  const isNav = variant === 'nav';

  return (
    <div
      role="tablist"
      aria-label="Switch SNIDEL campaign edition"
      className={`inline-flex shrink-0 items-center rounded-full border border-[#D4C9BC] bg-[#FAF7F2]/88 p-1 backdrop-blur-xs ${className}`}
    >
      {EDITION_LIST.map((ed) => {
        const active = ed.id === editionId;
        const label = isNav ? NAV_SHORT_LABELS[ed.id] : ed.shortLabel;
        return (
          <button
            key={ed.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(ed.id)}
            className={`cursor-pointer whitespace-nowrap rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1B1A] ${
              isNav
                ? 'px-3 py-1 text-[9.5px] font-semibold tracking-[0.14em] uppercase'
                : 'px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase sm:px-4'
            } ${
              active
                ? 'bg-[#1F1B1A] text-[#FAF7F2]'
                : 'text-[#4A4340] hover:text-[#1F1B1A]'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
