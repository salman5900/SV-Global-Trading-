import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import harvestSackImg from '../assets/hero/harvest-sack.webp';

interface HeroSectionProps {
  onExploreCatalog?: () => void;
}

export function HeroSection({ onExploreCatalog }: HeroSectionProps) {
  return (
    <section
      aria-label="S V Global Trading L.L.C. Hero"
      className="relative overflow-hidden bg-[#E3D5C0]"
    >
      <div className="relative mx-auto grid min-h-[calc(100vh-74px)] max-w-[1380px] grid-cols-1 items-center gap-8 px-5 pt-10 pb-12 sm:px-8 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-0">
        {/* Left editorial typography & staggered GPU entrance */}
        <div className="lg:col-span-6 lg:py-16 space-y-6 z-20">
          <h1 className="hero-enter-h1 font-serif text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.01] tracking-[-0.02em] text-[#241B15]">
            Global Harvests,{' '}
            <span className="italic font-normal text-[#C86D2D]">Sourced</span>{' '}
            at Trade Scale.
          </h1>

          <p className="hero-enter-sub max-w-xl text-base sm:text-lg leading-relaxed text-[#6E5846]">
            S V Global Trading L.L.C. partners with international growers and
            producers to supply wholesale nuts, dried fruits, pulses, rice,
            cooking oils, chocolates, and fresh local &amp; imported eggs within
            agreed timeframes.
          </p>

          <div className="hero-enter-cta flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onExploreCatalog}
              className="group inline-flex items-center gap-2.5 rounded-sm bg-[#C86D2D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D2D]"
            >
              <span>Explore Product Lines</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-y-[3px]" />
            </button>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-sm border border-[rgba(36,27,21,0.28)] bg-transparent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15] hover:bg-[#DAC09B] transition-trade focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D2D]"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px]" />
            </Link>
          </div>
        </div>

        {/* Right visual composition: unified GPU gravity settle + ambient float */}
        <div className="lg:col-span-6 lg:self-start lg:-mt-px relative flex items-start justify-center lg:pb-12">
          <div className="hero-gravity-settle relative flex w-full items-start justify-center">
            {/* Wide-radius multi-stop ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 h-[680px] w-[680px] sm:h-[780px] sm:w-[780px]"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(218, 192, 155, 0.46) 0%, rgba(218, 192, 155, 0.30) 24%, rgba(222, 201, 171, 0.16) 46%, rgba(225, 209, 185, 0.05) 66%, rgba(227, 213, 192, 0) 84%)',
              }}
            />

            {/* Unified wrapper containing both ground contact shadow and sack layers (stationary after entrance) */}
            <div className="relative flex w-full items-start justify-center">
              {/* Ground contact shadow beneath the sack and spilled nuts */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 lg:bottom-0 left-1/2 -translate-x-1/2 h-24 w-[92%] max-w-[500px]"
                style={{
                  background:
                    'radial-gradient(closest-side, rgba(36, 27, 21, 0.18) 0%, rgba(36, 27, 21, 0.09) 38%, rgba(36, 27, 21, 0.02) 70%, rgba(36, 27, 21, 0) 100%)',
                }}
              />

              {/* Layered image container: top tucks behind navbar on desktop; subtle bottom fade */}
              <div className="relative z-10 w-full max-w-[440px] lg:max-w-[530px] select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_7%,#000_85%,rgba(0,0,0,0.45)_95%,transparent_100%)] lg:[mask-image:linear-gradient(to_bottom,#000_0%,#000_86%,rgba(0,0,0,0.45)_95%,transparent_100%)]">
                {/* Optical DOF outer/background layer */}
                <img
                  src={harvestSackImg}
                  alt=""
                  aria-hidden="true"
                  width={824}
                  height={1024}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full max-h-[460px] sm:max-h-[540px] lg:max-h-[650px] h-auto object-contain object-top blur-[1.5px] opacity-95"
                />

                {/* Crisp foreground/central focal layer */}
                <img
                  src={harvestSackImg}
                  alt="Assorted almonds, walnuts, cashews, peanuts, and hazelnuts falling into a woven burlap sack"
                  width={824}
                  height={1024}
                  decoding="async"
                  fetchPriority="high"
                  className="absolute inset-0 w-full h-full object-contain object-top"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 68% 62% at 54% 64%, #000 44%, rgba(0,0,0,0.6) 70%, transparent 94%)',
                    maskImage:
                      'radial-gradient(ellipse 68% 62% at 54% 64%, #000 44%, rgba(0,0,0,0.6) 70%, transparent 94%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth bottom atmospheric merge into #E3D5C0 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-32 sm:h-40 bg-gradient-to-b from-transparent via-[#E3D5C0]/75 to-[#E3D5C0]"
      />
    </section>
  );
}
