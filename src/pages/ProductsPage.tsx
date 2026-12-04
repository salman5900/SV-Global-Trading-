import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  COMMODITY_CATEGORIES,
  PRODUCT_LINES,
  type CommodityCategory,
} from '../data/products';
import { ProductCircleCard } from '../components/ProductCircleCard';
import { Reveal } from '../components/Reveal';

type FilterValue = 'All' | CommodityCategory;

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCT_LINES;
    return PRODUCT_LINES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const filterOptions: FilterValue[] = ['All', ...COMMODITY_CATEGORIES];

  return (
    <div className="bg-[#E3D5C0] py-14 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal immediate>
          <header className="max-w-3xl space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#241B15]">
              Wholesale Product Lines
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#6E5846]">
              Browse our full portfolio across nuts, dried fruits, pulses, rice,
              cooking oils, chocolates, and local &amp; imported egg trading.
              Click any circle for full-bleed imagery and specification details,
              or request a quote directly.
            </p>
          </header>
        </Reveal>

        {/* Commodity Category Filter Bar */}
        <Reveal immediate delay={0.06}>
          <div
            role="tablist"
            aria-label="Filter product lines by commodity category"
            className="mt-10 flex flex-wrap items-center gap-2.5 border-b border-[rgba(36,27,21,0.12)] pb-6"
          >
            {filterOptions.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? PRODUCT_LINES.length
                  : PRODUCT_LINES.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={[
                    'inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-trade',
                    isSelected
                      ? 'bg-[#C86D2D] text-[#FAF6F0]'
                      : 'bg-[#DAC09B] text-[#241B15] hover:bg-[#D2B48A]',
                  ].join(' ')}
                >
                  <span>{category}</span>
                  <span
                    className={[
                      'rounded-full px-1.5 py-0.5 text-[10px]',
                      isSelected
                        ? 'bg-[#FAF6F0]/20 text-[#FAF6F0]'
                        : 'bg-[#E3D5C0] text-[#6E5846]',
                    ].join(' ')}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Uniformly Aligned Circular Catalog Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 items-stretch">
          {filteredProducts.map((product, index) => (
            <Reveal
              key={product.slug}
              delay={(index % 3) * 0.06}
              className="h-full"
            >
              <article className="h-full flex flex-col justify-between rounded-sm bg-[#DAC09B] p-6 sm:p-7 border border-[rgba(36,27,21,0.1)]">
                <div className="flex flex-col flex-1">
                  <div className="flex justify-center py-2">
                    <ProductCircleCard
                      product={product}
                      sizeClass="w-44 h-44 sm:w-48 sm:h-48"
                      showCategoryBadge
                      index={index}
                    />
                  </div>

                  <p className="mt-4 flex-1 text-center text-sm leading-relaxed text-[#6E5846]">
                    {product.shortTagline}
                  </p>

                  <dl className="mt-6 divide-y divide-[rgba(36,27,21,0.12)] border-t border-[rgba(36,27,21,0.12)] text-xs">
                    <div className="py-3 flex items-baseline justify-between gap-4 min-h-[42px]">
                      <dt className="shrink-0 font-semibold uppercase tracking-wider text-[#6E5846]">
                        Origins
                      </dt>
                      <dd className="text-right text-[#241B15] font-medium">
                        {product.specs.origins}
                      </dd>
                    </div>
                    <div className="py-3 flex items-baseline justify-between gap-4 min-h-[56px]">
                      <dt className="shrink-0 font-semibold uppercase tracking-wider text-[#6E5846]">
                        Packing
                      </dt>
                      <dd className="text-right text-[#241B15] font-medium">
                        {product.specs.packaging}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex items-center justify-end border-t border-[rgba(36,27,21,0.12)] pt-4">
                  <Link
                    to={`/contact?product=${product.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#C86D2D] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade"
                  >
                    <span>Request Quote</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
