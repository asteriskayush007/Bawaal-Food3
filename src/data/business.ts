export interface CorridorInfo {
  id: 'rolls' | 'momos' | 'chinese' | 'rice-noodles';
  number: string;
  name: string;
  subtitle: string;
  dishCount: number;
  tagline: string;
  description: string;
  image: string;
  accentColor: string;
  rotation: number;
}

export interface KitchenMetric {
  value: string;
  label: string;
  sublabel: string;
}

export const BUSINESS_INFO = {
  brandName: 'BAWAAL FOOD',
  shortBrand: 'BAWAAL',
  tagline: 'GOOD FOOD. NO BORING BITES.',
  secondaryTagline: 'GOOD FOOD. GOOD MOOD.',
  editorialSubtitle: 'Where Lucknowi Dum Craft Meets Bold Street Editorial',
  originStamp: 'LDA COLONY — LUCKNOW, INDIA',
  footerStamp: 'Flaky parathas · bamboo momos · roaring wok',
  address:
    'Power House Chauraha, opposite Shakuntalam Hotel, Sector G, LDA Colony, Lucknow, Uttar Pradesh 226012',
  shortAddress: 'LDA Colony, Lucknow',
  phone: '+91 99191 21513',
  phoneHref: 'tel:+919919121513',
  whatsappNumber: '919919121513',
  whatsappUrl: 'https://wa.me/919919121513',
  // Configurable contact email for Bawaal Food
  email: 'hello@bawaalfood.in',
  hours: 'Mon - Sun: 6:00 AM - 11:30 PM',
  shortHours: '6 AM – 11:30 PM',
  storyParagraphs: [
    'Born in the culinary heart of Lucknow at LDA Colony, BAWAAL FOOD is not just dinner—it is an unapologetic sensory statement. We took the sacred science of hand-rolled kathi rolls, bamboo-steamed momos, and wok-fired street gastronomy, and fused it with bold editorial craft.',
    'Every spice blend is roasted and ground in-house. Flaky parathas are tossed on hot iron tawas, momos are freshly folded and steamed, and high-heat woks sear rich garlic, chillies, and tender proteins to golden perfection.',
    'No shortcuts. No synthetic additives. Just fresh cuts, authentic spices, and deep craveable flavour calibrated for the modern palate.',
  ],
  socialLinks: [
    { label: 'WhatsApp', href: 'https://wa.me/919919121513' },
    { label: 'Call Kitchen', href: 'tel:+919919121513' },
  ],
} as const;

export const KITCHEN_METRICS: KitchenMetric[] = [
  {
    value: '57',
    label: 'Signature Recipes',
    sublabel: 'Authentic kitchen formulas',
  },
  {
    value: '4 CORRIDORS',
    label: 'Core Categories',
    sublabel: 'Rolls, Momos, Chinese, Rice',
  },
  {
    value: '1,200+',
    label: 'Daily Flavour Lovers',
    sublabel: 'Happy customers in Lucknow',
  },
  {
    value: '6 AM – 11:30 PM',
    label: 'Kitchen Hours',
    sublabel: 'Fresh cooking all day long',
  },
];

export const CORRIDORS: CorridorInfo[] = [
  {
    id: 'rolls',
    number: '01',
    name: 'ROLLS',
    subtitle: 'FLAKY TAWA ROLLS',
    dishCount: 17,
    tagline: 'Crafted for genuine street food purists',
    description:
      'Hand-tossed layered parathas packed with charcoal-seared tikkas & rich mint chutney.',
    image: '/assets/images/menu-kathi-roll.png',
    accentColor: '#F4A804',
    rotation: 7,
  },
  {
    id: 'momos',
    number: '02',
    name: 'MOMOS',
    subtitle: 'HIMALAYAN DUMPLINGS',
    dishCount: 15,
    tagline: 'Hand-pleated & steamed fresh',
    description:
      'Delicate bamboo-steamed, crispy panko crunch & clay-oven tandoori dumplings.',
    image: '/assets/images/menu-steamed-momos.png',
    accentColor: '#F91814',
    rotation: -6,
  },
  {
    id: 'chinese',
    number: '03',
    name: 'CHINESE',
    subtitle: 'WOK-CHARRED STARTERS',
    dishCount: 14,
    tagline: 'Blistering iron wok heat',
    description:
      'High-flame chilli glazes, crisp spring rolls, golden potatoes & zesty sauces.',
    image: '/assets/images/menu-chilli-chicken.png',
    accentColor: '#60A905',
    rotation: 8,
  },
  {
    id: 'rice-noodles',
    number: '04',
    name: 'RICE & NOODLES',
    subtitle: 'WOK-TOSSED MAINS',
    dishCount: 11,
    tagline: 'Smoky street-style classics',
    description:
      'Aromatic fried rice & stir-fried chowmein seared in roaring iron woks with fresh garden crunch.',
    image: '/assets/images/menu-hakka-noodles.png',
    accentColor: '#FFD750',
    rotation: -7,
  },
];

export interface SpiceLayer {
  id: string;
  label: string;
  title: string;
  description: string;
  color: string;
  rotation: number;
  image: string;
}

export const SPICE_LAYERS: SpiceLayer[] = [
  {
    id: 'greens',
    label: 'FRESHLY GREENS',
    title: 'Crisp Garden Mint, Coriander & Scallions',
    description:
      'Every chutney batch and wok finish begins with hand-picked coriander, cooling pudina leaves, and crisp spring onion greens chopped fresh each morning.',
    color: '#60A905',
    rotation: 7,
    image: '/assets/images/about-roll.jpg',
  },
  {
    id: 'chillies',
    label: 'FIERY CHILLIES',
    title: 'Whole Kashmiri Red & Green Bullet Chillies',
    description:
      'Slow-simmered into our signature crimson momo dip and flash-blistered inside roaring iron woks for sharp heat layered with deep smoky sweetness.',
    color: '#F91814',
    rotation: -7,
    image: '/assets/images/about-wok-flame.jpg',
  },
  {
    id: 'paratha',
    label: 'FLAKY TAWA LAYERS',
    title: 'Hand-Tossed Laccha Parathas',
    description:
      'Stretched, coiled, and crisped on heavy cast-iron tawas until golden and blistered—built to cradle smoky tikkas without losing a shred of crunch.',
    color: '#FFD750',
    rotation: 10,
    image: '/assets/images/menu-kathi-roll.png',
  },
  {
    id: 'searing',
    label: 'CHARCOAL & WOK',
    title: 'Marinated Tikka & High-Flame Protein',
    description:
      'Tender paneer cubes and marinated chicken seared over glowing heat with ginger-garlic, roasted cumin, and crushed black pepper.',
    color: '#662C00',
    rotation: -10,
    image: '/assets/images/menu-chilli-chicken.png',
  },
  {
    id: 'masala',
    label: 'HOUSE MASALA',
    title: 'In-House Roasted & Ground Spice Rubs',
    description:
      'No shortcuts or synthetic mixes. Whole spices are dry-roasted in small kitchen batches at LDA Colony and stone-ground for unmistakable aroma.',
    color: '#F4A804',
    rotation: 6,
    image: '/assets/images/about-momos.jpg',
  },
];
