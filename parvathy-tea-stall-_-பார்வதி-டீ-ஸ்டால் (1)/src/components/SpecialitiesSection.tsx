import { useState } from 'react';
import { Coffee } from 'lucide-react';
import {
  PHOTO_SPECIALITIES,
  CHUTNEY_SPECIALITY,
  type SpecialityItem,
} from '../data/stallData';

function SpecialityImageCard({ item }: { item: SpecialityItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-[#4B2415]/12 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#4B2415]/8">
        {!imgError && item.image ? (
          <img
            src={item.image}
            alt={item.imageAlt || item.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF4E5] to-[#E5A13A]/20 p-6 text-center">
            <Coffee className="w-8 h-8 text-[#4B2415]/60 mb-2" aria-hidden="true" />
            <span className="font-display text-base font-semibold text-[#4B2415]">
              {item.name}
            </span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-[#587447] font-medium">
          <span>{item.category}</span>
          <span aria-hidden="true">·</span>
          <span lang="ta" className="font-tamil text-[#4B2415]/75">
            {item.tamilName}
          </span>
        </div>

        <h3 className="font-display mt-2 text-xl font-bold text-[#4B2415]">
          {item.name}
        </h3>

        <p className="mt-2 text-sm text-[#24140F]/80 leading-relaxed flex-1">
          {item.description}
        </p>
      </div>
    </article>
  );
}

function KadalaiChutneyVisual() {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-w-[280px] mx-auto"
      aria-label="Illustration of a traditional bowl of Kadalai Chutney with tempering"
    >
      {/* Banana leaf backdrop */}
      <path
        d="M28 156C28 112 96 78 168 78C242 78 294 114 294 156C294 180 232 194 160 194C88 194 28 180 28 156Z"
        fill="#587447"
        fillOpacity="0.18"
      />
      <path
        d="M42 152C42 118 102 92 164 92C228 92 278 118 278 152"
        stroke="#587447"
        strokeWidth="2"
        strokeOpacity="0.35"
      />
      {/* Ceramic bowl base */}
      <path
        d="M78 112H242C238 154 206 180 160 180C114 180 82 154 78 112Z"
        fill="#4B2415"
      />
      <ellipse cx="160" cy="112" rx="82" ry="22" fill="#24140F" />
      {/* Creamy Kadalai Chutney surface */}
      <ellipse cx="160" cy="113" rx="73" ry="17" fill="#F2DFC2" />
      <ellipse cx="160" cy="114" rx="64" ry="13" fill="#FFF4E5" />
      {/* Tempering details: roasted red chilli, curry leaves, mustard seeds */}
      <path
        d="M142 111C154 106 172 108 184 116"
        stroke="#B83B28"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M132 118C138 113 145 114 148 119C143 122 136 122 132 118Z"
        fill="#587447"
      />
      <path
        d="M170 108C176 104 183 105 186 110C181 113 174 112 170 108Z"
        fill="#587447"
      />
      <circle cx="152" cy="119" r="2" fill="#24140F" />
      <circle cx="164" cy="117" r="1.8" fill="#24140F" />
      <circle cx="128" cy="112" r="1.6" fill="#24140F" />
      <circle cx="192" cy="115" r="1.8" fill="#24140F" />
      {/* Warm golden rim */}
      <path
        d="M90 132C112 146 208 146 230 132"
        stroke="#E5A13A"
        strokeWidth="2.2"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SpecialitiesSection() {
  return (
    <section id="specialities" className="py-16 sm:py-24 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#587447]">
            Our Specialities
          </p>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#4B2415]">
            Taste the Tradition
          </h2>
          <p className="mt-3 text-base text-[#24140F]/80 leading-relaxed">
            From steaming glasses of traditional tea and aromatic coffee to popular snacks
            served warm, explore the favourites that keep guests coming back.
          </p>
        </div>

        {/* 6 Photographic Speciality Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PHOTO_SPECIALITIES.map((item) => (
            <SpecialityImageCard key={item.id} item={item} />
          ))}
        </div>

        {/* 7th Speciality: Kadalai Chutney Signature Accompaniment Showcase */}
        <article className="mt-8 rounded-2xl bg-[#FFF4E5] border border-[#4B2415]/14 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-5 p-6 sm:p-8 flex items-center justify-center bg-gradient-to-br from-[#4B2415]/6 to-[#E5A13A]/10">
              <KadalaiChutneyVisual />
            </div>
            <div className="md:col-span-7 p-6 sm:p-8 lg:p-10">
              <div className="flex items-center gap-2 text-xs text-[#587447] font-medium">
                <span>{CHUTNEY_SPECIALITY.category}</span>
                <span aria-hidden="true">·</span>
                <span lang="ta" className="font-tamil text-[#4B2415]/80">
                  {CHUTNEY_SPECIALITY.tamilName}
                </span>
              </div>

              <h3 className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[#4B2415]">
                {CHUTNEY_SPECIALITY.name}
              </h3>

              <p className="mt-3 text-base text-[#24140F]/85 leading-relaxed max-w-xl">
                {CHUTNEY_SPECIALITY.description}
              </p>

              <p className="mt-4 text-xs font-medium text-[#4B2415]/75">
                Customer favourite pairing: Kuzhi Paniyaram &amp; Mini Bonda
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
