export type CommodityCategory =
  | 'Kernels & Inshell'
  | 'Dried Fruits'
  | 'Pulses, Rice & Oil'
  | 'Chocolates';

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
  'Dried Fruits',
  'Pulses, Rice & Oil',
  'Chocolates',
];

export const WHATSAPP_TEST_NUMBER = '919544571233';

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
    slug: 'pistachio-kernel',
    name: 'Pistachio Kernel',
    category: 'Kernels & Inshell',
    shortTagline: 'Vibrant emerald-green whole and split kernels for pastry, gelato, and fine foods.',
    description:
      'Selected for rich natural color intensity and aromatic oil content. Available in whole green, peeled green, and slivered export grades tailored to confectionery and industrial buyers.',
    circleSize: 'lg',
    offsetY: -20,
    parallaxSpeed: -22,
    imageName: 'pistachio-kernel.jpg',
    specs: {
      origins: 'Iran, USA, Turkey (Indicative)',
      grades: 'Extra Green / Green Peeled / Whole Kernel',
      packaging: '10 kg / 12.5 kg Vacuum Foil Packs in Cartons',
      shelfLife: '12 Months refrigerated or cool storage',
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
      origins: 'Chile, USA, Ukraine (Indicative)',
      grades: 'Extra Light Halves (ELH), Light Halves & Pieces (LHP)',
      packaging: '10 kg / 11.34 kg Vacuum-Sealed Cartons',
      shelfLife: '12 Months in cool, dry conditions',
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
      origins: 'Chile, USA (Indicative)',
      grades: 'Chandler / Howard — 30mm+, 32mm+, 34mm+',
      packaging: '25 kg / 50 kg Woven Polypropylene Bags',
      shelfLife: '12 Months in ventilated dry storage',
    },
  },
  {
    slug: 'cashews',
    name: 'Cashews',
    category: 'Kernels & Inshell',
    shortTagline: 'Creamy whole white cashew kernels sorted by internationally recognized W-grades.',
    description:
      'Steam-processed and precision-graded for clean ivory appearance and natural crunch. Traded across container-load and consolidated regional shipments.',
    circleSize: 'lg',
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
    slug: 'pistachio-inshell',
    name: 'Pistachio Inshell',
    category: 'Kernels & Inshell',
    shortTagline: 'Naturally open-shell pistachios in raw and lightly salted export lots.',
    description:
      'Sorted for high natural split ratios and clean cream shells. Available across popular long and round cultivars for roasters, distributors, and wholesale trade desks.',
    circleSize: 'md',
    offsetY: -18,
    parallaxSpeed: -16,
    imageName: 'pistachio-inshell.jpg',
    specs: {
      origins: 'Iran, USA (Indicative)',
      grades: 'Akbari, Fandoghi, Kaleh Ghouchi, California 21/25',
      packaging: '10 kg / 25 kg / 50 kg Sacks or Master Cartons',
      shelfLife: '12–18 Months in dry storage',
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
    slug: 'red-raisins',
    name: 'Red Raisins',
    category: 'Dried Fruits',
    shortTagline: 'Amber-mahogany dried raisins balanced in sugar profile and tender bite.',
    description:
      'Uniformly dried to preserve warm ruby-amber color and consistent moisture. Supplied for hospitality buyers, dry-fruit blends, and international wholesale trade.',
    circleSize: 'md',
    offsetY: -12,
    parallaxSpeed: -14,
    imageName: 'red-raisins.jpg',
    specs: {
      origins: 'Afghanistan, Iran, South Africa (Indicative)',
      grades: 'Golden Red / Sun-Dried Choice Grade',
      packaging: '10 kg / 12.5 kg Poly-Lined Cartons',
      shelfLife: '12 Months in cool, dry storage',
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
];

export function getProductBySlug(slug: string | undefined): ProductLine | undefined {
  if (!slug) return undefined;
  return PRODUCT_LINES.find((item) => item.slug === slug);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_TEST_NUMBER}?text=${encodeURIComponent(message)}`;
}
