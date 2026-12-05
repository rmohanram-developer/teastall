import { Coffee, Utensils, HeartHandshake } from 'lucide-react';
import { IMAGES } from '../data/stallData';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FFF4E5]/65 border-b border-[#4B2415]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Authentic Tea Stall Image */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#4B2415]/12 bg-[#4B2415]/10 shadow-sm min-h-[300px] sm:min-h-[380px]">
              <img
                src={IMAGES.aboutStall}
                alt="Welcoming serving counter at Parvathy Tea Stall with hot glass cups of tea, kuzhi paniyaram, and golden mini bondas"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lg:h-full"
              />
            </div>
          </div>

          {/* Right: Editorial Storytelling Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#587447]">
              About Our Tea Stall
            </p>

            <h2 className="font-display mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#4B2415]">
              A Little Place Full of Great Taste
            </h2>

            <p
              lang="ta"
              className="font-tamil mt-2 text-lg sm:text-xl font-semibold text-[#4B2415]/85"
            >
              சுவையும் அன்பும் நிறைந்த இடம்
            </p>

            <div className="mt-6 space-y-4 text-base text-[#24140F]/85 leading-relaxed">
              <p>
                Welcome to <strong className="font-semibold text-[#4B2415]">Parvathy Tea Stall</strong>{' '}
                (<span lang="ta" className="font-tamil">பார்வதி டீ ஸ்டால்</span>) in Sellappampatty—a
                friendly neighbourhood stop where every glass of tea and plate of snacks is
                served with genuine Tamil hospitality.
              </p>
              <p>
                Whether you are pausing for a morning cup of flavorful tea, enjoying hot
                coffee with crispy mini bondas, or stopping by for our popular kuzhi
                paniyaram paired with kadalai chutney, you will find freshly prepared flavours
                and a warm welcome waiting at the counter.
              </p>
              <p>
                Built for everyday comfort and quick refreshments, our stall offers a variety
                of traditional South Indian snacks alongside dine-in and convenient takeaway
                service.
              </p>
            </div>

            {/* Clean unboxed key highlights separated by hairlines */}
            <div className="mt-8 pt-6 border-t border-[#4B2415]/15 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="flex items-start gap-3">
                <Coffee className="w-5 h-5 text-[#4B2415] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#4B2415]">Hot Tea &amp; Coffee</p>
                  <p className="text-xs text-[#24140F]/70 mt-0.5">Served fresh and aromatic</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Utensils className="w-5 h-5 text-[#587447] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#4B2415]">Homemade-Style Snacks</p>
                  <p className="text-xs text-[#24140F]/70 mt-0.5">Kuzhi paniyaram &amp; mini bonda</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-[#E5A13A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#4B2415]">Warm Hospitality</p>
                  <p className="text-xs text-[#24140F]/70 mt-0.5">Dine-in &amp; quick takeaway</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
