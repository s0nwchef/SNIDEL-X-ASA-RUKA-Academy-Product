export const SNIDEL_LINKS = {
  officialHome: 'https://snidel.com/',
  mySelectFeature: 'https://snidel.com/Page/feature/2026/1023/',
  usagiOnline: 'https://usagi-online.com/brand/snidel/',
  instagram: 'https://www.instagram.com/snidel_official/',
  tiktok: 'https://www.tiktok.com/@snidel_official',
} as const;

export type AccentKey = 'blush' | 'mocha' | 'lavender' | 'sky';
export type EditFilter = 'ALL' | 'ASA EDIT' | 'RUKA EDIT' | 'DUO EDIT';

export interface PhotoBrief {
  fileName: string;
  aspectRatio: string;
  subject: string;
  outfit: string;
  lightingAndBackdrop: string;
  framingNote: string;
}

export interface CapsuleLook {
  id: string;
  index: string;
  railCode: string;
  editLabel: 'ASA EDIT' | 'RUKA EDIT' | 'DUO EDIT';
  badge: string;
  titleLine1: string;
  titleLine2: string;
  taglineLine1: string;
  taglineLine2: string;
  eyebrow: string;
  accentKey: AccentKey;
  accentHex: string;
  accentInkHex: string;
  heroBgHex: string;
  heroInkClass: 'dark' | 'light';
  seasonTag: string;
  officialUrl: string;
  image: string;
  stripImage: string;
  productImages: { src: string; label: string }[];
  objectPosition: string;
  stripObjectPosition: string;
  imageAlt: string;
  photoBrief: PhotoBrief;
  specs: { label: string; value: string }[];
  description: string;
  stylingNote: string;
}

export interface CraftStage {
  id: string;
  index: string;
  total: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  tag: string;
  accentHex: string;
  surfaceTintHex: string;
  stageBgHex: string;
  visualType: 'weave' | 'gauge' | 'weights';
  gaugeValue?: string;
  gaugeUnit?: string;
  weights?: { label: string; value: string; highlight?: boolean }[];
}

export interface LookbookPhoto {
  id: string;
  src: string;
  caption: string;
  tag: 'DUO' | 'ASA' | 'RUKA';
}

