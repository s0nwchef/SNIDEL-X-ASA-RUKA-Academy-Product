# Runway Carousel Integration Spec - SNIDEL × ASA & RUKA Landing Page

> **Mục tiêu:** Tích hợp **Runway Interactive Carousel** từ `Test UI collection` vào landing page `snidel-asa-ruka/` để nâng cấp editorial showcase với interactive product pins và bundle CTA.
>
> **Ngày tạo:** 2026-12-17  
> **Tech Stack:** React 19 + Vite 6 + Tailwind CSS v4 + Vanilla JS Web Component  
> **Effort estimate:** 1-2 ngày làm việc

---

## 1. Overview

### 1.1 Hiện trạng
Landing page `snidel-asa-ruka/` hiện có:
- **Hero Carousel**: 4-slide GSAP horizontal wipe
- **Drop Sheet**: 4-8 static looks với hover morph cards
- **Lookbook Archive**: 16 frames filterable gallery
- **Craft Showcase**: GSAP pinned horizontal scroll

### 1.2 Thay đổi đề xuất
Thêm **Runway Showcase section** giữa Hero và Drop Sheet:
- Interactive 3D carousel với 6 looks
- Product pins trên model images
- Size picker modal
- "Complete the Look" bundle CTA với discount
- Link sang Store App (`http://localhost:8081`)

### 1.3 Tech Stack Compatibility
```
✅ Vite 6 (landing) ↔ Vite 8 (runway)     - Compatible
✅ Tailwind v4 (both)                      - Same version
✅ Vanilla JS Web Component                - Works in React
⚠️ React 19 wrapper needed                 - Custom element registration
```

---

## 2. File Structure

```
snidel-asa-ruka/
├── src/
│   ├── components/
│   │   ├── RunwayShowcase.tsx         # 🆕 React wrapper
│   │   └── ...existing components
│   ├── data/
│   │   ├── runway-catalog.ts          # 🆕 SNIDEL looks data
│   │   └── capsule.ts                 # Existing
│   ├── runway/                        # 🆕 Vanilla JS from Test UI
│   │   ├── bag.js
│   │   ├── catalog.js
│   │   ├── runway-math.js
│   │   ├── runway-section.js
│   │   ├── main.js
│   │   └── styles.css
│   ├── styles/
│   │   └── runway-snidel-theme.css    # 🆕 SNIDEL overrides
│   └── App.tsx                        # Modified
└── public/images/
    ├── snidel-1023/
    │   ├── looks/                     # 🆕 Full-body model shots
    │   └── product/                   # Existing flat-lays
    └── snidel-1201/
        ├── looks/                     # 🆕 Full-body model shots
        └── product/                   # Existing flat-lays
```

---

## 3. Implementation Steps

### Step 1: Copy Runway Core Files (10 mins)

```bash
# Từ PowerShell tại D:\Study\Project
mkdir snidel-asa-ruka\src\runway

# Copy JavaScript modules
cp "Test UI collection\src\bag.js" snidel-asa-ruka\src\runway\
cp "Test UI collection\src\catalog.js" snidel-asa-ruka\src\runway\
cp "Test UI collection\src\runway-math.js" snidel-asa-ruka\src\runway\
cp "Test UI collection\src\runway-section.js" snidel-asa-ruka\src\runway\
cp "Test UI collection\src\main.js" snidel-asa-ruka\src\runway\

# Copy base styles
cp "Test UI collection\src\styles.css" snidel-asa-ruka\src\runway\
cp "Test UI collection\src\inter-font.css" snidel-asa-ruka\src\runway\
```

### Step 2: Create SNIDEL Data Mapping (1-2 hours)

**File:** `src/data/runway-catalog.ts`

