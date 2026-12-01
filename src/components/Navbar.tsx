import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Product', to: '/products' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const;

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#E3D5C0]/95 backdrop-blur-sm border-b border-[rgba(36,27,21,0.14)]">
      <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C86D2D] rounded-sm"
          aria-label="S V Global Trading L.L.C. Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop navigation: Product, About, Contact */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'relative py-2 text-[14px] font-medium tracking-[0.08em] uppercase transition-trade',
                  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C86D2D] rounded-sm',
                  isActive
                    ? 'text-[#241B15]'
                    : 'text-[#6E5846] hover:text-[#241B15]',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={[
                      'absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#C86D2D] transition-transform duration-200 origin-left',
                      isActive ? 'scale-x-100' : 'scale-x-0',
                    ].join(' ')}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(36,27,21,0.18)] text-[#241B15] hover:bg-[#DAC09B] transition-trade"
        >
          <motion.span
            key={mobileOpen ? 'close' : 'menu'}
            initial={{ rotate: -45, opacity: 0.4, scale: 0.85 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="inline-flex"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.span>
        </button>
      </div>

      {/* Mobile animated tumble-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
            className="md:hidden overflow-hidden border-t border-[rgba(36,27,21,0.12)] bg-[#E3D5C0]"
          >
            <ul className="flex flex-col gap-1 px-5 py-5" style={{ perspective: 600 }}>
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: -14, rotateX: -16 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.28,
                    delay: 0.04 + idx * 0.06,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <NavLink
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      [
                        'flex items-center justify-between py-3 px-3 text-base font-medium tracking-[0.06em] uppercase border-b border-[rgba(36,27,21,0.08)] transition-trade',
                        isActive
                          ? 'text-[#C86D2D] bg-[#DAC09B]/55'
                          : 'text-[#241B15] hover:bg-[#DAC09B]/40',
                      ].join(' ')
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