export const CAPSULE_LOOKS: CapsuleLook[] = [
  {
    id: 'napoleon-gobelin',
    index: '01',
    railCode: 'SNIDEL × BM · LOOK 01 · MY SELECT',
    editLabel: 'DUO EDIT',
    badge: 'Hero',
    titleLine1: 'Napoleon &',
    titleLine2: 'Gobelin Duo',
    taglineLine1: 'Street Meets',
    taglineLine2: 'Formal',
    eyebrow: 'My Select — Starring BABYMONSTER RUKA & ASA',
    accentKey: 'blush',
    accentHex: '#EBC8CF',
    accentInkHex: '#9E5A69',
    heroBgHex: '#F6F1EA',
    heroInkClass: 'dark',
    seasonTag: 'AW26',
    officialUrl: SNIDEL_LINKS.mySelectFeature,
    image: '/images/snidel-1023/pc-rail-01.webp',
    stripImage: '/images/snidel-1023/pc-rail-02.webp',
    productImages: [
      { src: '/images/snidel-1023/product/stack-b-01.webp_641e6565.png', label: 'Napoleon Jacket' },
      { src: '/images/snidel-1023/product/stack-c-02.webp_a9cef670.png', label: 'Gobelin Dress' },
    ],
    objectPosition: '50% 18%',
    stripObjectPosition: '50% 16%',
    imageAlt: 'RUKA in Gobelin floral tapestry dress and ASA in gold-button Napoleon jacket with matching vanity bag',
    photoBrief: {
      fileName: 'public/images/snidel-1023/pc-rail-01.webp',
      aspectRatio: '3:4 Editorial Portrait',
      subject: 'RUKA & ASA — Iconic Duo Seated Portrait',
      outfit: 'Gold-button black Napoleon cropped jacket, white ruffle cuffs, Gobelin floral jacquard mini dress & vanity bag',
      lightingAndBackdrop: 'Clean Parisian white wainscoting studio with crisp editorial contrast',
      framingNote: 'Anchored right for balanced poster typography on obsidian canvas',
    },
    specs: [
      { label: 'FABRIC', value: 'Wool Blend + Floral Gobelin Jacquard' },
      { label: 'FIT', value: 'Cropped Napoleon + A-Line Mini' },
      { label: 'DETAIL', value: 'Gold Crest Buttons & Matching Vanity Bag' },
    ],
    description:
      'Signature SNIDEL Street × Formal pairing: ASA in a structured gold-button Napoleon jacket layered over ruffled ivory poplin, paired with RUKA in vintage floral Gobelin tapestry.',
    stylingNote: 'Finish with lace-trimmed knee socks, sleek tall leather boots, and the matching Gobelin chain vanity bag.',
  },
  {
    id: 'asa-blush-fur',
    index: '02',
    railCode: 'SNIDEL × BM · LOOK 02 · ASA EDIT',
    editLabel: 'ASA EDIT',
    badge: 'Hot',
    titleLine1: 'Blush Fur &',
    titleLine2: 'Lace Mini',
    taglineLine1: 'Soft Edge',
    taglineLine2: 'Sharp Silhouette',
    eyebrow: 'My Select — Starring ASA · Tokyo Edit',
    accentKey: 'blush',
    accentHex: '#EBC8CF',
    accentInkHex: '#9E5A69',
    heroBgHex: '#F7ECEE',
    heroInkClass: 'dark',
    seasonTag: 'AW26',
    officialUrl: SNIDEL_LINKS.mySelectFeature,
    image: '/images/snidel-1023/pc-rail-04.webp',
    stripImage: '/images/snidel-1023/meets-05.webp',
    productImages: [
      { src: '/images/snidel-1023/product/meets-05.webp_d32b3070.png', label: 'Blush Fur & Lace Set' },
    ],
    objectPosition: '50% 14%',
    stripObjectPosition: '50% 15%',
    imageAlt: 'ASA wearing SNIDEL blush faux-fur coat with S brooch over charcoal lace-trimmed mini dress and tall boots',
    photoBrief: {
      fileName: 'public/images/snidel-1023/pc-rail-04.webp',
      aspectRatio: '3:4 Editorial Portrait',
      subject: 'ASA — Full-Length Studio Portrait',
      outfit: 'Plush blush-pink faux-fur coat with crystal S brooch, charcoal square-neck lace-trim mini dress, platform boots',
      lightingAndBackdrop: 'Warm rose-tinted studio daylight casting soft editorial shadows',
      framingNote: 'Top-weighted crop preserving ASA portrait and sculptural coat silhouette',
    },
    specs: [
      { label: 'FABRIC', value: 'Plush Curl Faux-Fur + Stretch Wool Mini' },
      { label: 'FIT', value: 'Relaxed Coat + Contoured Mini' },
      { label: 'DETAIL', value: 'Crystal S-Monogram Brooch & Lace Neckline' },
    ],
    description:
      'Tactile contrast perfected by ASA: an oversized blush-pink faux-fur outer with crystal SNIDEL monogram brooch draped effortlessly over a sharp charcoal mini dress with delicate white lace trim.',
    stylingNote: 'Balance the plush pastel outerwear with structured black platform knee-high boots and a neutral chain bag.',
  },
  {
    id: 'ruka-ribbon-pinafore',
    index: '03',
    railCode: 'SNIDEL × BM · LOOK 03 · RUKA EDIT',
    editLabel: 'RUKA EDIT',
    badge: 'Iconic',
    titleLine1: 'Lace Ribbon &',
    titleLine2: 'Noir Pinafore',
    taglineLine1: 'Romantic',
    taglineLine2: 'With Attitude',
    eyebrow: 'My Select — Starring RUKA · Tokyo Edit',
    accentKey: 'lavender',
    accentHex: '#DDD4EC',
    accentInkHex: '#685785',
    heroBgHex: '#F2EEF8',
    heroInkClass: 'dark',
    seasonTag: 'AW26',
    officialUrl: SNIDEL_LINKS.mySelectFeature,
    image: '/images/snidel-1023/pc-rail-03.webp',
    stripImage: '/images/snidel-1023/meets-02.webp',
    productImages: [
      { src: '/images/snidel-1023/product/meets-02.webp_f2caf24c.png', label: 'Lace Bow Pinafore' },
    ],
    objectPosition: '50% 15%',
    stripObjectPosition: '50% 15%',
    imageAlt: 'RUKA seated in SNIDEL black flared pinafore dress layered with sheer white lace bow-tie blouse and tall boots',
    photoBrief: {
      fileName: 'public/images/snidel-1023/pc-rail-03.webp',
      aspectRatio: '3:4 Editorial Portrait',
      subject: 'RUKA — Editorial Armchair Portrait',
      outfit: 'Voluminous sheer white lace bow-tie blouse under double-button black flared pinafore mini dress & tall black boots',
      lightingAndBackdrop: 'Rosy warm directional studio key light with dramatic chair shadow',
      framingNote: 'Showcases cascading lace bow centerpiece and bold leather boot silhouette',
    },
    specs: [
      { label: 'FABRIC', value: 'Sheer Embroidered Lace + Structured Twill' },
      { label: 'FIT', value: 'Cinched Waist Flared Pinafore' },
      { label: 'DETAIL', value: 'Oversized Cascading Lace Neck Ribbon' },
    ],
    description:
      'RUKA channels dark-romantic Tokyo elegance in a crisp flared black pinafore layered over an ethereal balloon-sleeve blouse anchored by a sweeping sheer lace neck bow.',
    stylingNote: 'Style with glossy heeled boots and minimalist silver hair clips for an editorial finish.',
  },
  {
    id: 'my-select-finale',
    index: '04',
    railCode: 'SNIDEL × BM · LOOK 04 · FINALE',
    editLabel: 'DUO EDIT',
    badge: 'Limited',
    titleLine1: 'My Select',
    titleLine2: 'Atelier Finale',
    taglineLine1: 'Built For',
    taglineLine2: 'The Spotlight',
    eyebrow: 'My Select — Starring BABYMONSTER RUKA & ASA',
    accentKey: 'sky',
    accentHex: '#CBDCE8',
    accentInkHex: '#4B687D',
    heroBgHex: '#EDF3F7',
    heroInkClass: 'dark',
    seasonTag: 'AW26',
    officialUrl: SNIDEL_LINKS.mySelectFeature,
    image: '/images/snidel-1023/pc-rail-07.webp',
    stripImage: '/images/snidel-1023/outro-01.webp',
    productImages: [
      { src: '/images/snidel-1023/product/stack-c-02.webp_a9cef670.png', label: 'Gobelin Dress' },
      { src: '/images/snidel-1023/product/stack-b-01.webp_641e6565.png', label: 'Napoleon Jacket' },
    ],
    objectPosition: '50% 16%',
    stripObjectPosition: '50% 15%',
    imageAlt: 'ASA and RUKA smiling together in SNIDEL My Select coordinated Napoleon jacket and Gobelin floral dress',
    photoBrief: {
      fileName: 'public/images/snidel-1023/pc-rail-07.webp',
      aspectRatio: '3:4 Editorial Portrait',
      subject: 'ASA & RUKA — Candid Duo Spotlight',
      outfit: 'Full coordinated My Select capsule pairing tailored wool, ruffle cuffs, floral tapestry and tall leather boots',
      lightingAndBackdrop: 'Soft high-key atelier backdrop with clean specular highlights',
      framingNote: 'Captures effortless duo chemistry across right editorial panel',
    },
    specs: [
      { label: 'FABRIC', value: 'Curated Capsule Full-Look Bundle' },
      { label: 'FIT', value: 'Coordinated Duo Silhouette' },
      { label: 'ORIGIN', value: 'SNIDEL Japan 2026 Limited Release' },
    ],
    description:
      'The complete MY SELECT capsule experience curated with BABYMONSTER’s RUKA & ASA—merging heritage jacquard textiles, crisp military tailoring, and playful Tokyo femininity.',
    stylingNote: 'Mix and match separates across both edits to shift effortlessly from daytime café runs to evening spotlights.',
  },
];

