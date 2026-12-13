import { MARQUEE_ITEMS } from '@/data/capsule';

interface MarqueeStripProps {
  items?: { text: string; color: string }[];
}

export function MarqueeStrip({ items = MARQUEE_ITEMS }: MarqueeStripProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-label="Capsule highlights ticker"
      className="overflow-hidden border-y border-[#D4C9BC] bg-[#F3EDE4] py-4 select-none"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={`${item.text}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-2xl font-normal tracking-[0.14em] text-[#1F1B1A] uppercase sm:text-3xl">
              {item.text}
            </span>
            <span aria-hidden="true" className="text-base" style={{ color: item.color }}>
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
