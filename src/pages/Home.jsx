import React from 'react';
// Main Hero temporarily hidden — restore import & block below when ready
// import Hero from '../components/Hero';
import TerraceHeroSection from '../components/TerraceHeroSection';
import SelectedWorkCards from '../components/SelectedWorkCards';
import { VelocityScroll } from '@/components/ui/scroll-based-velocity';
import AboutEditorial from '../components/AboutEditorial';
import DesignArchiveV2 from '../components/DesignArchiveV2';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main style={styles.homeContainer}>
      {/* Main Hero temporarily hidden for now:
      <div className="hero-full-bleed">
        <Hero />
      </div>
      */}

      {/* ── Editorial Terrace Showcase Section (using main hero text, with embedded marquee) ── */}
      <div className="hero-full-bleed">
        <TerraceHeroSection />
      </div>

      {/* ── Selected Work inside 70% column ── */}
      <div className="main-content-column">
        <SelectedWorkCards />
      </div>

      {/* ── Velocity Scroll: Full width edge-to-edge after Selected Work ── */}
      <div
        className="ticker-full-bleed bg-white py-6 sm:py-10"
        style={{
          maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
        }}
      >
        <VelocityScroll
          text="Figma · Framer · Sketch · Adobe XD · Maze · Notion · Zeplin · Lottie · Principle ·"
          secondaryText="React · Next.js · JavaScript · HTML · CSS · Git · Linear · Jira · Claude · ChatGPT ·"
          default_velocity={2.5}
          className="font-[family-name:var(--font-family-heading)] text-3xl leading-[1.2] font-medium tracking-[-0.03em] text-[#0B1E36] sm:text-5xl lg:text-6xl"
        />
      </div>

      {/* ── About & Experience inside 70% column ── */}
      <div className="main-content-column">
        <AboutEditorial />
      </div>

      {/* ── Design Archive v2: Full width edge-to-edge ── */}
      <div className="hero-full-bleed">
        <DesignArchiveV2 />
      </div>

      {/* ── Footer: Full width charcoal strip (30% palette) ── */}
      <Footer />
    </main>
  );
}

const styles = {
  homeContainer: {
    width: '100%',
    position: 'relative',
    background: 'var(--bg)',
    minHeight: '100svh',
    display: 'flex',
    flexDirection: 'column',
    overflowX: 'hidden',
  },
};