export const LOOKBOOK_ARCHIVE: LookbookPhoto[] = [
  // DUO (4 verified frames featuring both RUKA & ASA)
  { id: 'mv', src: '/images/snidel-1023/mv.webp', caption: 'Main Visual — RUKA & ASA', tag: 'DUO' },
  { id: 'stack-a-02', src: '/images/snidel-1023/stack-a-02.webp', caption: 'Duo Back-to-Back — Napoleon & Gobelin', tag: 'DUO' },
  { id: 'stack-a-01', src: '/images/snidel-1023/stack-a-01.webp', caption: 'Duo Close-Up — ASA & RUKA', tag: 'DUO' },
  { id: 'outro-01', src: '/images/snidel-1023/outro-01.webp', caption: 'My Select Closing Frame — ASA & RUKA', tag: 'DUO' },

  // ASA (6 verified frames — short black bob)
  { id: 'meets-05', src: '/images/snidel-1023/meets-05.webp', caption: 'ASA — Blush Faux-Fur & Lace Mini', tag: 'ASA' },
  { id: 'meets-04', src: '/images/snidel-1023/meets-04.webp', caption: 'ASA — Crystal S-Brooch Fur Close-Up', tag: 'ASA' },
  { id: 'stack-b-01', src: '/images/snidel-1023/stack-b-01.webp', caption: 'ASA — Napoleon Jacket & Gobelin Bag', tag: 'ASA' },
  { id: 'style-02', src: '/images/snidel-1023/style-02.webp', caption: 'ASA — SNIDEL Hair Clip & Bow Knit', tag: 'ASA' },
  { id: 'slide-e-01', src: '/images/snidel-1023/slide-e-01.jpg', caption: 'ASA — Houndstooth Bow Cape & Vanity Bag', tag: 'ASA' },
  { id: 'slide-c-01', src: '/images/snidel-1023/slide-c-01.webp', caption: 'ASA — Sheer Dotted Ruffle Gown', tag: 'ASA' },

  // RUKA (6 verified frames — long blonde hair)
  { id: 'meets-01', src: '/images/snidel-1023/meets-01.webp', caption: 'RUKA — Lace Ribbon & Noir Pinafore', tag: 'RUKA' },
  { id: 'meets-03', src: '/images/snidel-1023/meets-03.webp', caption: 'RUKA — Sheer Lace Bow Close-Up', tag: 'RUKA' },
  { id: 'stack-c-01', src: '/images/snidel-1023/stack-c-01.webp', caption: 'RUKA — Gobelin Floral Tapestry Edit', tag: 'RUKA' },
  { id: 'charms-01', src: '/images/snidel-1023/charms-01.webp', caption: 'RUKA — Shaggy Blush Fur & Floral Slip', tag: 'RUKA' },
  { id: 'style-01', src: '/images/snidel-1023/style-01.webp', caption: 'RUKA — Fuzzy Knit & SNIDEL Tote', tag: 'RUKA' },
  { id: 'slide-d-01', src: '/images/snidel-1023/slide-d-01.webp', caption: 'RUKA — Belted Taupe Wool Trench', tag: 'RUKA' },
];

