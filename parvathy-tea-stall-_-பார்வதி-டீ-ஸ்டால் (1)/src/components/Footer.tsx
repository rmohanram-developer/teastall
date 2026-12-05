import { Phone, MapPin } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/stallData';
import { TeaCupLogo } from './TeaCupLogo';

export function Footer() {
  return (
    <footer className="bg-[#1A0E0A] text-[#FFF4E5]/85 border-t border-[#FFF4E5]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <TeaCupLogo className="w-10 h-10 shrink-0" />
              <div>
                <p className="font-display text-xl font-bold text-[#FFF4E5]">
                  {BUSINESS_INFO.name}
                </p>
                <p lang="ta" className="font-tamil text-sm text-[#E5A13A]">
                  {BUSINESS_INFO.tamilName}
                </p>
              </div>
            </a>
            <p className="mt-4 text-sm text-[#FFF4E5]/75 leading-relaxed max-w-sm">
              A traditional Tamil Nadu tea stall in Sellappampatty serving hot tea,
              fresh coffee, kuzhi paniyaram with kadalai chutney, mini bonda, and
              delicious snacks for dine-in and takeaway.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E5A13A]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FFF4E5]/80 hover:text-[#E5A13A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E5A13A]">
              Visit or Call
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#FFF4E5]/80">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#E5A13A] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  {BUSINESS_INFO.fullAddress}
                </address>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E5A13A] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#E5A13A] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FFF4E5]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF4E5]/60">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name} (
            <span lang="ta" className="font-tamil">
              {BUSINESS_INFO.tamilName}
            </span>
            ). All rights reserved.
          </p>
          <p>Dine-in &amp; Takeaway · Sellappampatty, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
