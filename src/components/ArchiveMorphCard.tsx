import * as React from 'react';
import type { LookbookPhoto } from '@/data/capsule';
import { EditorialImage } from './EditorialImage';
import './ArchiveMorphCard.css';

interface ArchiveMorphCardProps {
  photo: LookbookPhoto;
  badgeColor: string;
  onSelect: (photo: LookbookPhoto) => void;
}

type Box = { x: number; y: number; w: number; h: number };
type Geo = {
  frame: [Box, Box];
  caption: [Box, Box];
  hint: Box;
};

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function seg(x: number, a: number, b: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function springStep(x: number, v: number, target: number, omega: number, dt: number): [number, number] {
  const d = x - target;
  const c = v + omega * d;
  const e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
}

const lead = (p: number, k: number) => 1 - Math.pow(1 - clamp01(p), k);

function inkCut(y: number, h: number, fb: number): [number, number] {
  const cut = Math.min(Math.max(fb - y, 0), h);
  return [h - cut, cut];
}

const R_OUT = 16;
const INSET = 7;
const R_IN = R_OUT - INSET;
const OMEGA = 6;

/**
 * Lookbook Archive gallery card using the exact measured-ghost critically-damped
 * spring morph & dual-ink clip-path splitting—pure photo hover without swapping images.
 */
export function ArchiveMorphCard({ photo, badgeColor, onSelect }: ArchiveMorphCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const ghostA = React.useRef<HTMLDivElement>(null);
  const ghostB = React.useRef<HTMLDivElement>(null);
  const live = React.useRef<{
    frame: HTMLDivElement | null;
    scrim: HTMLDivElement | null;
    caption: HTMLDivElement | null;
    hint: HTMLSpanElement | null;
  }>({
    frame: null,
    scrim: null,
    caption: null,
    hint: null,
  });

  const geo = React.useRef<Geo | null>(null);
  const anim = React.useRef({ m: 0, mv: 0, raf: 0, last: 0, reduced: false });
  const target = React.useRef(0);

  const [hovered, setHovered] = React.useState(false);
  const [focusOpen, setFocusOpen] = React.useState(false);
  const isOpen = hovered || focusOpen;

  const draw = React.useCallback(() => {
    const g = geo.current;
    const L = live.current;
    if (!g || !cardRef.current) return;

    const m = seg(anim.current.m, 0, 1);
    const mf = lead(m, 1.5);
    const mt = lead(m, 2.4);

    const at = (p: [Box, Box], k: number): Box => ({
      x: lerp(p[0].x, p[1].x, k),
      y: lerp(p[0].y, p[1].y, k),
      w: lerp(p[0].w, p[1].w, k),
      h: lerp(p[0].h, p[1].h, k),
    });

    const f = at(g.frame, mf);
    const fb = f.y + f.h;
    if (L.frame) {
      L.frame.style.transform = `translate3d(${f.x}px,${f.y}px,0)`;
      L.frame.style.width = `${f.w}px`;
      L.frame.style.height = `${f.h}px`;
      L.frame.style.borderRadius = `${lerp(R_OUT + 1, R_IN, mf)}px`;
    }
    if (L.scrim) {
      L.scrim.style.opacity = String(1 - seg(m, 0, 0.55));
    }

    const cap = at(g.caption, mt);
    if (L.caption) {
      L.caption.style.transform = `translate3d(${cap.x}px,${cap.y}px,0)`;
      L.caption.style.width = `${cap.w + 1}px`;
      const c = inkCut(cap.y, cap.h, fb);
      const l = L.caption.children[0] as HTMLElement | undefined;
      const d = L.caption.children[1] as HTMLElement | undefined;
      if (l) l.style.clipPath = `inset(0 -24px ${c[0]}px -24px)`;
      if (d) d.style.clipPath = `inset(${c[1]}px -24px 0 -24px)`;
    }

    const hintP = seg(m, 0.72, 1);
    if (L.hint) {
      L.hint.style.transform = `translate3d(${g.hint.x}px,${g.hint.y + (1 - hintP) * 5}px,0)`;
      L.hint.style.opacity = String(hintP);
    }
  }, []);

  const measure = React.useCallback(() => {
    const card = cardRef.current;
    const A = ghostA.current;
    const B = ghostB.current;
    if (!card || !A || !B) return;

    const cr = card.getBoundingClientRect();
    const r = (el: Element | null): Box => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 };
      const q = el.getBoundingClientRect();
      return { x: q.left - cr.left, y: q.top - cr.top, w: q.width, h: q.height };
    };

    geo.current = {
      frame: [{ x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 }, r(B.querySelector('.amc-gframe'))],
      caption: [r(A.querySelector('.amc-cap')), r(B.querySelector('.amc-cap'))],
      hint: r(B.querySelector('.amc-ghint')),
    };
    draw();
  }, [draw]);

  const kick = React.useCallback(() => {
    const st = anim.current;
    if (st.raf) return;
    st.last = 0;

    const step = (now: number) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60;
      st.last = now;
      const tg = target.current;

      if (st.reduced) {
        st.m = tg;
        st.mv = 0;
      } else {
        const [nm, nmv] = springStep(st.m, st.mv, tg, OMEGA, dt);
        st.m = nm;
        st.mv = nmv;
      }

      const settled = Math.abs(st.m - tg) < 5e-4 && Math.abs(st.mv) < 5e-3;
      if (settled) {
        st.m = tg;
        st.mv = 0;
      }

      draw();
      st.raf = settled ? 0 : requestAnimationFrame(step);
    };

    st.raf = requestAnimationFrame(step);
  }, [draw]);

  React.useEffect(() => {
    target.current = isOpen ? 1 : 0;
    kick();
  }, [isOpen, kick]);

  React.useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => {
      anim.current.reduced = mq.matches;
    };
    onMq();
    mq.addEventListener('change', onMq);

    measure();

    const ro = new ResizeObserver(() => measure());
    if (cardRef.current) ro.observe(cardRef.current);
    for (const gh of [ghostA.current, ghostB.current]) {
      if (gh) {
        gh.querySelectorAll('.amc-cap,.amc-gframe,.amc-ghint').forEach((el) => ro.observe(el));
      }
    }

    let alive = true;
    const onFonts = () => {
      if (alive) measure();
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onFonts);
    if (document.fonts) document.fonts.addEventListener('loadingdone', onFonts);

    const st = anim.current;
    return () => {
      alive = false;
      ro.disconnect();
      if (document.fonts) document.fonts.removeEventListener('loadingdone', onFonts);
      mq.removeEventListener('change', onMq);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, [measure]);

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`Open ${photo.caption}`}
      data-open={isOpen ? 'true' : 'false'}
      onClick={() => onSelect(photo)}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHovered(false);
      }}
      onFocus={(e) => {
        let visible = false;
        try {
          visible = (e.target as Element).matches(':focus-visible');
        } catch {
          visible = true;
        }
        if (visible) setFocusOpen(true);
      }}
      onBlur={() => setFocusOpen(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(photo);
        } else if (e.key === 'Escape') {
          setFocusOpen(false);
        }
      }}
      className="amc-card"
    >
      {/* Hidden Ghost Layouts for exact spring measurement */}
      <div ref={ghostA} className="amc-ghost amc-ghost-a" aria-hidden="true">
        <div className="amc-gcap">
          <span className="amc-cap">{photo.caption}</span>
        </div>
      </div>

      <div ref={ghostB} className="amc-ghost amc-ghost-b" aria-hidden="true">
        <div className="amc-gframe" />
        <div className="amc-foot">
          <div className="amc-gcap">
            <span className="amc-cap">{photo.caption}</span>
          </div>
          <span className="amc-ghint">View ↗</span>
        </div>
      </div>

      {/* Live Morph Frame (single photo, never swapped) */}
      <div
        className="amc-frame"
        ref={(el) => {
          live.current.frame = el;
        }}
      >
        <EditorialImage src={photo.src} alt={photo.caption} className="amc-img" draggable={false} />
        <div
          className="amc-scrim"
          ref={(el) => {
            live.current.scrim = el;
          }}
        />
        <span className="amc-tag" style={{ backgroundColor: badgeColor }}>
          {photo.tag}
        </span>
      </div>

      {/* Dual-ink clipped caption */}
      <div
        className="amc-live amc-ink"
        ref={(el) => {
          live.current.caption = el;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="amc-inkl">
          <span className="amc-cap">{photo.caption}</span>
        </span>
        <span className="amc-inkd" aria-hidden="true">
          <span className="amc-cap">{photo.caption}</span>
        </span>
      </div>

      <span
        className="amc-live amc-hint"
        ref={(el) => {
          live.current.hint = el;
        }}
        style={{ opacity: 0, zIndex: 2 }}
        aria-hidden="true"
      >
        View ↗
      </span>
    </div>
  );
}
