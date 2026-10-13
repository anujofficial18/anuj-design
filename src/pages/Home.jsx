import React from 'react';
import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import MyWork from '../components/MyWork';
import AboutEditorial from '../components/AboutEditorial';
import DesignShowcase from '../components/DesignShowcase';

export default function Home() {
  return (
    <main style={styles.homeContainer}>
      {/* ── Hero section: Full width edge-to-edge ── */}
      <div className="hero-full-bleed">
        <Hero />
      </div>

      {/* ── Ticker: 100VW full width across the entire viewport ── */}
      <div className="ticker-full-bleed">
        <Ticker />
      </div>

      {/* ── Main content sections framed inside 70% column with boundary lines ── */}
      <div className="main-content-column">
        <MyWork />
        <AboutEditorial />
        <DesignShowcase />
      </div>
    </main>
  );
}

const styles = {
  homeContainer: {
    width: '100%',
    position: 'relative',
    background: '#FFFFFF',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    overflowX: 'hidden',
  },
};
