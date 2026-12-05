export type CommodityCategory =
  | 'Kernels & Inshell'
  | 'Seeds'
  | 'Dried Fruits'
  | 'Pulses, Rice & Oil'
  | 'Chocolates'
  | 'Fresh Eggs';

export interface ProductSpec {
  origins: string;
  grades: string;
  packaging: string;
  shelfLife: string;
}

export interface ProductLine {
  slug: string;
  name: string;
  category: CommodityCategory;
  shortTagline: string;
  description: string;
  circleSize: 'lg' | 'md' | 'sm';
  /** Constellation layout hints for the asymmetric desktop grid */
  offsetY: number;
  parallaxSpeed: number;
  imageName: string;
  specs: ProductSpec;
}

export const COMMODITY_CATEGORIES: CommodityCategory[] = [
  'Kernels & Inshell',
  'Seeds',
  'Dried Fruits',
  'Pulses, Rice & Oil',
  'Chocolates',
  'Fresh Eggs',
];

export const WHATSAPP_TEST_NUMBER = '919544571233';

/**
 * Ordered with top-selling flagship Product Lines first:
 * 1. Almond Kernel, 2. Walnut Kernel, 3. Pistachio Inshell,
 * 4. Cashew Kernel, 5. Roasted Cashew, 6. Pistachio Kernel.
 */
