# SNIDEL × BABYMONSTER (RUKA & ASA) - Dual-Edition Editorial Lookbook

An unofficial, non-commercial Japanese **"Street × Formal"** editorial lookbook experience inspired by **SNIDEL**, featuring two switchable campaigns starring **BABYMONSTER RUKA & ASA**: **Issue 1023 · MY SELECT** and **Issue 1201 · HOLIDAY EDITION**.

- **Live Demo:** https://snidel-asa-ruka.vercel.app
- **Official SNIDEL Campaigns:** [1023 · MY SELECT](https://snidel.com/Page/feature/2026/1023/) · [1201 · HOLIDAY EDITION](https://snidel.com/Page/feature/2026/1201/?plan=SN261201babymonster&advc=SN261201babymonster)
- **Repository:** https://github.com/s0nwchef/SNIDEL-X-ASA-RUKA-Academy-Product

---

## Demo Walkthrough

[![SNIDEL × BABYMONSTER RUKA & ASA - Dual-Edition Interactive Walkthrough](./docs/demo.webp)](https://snidel-asa-ruka.vercel.app)

> **Full HD Video:** [Download / Watch `docs/demo.mp4` (1280×720, H.264, 3.41 MB)](./docs/demo.mp4)

<details>
<summary>Tip for GitHub native inline &lt;video&gt; player</summary>

GitHub renders `./docs/demo.webp` inline automatically on the repository front page. If you also want GitHub's native HTML5 `<video>` player with scrub controls inside this README, edit `README.md` in the GitHub web UI and drag-and-drop `docs/demo.mp4` into the editor to generate a `user-attachments` asset URL.

</details>

---

## Dual-Edition Switcher (`1023` ↔ `1201`)

Switch seamlessly between both SNIDEL × BABYMONSTER features from the Navbar, **The Drop Sheet**, or **Lookbook Archive**:

| Edition | Capsule Looks | Archive Frames | Product Reveals |
| --- | --- | --- | --- |
| **1023 · MY SELECT** | 04 Silhouettes (`Napoleon & Gobelin`, `Blush Fur & Lace`, `Lace Ribbon Pinafore`, `Atelier Finale`) | 16 verified frames (`DUO / ASA / RUKA`) | 4 garment flat-lays (`public/images/snidel-1023/product/`) |
| **1201 · HOLIDAY EDITION** | 08 Silhouettes (`Crystal & Sequin Tweed`, `Fur-Collar Ivory Down`, `Botanical Tulle Gown`, `Velvet Ribbon Knit`, `Powder-Blue Cardigan`, `Ivory Flare Knit`, `Cream Faux-Fur`, `Tweed Finale`) | 16 verified frames (`DUO / ASA / RUKA`) | 8 garment flat-lays (`public/images/snidel-1201/product/`) |

---

## Design System - Japanese "Street × Formal"

| Role | Tokens | Hex |
| --- | --- | --- |
| **Warm Neutrals** | Ivory / Cream / Warm Beige | `#FAF7F2` · `#F3EDE4` · `#EAE1D5` |
| **Earth & Hairlines** | Greige / Mocha | `#D4C9BC` · `#7A6658` |
| **Formal Ink** | Charcoal / Body Slate | `#1F1B1A` · `#4A4340` |
| **Soft Pastels** | Blush / Lavender / Pale Sky / Mint | `#EBC8CF` · `#DDD4EC` · `#CBDCE8` · `#CDE0D5` |

- **Typography:** `Cormorant Garamond` (Regular & Light Italic editorial display) paired with `Plus Jakarta Sans` (UI, specs, and labels).
- **Accessibility & Layout Stability:** Zero-CLS `aspect-[3/4]` portrait containers (`EditorialImage`), native `<dialog closedby="any">` modals with Safari backdrop fallback, and full `prefers-reduced-motion` support across CSS, GSAP, and Motion.

---

## Architecture & Motion Highlights

- **Edition Switcher (`EditionSwitcher.tsx`)**: Synchronizes Hero slides, Marquee ticker, Drop Sheet grid, Lookbook Archive, and official external links across `1023 · MY SELECT` and `1201 · HOLIDAY EDITION`, refreshing GSAP `ScrollTrigger` geometry cleanly on height changes.
- **Hero Carousel (`HeroCarousel.tsx`)**: Full-viewport 4-slide GSAP horizontal wipe with subtle Ken Burns portrait settle, skewed masked text stagger (`eyebrow → SNIDEL → tagline → CTA`), keyboard/touch controls, and desktop wheel-step navigation.
- **The Drop Sheet (`DropSheet.tsx` & `DropMorphCard.tsx`)**:
  - Two-face measured-ghost layout driven by a single critically damped `requestAnimationFrame` spring (`OMEGA = 6`) with dual-ink `clip-path` splitting at the frame's bottom edge.
  - Rest state displays the full-bleed RUKA/ASA portrait; hover/focus/tap morphs into the framed card revealing flat-lay garment photography and automatically cycles every **1.5s** on **DUO** looks.
- **Lookbook Archive (`LookbookArchive.tsx` & `ArchiveMorphCard.tsx`)**: 16 verified editorial frames per edition filterable by `ALL / DUO / ASA / RUKA`, using the same critically damped spring inset hover (keeping each photograph intact) and a native `<dialog>` lightbox.
- **Atelier Craft Showcase (`CraftShowcase.tsx`)**: GSAP `ScrollTrigger` pinned horizontal 3-stage wipe on desktop (`gsap.matchMedia()` gracefully converts to a vertical stack on mobile/tablet) featuring 8-bar weave visualizers, a `360°` drape SVG gauge, and garment weight specs.
- **Type Collision CTA & Back-Cover Footer (`TypeCollisionCta.tsx` & `BackCoverFooter.tsx`)**: Scroll-triggered angled display typography, parallax editorial seal linking to `SNIDEL.com`, tilted attribution card, and horizontal-scrubbed `SNIDEL` wordmark.

---

## Tech Stack

- **Core:** React 19 + TypeScript 5.8 + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation:** GSAP 3.15 (`ScrollTrigger`, `@gsap/react`) + Motion 15 (`motion/react`)
- **Icons:** `lucide-react`

---

## Project Structure

```text
snidel-asa-ruka/
├── docs/
│   ├── demo.mp4                  # 1280×720 H.264 dual-edition walkthrough recording
│   └── demo.webp                 # Compact animated preview embedded in README
├── public/images/
│   ├── snidel-1023/              # Issue 1023 MY SELECT portraits & product flat-lays
│   └── snidel-1201/              # Issue 1201 HOLIDAY EDITION portraits & product flat-lays
├── src/
│   ├── components/
│   │   ├── ArchiveMorphCard.tsx  # Spring-morph gallery card (single image)
│   │   ├── BackCoverFooter.tsx   # Official attribution & scrubbed wordmark
│   │   ├── CraftShowcase.tsx     # GSAP pinned 3-stage atelier spec sheet
│   │   ├── DropMorphCard.tsx     # Two-face spring morph + 1.5s DUO product cycle
│   │   ├── DropSheet.tsx         # 4-column capsule look index & edit filters
│   │   ├── EditionSwitcher.tsx   # 1023 · MY SELECT <-> 1201 · HOLIDAY EDITION tabs
│   │   ├── EditorialImage.tsx    # Zero-CLS progressive image loader
│   │   ├── EditorialMediaFrame.tsx
│   │   ├── HeroCarousel.tsx      # 4-slide GSAP wipe & skewed text reveal
│   │   ├── LookbookArchive.tsx   # Filterable archive + <dialog> lightbox
│   │   ├── MarqueeStrip.tsx      # Infinite campaign highlight ticker
│   │   ├── Navbar.tsx            # Adaptive glass navbar & mobile drawer
│   │   ├── QuickViewDialog.tsx   # Material specs & official SNIDEL link modal
│   │   └── TypeCollisionCta.tsx  # Colliding display CTA -> SNIDEL.com
│   ├── data/capsule.ts           # Dual-edition looks, archive manifests & official URLs
│   ├── lib/motion.ts             # Shared GSAP + Motion presets
│   ├── App.tsx
│   ├── index.css                 # SNIDEL design tokens & keyframes
│   └── main.tsx                  # MotionConfig reducedMotion="user"
└── vite.config.ts                # Manual vendor chunk splitting
```

---

## Local Development

```bash
pnpm install
pnpm dev --host 127.0.0.1 --port 5179
```

Build and type-check:

```bash
pnpm run build
```

---

## Attribution & Non-Commercial Notice

This project is an **unofficial, non-commercial portfolio and UI/motion engineering study**. No products are sold, no prices are listed, and no user data is collected on this site. All campaign photography, garment designs, and trademarks belong strictly to **SNIDEL (MASH Style Lab Co., Ltd.)** and **BABYMONSTER (YG Entertainment)**.

- Official brand store: https://snidel.com/
- Official *1023 · MY SELECT* feature: https://snidel.com/Page/feature/2026/1023/
- Official *1201 · HOLIDAY EDITION* feature: https://snidel.com/Page/feature/2026/1201/?plan=SN261201babymonster&advc=SN261201babymonster
