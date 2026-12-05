import almondKernelImg from '../assets/products/almond-kernel.webp';
import apricotKernelImg from '../assets/products/apricot-kernel.webp';
import pistachioKernelImg from '../assets/products/pistachio-kernel.webp';
import walnutKernelImg from '../assets/products/walnut-kernel.webp';
import walnutInshellImg from '../assets/products/walnut-inshell.webp';
import cashewsImg from '../assets/products/cashews.webp';
import roastedCashewImg from '../assets/products/roasted-cashew.webp';
import pistachioInshellImg from '../assets/products/pistachio-inshell.webp';
import blackRaisinsImg from '../assets/products/black-raisins.webp';
import goldenRaisinsImg from '../assets/products/golden-raisins.webp';
import sunflowerSeedsImg from '../assets/products/sunflower-seeds.webp';
import pumpkinSeedsImg from '../assets/products/pumpkin-seeds.webp';
import pulsesImg from '../assets/products/pulses.webp';
import riceImg from '../assets/products/rice.webp';
import cookingOilImg from '../assets/products/cooking-oil.webp';
import chocolatesImg from '../assets/products/chocolates.webp';
import eggTradingImg from '../assets/products/egg-trading.webp';

import almondKernelThumb from '../assets/products/thumbs/almond-kernel.webp';
import apricotKernelThumb from '../assets/products/thumbs/apricot-kernel.webp';
import pistachioKernelThumb from '../assets/products/thumbs/pistachio-kernel.webp';
import walnutKernelThumb from '../assets/products/thumbs/walnut-kernel.webp';
import walnutInshellThumb from '../assets/products/thumbs/walnut-inshell.webp';
import cashewsThumb from '../assets/products/thumbs/cashews.webp';
import roastedCashewThumb from '../assets/products/thumbs/roasted-cashew.webp';
import pistachioInshellThumb from '../assets/products/thumbs/pistachio-inshell.webp';
import blackRaisinsThumb from '../assets/products/thumbs/black-raisins.webp';
import goldenRaisinsThumb from '../assets/products/thumbs/golden-raisins.webp';
import sunflowerSeedsThumb from '../assets/products/thumbs/sunflower-seeds.webp';
import pumpkinSeedsThumb from '../assets/products/thumbs/pumpkin-seeds.webp';
import pulsesThumb from '../assets/products/thumbs/pulses.webp';
import riceThumb from '../assets/products/thumbs/rice.webp';
import cookingOilThumb from '../assets/products/thumbs/cooking-oil.webp';
import chocolatesThumb from '../assets/products/thumbs/chocolates.webp';
import eggTradingThumb from '../assets/products/thumbs/egg-trading.webp';

export const PRODUCT_IMAGES: Record<string, string> = {
  'almond-kernel': almondKernelImg,
  'walnut-kernel': walnutKernelImg,
  'pistachio-inshell': pistachioInshellImg,
  'cashew-kernel': cashewsImg,
  'roasted-cashew': roastedCashewImg,
  'pistachio-kernel': pistachioKernelImg,
  'apricot-kernel': apricotKernelImg,
  'walnut-inshell': walnutInshellImg,
  'black-raisins': blackRaisinsImg,
  'golden-raisins': goldenRaisinsImg,
  'sunflower-seeds': sunflowerSeedsImg,
  'pumpkin-seeds': pumpkinSeedsImg,
  pulses: pulsesImg,
  rice: riceImg,
  'cooking-oil': cookingOilImg,
  chocolates: chocolatesImg,
  'egg-trading': eggTradingImg,
};

export const PRODUCT_THUMBNAILS: Record<string, string> = {
  'almond-kernel': almondKernelThumb,
  'walnut-kernel': walnutKernelThumb,
  'pistachio-inshell': pistachioInshellThumb,
  'cashew-kernel': cashewsThumb,
  'roasted-cashew': roastedCashewThumb,
  'pistachio-kernel': pistachioKernelThumb,
  'apricot-kernel': apricotKernelThumb,
  'walnut-inshell': walnutInshellThumb,
  'black-raisins': blackRaisinsThumb,
  'golden-raisins': goldenRaisinsThumb,
  'sunflower-seeds': sunflowerSeedsThumb,
  'pumpkin-seeds': pumpkinSeedsThumb,
  pulses: pulsesThumb,
  rice: riceThumb,
  'cooking-oil': cookingOilThumb,
  chocolates: chocolatesThumb,
  'egg-trading': eggTradingThumb,
};

const preloadedSlugs = new Set<string>();

export function preloadProductImage(slug: string): void {
  if (typeof window === 'undefined' || preloadedSlugs.has(slug)) return;
  const src = PRODUCT_IMAGES[slug];
  if (!src) return;
  preloadedSlugs.add(slug);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}
