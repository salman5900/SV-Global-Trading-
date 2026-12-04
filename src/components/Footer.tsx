import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-[rgba(36,27,21,0.14)] bg-[#DAC09B]/45 text-[#241B15]">
      <div className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" aria-label="S V Global Trading L.L.C. Home">
              <BrandLogo />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-[#6E5846]">
              International wholesale trading partner supplying nuts, dried fruits,
              pulses, rice, cooking oils, chocolates, and fresh local &amp;
              imported eggs from trusted global origins.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E5846]">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link
                  to="/products"
                  className="hover:text-[#C86D2D] transition-trade"
                >
                  Product Catalog
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#C86D2D] transition-trade"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#C86D2D] transition-trade"
                >
                  Trade Inquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E5846]">
              Wholesale Inquiries
            </h2>
            <p className="text-sm text-[#6E5846] leading-relaxed">
              Submit bulk commodity inquiries directly for container-load and
              regional wholesale quotes.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-[#C86D2D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade"
            >
              <span>Request Trade Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[rgba(36,27,21,0.12)] pt-6 text-xs text-[#6E5846] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} S V Global Trading L.L.C. All rights reserved.</p>
          <p className="tracking-wide uppercase">International Wholesale Trade</p>
        </div>
      </div>
    </footer>
  );
}
