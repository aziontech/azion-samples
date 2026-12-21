export interface Product {
  slug: string;
  name: string;
  category: 'Bags' | 'Bottles' | 'Lighting' | 'Notebooks';
  description: string;
  /** List price, in cents. The live price moves around it. */
  basePrice: number;
  /** Hue of the product artwork, 0 to 360. */
  hue: number;
}

export const products: Product[] = [
  {
    slug: 'trail-backpack',
    name: 'Trail Backpack 28L',
    category: 'Bags',
    description: 'A weatherproof pack with a padded laptop sleeve and a frame that keeps the load off your back.',
    basePrice: 12900,
    hue: 18,
  },
  {
    slug: 'city-tote',
    name: 'City Tote',
    category: 'Bags',
    description: 'Waxed canvas, a zip pocket inside and handles long enough to carry over a winter coat.',
    basePrice: 5900,
    hue: 42,
  },
  {
    slug: 'steel-bottle',
    name: 'Steel Bottle 750 ml',
    category: 'Bottles',
    description: 'Double-walled steel that keeps water cold for a day and coffee hot for a morning.',
    basePrice: 3400,
    hue: 200,
  },
  {
    slug: 'travel-mug',
    name: 'Travel Mug',
    category: 'Bottles',
    description: 'A leakproof lid you can open with one hand, and a base that fits a car cup holder.',
    basePrice: 2800,
    hue: 165,
  },
  {
    slug: 'desk-lamp',
    name: 'Arc Desk Lamp',
    category: 'Lighting',
    description: 'A dimmable lamp with a warm-to-cool dial and an arm that stays where you leave it.',
    basePrice: 8900,
    hue: 265,
  },
  {
    slug: 'clip-light',
    name: 'Clip Reading Light',
    category: 'Lighting',
    description: 'Clips to a book or a shelf, charges over USB-C and lasts a week of bedtime chapters.',
    basePrice: 1900,
    hue: 300,
  },
  {
    slug: 'dot-notebook',
    name: 'Dot Grid Notebook',
    category: 'Notebooks',
    description: 'A lay-flat notebook with 160 numbered pages of paper that takes fountain pen ink.',
    basePrice: 2200,
    hue: 340,
  },
  {
    slug: 'pocket-planner',
    name: 'Pocket Planner',
    category: 'Notebooks',
    description: 'An undated weekly planner that fits a jacket pocket, with a pen loop and two ribbons.',
    basePrice: 1600,
    hue: 100,
  },
];
