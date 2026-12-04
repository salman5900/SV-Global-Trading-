import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion, useIsPresent } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  PRODUCT_LINES,
  buildWhatsAppUrl,
  getProductBySlug,
} from '../data/products';
import { PRODUCT_IMAGES, preloadProductImage } from '../data/productImages';
import { useProductModal, type MorphOrigin } from '../context/ProductModalContext';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function ProductFullscreenOverlay() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { morphOrigin: contextOrigin, closeProduct } = useProductModal();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isPresent = useIsPresent();
  const [clipSettled, setClipSettled] = useState(false);

  const product = getProductBySlug(slug);
  const state = location.state as {
    morphOrigin?: MorphOrigin;
    backgroundLocation?: typeof location;
  } | null;

  const origin = useMemo<MorphOrigin>(() => {
    const candidate = state?.morphOrigin ?? contextOrigin;
    if (candidate) return candidate;
    return {
      x: typeof window !== 'undefined' ? window.innerWidth / 2 : 640,
      y: typeof window !== 'undefined' ? window.innerHeight / 2 : 360,
      radius: 0,
    };
  }, [contextOrigin, state?.morphOrigin]);

  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const maxRadius = useMemo(() => {
    const dx = Math.max(origin.x, viewport.w - origin.x);
    const dy = Math.max(origin.y, viewport.h - origin.y);
    return Math.ceil(Math.hypot(dx, dy)) + 80;
  }, [origin.x, origin.y, viewport.h, viewport.w]);

  const currentIndex = PRODUCT_LINES.findIndex((p) => p.slug === slug);
  const prevProduct =
    currentIndex >= 0
      ? PRODUCT_LINES[(currentIndex - 1 + PRODUCT_LINES.length) % PRODUCT_LINES.length]
      : null;
  const nextProduct =
    currentIndex >= 0
      ? PRODUCT_LINES[(currentIndex + 1) % PRODUCT_LINES.length]
      : null;

  useEffect(() => {
    if (prevProduct) preloadProductImage(prevProduct.slug);
    if (nextProduct) preloadProductImage(nextProduct.slug);
  }, [prevProduct, nextProduct]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeProduct();
      } else if (event.key === 'ArrowRight' && nextProduct) {
        navigate(`/products/${nextProduct.slug}`, {
          replace: true,
          state: { backgroundLocation: state?.backgroundLocation, morphOrigin: origin },
        });
      } else if (event.key === 'ArrowLeft' && prevProduct) {
        navigate(`/products/${prevProduct.slug}`, {
          replace: true,
          state: { backgroundLocation: state?.backgroundLocation, morphOrigin: origin },
        });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeProduct, navigate, nextProduct, origin, prevProduct, state?.backgroundLocation]);

  if (!product) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#E3D5C0] px-6 text-center">
        <h1 className="font-serif text-4xl font-semibold text-[#241B15]">
          Product Line Not Found
        </h1>
        <p className="mt-3 text-sm text-[#6E5846]">
          The requested commodity could not be located in our Trade Catalog.
        </p>
        <button
          type="button"
          onClick={() => navigate('/products', { replace: true })}
          className="mt-6 rounded-sm bg-[#C86D2D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade"
        >
          Back to Trade Catalog
        </button>
      </div>
    );
  }

  const imageSrc = PRODUCT_IMAGES[product.slug];
  const whatsappUrl = buildWhatsAppUrl(
    `Hello S V Global Trading L.L.C., I would like a wholesale quote for ${product.name} (${product.category}).`
  );

  const switchProduct = (targetSlug: string) => {
    navigate(`/products/${targetSlug}`, {
      replace: true,
      state: {
        backgroundLocation: state?.backgroundLocation,
        morphOrigin: origin,
      },
    });
  };

  const specRows = [
    { label: 'Typical Origins', value: product.specs.origins },
    { label: 'Available Grades', value: product.specs.grades },
    { label: 'Bulk Packaging', value: product.specs.packaging },
    { label: 'Shelf Life & Storage', value: product.specs.shelfLife },
  ];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      initial={{
        clipPath: `circle(${origin.radius}px at ${origin.x}px ${origin.y}px)`,
        opacity: 1,
        filter: 'blur(0px)',
      }}
      animate={{
        clipPath: `circle(${maxRadius}px at ${origin.x}px ${origin.y}px)`,
        opacity: 1,
        filter: 'blur(0px)',
        transition: {
          duration: 0.72,
          ease: EASE_OUT_EXPO,
        },
      }}
      exit={{
        clipPath: `circle(${origin.radius}px at ${origin.x}px ${origin.y}px)`,
        opacity: [1, 0.92, 0],
        filter: ['blur(0px)', 'blur(5px)', 'blur(12px)'],
        transition: {
          duration: 0.62,
          ease: EASE_OUT_EXPO,
          opacity: { times: [0, 0.5, 1], duration: 0.62, ease: 'easeOut' },
          filter: { times: [0, 0.4, 1], duration: 0.62, ease: 'easeOut' },
        },
      }}
      onAnimationComplete={() => {
        if (isPresent) setClipSettled(true);
      }}
      className={[
        'fixed inset-0 z-50 overflow-y-auto bg-[#E3D5C0] text-[#241B15]',
        clipSettled && isPresent ? 'modal-clip-settled' : '',
      ].join(' ')}
    >
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
        {/* Left side: Full-bleed edge-to-edge macro photo blending seamlessly into #E3D5C0 */}
        <div className="relative h-72 sm:h-96 lg:col-span-6 lg:sticky lg:top-0 lg:h-screen overflow-hidden bg-[#DAC09B]">
          <motion.img
            key={product.slug}
            src={imageSrc}
            alt={product.name}
            decoding="async"
            initial={{ scale: 1.05, opacity: 0.85 }}
            animate={
              isPresent
                ? { scale: 1, opacity: 1 }
                : { scale: 1.04, opacity: 0.35, filter: 'blur(8px)' }
            }
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="h-full w-full object-cover object-center"
          />

          {/* Seamless desktop right-edge blend into #E3D5C0 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-40 lg:block bg-gradient-to-r from-transparent via-[#E3D5C0]/65 to-[#E3D5C0]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-72 lg:block bg-gradient-to-r from-transparent to-[#E3D5C0]/35"
          />

          {/* Soft vertical top/bottom integration on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-20 lg:block bg-gradient-to-b from-[#E3D5C0]/35 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-20 lg:block bg-gradient-to-t from-[#E3D5C0]/40 to-transparent"
          />

          {/* Seamless mobile bottom blend into #E3D5C0 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 lg:hidden bg-gradient-to-b from-transparent via-[#E3D5C0]/60 to-[#E3D5C0]"
          />
        </div>

        {/* Right side: Fades & blurs out cleanly first on close so shrinking circle never flashes text */}
        <motion.div
          animate={
            isPresent
              ? { opacity: 1, filter: 'blur(0px)' }
              : {
                  opacity: 0,
                  filter: 'blur(8px)',
                  transition: { duration: 0.18, ease: 'easeOut' },
                }
          }
          className="lg:col-span-6 flex flex-col justify-between px-5 py-6 sm:px-10 sm:py-10 lg:px-14 lg:py-10"
        >
          {/* Top navigation controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
              {product.category}
            </span>

            <div className="flex items-center gap-2">
              {prevProduct && (
                <button
                  type="button"
                  onClick={() => switchProduct(prevProduct.slug)}
                  aria-label={`Previous product: ${prevProduct.name}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[rgba(36,27,21,0.18)] px-3 text-xs font-medium text-[#241B15] hover:bg-[#DAC09B] transition-trade"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{prevProduct.name}</span>
                </button>
              )}
              {nextProduct && (
                <button
                  type="button"
                  onClick={() => switchProduct(nextProduct.slug)}
                  aria-label={`Next product: ${nextProduct.name}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[rgba(36,27,21,0.18)] px-3 text-xs font-medium text-[#241B15] hover:bg-[#DAC09B] transition-trade"
                >
                  <span className="hidden sm:inline">{nextProduct.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeProduct}
                aria-label="Close product details"
                className="inline-flex h-9 items-center gap-2 rounded-sm bg-[#241B15] px-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] hover:bg-[#C86D2D] transition-trade"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Product Details */}
          <motion.div
            key={product.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="my-auto py-8 lg:py-10 space-y-8 max-w-2xl"
          >
            <div className="space-y-4">
              <h1
                id="product-modal-title"
                className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-semibold leading-[1.03] tracking-tight text-[#241B15]"
              >
                {product.name}
              </h1>

              <p className="text-lg font-medium leading-relaxed text-[#241B15]/90">
                {product.shortTagline}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#6E5846]">
                {product.description}
              </p>
            </div>

            {/* Clean hairline-ruled wholesale specification table */}
            <div>
              <div className="flex items-baseline justify-between pb-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E5846]">
                  Wholesale Specifications
                </h2>
                <span className="text-[11px] text-[#6E5846]">
                  Indicative export terms
                </span>
              </div>

              <dl className="border-y border-[rgba(36,27,21,0.16)] divide-y divide-[rgba(36,27,21,0.12)]">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#6E5846]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm font-medium text-[#241B15]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => navigate(`/contact?product=${product.slug}`)}
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#C86D2D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade"
              >
                <span>Request Trade Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-sm border border-[#241B15] bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15] hover:bg-[#DAC09B] transition-trade"
              >
                <MessageCircle className="h-4 w-4 text-[#C86D2D]" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Subtle footer indicator */}
          <div className="pt-4 border-t border-[rgba(36,27,21,0.1)] flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#6E5846]">
            <span>S V Global Trading L.L.C.</span>
            <span>
              {String(currentIndex + 1).padStart(2, '0')} / {PRODUCT_LINES.length}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
