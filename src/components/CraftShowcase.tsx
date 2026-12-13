import { useRef, useState } from 'react';
import { CRAFT_STAGES, CRAFT_TICKER_ITEMS } from '@/data/capsule';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion';

const WEAVE_BARS = [
  { color: '#EBC8CF', scale: 0.42, delay: '0.10s' },
  { color: '#D4C9BC', scale: 0.68, delay: '0.18s' },
  { color: '#CBDCE8', scale: 0.52, delay: '0.26s' },
  { color: '#7A6658', scale: 0.94, delay: '0.34s' },
  { color: '#DDD4EC', scale: 0.58, delay: '0.42s' },
  { color: '#CDE0D5', scale: 0.78, delay: '0.50s' },
  { color: '#EAE1D5', scale: 0.48, delay: '0.58s' },
  { color: '#1F1B1A', scale: 0.85, delay: '0.66s' },
];

export function CraftShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const activeStage = CRAFT_STAGES[activeIdx] ?? CRAFT_STAGES[0];
  const repeatedTicker = [...CRAFT_TICKER_ITEMS, ...CRAFT_TICKER_ITEMS, ...CRAFT_TICKER_ITEMS];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop pinned horizontal 3-stage wipe
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const stages = stageRefs.current.filter((el): el is HTMLElement => el !== null);
        if (stages.length < 3 || !frameRef.current) return;

        gsap.set(stages[0], { xPercent: 0, zIndex: 1 });
        gsap.set(stages[1], { xPercent: 100, zIndex: 2 });
        gsap.set(stages[2], { xPercent: 100, zIndex: 3 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top top',
            end: '+=240%',
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              const next = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
              setActiveIdx((prev) => (prev === next ? prev : next));
            },
          },
        });

        scrollTriggerRef.current = tl.scrollTrigger ?? null;

        tl.to(stages[0], { xPercent: -12, ease: 'none', duration: 1 }, 0)
          .to(stages[1], { xPercent: 0, ease: 'none', duration: 1 }, 0)
          .to(stages[1], { xPercent: -12, ease: 'none', duration: 1 }, 1)
          .to(stages[2], { xPercent: 0, ease: 'none', duration: 1 }, 1);

        return () => {
          scrollTriggerRef.current = null;
        };
      });

      // Mobile / Tablet & reduced-motion: vertical stack with ScrollTrigger active-stage detection
      mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
        const stages = stageRefs.current.filter((el): el is HTMLElement => el !== null);
        stages.forEach((stageEl, idx) => {
          gsap.set(stageEl, { clearProps: 'transform,zIndex' });
          ScrollTrigger.create({
            trigger: stageEl,
            start: 'top 60%',
            end: 'bottom 40%',
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [] }
  );

  const jumpToStage = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (st && window.innerWidth >= 1024) {
      const targetProgress = idx === 0 ? 0.02 : idx === 1 ? 0.5 : 0.98;
      const targetY = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }
    setActiveIdx(idx);
    stageRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="craft"
      aria-label="Atelier Spec Sheet — Why SNIDEL"
      className="relative border-y border-[#D4C9BC] bg-[#FAF7F2]"
    >
      <div
        ref={frameRef}
        className="craft-frame relative flex flex-col justify-between lg:h-dvh lg:overflow-hidden"
      >
        {/* Top Sticky / Overlay Header */}
        <div className="sticky top-16 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-[#D4C9BC]/80 bg-[#FAF7F2]/88 px-[5vw] py-4 backdrop-blur-md lg:absolute lg:inset-x-0 lg:top-0 lg:pt-20 lg:pb-4">
          <div>
            <span className="block text-[11px] font-medium tracking-[0.26em] text-[#7A6658] uppercase">
              Atelier Spec Sheet · Why SNIDEL
            </span>
            <h2 className="mt-1 font-display text-2xl font-medium tracking-[0.04em] text-[#1F1B1A] uppercase sm:text-3xl">
              {activeStage.index}
              {activeStage.total} — {activeStage.titleLine1}{' '}
              <span className="font-light italic">{activeStage.titleLine2}</span>
            </h2>
          </div>

          {/* Progress Rail Controls (01 / 02 / 03) */}
          <div role="tablist" aria-label="Atelier craftsmanship stages" className="flex items-center gap-2.5">
            {CRAFT_STAGES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => jumpToStage(idx)}
                  style={
                    active
                      ? { backgroundColor: item.surfaceTintHex, borderColor: item.accentHex }
                      : undefined
                  }
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase tabular-nums transition-[background-color,border-color,color,transform] duration-300 ${
                    active
                      ? 'scale-105 text-[#1F1B1A]'
                      : 'border-[#D4C9BC] bg-white/70 text-[#4A4340] hover:border-[#1F1B1A] hover:text-[#1F1B1A]'
                  }`}
                >
                  {item.index}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Full-Bleed Stages (Pinned horizontal wipe on desktop, stacked on mobile) */}
        <div className="relative flex-1 lg:h-full lg:w-full">
          {CRAFT_STAGES.map((stage, idx) => {
            const isStageActive = idx === activeIdx;
            return (
              <article
                key={stage.id}
                ref={(el) => {
                  stageRefs.current[idx] = el;
                }}
                className={`craft-stage ${isStageActive ? 'stage-active' : ''} flex min-h-[78vh] w-full items-center border-b border-[#D4C9BC]/70 px-[5vw] py-14 will-change-transform lg:absolute lg:inset-0 lg:min-h-0 lg:border-b-0 lg:pt-36 lg:pb-16`}
                style={{
                  backgroundColor: stage.stageBgHex,
                  backgroundImage: `radial-gradient(circle at 82% 28%, ${stage.surfaceTintHex}66 0%, transparent 56%)`,
                }}
              >
                <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.12fr] lg:gap-14">
                  {/* Left: Editorial Stage Numeral + Copy */}
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span
                        className="font-display font-light leading-[0.82] tracking-[-0.03em] tabular-nums"
                        style={{ fontSize: 'clamp(5.2rem, 12vw, 10.5rem)', color: stage.accentHex }}
                      >
                        {stage.index}
                      </span>
                      <span className="font-display text-4xl font-light text-[#7A6658]/55">
                        {stage.total}
                      </span>
                    </div>

                    <h3
                      className="mt-4 font-display font-normal leading-[0.9] text-[#1F1B1A]"
                      style={{ fontSize: 'clamp(2.6rem, 5.4vw, 4.75rem)' }}
                    >
                      {stage.titleLine1}
                      <br />
                      <span className="font-light italic text-[#7A6658]">{stage.titleLine2}</span>
                    </h3>

                    <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#4A4340] sm:text-base">
                      {stage.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <span
                        className="inline-block rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#1F1B1A] uppercase"
                        style={{
                          borderColor: stage.accentHex,
                          backgroundColor: `${stage.surfaceTintHex}66`,
                        }}
                      >
                        {stage.tag}
                      </span>
                      <span className="hidden text-[11px] tracking-[0.18em] text-[#7A6658] uppercase lg:inline">
                        Scroll or click 01 / 02 / 03
                      </span>
                    </div>
                  </div>

                  {/* Right: Stage-Specific Signature Atelier Graphic */}
                  <div className="snidel-card-shadow flex min-h-[290px] items-center justify-center border border-[#E5DDD3] bg-white/90 p-6 sm:p-10">
                    {stage.visualType === 'weave' && (
                      <div className="flex h-60 w-full items-end gap-3 sm:gap-4" aria-hidden="true">
                        {WEAVE_BARS.map((bar, i) => (
                          <div
                            key={i}
                            className="craft-weave-bar h-full flex-1"
                            style={
                              {
                                '--bar-scale': bar.scale,
                                backgroundColor: bar.color,
                                transitionDelay: bar.delay,
                              } as React.CSSProperties
                            }
                          />
                        ))}
                      </div>
                    )}

                    {stage.visualType === 'gauge' && (
                      <div className="flex flex-col items-center justify-center">
                        <svg className="h-60 w-60" viewBox="0 0 120 120" aria-hidden="true">
                          <circle
                            cx="60"
                            cy="60"
                            r="48"
                            fill="none"
                            stroke="rgba(122,102,88,0.18)"
                            strokeWidth="5"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="48"
                            fill="none"
                            stroke={stage.accentHex}
                            strokeWidth="5"
                            className="craft-gauge-fg"
                            transform="rotate(-90 60 60)"
                          />
                          <text
                            x="60"
                            y="61"
                            textAnchor="middle"
                            className="fill-[#1F1B1A] font-display text-[32px] font-medium"
                          >
                            {stage.gaugeValue}
                          </text>
                          <text
                            x="60"
                            y="77"
                            textAnchor="middle"
                            className="fill-[#7A6658] font-sans text-[6.5px] font-semibold tracking-[0.22em]"
                          >
                            {stage.gaugeUnit}
                          </text>
                        </svg>
                      </div>
                    )}

                    {stage.visualType === 'weights' && stage.weights && (
                      <ul className="w-full space-y-3">
                        {stage.weights.map((row, rowIdx) => (
                          <li
                            key={row.label}
                            style={{ transitionDelay: `${0.18 + rowIdx * 0.12}s` }}
                            className={`craft-weight-item flex items-center justify-between border px-5 py-4 text-xs tracking-[0.16em] uppercase ${
                              row.highlight
                                ? 'border-[#9F8EC0] bg-[#F4ECF8] text-[#1F1B1A]'
                                : 'border-[#E5DDD3] bg-[#FAF7F2] text-[#4A4340]'
                            }`}
                          >
                            <span>{row.label}</span>
                            <strong
                              className="font-display text-2xl font-medium tracking-normal tabular-nums"
                              style={{ color: row.highlight ? '#685785' : '#1F1B1A' }}
                            >
                              {row.value}
                            </strong>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Craft Ticker Strip (synced to active stage pastel tint) */}
        <div
          aria-hidden="true"
          className="sticky bottom-0 z-30 overflow-hidden border-t border-[#D4C9BC] py-3 text-[#1F1B1A] select-none transition-colors duration-400 lg:absolute lg:inset-x-0"
          style={{ backgroundColor: activeStage.surfaceTintHex }}
        >
          <div className="animate-marquee-fast flex w-max items-center gap-7 whitespace-nowrap">
            {repeatedTicker.map((label, idx) => (
              <div key={`${label}-${idx}`} className="flex items-center gap-7">
                <span className="text-[11px] font-semibold tracking-[0.24em] uppercase">{label}</span>
                <span className="text-[#7A6658]">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
