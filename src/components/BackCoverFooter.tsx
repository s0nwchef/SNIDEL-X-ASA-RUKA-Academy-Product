import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FOOTER_COLUMNS, SNIDEL_LINKS } from '@/data/capsule';
import { gsap, GSAP_EDITORIAL_EASE, prefersReducedMotion, useGSAP } from '@/lib/motion';

interface BackCoverFooterProps {
  officialUrl?: string;
  editionLabel?: string;
}

export function BackCoverFooter({
  officialUrl = SNIDEL_LINKS.mySelectFeature,
  editionLabel = '1023 · MY SELECT',
}: BackCoverFooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.footer-coupon-card',
        { y: 36, opacity: 0, rotate: 0 },
        {
          y: 0,
          opacity: 1,
          rotate: -0.5,
          duration: 0.78,
          ease: GSAP_EDITORIAL_EASE,
          scrollTrigger: {
            trigger: '.footer-coupon-card',
            start: 'top 88%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.footer-wordmark-scrub',
        { xPercent: 4 },
        {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.8,
          },
        }
      );
    },
    { scope: footerRef, dependencies: [] }
  );

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="overflow-hidden border-t border-[#D4C9BC] bg-[#F3EDE4] text-[#1F1B1A]"
    >
      {/* Colophon Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4C9BC] px-[5vw] py-5 text-[11px] font-medium tracking-[0.22em] text-[#7A6658] uppercase">
        <span>Issue 04 · AW26</span>
        <span className="flex items-center gap-2 text-[#1F1B1A]">
          <span className="text-[#9E5A69]">✦</span>
          Street Meets Formal
          <span className="text-[#7A6658]">✦</span>
        </span>
        <a
          href={SNIDEL_LINKS.officialHome}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 transition-colors hover:text-[#1F1B1A]"
        >
          <span>SNIDEL.COM</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Official Attribution & Source Card + 4-Column Nav */}
      <div className="grid grid-cols-1 gap-12 px-[5vw] py-16 lg:grid-cols-[1.15fr_1.6fr]">
        {/* Perforated Tilted Editorial Attribution Card */}
        <div className="footer-coupon-card snidel-card-shadow relative border border-dashed border-[#B7A698] bg-[#FAF7F2] p-7 will-change-transform">
          <span
            aria-hidden="true"
            className="absolute -top-3 left-5 bg-[#F3EDE4] px-2.5 text-[11px] font-medium tracking-[0.18em] text-[#7A6658] uppercase select-none"
          >
            ✦ Unofficial Editorial Study
          </span>

          <p className="font-display text-3xl font-normal leading-[0.96] tracking-[0.02em] text-[#1F1B1A] uppercase">
            Official Collection.{' '}
            <span className="font-light italic text-[#9E5A69]">On SNIDEL.com</span>
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[#4A4340]">
            Non-commercial UI &amp; motion study created for portfolio and educational purposes. All photography, garment designs, and trademarks belong to{' '}
            <strong className="font-semibold text-[#1F1B1A]">SNIDEL (MASH Style Lab Co., Ltd.)</strong> and{' '}
            <strong className="font-semibold text-[#1F1B1A]">BABYMONSTER (YG Entertainment)</strong>. No items are sold on this site.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1F1B1A] bg-[#1F1B1A] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#FAF7F2] uppercase transition-colors duration-200 hover:border-[#7A6658] hover:bg-[#7A6658]"
            >
              <span>{editionLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={SNIDEL_LINKS.mySelectFeature}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C9BC] bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#1F1B1A] uppercase transition-colors duration-200 hover:border-[#1F1B1A]"
            >
              <span>1023 Feature</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={SNIDEL_LINKS.holidayEdition1201}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C9BC] bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#1F1B1A] uppercase transition-colors duration-200 hover:border-[#1F1B1A]"
            >
              <span>1201 Holiday</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 4 Color-Coded Link Columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <span
                className="block text-[11px] font-bold tracking-[0.22em] uppercase"
                style={{ color: col.accent }}
              >
                {col.heading}
              </span>
              <ul className="mt-4 space-y-2.5 text-xs">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#4A4340] transition-colors duration-200 hover:text-[#1F1B1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1B1A]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-65" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        onClick={(e) => handleAnchorClick(e, link.href)}
                        className="text-[#4A4340] transition-colors duration-200 hover:text-[#1F1B1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1B1A]"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Legal + Official Social Badges + Horizontal-Scrubbed SNIDEL Serif Wordmark */}
      <div className="border-t border-[#D4C9BC] px-[5vw] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.16em] text-[#7A6658] uppercase">
          <span>
            Non-Commercial Design Study · Photography &amp; Trademarks © SNIDEL / MASH Style Lab &amp; YG Entertainment
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SNIDEL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block -rotate-2 rounded-full border border-[#D9AEB7] bg-[#F4DDE2] px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#1F1B1A] transition-transform duration-250 hover:rotate-0 hover:scale-105"
            >
              Instagram ↗
            </a>
            <a
              href={SNIDEL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rotate-1.5 rounded-full border border-[#B5CBDA] bg-[#DCE9F2] px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#1F1B1A] transition-transform duration-250 hover:rotate-0 hover:scale-105"
            >
              TikTok ↗
            </a>
            <a
              href={SNIDEL_LINKS.usagiOnline}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block -rotate-1 rounded-full border border-[#C7B9DC] bg-[#E7DFF3] px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#1F1B1A] transition-transform duration-250 hover:rotate-0 hover:scale-105"
            >
              USAGI Online ↗
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="mt-4 overflow-hidden text-center select-none">
          <span
            className="footer-wordmark-scrub text-stroke-footer block font-display font-light leading-[0.82] tracking-[0.06em] uppercase will-change-transform"
            style={{ fontSize: 'clamp(5.2rem, 20vw, 22rem)', marginBottom: '-2.5vw' }}
          >
            SNIDEL
          </span>
        </div>
      </div>
    </footer>
  );
}