export const MARQUEE_ITEMS: { text: string; color: string }[] = [
  { text: 'MY SELECT STARRING RUKA & ASA', color: '#C88D99' },
  { text: 'STREET MEETS FORMAL', color: '#7A6658' },
  { text: 'SNIDEL × BABYMONSTER 26', color: '#8E7EB0' },
  { text: 'TOKYO ATELIER CAPSULE', color: '#6B8FA6' },
];

export const CRAFT_STAGES: CraftStage[] = [
  {
    id: 'gobelin-jacquard',
    index: '01',
    total: '/03',
    titleLine1: 'Gobelin',
    titleLine2: 'Jacquard Weave',
    description:
      'Multi-threaded vintage botanical jacquard woven with dense tapestry depth—paired against crisp black wool tailoring and gold crest buttons.',
    tag: '8-Thread Botanical Tapestry',
    accentHex: '#B57483',
    surfaceTintHex: '#EBC8CF',
    stageBgHex: '#FAF7F2',
    visualType: 'weave',
  },
  {
    id: 'street-formal',
    index: '02',
    total: '/03',
    titleLine1: 'Street ×',
    titleLine2: 'Formal Cut',
    description:
      'Architectural Napoleon shoulders meet flared mini silhouettes and cascading sheer lace bows. Pattern-graded in Tokyo for stage-ready movement.',
    tag: '360° Tailored Drape',
    accentHex: '#436855',
    surfaceTintHex: '#CDE0D5',
    stageBgHex: '#F4EFE8',
    visualType: 'gauge',
    gaugeValue: '360',
    gaugeUnit: 'DEGREE DRAPE',
  },
  {
    id: 'feather-lace',
    index: '03',
    total: '/03',
    titleLine1: 'Sheer Lace &',
    titleLine2: 'Plush Faux-Fur',
    description:
      'Cloud-soft curl faux-fur coats, satin lace trims, and beaded chiffon cuffs calibrated for dramatic contrast without bulk.',
    tag: '290g · Sheer Lace & Fur',
    accentHex: '#685785',
    surfaceTintHex: '#DDD4EC',
    stageBgHex: '#F4F0F7',
    visualType: 'weights',
    weights: [
      { label: 'Lace Ribbon Blouse', value: '240g', highlight: true },
      { label: 'Gobelin Floral Dress', value: '390g' },
      { label: 'Napoleon Wool Jacket', value: '540g' },
      { label: 'Blush Faux-Fur Coat', value: '820g' },
    ],
  },
];

