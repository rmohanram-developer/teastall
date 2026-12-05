/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SpecialitiesSection } from './components/SpecialitiesSection';
import { GallerySection } from './components/GallerySection';
import { WhyVisitSection } from './components/WhyVisitSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { FinalBanner } from './components/FinalBanner';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F0] text-[#24140F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#E5A13A] focus:text-[#24140F] focus:font-semibold"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <SpecialitiesSection />
        <GallerySection />
        <WhyVisitSection />
        <ReviewsSection />
        <LocationSection />
        <FinalBanner />
      </main>
      <Footer />
    </div>
  );
}
