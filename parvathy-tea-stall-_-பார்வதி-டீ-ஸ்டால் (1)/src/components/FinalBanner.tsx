import { Phone, Navigation } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/stallData';

export function FinalBanner() {
  return (
    <section className="py-16 sm:py-20 bg-[#24140F] text-[#FFF4E5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#4B2415] to-[#24140F] border border-[#E5A13A]/25 p-8 sm:p-12 lg:p-14 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Actions */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFF4E5] leading-tight">
                Your Tea Break Starts Here!
              </h2>

              <p
                lang="ta"
                className="font-tamil mt-3 text-xl sm:text-2xl font-semibold text-[#E5A13A]"
              >
                உங்கள் டீ நேரம் இங்கே தொடங்குகிறது!
              </p>

              <p className="mt-4 text-base sm:text-lg text-[#FFF4E5]/85 leading-relaxed max-w-xl">
                Good tea, tasty snacks, and memorable moments. Visit Parvathy Tea Stall
                today!
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#E5A13A] text-[#24140F] font-semibold text-base hover:bg-[#f0b14f] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF4E5]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl border border-[#FFF4E5]/35 text-[#FFF4E5] font-semibold text-base hover:bg-[#FFF4E5]/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A]"
                >
                  <Navigation className="w-4 h-4 text-[#E5A13A]" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Right Tea Cup Visual with Decorative Steam */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5A13A]/30 shadow-xl">
                <img
                  src={IMAGES.heroTea}
                  alt="Steaming glass of traditional hot tea at Parvathy Tea Stall"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#24140F]/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
                {/* Subtle animated steam */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-1/2 flex justify-center gap-3"
                  aria-hidden="true"
                >
                  <span className="w-2.5 h-16 rounded-full bg-gradient-to-t from-[#FFF4E5]/30 to-transparent blur-sm animate-steam-slow" />
                  <span className="w-3 h-20 rounded-full bg-gradient-to-t from-[#FFF4E5]/35 to-transparent blur-sm animate-steam-medium" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
