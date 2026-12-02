export type MenuCategory = 'rolls' | 'momos' | 'chinese' | 'rice-noodles';
export type DietaryType = 'veg' | 'non-veg';
export type SpiceLevel = 'Mild' | 'Medium' | 'Hot';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  price: number;
  description: string;
  image: string;
  dietary: DietaryType;
  spiceLevel: SpiceLevel;
  prepTime: string;
  servingStyle: string;
  badge?: string;
  featured?: boolean;
}

/**
 * Verified menu items and exact ₹ prices preserved from the Crave-It reference menu.
 * Additional dishes from the full 57-recipe kitchen catalog can be appended here cleanly.
 */
export const MENU_ITEMS: MenuItem[] = [
  // ROLLS
  {
    id: 'chicken-kathi-roll',
    name: 'Chicken Kathi Roll',
    category: 'rolls',
    categoryLabel: 'ROLLS',
    price: 120,
    description:
      'Flaky hand-tossed layered paratha rolled with charcoal-grilled marinated chicken tikka and mint chutney.',
    image: '/assets/images/menu-kathi-roll.png',
    dietary: 'non-veg',
    spiceLevel: 'Medium',
    prepTime: '10-12 MIN',
    servingStyle: 'Tawa Paratha',
    badge: 'SIGNATURE',
    featured: true,
  },
  {
    id: 'paneer-tikka-wrap',
    name: 'Paneer Tikka Wrap',
    category: 'rolls',
    categoryLabel: 'ROLLS',
    price: 120,
    description:
      'Charcoal-seared smoky paneer tikka, crisp onions, and house green mint chutney wrapped inside a golden flaky paratha.',
    image: '/assets/images/about-roll.jpg',
    dietary: 'veg',
    spiceLevel: 'Medium',
    prepTime: '10-12 MIN',
    servingStyle: 'Tawa Paratha',
    badge: 'VEG PICK',
  },
  {
    id: 'chicken-tikka-wrap',
    name: 'Chicken Tikka Wrap',
    category: 'rolls',
    categoryLabel: 'ROLLS',
    price: 120,
    description:
      'Juicy tandoor-spiced chicken tikka chunks, pickled onion rings, and roasted jeera masala tucked into a warm tawa wrap.',
    image: '/assets/images/menu-kathi-roll.png',
    dietary: 'non-veg',
    spiceLevel: 'Medium',
    prepTime: '10-12 MIN',
    servingStyle: 'Tawa Paratha',
    badge: 'POPULAR',
  },

  // MOMOS
  {
    id: 'classic-veg-steamed-momos',
    name: 'Classic Veg Steamed Momos',
    category: 'momos',
    categoryLabel: 'MOMOS',
    price: 90,
    description:
      'Thin-wrapper dumplings filled with finely grated garden vegetables, ginger, coriander, and steamed fresh.',
    image: '/assets/images/menu-steamed-momos.png',
    dietary: 'veg',
    spiceLevel: 'Mild',
    prepTime: '10-12 MIN',
    servingStyle: 'Bamboo Steamed',
    badge: 'BESTSELLER',
    featured: true,
  },
  {
    id: 'fried-veg-momos',
    name: 'Fried Veg Momos',
    category: 'momos',
    categoryLabel: 'MOMOS',
    price: 90,
    description:
      'Golden crisp-fried vegetable dumplings served blistering hot with fiery house red chilli-garlic dip.',
    image: '/assets/images/menu-steamed-momos.png',
    dietary: 'veg',
    spiceLevel: 'Medium',
    prepTime: '10-12 MIN',
    servingStyle: 'Golden Fried',
  },
  {
    id: 'fried-paneer-momos',
    name: 'Fried Paneer Momos',
    category: 'momos',
    categoryLabel: 'MOMOS',
    price: 110,
    description:
      'Crisp golden dumplings stuffed with spiced crumbled paneer, fresh herbs, and black pepper.',
    image: '/assets/images/about-momos.jpg',
    dietary: 'veg',
    spiceLevel: 'Medium',
    prepTime: '12-14 MIN',
    servingStyle: 'Golden Fried',
  },
  {
    id: 'fried-chicken-momos',
    name: 'Fried Chicken Momos',
    category: 'momos',
    categoryLabel: 'MOMOS',
    price: 110,
    description:
      'Juicy minced chicken momos deep-fried to a shattering golden crust with signature Lucknowi spice chutney.',
    image: '/assets/images/about-momos.jpg',
    dietary: 'non-veg',
    spiceLevel: 'Medium',
    prepTime: '12-14 MIN',
    servingStyle: 'Golden Fried',
  },
  {
    id: 'kurkure-veg-momos',
    name: 'Kurkure Veg Momos',
    category: 'momos',
    categoryLabel: 'MOMOS',
    price: 120,
    description:
      'Extra-crunchy panko-crusted vegetable dumplings dusted with chatpata masala and served with creamy dip.',
    image: '/assets/images/menu-steamed-momos.png',
    dietary: 'veg',
    spiceLevel: 'Hot',
    prepTime: '12-15 MIN',
    servingStyle: 'Panko Crunch',
    badge: 'CRUNCHY',
  },
  {
    id: 'kurkure-paneer-momos',
    name: 'Kurkure Paneer Momos',
    category: 'momos',
    categoryLabel: 'MOMOS',
    price: 130,
    description:
      'Panko-breaded crispy momos loaded with spiced malai paneer filling, house seasoning, and fiery garlic chutney.',
    image: '/assets/images/menu-steamed-momos.png',
    dietary: 'veg',
    spiceLevel: 'Hot',
    prepTime: '12-15 MIN',
    servingStyle: 'Panko Crunch',
  },
  {
    id: 'kurkure-chicken-momos',
    name: 'Kurkure Chicken Momos',
    category: 'momos',
    categoryLabel: 'MOMOS',
    price: 130,
    description:
      'Crunchy golden panko-crusted chicken momos bursting with spiced minced chicken and smoky red chilli dip.',
    image: '/assets/images/about-momos.jpg',
    dietary: 'non-veg',
    spiceLevel: 'Hot',
    prepTime: '12-15 MIN',
    servingStyle: 'Panko Crunch',
    badge: 'HOUSE HIT',
  },

  // CHINESE
  {
    id: 'chicken-chilli-dry',
    name: 'Chicken Chilli (Dry)',
    category: 'chinese',
    categoryLabel: 'CHINESE',
    price: 220,
    description:
      'Crispy fried chicken chunks tossed with diced capsicum, onions, dark soy, and green chillies in high-flame wok.',
    image: '/assets/images/menu-chilli-chicken.png',
    dietary: 'non-veg',
    spiceLevel: 'Hot',
    prepTime: '14-16 MIN',
    servingStyle: 'High-Flame Wok',
    badge: 'CHEF SPECIAL',
    featured: true,
  },
  {
    id: 'spring-roll',
    name: 'Spring Roll',
    category: 'chinese',
    categoryLabel: 'CHINESE',
    price: 60,
    description:
      'Crisp golden-fried pastry rolls stuffed with wok-tossed shredded vegetables, roasted garlic, and white pepper.',
    image: '/assets/images/about-roll.jpg',
    dietary: 'veg',
    spiceLevel: 'Mild',
    prepTime: '8-10 MIN',
    servingStyle: 'Crisp Starter',
  },
  {
    id: 'chilli-potato',
    name: 'Chilli Potato',
    category: 'chinese',
    categoryLabel: 'CHINESE',
    price: 100,
    description:
      'Crisp fried potato fingers wok-tossed with garlic, spring onions, capsicum, and spicy Indo-Chinese chilli glaze.',
    image: '/assets/images/about-wok-flame.jpg',
    dietary: 'veg',
    spiceLevel: 'Hot',
    prepTime: '10-12 MIN',
    servingStyle: 'Wok Glazed',
  },
  {
    id: 'honey-chilli-potato',
    name: 'Honey Chilli Potato',
    category: 'chinese',
    categoryLabel: 'CHINESE',
    price: 120,
    description:
      'Golden crispy potato batons coated in sweet-and-fiery honey chilli glaze, toasted sesame seeds, and scallions.',
    image: '/assets/images/about-wok-flame.jpg',
    dietary: 'veg',
    spiceLevel: 'Medium',
    prepTime: '10-12 MIN',
    servingStyle: 'Sesame Glazed',
    badge: 'BESTSELLER',
  },

  // RICE & NOODLES
  {
    id: 'hakka-noodles',
    name: 'Hakka Noodles',
    category: 'rice-noodles',
    categoryLabel: 'RICE & NOODLES',
    price: 150,
    description:
      'Traditional Kolkata Chinese-style noodles tossed with julienned vegetables, roasted garlic, and light sesame oil.',
    image: '/assets/images/menu-hakka-noodles.png',
    dietary: 'veg',
    spiceLevel: 'Mild',
    prepTime: '12-14 MIN',
    servingStyle: 'Iron Wok Toss',
    badge: 'BAWAAL FAVOURITE',
    featured: true,
  },
  {
    id: 'veg-noodle',
    name: 'Veg Noodle',
    category: 'rice-noodles',
    categoryLabel: 'RICE & NOODLES',
    price: 80,
    description:
      'Classic street-style stir-fried noodles wok-seared with crunchy cabbage, carrots, capsicum, and soy seasoning.',
    image: '/assets/images/menu-hakka-noodles.png',
    dietary: 'veg',
    spiceLevel: 'Mild',
    prepTime: '10-12 MIN',
    servingStyle: 'Iron Wok Toss',
  },
  {
    id: 'paneer-noodle',
    name: 'Paneer Noodle',
    category: 'rice-noodles',
    categoryLabel: 'RICE & NOODLES',
    price: 120,
    description:
      'Wok-tossed noodles loaded with golden seared paneer cubes, fresh veggies, garlic, and smoky soy.',
    image: '/assets/images/menu-hakka-noodles.png',
    dietary: 'veg',
    spiceLevel: 'Medium',
    prepTime: '12-14 MIN',
    servingStyle: 'Iron Wok Toss',
  },
  {
    id: 'chicken-noodle',
    name: 'Chicken Noodle',
    category: 'rice-noodles',
    categoryLabel: 'RICE & NOODLES',
    price: 120,
    description:
      'Roaring iron-wok chowmein tossed with tender shredded chicken, crunchy bell peppers, and aromatic dark soy.',
    image: '/assets/images/about-wok.jpg',
    dietary: 'non-veg',
    spiceLevel: 'Medium',
    prepTime: '12-14 MIN',
    servingStyle: 'Iron Wok Toss',
  },
  {
    id: 'veg-fried-rice',
    name: 'Veg Fried Rice',
    category: 'rice-noodles',
    categoryLabel: 'RICE & NOODLES',
    price: 120,
    description:
      'Fluffy wok-seared long-grain rice tossed over high flame with finely diced garden vegetables and white pepper.',
    image: '/assets/images/menu-hakka-noodles.png',
    dietary: 'veg',
    spiceLevel: 'Mild',
    prepTime: '10-12 MIN',
    servingStyle: 'Wok Seared',
  },
  {
    id: 'paneer-fried-rice',
    name: 'Paneer Fried Rice',
    category: 'rice-noodles',
    categoryLabel: 'RICE & NOODLES',
    price: 150,
    description:
      'Aromatic fried rice wok-tossed with spiced golden paneer cubes, crisp scallions, and roasted garlic.',
    image: '/assets/images/menu-hakka-noodles.png',
    dietary: 'veg',
    spiceLevel: 'Medium',
    prepTime: '12-14 MIN',
    servingStyle: 'Wok Seared',
  },
  {
    id: 'chicken-fried-rice',
    name: 'Chicken Fried Rice',
    category: 'rice-noodles',
    categoryLabel: 'RICE & NOODLES',
    price: 150,
    description:
      'High-flame wok fried rice loaded with tender seared chicken, garden crunch, and smoky soy-garlic notes.',
    image: '/assets/images/menu-hakka-noodles.png',
    dietary: 'non-veg',
    spiceLevel: 'Medium',
    prepTime: '12-14 MIN',
    servingStyle: 'Wok Seared',
  },
];

export const MENU_CATEGORIES: { id: MenuCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'ALL DISHES' },
  { id: 'rolls', label: 'ROLLS' },
  { id: 'momos', label: 'MOMOS' },
  { id: 'chinese', label: 'CHINESE' },
  { id: 'rice-noodles', label: 'RICE & NOODLES' },
];
