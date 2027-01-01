import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Expand, X } from 'lucide-react';
import { ALL_DESIGN_SCREENS } from '../data/designScreens';
import Footer from '../components/Footer';

const CATEGORIES = ['All', 'Dashboards', 'Mobile flows', 'Design systems'];

export default function Designs() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedScreen, setSelectedScreen] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!selectedScreen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedScreen(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedScreen]);

  const filteredScreens =
    activeCategory === 'All'
      ? ALL_DESIGN_SCREENS
      : ALL_DESIGN_SCREENS.filter((item) => item.category === activeCategory);

  return (
    <main className="min-h-[100svh] w-full bg-white text-[#0B1E36]">
      <div className="designs-page-container mx-auto w-full max-w-[1280px] px-5 pt-28 pb-20 sm:px-10 sm:pt-32 lg:px-12">
        {/* Top Back Link */}
        <Link
          to="/"
          className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-medium text-[#0B1E36] transition-colors hover:border-[#0B1E36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to home</span>
        </Link>

        {/* Page Header */}
        <header className="mt-8 flex flex-col gap-6 border-b border-[#E5E7EB] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-medium tracking-[-0.03em] text-[#0B1E36] sm:text-5xl">
              More screens I&apos;ve designed
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4B5563]">
              Dashboards, mobile flows and design system work.
            </p>
          </div>

          {/* Filter Pills (>= 44x44px touch targets) */}
          <div
            role="tablist"
            aria-label="Filter design screens by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36] ${
                    active
                      ? 'border-[#0B1E36] bg-[#0B1E36] text-white'
                      : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#0B1E36]/40 hover:text-[#0B1E36]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </header>

        {/* Screens Grid */}
        <section aria-label="All designed screens" className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredScreens.map((screen) => (
            <button
              key={screen.id}
              type="button"
              onClick={() => setSelectedScreen(screen)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[22px] border border-[#E5EAF0] bg-white text-left transition-all hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_18px_36px_-20px_rgba(11,30,54,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36]"
            >
              <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden bg-[#F8FAFC]">
                <img
                  src={screen.src}
                  alt={screen.title}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className={
                    screen.isPortrait
                      ? 'h-[86%] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]'
                      : 'h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]'
                  }
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/90 text-[#0B1E36] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                  <Expand size={14} />
                </span>
              </div>

              <div className="flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                  <h2 className="text-base font-medium tracking-[-0.01em] text-[#0B1E36] md:text-[15px]">
                    {screen.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#6B7280]">{screen.surface}</p>
                </div>
                <span className="shrink-0 rounded-full border border-[#E5EAF0] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#334155]">
                  {screen.category}
                </span>
              </div>
            </button>
          ))}
        </section>
      </div>

      {/* Lightbox Modal */}
      {selectedScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedScreen.title}
          onClick={() => setSelectedScreen(null)}
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-[#0B1E36]/80 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-white/15 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedScreen(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0B1E36]/80 text-white transition-colors hover:bg-[#0B1E36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X size={16} aria-hidden="true" />
            </button>

            <div className="flex max-h-[75vh] w-full items-center justify-center overflow-hidden bg-[#F8FAFC] p-4 sm:p-6">
              <img
                src={selectedScreen.src}
                alt={selectedScreen.title}
                className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] bg-white px-6 py-4">
              <div>
                <h2 className="text-base font-medium text-[#0B1E36]">{selectedScreen.title}</h2>
                <p className="text-xs text-[#6B7280]">{selectedScreen.surface}</p>
              </div>
              <span className="rounded-full border border-[#E5EAF0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#334155]">
                {selectedScreen.category}
              </span>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