export const PRODUCT_LINES: ProductLine[] = [
  {
    slug: 'almond-kernel',
    name: 'Almond Kernel',
    category: 'Kernels & Inshell',
    shortTagline: 'Uniform whole kernels graded for confectionery, roasting, and bulk distribution.',
    description:
      'Sourced from trusted international growers and calibrated to strict moisture and size tolerances. Suitable for food manufacturers, wholesale packers, and regional commodity buyers seeking consistent seasonal supply.',
    circleSize: 'lg',
    offsetY: 0,
    parallaxSpeed: -18,
    imageName: 'almond-kernel.jpg',
    specs: {
      origins: 'USA, Australia, Spain (Indicative)',
      grades: 'Nonpareil / Carmel — 20/22, 23/25, 27/30 per oz',
      packaging: '22.68 kg (50 lb) Vacuum Cartons / 25 kg PP Bags',
      shelfLife: '12–18 Months in cool, dry storage (<15°C)',
    },
  },
  {
    slug: 'walnut-kernel',
    name: 'Walnut Kernel',
    category: 'Kernels & Inshell',
    shortTagline: 'Crisp golden light halves and quarters packed under nitrogen-flushed protection.',
    description:
      'Harvested and cracked with care to preserve whole butterfly halves and delicate amber tones. Processed to meet international food-safety and aflatoxin inspection benchmarks.',
    circleSize: 'md',
    offsetY: 36,
    parallaxSpeed: 16,
    imageName: 'walnut-kernel.jpg',
    specs: {
      origins: 'Chile, USA, China, Ukraine (Indicative)',
      grades: 'Extra Light Halves (ELH), Light Halves & Pieces (LHP)',
      packaging: '10 kg / 11.34 kg Vacuum-Sealed Cartons',
      shelfLife: '12 Months in cool, dry conditions',
    },
  },
  {
    slug: 'pistachio-inshell',
    name: 'Pistachio Inshell',
    category: 'Kernels & Inshell',
    shortTagline: 'Naturally open-shell pistachios in raw and lightly salted export lots.',
    description:
      'Sorted for high natural split ratios and clean cream shells. Available across popular long and round cultivars for roasters, distributors, and wholesale trade desks.',
    circleSize: 'lg',
    offsetY: -18,
    parallaxSpeed: -16,
    imageName: 'pistachio-inshell.jpg',
    specs: {
      origins: 'USA, Turkey (Indicative)',
      grades: 'Antep, Siirt, California 21/25, Extra Fancy',
      packaging: '10 kg / 25 kg / 50 kg Sacks or Master Cartons',
      shelfLife: '12–18 Months in dry storage',
    },
  },
  {
    slug: 'cashew-kernel',
    name: 'Cashew Kernel',
    category: 'Kernels & Inshell',
    shortTagline: 'Creamy whole white cashew kernels sorted by internationally recognized W-grades.',
    description:
      'Steam-processed and precision-graded for clean ivory appearance and natural crunch. Traded across container-load and consolidated regional shipments.',
    circleSize: 'md',
    offsetY: 22,
    parallaxSpeed: 20,
    imageName: 'cashews.jpg',
    specs: {
      origins: 'Vietnam, India, Ivory Coast (Indicative)',
      grades: 'W180, W210, W240, W320, Scorched & Splits',
      packaging: '22.68 kg (2 × 11.34 kg Flexi Vacuum Pouches / Carton)',
      shelfLife: '12–18 Months in cool, dry storage',
    },
  },
  {
    slug: 'roasted-cashew',
    name: 'Roasted Cashew',
    category: 'Kernels & Inshell',
    shortTagline: 'Evenly golden-roasted whole cashews prepared in salted and unsalted bulk lots.',
    description:
      'Dry-roasted or oil-roasted in controlled batches for crisp bite and warm amber color. Packed under nitrogen-flushed barrier films for retail repackers, hospitality, and regional distributors.',
    circleSize: 'md',
    offsetY: -20,
    parallaxSpeed: -14,
    imageName: 'roasted-cashew.jpg',
    specs: {
      origins: 'Vietnam, India, UAE Roasted (Indicative)',
      grades: 'W180, W210, W240, W320 — Roasted Salted & Plain',
      packaging: '10 kg / 20 kg Nitrogen-Flushed Foil Pouches in Cartons',
      shelfLife: '9–12 Months sealed in cool, dry storage',
    },
  },
  {
    slug: 'pistachio-kernel',
    name: 'Pistachio Kernel',
    category: 'Kernels & Inshell',
    shortTagline: 'Vibrant emerald-green whole and split kernels for pastry, gelato, and fine foods.',
    description:
      'Selected for rich natural color intensity and aromatic oil content. Available in whole green, peeled green, and slivered export grades tailored to confectionery and industrial buyers.',
    circleSize: 'lg',
    offsetY: -12,
    parallaxSpeed: -22,
    imageName: 'pistachio-kernel.jpg',
    specs: {
      origins: 'USA, Turkey (Indicative)',
      grades: 'Extra Green / Green Peeled / Whole Kernel',
      packaging: '10 kg / 12.5 kg Vacuum Foil Packs in Cartons',
      shelfLife: '12 Months refrigerated or cool storage',
    },
  },
  {
    slug: 'walnut-inshell',
    name: 'Walnut Inshell',
    category: 'Kernels & Inshell',
    shortTagline: 'Washed and calibrated whole walnuts with high kernel-fill yield.',
    description:
      'Naturally cured and sized for festive retail distribution and regional wholesale markets. Uniform light-brown shells with clean seams and crisp internal kernels.',
    circleSize: 'sm',
    offsetY: -28,
    parallaxSpeed: -12,
    imageName: 'walnut-inshell.jpg',
    specs: {
      origins: 'Chile, USA, China (Indicative)',
      grades: 'Chandler / Howard — 30mm+, 32mm+, 34mm+',
      packaging: '25 kg / 50 kg Woven Polypropylene Bags',
      shelfLife: '12 Months in ventilated dry storage',
    },
  },
  {
    slug: 'apricot-kernel',
    name: 'Apricot Kernel',
    category: 'Kernels & Inshell',
    shortTagline: 'Clean-sorted sweet and bitter apricot kernels with reliable moisture control.',
    description:
      'Carefully shelled and machine-sorted to minimize broken pieces and foreign matter. Supplied in bulk export packaging for bakery, oil extraction, and specialty food processors.',
    circleSize: 'md',
    offsetY: 42,
    parallaxSpeed: 14,
    imageName: 'apricot-kernel.jpg',
    specs: {
      origins: 'Turkey, Central Asia, Mediterranean (Indicative)',
      grades: 'Sweet Whole / Bitter Whole, 99% Purity',
      packaging: '25 kg Kraft Paper / Vacuum-Sealed Cartons',
      shelfLife: '12 Months in cool, dry storage',
    },
  },
  {
    slug: 'black-raisins',
    name: 'Black Raisins',
    category: 'Dried Fruits',
    shortTagline: 'Sun-dried dark seedless raisins selected for natural sweetness and plump texture.',
    description:
      'Laser-cleaned, cap-stem removed, and lightly oiled for free-flowing handling in commercial bakeries, cereal lines, and wholesale repacking.',
    circleSize: 'sm',
    offsetY: 32,
    parallaxSpeed: 15,
    imageName: 'black-raisins.jpg',
    specs: {
      origins: 'India, Iran, Uzbekistan (Indicative)',
      grades: 'Seedless Bold / Medium, Laser-Cleaned Export Grade',
      packaging: '10 kg / 12.5 kg / 15 kg Poly-Lined Corrugated Cartons',
      shelfLife: '12 Months in cool storage (<18°C)',
    },
  },
  {
    slug: 'golden-raisins',
    name: 'Golden Raisins',
    category: 'Dried Fruits',
    shortTagline: 'Sunlit honey-amber seedless golden raisins prized for vibrant color and tender bite.',
    description:
      'Carefully cured and laser-sorted to preserve bright golden-amber clarity and balanced natural sweetness. Supplied for bakeries, hospitality buyers, dry-fruit blends, and international wholesale trade.',
    circleSize: 'md',
    offsetY: -12,
    parallaxSpeed: -14,
    imageName: 'golden-raisins.jpg',
    specs: {
      origins: 'India, South Africa (Indicative)',
      grades: 'Golden Sultana / Choice Export Grade, Laser-Cleaned',
      packaging: '10 kg / 12.5 kg Poly-Lined Corrugated Cartons',
      shelfLife: '12 Months in cool, dry storage (<18°C)',
    },
  },
  {
    slug: 'sunflower-seeds',
    name: 'Sunflower Seeds',
    category: 'Seeds',
    shortTagline: 'Clean bakery and confectionery grade hulled sunflower kernels sourced from China.',
    description:
      'Color-sorted and dehulled to deliver uniform pale kernels with low moisture and crisp nutty flavor. Supplied in bulk export bags for commercial bakeries, snack roasters, and wholesale distributors.',
    circleSize: 'md',
    offsetY: 20,
    parallaxSpeed: 15,
    imageName: 'sunflower-seeds.webp',
    specs: {
      origins: 'China',
      grades: 'Bakery Grade / Confectionery Grade — 99.95% Purity',
      packaging: '25 kg Kraft Paper / PP Woven Bags or Vacuum Cartons',
      shelfLife: '12 Months in cool, dry storage (<18°C)',
    },
  },
  {
    slug: 'pumpkin-seeds',
    name: 'Pumpkin Seeds',
    category: 'Seeds',
    shortTagline: 'Rich emerald-green shine-skin and GWS pumpkin seed kernels sourced from China.',
    description:
      'Machine-cleaned and optical-sorted for intact flat pepitas with vibrant natural green color. Ideal for healthy snack blends, bakery toppings, and regional commodity wholesale.',
    circleSize: 'md',
    offsetY: -18,
    parallaxSpeed: -14,
    imageName: 'pumpkin-seeds.webp',
    specs: {
      origins: 'China',
      grades: 'Grade AA / Grade A — Shine Skin & GWS Kernels (99.9% Purity)',
      packaging: '25 kg Vacuum-Packed Cartons or Multi-Wall Kraft Bags',
      shelfLife: '12 Months in cool, dry storage (<18°C)',
    },
  },
  {
    slug: 'pulses',
    name: 'Pulses',
    category: 'Pulses, Rice & Oil',
    shortTagline: 'Machine-cleaned lentils, chickpeas, and dry beans for global staple trade.',
    description:
      'Consistent color, moisture, and cooking quality across red lentils, kabuli chickpeas, green mung beans, and yellow split peas—sourced directly from major agricultural origins.',
    circleSize: 'md',
    offsetY: 40,
    parallaxSpeed: 18,
    imageName: 'pulses.jpg',
    specs: {
      origins: 'Canada, Australia, India, Myanmar (Indicative)',
      grades: 'Sortex Clean, 99.5% Purity (Lentils, Chickpeas, Mung)',
      packaging: '25 kg / 50 kg Woven PP Bags',
      shelfLife: '18–24 Months in dry ventilated storage',
    },
  },
  {
    slug: 'rice',
    name: 'Rice',
    category: 'Pulses, Rice & Oil',
    shortTagline: 'Aged long-grain aromatic basmati and non-basmati export rice varieties.',
    description:
      'Milled and sortex-cleaned for slender elongation, minimal broken grains, and authentic aroma. Supplied in private-label or wholesale export sacks.',
    circleSize: 'lg',
    offsetY: -24,
    parallaxSpeed: -20,
    imageName: 'rice.jpg',
    specs: {
      origins: 'India, Pakistan (Indicative)',
      grades: '1121 Steam / Sella / Raw Basmati, Long-Grain White',
      packaging: '10 kg / 20 kg / 25 kg / 40 kg Non-Woven & Jute Bags',
      shelfLife: '24 Months in dry, cool warehousing',
    },
  },
  {
    slug: 'cooking-oil',
    name: 'Cooking Oil',
    category: 'Pulses, Rice & Oil',
    shortTagline: 'Refined sunflower, corn, and vegetable cooking oils in export-ready formats.',
    description:
      'Clear, neutral-flavored edible oils processed to strict peroxide and acidity benchmarks. Available in retail PET formats and bulk commercial tins or jerrycans.',
    circleSize: 'sm',
    offsetY: 28,
    parallaxSpeed: 12,
    imageName: 'cooking-oil.jpg',
    specs: {
      origins: 'UAE, Ukraine, Malaysia, Turkey (Indicative)',
      grades: '100% Refined Sunflower / Vegetable / Palm Olein',
      packaging: '1L / 2L / 5L PET Bottles, 18L / 20L Jerrycans & Tins',
      shelfLife: '18–24 Months sealed away from direct sunlight',
    },
  },
  {
    slug: 'chocolates',
    name: 'Chocolates',
    category: 'Chocolates',
    shortTagline: 'International branded confectionery assortments and bulk couverture chocolate.',
    description:
      'Temperature-controlled supply of globally recognized chocolate assortments alongside bulk industrial couverture blocks for foodservice and wholesale buyers.',
    circleSize: 'md',
    offsetY: -10,
    parallaxSpeed: -16,
    imageName: 'chocolates.jpg',
    specs: {
      origins: 'Europe, UAE, Global Branded Supply (Indicative)',
      grades: 'Export Master Cases / Bulk Couverture & Bars',
      packaging: 'Temperature-Controlled Master Cartons & Pallets',
      shelfLife: '9–12 Months under 16–20°C controlled storage',
    },
  },
  {
    slug: 'egg-trading',
    name: 'Egg Trading',
    category: 'Fresh Eggs',
    shortTagline: 'Fresh local and imported wholesale table eggs sourced from India, Turkey, Egypt, and GCC countries.',
    description:
      'Reliable cold-chain wholesale trading of local UAE farm eggs and high-volume imported table eggs from certified producers across India, Turkey, Egypt, and GCC countries. Graded by weight class for supermarkets, catering, foodservice, and regional distributors.',
    circleSize: 'lg',
    offsetY: 16,
    parallaxSpeed: 14,
    imageName: 'egg-trading.jpg',
    specs: {
      origins: 'Local (UAE), India, Turkey, Egypt & GCC Countries',
      grades: 'White & Brown Table Eggs — Medium, Large & Extra Large',
      packaging: '30-Egg Molded Pulp Trays (12 Trays / 360-Egg Export Master Carton)',
      shelfLife: 'Temperature-Controlled Cold Chain (4–15°C)',
    },
  },
];

export function getProductBySlug(slug: string | undefined): ProductLine | undefined {
  if (!slug) return undefined;
  return PRODUCT_LINES.find((item) => item.slug === slug);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_TEST_NUMBER}?text=${encodeURIComponent(message)}`;
}
