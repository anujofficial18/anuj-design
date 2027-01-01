import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { TiltedGridHero } from '@/components/ui/tilted-grid-hero';
import { ARCHIVE_CAROUSEL_IMAGES } from '../data/designScreens';

export default function DesignArchiveV2() {
  return (
    <section
      id="designs"
      aria-labelledby="design-archive-v2-heading"
      className="w-full bg-white py-12 sm:py-16"
    >
      <TiltedGridHero
        images={ARCHIVE_CAROUSEL_IMAGES}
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
            More screens I&apos;ve designed
          </h2>
          <p className="mt-2.5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-base">
            Dashboards, mobile flows and design system work.
          </p>
        </div>
      </TiltedGridHero>

      <div className="mt-4 flex justify-center px-6">
        <Link
          to="/designs"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#0B1E36]/15 bg-white px-6 py-3 text-sm font-medium text-[#0B1E36] shadow-[0_8px_24px_-10px_rgba(11,30,54,0.16)] transition-all hover:-translate-y-0.5 hover:border-[#0B1E36] hover:bg-[#F8FAFC] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36]"
        >
          <span>View all screens</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

