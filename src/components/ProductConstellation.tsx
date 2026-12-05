import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_LINES } from '../data/products';
import { ProductCircleCard } from './ProductCircleCard';
import { Reveal } from './Reveal';

/**
 * Hand-tuned asymmetric desktop constellation slots across 12 columns
 * so all 17 Product Lines sit in an organic, non-conventional rhythm.
 */
const CONSTELLATION_SLOTS = [
  'lg:col-span-4 lg:justify-self-start lg:translate-y-0',
  'lg:col-span-4 lg:justify-self-center lg:translate-y-14',
  'lg:col-span-4 lg:justify-self-end lg:-translate-y-4',
  'lg:col-span-4 lg:justify-self-start lg:translate-y-8',
  'lg:col-span-4 lg:justify-self-center lg:-translate-y-6',
  'lg:col-span-4 lg:justify-self-end lg:translate-y-6',
  'lg:col-span-3 lg:justify-self-start lg:-translate-y-4',
  'lg:col-span-3 lg:justify-self-center lg:translate-y-12',
  'lg:col-span-3 lg:justify-self-center lg:-translate-y-2',
  'lg:col-span-3 lg:justify-self-end lg:translate-y-10',
  'lg:col-span-3 lg:justify-self-start lg:translate-y-6',
  'lg:col-span-3 lg:justify-self-center lg:-translate-y-6',
  'lg:col-span-3 lg:justify-self-center lg:translate-y-10',
  'lg:col-span-3 lg:justify-self-end lg:-translate-y-4',
  'lg:col-span-4 lg:justify-self-start lg:translate-y-4',
  'lg:col-span-4 lg:justify-self-center lg:-translate-y-6',
  'lg:col-span-4 lg:justify-self-end lg:translate-y-6',
];

export function ProductConstellation() {
  return (
    <section
      id="product-constellation"
      className="relative bg-[#E3D5C0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#241B15]">
              Curated Global Commodities
            </h2>
            <p className="text-base text-[#6E5846] leading-relaxed">
              Select any circle below to expand its wholesale specification
              dossier—origins, export grading, and bulk packaging options.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex shrink-0 items-center gap-2 self-start md:self-auto rounded-sm border border-[rgba(36,27,21,0.24)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15] hover:bg-[#DAC09B] transition-trade"
          >
            <span>Filter Full Catalog</span>
            <ArrowUpRight className="h-4 w-4 text-[#C86D2D]" />
          </Link>
        </Reveal>

        {/* Asymmetric Non-Conventional Circle Constellation */}
        <div className="relative mt-16 sm:mt-20">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 1100"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            fill="none"
          >
            <circle
              cx="600"
              cy="480"
              r="380"
              stroke="rgba(36,27,21,0.06)"
              strokeDasharray="6 10"
            />
            <circle
              cx="600"
              cy="640"
              r="520"
              stroke="rgba(200,109,45,0.09)"
              strokeDasharray="4 12"
            />
          </svg>

          <div className="relative grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 sm:gap-y-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-24 items-center">
            {PRODUCT_LINES.map((product, index) => (
              <Reveal
                key={product.slug}
                delay={(index % 3) * 0.07}
                y={16}
                className={[
                  'flex justify-center',
                  index % 2 === 1 ? 'translate-y-6 lg:translate-y-0' : '',
                  CONSTELLATION_SLOTS[index] ?? 'lg:col-span-4',
                ].join(' ')}
              >
                <ProductCircleCard
                  product={product}
                  index={index}
                  showCategoryBadge
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