export const CRAFT_TICKER_ITEMS = [
  'GOBELIN FLORAL JACQUARD',
  'NAPOLEON GOLD BUTTONS',
  'SHEER LACE RIBBON',
  'BLUSH FAUX-FUR COAT',
  'MY SELECT · RUKA & ASA',
];

export const FOOTER_COLUMNS: {
  heading: string;
  accent: string;
  links: { label: string; href: string; external?: boolean }[];
}[] = [
  {
    heading: 'Looks',
    accent: '#9E5A69',
    links: [
      { label: 'Napoleon & Gobelin', href: '#collections' },
      { label: 'Blush Fur & Lace', href: '#collections' },
      { label: 'Lace Ribbon Pinafore', href: '#collections' },
      { label: 'My Select Finale', href: '#collections' },
    ],
  },
  {
    heading: 'Edits',
    accent: '#7A6658',
    links: [
      { label: 'Asa Edit', href: '#collections' },
      { label: 'Ruka Edit', href: '#collections' },
      { label: 'Lookbook Archive', href: '#archive' },
      { label: 'Atelier Spec', href: '#craft' },
    ],
  },
  {
    heading: 'Official',
    accent: '#685785',
    links: [
      { label: 'SNIDEL Official', href: SNIDEL_LINKS.officialHome, external: true },
      { label: 'MY SELECT Feature', href: SNIDEL_LINKS.mySelectFeature, external: true },
      { label: 'USAGI ONLINE', href: SNIDEL_LINKS.usagiOnline, external: true },
    ],
  },
  {
    heading: 'Credits',
    accent: '#4B687D',
    links: [
      { label: 'Hero Lookbook', href: '#hero' },
      { label: 'Instagram', href: SNIDEL_LINKS.instagram, external: true },
      { label: 'TikTok', href: SNIDEL_LINKS.tiktok, external: true },
      { label: 'Attribution', href: '#footer' },
    ],
  },
];