```typescript
import type { EditionCode } from './capsule';

export interface RunwayProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  sizes: string[];
  variants: Array<{
    id: number;
    a: boolean; // available
    o: string[]; // options [size]
  }>;
  url: string;
}

export interface RunwayLook {
  name: string;
  description: string;
  image: string;
  products: string[]; // product IDs
}

export interface RunwayCatalog {
  source: string;
  looks: RunwayLook[];
  products: Record<string, RunwayProduct>;
}

// Map từ existing capsule data
export function buildRunwayCatalog(edition: EditionCode): RunwayCatalog {
  const looks: RunwayLook[] = edition === '1023' ? [
    {
      name: 'Napoleon & Gobelin',
      description: 'Structured tweed blazer layered over soft mocha knit.',
      image: '/images/snidel-1023/looks/look-1-napoleon.jpg',
      products: ['napoleon-jacket-blk', 'gobelin-knit-mch', 'tweed-skirt-blk']
    },
    {
      name: 'Blush Fur & Lace',
      description: 'Soft pink shearling paired with delicate lace slip.',
      image: '/images/snidel-1023/looks/look-2-blush-fur.jpg',
      products: ['shaggy-cardigan-blsh', 'lace-slip-ivry', 'fur-coat-blsh']
    },
    {
      name: 'Lace Ribbon Pinafore',
      description: 'Sheer ivory chiffon bow with pleated pinafore.',
      image: '/images/snidel-1023/looks/look-3-pinafore.jpg',
      products: ['ribbon-blouse-ivry', 'pinafore-blk', 'cardigan-set-ivry']
    },
    {
      name: 'Atelier Finale',
      description: 'Tailored trench cinched at waist with statement coat.',
      image: '/images/snidel-1023/looks/look-4-atelier.jpg',
      products: ['trench-coat-tpe', 'puffer-ivry', 'boucle-knit-sky']
    }
  ] : [
    {
      name: 'Crystal & Sequin Tweed',
      description: 'Embellished tweed with crystal straps and sequin details.',
      image: '/images/snidel-1201/looks/look-1-crystal.jpg',
      products: ['crystal-jumpsuit-blk', 'sequin-jacket-ivry', 'tweed-mini-blk']
    },
    // ... 7 more looks for 1201
  ];

  const products: Record<string, RunwayProduct> = {
    'napoleon-jacket-blk': {
      id: 'napoleon-jacket-blk',
      name: 'Napoleon Jacket - Black',
      category: 'Jackets',
      price: 3490000, // VND
      image: '/images/snidel-1023/product/napoleon-jacket.jpg',
      sizes: ['S', 'M', 'L'],
      variants: [
        { id: 1001, a: true, o: ['S'] },
        { id: 1002, a: true, o: ['M'] },
        { id: 1003, a: false, o: ['L'] } // Sold out
      ],
      url: 'http://localhost:8081/product/napoleon-jacket-blk'
    },
    // ... map all products
  };

  return {
    source: `https://snidel-asa-ruka.vercel.app/${edition}`,
    looks,
    products
  };
}
```

### Step 3: Create React Wrapper Component (30-60 mins)

**File:** `src/components/RunwayShowcase.tsx`

```tsx
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { EditionCode } from '../data/capsule';
import { buildRunwayCatalog } from '../data/runway-catalog';

// Import runway scripts (they register the web component)
import '../runway/main.js';
import '../runway/styles.css';
import '../styles/runway-snidel-theme.css';

interface RunwayShowcaseProps {
  edition: EditionCode;
}

export function RunwayShowcase({ edition }: RunwayShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [catalog, setCatalog] = useState(() => buildRunwayCatalog(edition));

  // Rebuild catalog when edition changes
  useEffect(() => {
    setCatalog(buildRunwayCatalog(edition));
  }, [edition]);

  // Inject catalog data into runway-section element
  useEffect(() => {
    const section = containerRef.current?.querySelector('runway-section');
    if (section && (section as any).setCatalog) {
      (section as any).setCatalog(catalog);
    }
  }, [catalog]);

  return (
    <motion.section
      ref={containerRef}
      className="runway-showcase-wrapper"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <header className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-mocha/60 mb-3">
            {edition === '1023' ? 'Issue 1023 · MY SELECT' : 'Issue 1201 · HOLIDAY EDITION'}
          </p>
          <h2 className="font-display text-5xl lg:text-6xl text-charcoal mb-4">
            Try the Look.
          </h2>
          <p className="text-slate text-lg max-w-2xl mx-auto">
            {edition === '1023' 
              ? 'Four signature looks, styled head to toe. Tap a pin to explore each piece.'
              : 'Eight holiday looks, styled head to toe. Tap a pin to explore each piece.'}
          </p>
        </header>

        {/* Runway Web Component - will be replaced with actual HTML from runway-section.js */}
        <runway-section
          data-feel="balanced"
          data-blur="true"
          data-style="ring"
          data-mstyle="classic"
          data-autoplay="true"
          data-speed="5000"
          data-after-add="stay"
          data-msg-choose="Chọn size cho: [items]"
          data-msg-error="Không thể thêm vào giỏ. Vui lòng thử lại."
          data-msg-soldout="Hết hàng"
          style={{
            '--rw-c-stage': '#FAF7F2',
            '--rw-c-panel': '#F3EDE4',
            '--rw-c-text': '#1F1B1A',
            '--rw-c-muted': '#4A4340',
            '--rw-c-accent': '#7A6658',
            '--rw-c-on-accent': '#FAF7F2',
            '--rw-c-line': '#D4C9BC',
            '--rw-hf': 'var(--font-heading--family, "Cormorant Garamond", serif)',
          } as React.CSSProperties}
        >
          {/* Inject look data - dynamically generated */}
        </runway-section>
      </div>
    </motion.section>
  );
}
```

### Step 4: Customize Styling (1-2 hours)

**File:** `src/styles/runway-snidel-theme.css`

```css
/* SNIDEL Design Token Overrides for Runway Component */

