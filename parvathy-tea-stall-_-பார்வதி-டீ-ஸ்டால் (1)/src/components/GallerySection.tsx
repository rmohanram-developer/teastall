import { useState, useEffect } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/stallData';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 bg-[#FFF4E5]/55 border-y border-[#4B2415]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#587447]">
              Food Gallery
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#4B2415]">
              Fresh From Our Tea Counter
            </h2>
          </div>
          <p className="text-sm text-[#24140F]/75 max-w-md">
            Select any photograph to view hot tea, South Indian coffee, kuzhi paniyaram,
            mini bonda, and our tea stall atmosphere up close.
          </p>
        </div>

        {/* Responsive Asymmetric Bento Gallery */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[220px] sm:auto-rows-[240px] gap-4 sm:gap-5">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${photo.title} in full size`}
              className={`group relative rounded-2xl overflow-hidden border border-[#4B2415]/12 bg-[#4B2415]/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A] ${photo.spanClass}`}
            >
              <img
                src={photo.image}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#24140F]/85 via-[#24140F]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-200"
                aria-hidden="true"
              />
              <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#24140F]/60 text-[#FFF4E5] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#FFF4E5]">
                  {photo.title}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-[#FFF4E5]/80 line-clamp-1">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Gallery Lightbox Modal */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-[#24140F]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#24140F] border border-[#FFF4E5]/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#FFF4E5]/12">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#FFF4E5]">
                  {selectedPhoto.title}
                </h3>
                <p className="text-xs text-[#FFF4E5]/75">{selectedPhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="w-10 h-10 rounded-lg bg-[#FFF4E5]/10 text-[#FFF4E5] hover:bg-[#FFF4E5]/20 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A13A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#140A07] flex items-center justify-center max-h-[70vh]">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain"
              />
            </div>

            <div className="flex items-center justify-between px-5 py-3 bg-[#24140F] border-t border-[#FFF4E5]/12">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_PHOTOS.length) %
                      GALLERY_PHOTOS.length
                  )
                }
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium text-[#FFF4E5] hover:bg-[#FFF4E5]/10 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="text-xs text-[#FFF4E5]/70 tabular-nums">
                {selectedIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                }
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium text-[#FFF4E5] hover:bg-[#FFF4E5]/10 transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
