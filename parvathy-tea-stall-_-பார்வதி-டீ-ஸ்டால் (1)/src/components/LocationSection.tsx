import { useState } from 'react';
import {
  MapPin,
  Phone,
  Navigation,
  Clock,
  Check,
  Copy,
  Utensils,
  ShoppingBag,
  XCircle,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/stallData';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#587447]">
            Location &amp; Contact
          </p>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#4B2415]">
            Come Visit Us!
          </h2>
          <p className="mt-3 text-base text-[#24140F]/80 leading-relaxed">
            Drop by our shop in Sellappampatty for a hot cup of tea, fresh coffee, or
            traditional South Indian snacks.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Address, Phone, Services, Hours Note, Action Buttons */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#4B2415]/12 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#4B2415]">
                  {BUSINESS_INFO.name}
                </h3>
                <p lang="ta" className="font-tamil text-sm font-medium text-[#4B2415]/75 mt-1">
                  {BUSINESS_INFO.tamilName}
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 pt-5 border-t border-[#4B2415]/10">
                <MapPin className="w-5 h-5 text-[#4B2415] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4B2415]/65">
                    Shop Address
                  </p>
                  <address className="not-italic mt-1 text-base text-[#24140F] leading-relaxed">
                    {BUSINESS_INFO.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B2415] hover:text-[#587447] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A] rounded-sm"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#587447]" aria-hidden="true" />
                        <span className="text-[#587447]">Address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy full address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 pt-5 border-t border-[#4B2415]/10">
                <Phone className="w-5 h-5 text-[#4B2415] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4B2415]/65">
                    Phone Number
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block text-lg font-semibold text-[#4B2415] hover:text-[#587447] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneShort}
                  </a>
                  <p className="text-xs text-[#24140F]/65 mt-0.5 tabular-nums">
                    International format: {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </div>

              {/* Service Availability (Explicitly Dine-in & Takeaway; Delivery Not Available) */}
              <div className="pt-5 border-t border-[#4B2415]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4B2415]/65 mb-3">
                  Service Options
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  <span className="inline-flex items-center gap-2 font-medium text-[#587447]">
                    <Utensils className="w-4 h-4" aria-hidden="true" />
                    <span>Dine-in Available</span>
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium text-[#587447]">
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Takeaway Available</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#24140F]/65">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Delivery Not Available</span>
                  </span>
                </div>
              </div>

              {/* Opening Hours Note */}
              <div className="flex items-start gap-3.5 pt-5 border-t border-[#4B2415]/10">
                <Clock className="w-5 h-5 text-[#4B2415] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4B2415]/65">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-sm text-[#24140F]/85">
                    Please check{' '}
                    <a
                      href={BUSINESS_INFO.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#4B2415] underline decoration-[#E5A13A] underline-offset-4 hover:text-[#587447]"
                    >
                      Google Maps
                    </a>{' '}
                    for current opening hours before visiting.
                  </p>
                </div>
              </div>
            </div>

            {/* Functional Action Buttons */}
            <div className="mt-8 pt-6 border-t border-[#4B2415]/10 flex flex-col sm:flex-row gap-3.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#4B2415] text-[#FFF4E5] font-semibold text-sm sm:text-base hover:bg-[#24140F] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A]"
              >
                <Phone className="w-4 h-4 text-[#E5A13A]" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E5A13A] text-[#24140F] font-semibold text-sm sm:text-base hover:bg-[#f0b14f] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2415]"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Google Maps Direction Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#4B2415] text-[#FFF4E5] p-6 sm:p-8 flex flex-col justify-between border border-[#4B2415]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E5A13A]">
                Sellappampatty · Tamil Nadu
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold">
                Find Us at Sri Sakthi Vinayaka Complex
              </h3>
              <p className="mt-3 text-sm text-[#FFF4E5]/80 leading-relaxed">
                Located in Bommaikuttaimedu, Sellappampatty. Tap below to open turn-by-turn
                directions and current shop hours directly in Google Maps.
              </p>
            </div>

            {/* Clean Architectural Map Pin Illustration */}
            <div className="my-8 rounded-xl bg-[#24140F]/55 border border-[#FFF4E5]/12 p-6">
              <svg
                viewBox="0 0 360 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
                aria-hidden="true"
              >
                <path
                  d="M0 45H360M0 95H360M0 140H360"
                  stroke="#FFF4E5"
                  strokeOpacity="0.1"
                  strokeWidth="1.5"
                />
                <path
                  d="M65 0V180M180 0V180M290 0V180"
                  stroke="#FFF4E5"
                  strokeOpacity="0.1"
                  strokeWidth="1.5"
                />
                <path
                  d="M20 150C90 120 155 110 215 95C265 82 315 55 345 30"
                  stroke="#E5A13A"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <circle cx="180" cy="95" r="28" fill="#E5A13A" fillOpacity="0.16" />
                <circle cx="180" cy="95" r="14" fill="#E5A13A" />
                <circle cx="180" cy="95" r="5" fill="#24140F" />
              </svg>
              <p className="mt-3 text-center text-xs text-[#FFF4E5]/85 font-medium">
                Bommaikuttaimedu, Sellappampatty, TN 637019
              </p>
            </div>

            <a
              href={BUSINESS_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#E5A13A]/60 text-[#FFF4E5] font-semibold text-sm hover:bg-[#E5A13A] hover:text-[#24140F] transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
