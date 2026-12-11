import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-[#490A12]/95 backdrop-blur-md border-b border-[#D9C66A]/25'
          : 'bg-[#650D16] border-b border-[#D9C66A]/20'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Custom Brand Logo */}
        <a
          href="#home"
          className="text-sm font-bold tracking-[0.14em] text-[#F5E99B] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 sm:text-base"
        >
          {PROFILE.brandLogo}
        </a>

        {/* Zone 2: Primary Text Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-xs font-semibold tracking-[0.16em] text-[#FFF2BD]/90 transition-colors duration-200 hover:text-[#F5E99B] whitespace-nowrap shrink-0"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#F5E99B] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 border border-[#D9C66A] bg-[#D9C66A] px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#35070D] transition-colors duration-200 hover:bg-[#F5E99B] hover:border-[#F5E99B] whitespace-nowrap shrink-0"
          >
            <span>LET&apos;S CONNECT</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#D9C66A]/45 text-[#F5E99B] transition-colors hover:bg-[#490A12] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between bg-[#35070D] px-6 py-8 border-t border-[#D9C66A]/25 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#D9C66A]/15">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 text-2xl font-bold tracking-wide text-[#F5E99B] transition-colors hover:text-[#FFF2BD]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#D9C66A]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#D9C66A]/20">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-[#D9C66A] px-6 py-3.5 text-sm font-bold tracking-[0.14em] text-[#35070D] transition-colors hover:bg-[#F5E99B]"
              >
                <span>LET&apos;S CONNECT</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
