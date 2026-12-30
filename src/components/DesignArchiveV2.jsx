import React from 'react';
import { TiltedGridHero } from '@/components/ui/tilted-grid-hero';

import img1 from '../assets/Bison-portfolio-work/optimized/Pricing Editor Entitlement Hierarchy.png';
import img2 from '../assets/Bison-portfolio-work/optimized/Frame 1321316410.jpg';
import img3 from '../assets/Bison-portfolio-work/optimized/LEAP.png';
import img4 from '../assets/Bison-portfolio-work/optimized/Frame 1321316411.jpg';
import img5 from '../assets/Bison-portfolio-work/optimized/Login.jpeg';
import img6 from '../assets/Bison-portfolio-work/optimized/Entitlements 363.jpeg';
import img7 from '../assets/Bison-portfolio-work/optimized/Frame 84.jpg';
import img8 from '../assets/Bison-portfolio-work/optimized/Frame 85.jpg';
import img9 from '../assets/Bison-portfolio-work/optimized/ScholarShield Step.png';
import img10 from '../assets/Bison-portfolio-work/optimized/Frame 1321316447.png';
import img11 from '../assets/Bison-portfolio-work/optimized/Frame 1321316449.png';
import img12 from '../assets/Bison-portfolio-work/optimized/Mockuuups Free Macbook Pro Space Gray mockup on the wooden table.jpeg';
import img13 from '../assets/Bison-portfolio-work/optimized/Untitled-mockup (10) 1.png';

const ARCHIVE_IMAGES = [
  { src: img1, alt: 'Pricing Editor & Entitlement Matrix' },
  { src: img2, alt: 'Library & Book Reservation Interface' },
  { src: img3, alt: 'LEAP — AI Financial Workspace' },
  { src: img4, alt: 'Buletin Mobile News Flow' },
  { src: img5, alt: 'Mobile Biometric Authentication' },
  { src: img6, alt: 'Entitlements & Policy Controls' },
  { src: img7, alt: 'Catalog & Discovery Interface' },
  { src: img8, alt: 'FocusRead Reading Companion' },
  { src: img9, alt: 'ScholarShield Step Onboarding Flow' },
  { src: img10, alt: 'Notes & Voice Transcript Flow' },
  { src: img11, alt: 'Design System Token Architecture' },
  { src: img12, alt: 'Consent Hub MacBook Workspace' },
  { src: img13, alt: 'App Tracker Responsive Screen' },
];

export default function DesignArchiveV2() {
  return (
    <section
      id="designs"
      aria-labelledby="design-archive-v2-heading"
      className="w-full bg-white py-12 sm:py-16"
    >
      <TiltedGridHero
        images={ARCHIVE_IMAGES}
        speed={4.5}
        tileHeight={28}
        aspectRatio={16 / 10}
        gap={7}
        axis={54}
        curve={78}
        fade={14}
        className="h-[540px] w-full bg-white sm:h-[620px]"
      >
        <div className="relative z-10 flex h-full flex-col items-center justify-start px-6 pt-10 text-center sm:pt-12">
          <h2
            id="design-archive-v2-heading"
            className="text-balance text-3xl font-medium tracking-[-0.03em] text-[#0B1E36] sm:text-5xl"
          >
            Design Archive v2
          </h2>
        </div>
      </TiltedGridHero>
    </section>
  );
}

