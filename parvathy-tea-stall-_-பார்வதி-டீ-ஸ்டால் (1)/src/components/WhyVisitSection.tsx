import { Sparkles, Coffee, Cookie, Store } from 'lucide-react';

const VISIT_REASONS = [
  {
    id: 'traditional-taste',
    title: 'Traditional Taste',
    description:
      'Authentic South Indian tea stall flavours prepared with care and a welcoming neighbourhood touch.',
    icon: Sparkles,
  },
  {
    id: 'tea-and-coffee',
    title: 'Tea & Coffee',
    description:
      'Flavorful hot tea, refreshing lemon tea, and fresh hot coffee poured for a comforting break.',
    icon: Coffee,
  },
  {
    id: 'variety-of-snacks',
    title: 'Variety of Snacks',
    description:
      'Enjoy popular kuzhi paniyaram with kadalai chutney, crisp mini bonda, and traditional snacks.',
    icon: Cookie,
  },
  {
    id: 'dine-in-takeaway',
    title: 'Dine-in & Takeaway',
    description:
      'Stop by for a quick dine-in refreshment at our counter or pick up freshly packed takeaway.',
    icon: Store,
  },
] as const;

export function WhyVisitSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#587447]">
            Why Visit Us?
          </p>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#4B2415]">
            Everyday Comfort, Served Hot
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VISIT_REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.id}
                className="rounded-2xl bg-white border border-[#4B2415]/12 p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF4E5] border border-[#E5A13A]/35 flex items-center justify-center text-[#4B2415]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-[#4B2415]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm text-[#24140F]/80 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
