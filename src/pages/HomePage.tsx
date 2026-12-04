import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ProductConstellation } from '../components/ProductConstellation';
import { Reveal } from '../components/Reveal';

export function HomePage() {
  const scrollToCatalog = () => {
    const target = document.getElementById('product-constellation');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <HeroSection onExploreCatalog={scrollToCatalog} />

      <ProductConstellation />

      {/* Editorial About Band */}
      <section className="border-t border-[rgba(36,27,21,0.12)] bg-[#DAC09B]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-[#241B15]">
                International Supply Backed by Trade Discipline.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-[#6E5846]">
                Supported by experienced professionals, S V Global Trading L.L.C.
                sources nuts, dried fruits, pulses, rice, cooking oils,
                chocolates, and local &amp; imported eggs from trusted partners
                worldwide—delivering within agreed timeframes at competitive
                wholesale pricing.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#241B15] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15] hover:bg-[#241B15] hover:text-[#FAF6F0] transition-trade"
                >
                  <span>About Our Company</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6 grid grid-cols-1 gap-8 sm:grid-cols-3 pt-2">
              <Reveal delay={0.05} className="border-t border-[rgba(36,27,21,0.22)] pt-4 space-y-2">
                <h3 className="font-serif text-2xl font-semibold text-[#241B15]">
                  Global Origins
                </h3>
                <p className="text-sm leading-relaxed text-[#6E5846]">
                  Direct sourcing partnerships across primary harvest regions.
                </p>
              </Reveal>

              <Reveal delay={0.12} className="border-t border-[rgba(36,27,21,0.22)] pt-4 space-y-2">
                <h3 className="font-serif text-2xl font-semibold text-[#241B15]">
                  Verified Grading
                </h3>
                <p className="text-sm leading-relaxed text-[#6E5846]">
                  Calibrated export specifications tailored to buyer contracts.
                </p>
              </Reveal>

              <Reveal delay={0.18} className="border-t border-[rgba(36,27,21,0.22)] pt-4 space-y-2">
                <h3 className="font-serif text-2xl font-semibold text-[#241B15]">
                  On-Time Dispatch
                </h3>
                <p className="text-sm leading-relaxed text-[#6E5846]">
                  Reliable execution within agreed commercial timeframes.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Trade Inquiry CTA Band */}
      <section className="border-t border-[rgba(36,27,21,0.12)] bg-[#E3D5C0] py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col items-start justify-between gap-8 rounded-sm bg-[#DAC09B] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241B15]">
                Ready to source container or consolidated lots?
              </h2>
              <p className="text-sm sm:text-base text-[#6E5846]">
                Share your target Product Line, grade preference, and destination
                port for a prompt wholesale quotation.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-sm bg-[#C86D2D] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade"
            >
              <span>Open Trade Inquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
