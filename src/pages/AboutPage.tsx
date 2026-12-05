import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const CAPABILITY_PILLARS = [
  {
    title: 'Global Supply-Chain Network',
    description:
      'Long-standing relationships with vetted growers, shellers, and processors across major agricultural origins enable consistent year-round sourcing.',
  },
  {
    title: 'Quality & Grading Discipline',
    description:
      'Every commodity lot is aligned to clear commercial grading, moisture benchmarks, and clean export-grade packaging specifications.',
  },
  {
    title: 'Agreed-Timeframe Delivery',
    description:
      'Our experienced operations team coordinates documentation and logistics so shipments meet agreed commercial schedules.',
  },
  {
    title: 'Competitive Trade Terms',
    description:
      'Focused wholesale execution allows responsive pricing for regional distributors, food processors, and international trading partners.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#E3D5C0] py-14 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal immediate>
          <header className="max-w-3xl space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-[#241B15]">
              Built on Customer Understanding &amp; Global Supply Reliability.
            </h1>
          </header>
        </Reveal>

        {/* Core Brochure Narrative */}
        <Reveal immediate delay={0.08}>
          <section className="mt-12 rounded-sm bg-[#DAC09B] p-8 sm:p-12 border border-[rgba(36,27,21,0.12)]">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-serif text-2xl sm:text-3xl font-medium leading-snug text-[#241B15]">
                  S V Global Trading L.L.C. is a Dubai-based company supported by a
                  team of experienced professionals who understand our customers’
                  requirements and work to meet them within the agreed timeframe and
                  at competitive prices.
                </p>
                <p className="text-base leading-relaxed text-[#6E5846]">
                  Over the years, we have grown to serve clients around the world and
                  become an international trading company. We deal in nuts, dried
                  fruits, spices, pulses, chocolates, rice, cooking oils, local and
                  imported eggs (India, Turkey, Egypt, and GCC countries), and
                  related wholesale products—all sourced from trusted supply-chain
                  partners worldwide.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-sm bg-[#E3D5C0] p-6 sm:p-8 space-y-4 border border-[rgba(36,27,21,0.1)]">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C86D2D]">
                  Core Traded Categories
                </h2>
                <ul className="divide-y divide-[rgba(36,27,21,0.1)] text-sm font-medium text-[#241B15]">
                  <li className="flex items-center justify-between py-2.5">
                    <span>Tree Nuts &amp; Kernels</span>
                    <span className="text-xs text-[#6E5846]">Inshell, Raw &amp; Roasted</span>
                  </li>
                  <li className="flex items-center justify-between py-2.5">
                    <span>Seeds</span>
                    <span className="text-xs text-[#6E5846]">Sunflower &amp; Pumpkin Seeds</span>
                  </li>
                  <li className="flex items-center justify-between py-2.5">
                    <span>Dried Fruits</span>
                    <span className="text-xs text-[#6E5846]">Black &amp; Golden Raisins</span>
                  </li>
                  <li className="flex items-center justify-between py-2.5">
                    <span>Grains, Pulses &amp; Edible Oils</span>
                    <span className="text-xs text-[#6E5846]">Bulk Export Lots</span>
                  </li>
                  <li className="flex items-center justify-between py-2.5">
                    <span>Egg Trading</span>
                    <span className="text-xs text-[#6E5846]">Local, India, Turkey, Egypt &amp; GCC</span>
                  </li>
                  <li className="flex items-center justify-between pt-2.5">
                    <span>Spices &amp; Chocolates</span>
                    <span className="text-xs text-[#6E5846]">Global Supply</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Hairline-ruled Trade Pillars */}
        <section className="mt-16">
          <Reveal>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241B15]">
              How We Operate
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITY_PILLARS.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={index * 0.06}
                className="border-t border-[rgba(36,27,21,0.22)] pt-5"
              >
                <h3 className="font-serif text-2xl font-semibold text-[#241B15]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6E5846]">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <Reveal className="mt-16 flex flex-wrap items-center gap-4">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-sm bg-[#C86D2D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade"
          >
            <span>Explore Trade Catalog</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm border border-[#241B15] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15] hover:bg-[#DAC09B] transition-trade"
          >
            <span>Submit Trade Inquiry</span>
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