runway-section {
  /* Color Palette */
  --rw-c-stage: #FAF7F2;      /* Ivory background */
  --rw-c-panel: #F3EDE4;      /* Cream sidebar */
  --rw-c-text: #1F1B1A;       /* Charcoal text */
  --rw-c-muted: #4A4340;      /* Slate secondary text */
  --rw-c-accent: #7A6658;     /* Mocha accent */
  --rw-c-on-accent: #FAF7F2;  /* Ivory on accent */
  --rw-c-line: #D4C9BC;       /* Greige borders */
  --rw-card: #EAE1D5;         /* Warm Beige cards */

  /* Typography */
  --rw-hf: 'Cormorant Garamond', serif;
  --rw-hw: 400;               /* Regular weight */
  --rw-h-d: 48px;             /* Desktop heading */
  --rw-h-m: 28px;             /* Mobile heading */
  
  /* Replace Inter with Plus Jakarta Sans for UI */
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
}

/* Button Styling - Match SNIDEL CTA style */
runway-section .rw__add,
runway-section .rw__cta {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

runway-section .rw__cta {
  background: #1F1B1A;
  color: #FAF7F2;
  border-radius: 2px;
  padding: 1rem 2rem;
  font-size: 0.9375rem;
}

runway-section .rw__cta:hover {
  background: #7A6658;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(31, 27, 26, 0.15);
}

/* Product Cards - Editorial style */
runway-section .rw__item {
  border-radius: 2px;
  overflow: hidden;
}

runway-section .rw__name {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 400;
  font-size: 1.125rem;
  color: #1F1B1A;
}

runway-section .rw__type {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #7A6658;
}

/* Price Display - VND formatting */
runway-section .rw__price {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 500;
  color: #4A4340;
}

/* Modal Backdrop - match existing dialogs */
runway-section dialog::backdrop {
  background: rgba(31, 27, 26, 0.6);
  backdrop-filter: blur(4px);
}

/* Mobile Adjustments */
@media (max-width: 749px) {
  runway-section {
    --rw-h-m: 24px;
    --rw-panel-pad-d: 20px;
  }

  runway-section .rw__cta {
    padding: 0.875rem 1.5rem;
    font-size: 0.875rem;
  }
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  runway-section * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Step 5: Integrate into App.tsx (15 mins)

**File:** `src/App.tsx`

```tsx
import { RunwayShowcase } from './components/RunwayShowcase';

function App() {
  const [edition, setEdition] = useState<EditionCode>('1023');

  return (
    <div className="app">
      <Navbar edition={edition} onEditionChange={setEdition} />
      
      <HeroCarousel edition={edition} />
      
      {/* 🆕 New Runway Section */}
      <RunwayShowcase edition={edition} />
      
      <DropSheet edition={edition} />
      
      <LookbookArchive edition={edition} />
      
      <CraftShowcase />
      
      <BackCoverFooter />
    </div>
  );
}
```

### Step 6: Modify catalog.js for SNIDEL data (30 mins)

**File:** `src/runway/catalog.js`

```javascript
// Replace hardcoded nike shop with dynamic SNIDEL data
export const SHOP_HOST = 'localhost:8081'; // Store app URL
export const ASSET_BASE = '/images/'; // Relative to public/

// This will be overridden by RunwayShowcase.tsx setCatalog()
export let NATIVE_CATALOG = {
  source: 'https://snidel-asa-ruka.vercel.app',
  looks: [],
  products: {}
};

// Add method to update catalog dynamically
export function updateCatalog(newCatalog) {
  NATIVE_CATALOG = newCatalog;
}
```

### Step 7: Price Formatting for VND (15 mins)

**File:** `src/runway/bag.js`

```javascript
// Replace USD formatter with VND
const moneyFmt = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
});

export function formatMoneyVND(amount) {
  return moneyFmt.format(amount);
}
```

---

## 4. Data Requirements

### 4.1 New Image Assets Needed

**Full-body model shots** cho mỗi look (cần chụp hoặc tạo):

```
public/images/snidel-1023/looks/
├── look-1-napoleon.jpg          # 1080×1920px portrait
├── look-2-blush-fur.jpg
├── look-3-pinafore.jpg
└── look-4-atelier.jpg

public/images/snidel-1201/looks/
├── look-1-crystal.jpg           # 1080×1920px portrait
├── look-2-fur-collar.jpg
├── look-3-botanical-gown.jpg
├── look-4-velvet-ribbon.jpg
├── look-5-powder-cardigan.jpg
├── look-6-ivory-flare.jpg
├── look-7-cream-fur.jpg
└── look-8-tweed-finale.jpg
```

**Nếu không có ảnh full-body:**
- Option 1: Dùng existing archive frames (`/images/snidel-1023/archive/`)
- Option 2: Tạo composite từ product flat-lays + background
- Option 3: Dùng AI generate (Midjourney/Stable Diffusion)

### 4.2 Product Mapping

Map sản phẩm từ `capsule.ts` sang runway format với:
- **Price in VND** (backend API prices)
- **Stock availability** (`a: true/false`)
- **Link to Store App** (`http://localhost:8081/product/{slug}`)

---

## 5. Testing Checklist

### 5.1 Functional Tests
- [ ] Carousel navigation (prev/next buttons, keyboard arrows)
- [ ] Autoplay toggle works
- [ ] Product pins clickable, show correct info
- [ ] Size picker modal opens/closes
- [ ] "Add to bag" creates cart entry (localStorage)
- [ ] "Complete the Look" bundle CTA works
- [ ] Edition switcher updates looks dynamically
- [ ] Links to Store App open correctly

### 5.2 Visual Tests
- [ ] SNIDEL colors applied correctly
- [ ] Typography matches landing (Cormorant + Plus Jakarta Sans)
- [ ] Mobile responsive (classic layout < 750px)
- [ ] Desktop ring layout (> 750px)
- [ ] No layout shift on load
- [ ] Images load progressively

### 5.3 Performance Tests
- [ ] First Contentful Paint < 1.5s
- [ ] No jank (maintain 60fps)
- [ ] Images lazy-load correctly
- [ ] Reduced motion respects user preference

### 5.4 Cross-browser Tests
- [ ] Chrome/Edge (Chromium)
- [ ] Safari (macOS/iOS)
- [ ] Firefox
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

---

## 6. Deployment Notes

### 6.1 Build Configuration

**File:** `vite.config.ts`

```typescript
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'runway': [
            './src/runway/bag.js',
            './src/runway/catalog.js',
            './src/runway/runway-math.js',
            './src/runway/runway-section.js'
          ]
        }
      }
    }
  }
});
```

### 6.2 Vercel Deployment

```bash
pnpm build
# Check dist/ size - runway adds ~150KB gzipped
pnpm preview
# Test production build locally before deploy
```

Expected bundle impact:
- **Before:** ~180KB (current landing)
- **After:** ~330KB (with runway)
- **Acceptable:** Yes, still under 400KB budget

---

## 7. Future Enhancements

### Phase 2 (Post-launch)
- [ ] Real shopping cart sync with Store App
- [ ] Dynamic pricing from backend API
- [ ] Stock status real-time updates
- [ ] Analytics tracking (GA4 events)
- [ ] Social share buttons per look
- [ ] Save/favorite looks feature

### Phase 3 (Advanced)
- [ ] AR try-on integration
- [ ] User-generated looks gallery
- [ ] Outfit recommendation engine
- [ ] Size recommendation AI

---

## 8. Known Limitations

1. **Web Component in React:**
   - Type safety limited (no TypeScript definitions)
   - React DevTools can't inspect internal state
   - Needs manual cleanup in useEffect

2. **Physics Animation:**
   - Heavy on mobile devices (may lag on old phones)
   - Battery drain if autoplay always on
   - Consider adding battery-saver mode

3. **Image Assets:**
   - Requires high-quality full-body shots
   - Large file sizes (~500KB per look image)
   - Needs CDN for production (Vercel handles this)

4. **Store App Dependency:**
   - Links break if Store App URL changes
   - Need environment variable for production URL
   - Consider adding fallback for maintenance mode

---

## 9. References

### Documentation
- [Web Components in React](https://react.dev/reference/react-dom/components#custom-html-elements)
- [SNIDEL Design System](../index.css)
- [Runway Original Source](../../Test%20UI%20collection/)

### Assets
- [Current Landing Demo](https://snidel-asa-ruka.vercel.app)
- [Store App Local](http://localhost:8081)
- [Capsule Data](../src/data/capsule.ts)

### Support
- Tech lead: Check implementation with existing `HeroCarousel.tsx` patterns
- Design QA: Validate against SNIDEL brand guidelines
- Backend sync: Coordinate product IDs with Store App API

---

## 10. Success Metrics

### Launch Goals (Week 1)
- [ ] Zero console errors
- [ ] < 3s load time (3G network)
- [ ] 80+ Lighthouse score
- [ ] Mobile usability pass (Chrome DevTools)

### Engagement Goals (Month 1)
- [ ] > 60% users interact with carousel
- [ ] > 40% click on product pins
- [ ] > 20% CTR to Store App
- [ ] < 5% bounce rate on runway section

---

**End of Specification**

Prepared by: AI Assistant  
Date: 2026-12-17  
Version: 1.0
