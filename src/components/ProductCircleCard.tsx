import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProductLine } from '../data/products';
import {
  PRODUCT_THUMBNAILS,
  preloadProductImage,
} from '../data/productImages';
import { useProductModal } from '../context/ProductModalContext';

interface ProductCircleCardProps {
  product: ProductLine;
  sizeClass?: string;
  showCategoryBadge?: boolean;
  index?: number;
}

const DEFAULT_SIZE_MAP: Record<ProductLine['circleSize'], string> = {
  lg: 'w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60',
  md: 'w-40 h-40 sm:w-44 sm:h-44 lg:w-48 lg:h-48',
  sm: 'w-36 h-36 sm:w-40 sm:h-40 lg:w-40 lg:h-40',
};

export function ProductCircleCard({
  product,
  sizeClass,
  showCategoryBadge = false,
  index = 0,
}: ProductCircleCardProps) {
  const circleRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const { openProduct } = useProductModal();
  const imageSrc = PRODUCT_THUMBNAILS[product.slug];
  const resolvedSize = sizeClass ?? DEFAULT_SIZE_MAP[product.circleSize];

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [imageSrc]);

  const handlePreload = () => {
    preloadProductImage(product.slug);
  };

  return (
    <button
      type="button"
      onClick={() => openProduct(product.slug, circleRef.current)}
      onMouseEnter={handlePreload}
      onFocus={handlePreload}
      aria-label={`Inspect ${product.name} (${product.category}) wholesale specifications`}
      className="group relative inline-flex flex-col items-center text-center focus-visible:outline-none"
    >
      {/* Orbital outer ring + circular image */}
      <div
        ref={circleRef}
        className={[
          'relative rounded-full p-2 transition-transform duration-300 ease-out',
          'bg-[#DAC09B] ring-1 ring-[rgba(36,27,21,0.12)]',
          'group-hover:scale-[1.06] group-hover:ring-2 group-hover:ring-[#C86D2D]',
          'group-focus-visible:scale-[1.06] group-focus-visible:ring-2 group-focus-visible:ring-[#C86D2D]',
          resolvedSize,
        ].join(' ')}
      >
        {/* Animated dashed caramel halo on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#C86D2D]/0 scale-95 opacity-0 transition-all duration-300 group-hover:border-[#C86D2D]/60 group-hover:scale-100 group-hover:opacity-100"
        />

        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#DAC09B]">
          <img
            ref={imgRef}
            src={imageSrc}
            alt={product.name}
            width={480}
            height={480}
            loading={index < 3 ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={[
              'h-full w-full object-cover transition-[transform,opacity] duration-500 ease-out group-hover:scale-110',
              loaded ? 'opacity-100' : 'opacity-0',
            ].join(' ')}
          />

          {/* Subtle hover inspection badge */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-[#241B15]/0 opacity-0 transition-all duration-200 group-hover:bg-[#241B15]/30 group-hover:opacity-100"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-[#C86D2D] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF6F0]">
              <span>Inspect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Clean typographic caption below circle */}
      <div className="mt-4 max-w-[220px] space-y-1">
        {showCategoryBadge && (
          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E5846]">
            {product.category}
          </span>
        )}
        <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#241B15] transition-colors duration-200 group-hover:text-[#C86D2D]">
          {product.name}
        </h3>
      </div>
    </button>
  );
}
