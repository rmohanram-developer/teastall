import { Star, Quote, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, REVIEW_HIGHLIGHTS } from '../data/stallData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 bg-[#FFF4E5]/65 border-y border-[#4B2415]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Aggregate Google Rating */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#587447]">
              Customer Reviews
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#4B2415]">
              What Our Customers Say
            </h2>
            <p className="mt-3 text-base text-[#24140F]/80 leading-relaxed">
              Summarized feedback highlights from visitors enjoying quick refreshments, hot
              tea, coffee, and traditional snacks at Parvathy Tea Stall.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#4B2415]/14 px-6 py-4 flex items-center gap-5 shrink-0">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-3xl font-bold text-[#4B2415] tabular-nums">
                  {BUSINESS_INFO.rating}
                </span>
                <span className="text-lg font-semibold text-[#4B2415]/60 tabular-nums">
                  / 5 Stars
                </span>
              </div>
              <div className="flex items-center gap-1 mt-1" aria-label="4.2 out of 5 stars">
                {[1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-[#E5A13A] text-[#E5A13A]"
                    aria-hidden="true"
                  />
                ))}
                <Star
                  className="w-4 h-4 fill-[#E5A13A]/35 text-[#E5A13A]"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="h-10 w-px bg-[#4B2415]/15" aria-hidden="true" />

            <div>
              <p className="text-lg font-bold text-[#4B2415] tabular-nums">
                {BUSINESS_INFO.reviewCount}
              </p>
              <p className="text-xs font-medium text-[#24140F]/70">Google Reviews</p>
            </div>
          </div>
        </div>

        {/* Three Paraphrased Feedback Highlight Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEW_HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white border border-[#4B2415]/12 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#587447]">
                  <span>{item.label}</span>
                  <Quote className="w-4 h-4 text-[#E5A13A]" aria-hidden="true" />
                </div>

                <p className="mt-4 text-base sm:text-lg font-medium text-[#24140F] leading-relaxed">
                  &ldquo;{item.highlight}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#4B2415]/10 flex items-center justify-between text-xs text-[#4B2415]/75">
                <span>{item.summary}</span>
                <span aria-hidden="true">·</span>
                <span>Sellappampatty</span>
              </div>
            </article>
          ))}
        </div>

        {/* Read More Google Reviews CTA */}
        <div className="mt-10 flex justify-center sm:justify-start">
          <a
            href={BUSINESS_INFO.mapsReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#4B2415] text-[#FFF4E5] font-semibold text-sm sm:text-base hover:bg-[#24140F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A]"
          >
            <span>Read More Google Reviews</span>
            <ExternalLink className="w-4 h-4 text-[#E5A13A]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
