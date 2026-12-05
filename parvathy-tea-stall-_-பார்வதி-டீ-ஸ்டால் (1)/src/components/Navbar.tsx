import { useState, useEffect } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/stallData';
import { TeaCupLogo } from './TeaCupLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FFF9F0]/95 backdrop-blur-md border-[#4B2415]/12 shadow-sm'
          : 'bg-[#FFF9F0] border-[#4B2415]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A] rounded-lg py-1"
        >
          <TeaCupLogo className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="flex items-baseline gap-2 whitespace-nowrap">
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#4B2415]">
              {BUSINESS_INFO.name}
            </span>
            <span
              lang="ta"
              className="hidden sm:inline font-tamil text-xs font-medium text-[#4B2415]/75"
            >
              {BUSINESS_INFO.tamilName}
            </span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#24140F]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#4B2415] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#E5A13A] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#4B2415] text-[#FFF4E5] text-sm font-semibold hover:bg-[#24140F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A]"
          >
            <MapPin className="w-4 h-4 text-[#E5A13A]" aria-hidden="true" />
            <span>Visit Our Shop</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#4B2415]/15 text-[#4B2415] hover:bg-[#4B2415]/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#FFF9F0] border-t border-[#4B2415]/12 px-4 pt-3 pb-5 shadow-lg"
        >
          <div className="mb-3 pb-3 border-b border-[#4B2415]/10 sm:hidden">
            <p lang="ta" className="font-tamil text-sm font-medium text-[#4B2415]/80">
              {BUSINESS_INFO.tamilName}
            </p>
          </div>
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-[#24140F] hover:bg-[#4B2415]/8 hover:text-[#4B2415] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-[#4B2415]/10">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#4B2415] text-[#FFF4E5] text-sm font-semibold hover:bg-[#24140F] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#E5A13A]" aria-hidden="true" />
              <span>Visit Our Shop</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
