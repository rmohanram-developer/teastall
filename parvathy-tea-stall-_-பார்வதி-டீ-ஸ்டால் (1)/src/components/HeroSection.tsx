import { Star, ArrowRight, Navigation, Coffee } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/stallData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-[#24140F] text-[#FFF4E5] overflow-hidden"
    >
      {/* Full-width background tea photography with measured scrim */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroTea}
          alt="A steaming glass of hot traditional South Indian tea on a wooden counter with golden kuzhi paniyaram and mini bonda in the background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#24140F]/95 via-[#24140F]/82 to-[#24140F]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#24140F]/90 via-transparent to-[#24140F]/40"
          aria-hidden="true"
        />
      </div>

      {/* Decorative rising steam wisps */}
      <div
        className="pointer-events-none absolute right-[18%] sm:right-[24%] lg:right-[26%] bottom-[34%] w-28 h-40 hidden sm:flex items-end justify-center gap-4"
        aria-hidden="true"
      >
        <span className="w-3 h-20 rounded-full bg-gradient-to-t from-[#FFF4E5]/30 to-transparent blur-md animate-steam-slow" />
        <span className="w-4 h-28 rounded-full bg-gradient-to-t from-[#FFF4E5]/35 to-transparent blur-md animate-steam-medium" />
        <span className="w-3 h-24 rounded-full bg-gradient-to-t from-[#FFF4E5]/25 to-transparent blur-md animate-steam-gentle" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          {/* Rating Bar (unboxed typographic lockup) */}
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#FFF4E5]/95 pb-4 mb-6 border-b border-[#E5A13A]/35">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#E5A13A] tabular-nums">
              <Star className="w-4 h-4 fill-[#E5A13A] text-[#E5A13A]" aria-hidden="true" />
              <span>{BUSINESS_INFO.rating}</span>
              <span aria-hidden="true">★</span>
            </span>
            <span className="text-[#FFF4E5]/45" aria-hidden="true">
              |
            </span>
            <span className="tabular-nums">
              {BUSINESS_INFO.reviewCount} Customer Reviews
            </span>
            <span className="text-[#FFF4E5]/45 hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-[#FFF4E5]/80 hidden sm:inline">
              Sellappampatty, Tamil Nadu
            </span>
          </div>

          {/* English & Tamil Headlines */}
          <h1
            className="font-display font-bold tracking-tight text-[#FFF4E5] leading-[1.1]"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
          >
            Every Sip Has a Taste of Tradition!
          </h1>

          <p
            lang="ta"
            className="font-tamil mt-4 text-xl sm:text-2xl font-semibold text-[#E5A13A] tracking-wide"
          >
            ஒவ்வொரு டீயிலும் ஒரு தனி சுவை!
          </p>

          <p className="mt-5 text-base sm:text-lg text-[#FFF4E5]/88 leading-relaxed max-w-xl">
            Fresh tea, delicious traditional snacks, and a warm welcome. Experience the
            taste of Parvathy Tea Stall.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#specialities"
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#E5A13A] text-[#24140F] font-semibold text-base hover:bg-[#f0b14f] transition-all duration-150 shadow-lg shadow-[#24140F]/30 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF4E5]"
            >
              <span>Explore Our Specialities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={BUSINESS_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl border border-[#FFF4E5]/40 bg-[#24140F]/45 text-[#FFF4E5] font-semibold text-base hover:bg-[#FFF4E5]/12 hover:border-[#FFF4E5]/70 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A]"
            >
              <Navigation className="w-4 h-4 text-[#E5A13A]" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Quiet Service & Location Note */}
          <div className="mt-10 pt-6 border-t border-[#FFF4E5]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#FFF4E5]/80">
            <span className="inline-flex items-center gap-2">
              <Coffee className="w-4 h-4 text-[#E5A13A]" aria-hidden="true" />
              <span>Dine-in &amp; Takeaway Available</span>
            </span>
            <span aria-hidden="true" className="text-[#FFF4E5]/30">
              ·
            </span>
            <span>Sri Sakthi Vinayaka Complex, Sellappampatty</span>
          </div>
        </div>
      </div>
    </section>
  );
}
