import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import High-Fidelity UI Design Work Assets (Optimized for smooth 60fps horizontal reel)
import img1 from '../assets/Bison-portfolio-work/optimized/Pricing Editor Entitlement Hierarchy.webp';
import img2 from '../assets/Bison-portfolio-work/optimized/Frame 1321316410.webp';
import img3 from '../assets/Bison-portfolio-work/optimized/LEAP.webp';
import img4 from '../assets/Bison-portfolio-work/optimized/Frame 1321316411.webp';
import img5 from '../assets/Bison-portfolio-work/optimized/Login.webp';
import img6 from '../assets/Bison-portfolio-work/optimized/Entitlements 363.webp';
import img7 from '../assets/Bison-portfolio-work/optimized/Frame 84.webp';
import img8 from '../assets/Bison-portfolio-work/optimized/Frame 85.webp';
import img9 from '../assets/Bison-portfolio-work/optimized/ScholarShield Step.webp';
import img10 from '../assets/Bison-portfolio-work/optimized/Frame 1321316447.webp';
import img11 from '../assets/Bison-portfolio-work/optimized/Frame 1321316449.webp';
import img12 from '../assets/Bison-portfolio-work/optimized/Mockuuups Free Macbook Pro Space Gray mockup on the wooden table.webp';
import img13 from '../assets/Bison-portfolio-work/optimized/Untitled-mockup (10) 1.webp';

export default function DesignShowcase() {
  const [activeArtwork, setActiveArtwork] = useState(null);

  const designFrames = [
    { id: 'df-1', image: img1, title: 'Pricing Editor & Entitlement Matrix', category: 'SaaS Platform UX' },
    { id: 'df-2', image: img2, title: 'Brand & Product Design System Canvas', category: 'Brand & Product Canvas' },
    { id: 'df-3', image: img3, title: 'LEAP — AI Financial Workspace', category: 'AI Product Design' },
    { id: 'df-4', image: img4, title: 'Interactive Analytics Dashboard', category: 'Fintech Analytics' },
    { id: 'df-5', image: img5, title: 'Mobile Biometric Authentication', category: 'Mobile UI' },
    { id: 'df-6', image: img6, title: 'Entitlements & Policy Controls', category: 'Enterprise Systems' },
    { id: 'df-7', image: img7, title: 'Cinematic Visual Showcase I', category: 'Visual Direction' },
    { id: 'df-8', image: img8, title: 'Cinematic Visual Showcase II', category: 'E-Commerce UX' },
    { id: 'df-9', image: img9, title: 'ScholarShield Step Flow', category: 'Onboarding & Identity' },
    { id: 'df-10', image: img10, title: 'Micro-Interactions & Gestures', category: 'Interaction Design' },
    { id: 'df-11', image: img11, title: 'Design System Token Architecture', category: 'Design Systems' },
    { id: 'df-12', image: img12, title: 'MacBook Pro Platform Workstation', category: 'Hardware Mockup' },
    { id: 'df-13', image: img13, title: 'Multi-Device Responsive Suite', category: 'Responsive UI' },
  ];

  // Duplicate for seamless infinite auto-scroll reel
  const marqueeFrames = [...designFrames, ...designFrames];

  return (
    <section id="designs" style={styles.section}>

      {/* Section Header — Title only, zero muted text */}
      <div style={styles.headerContainer}>
        <motion.div
          style={styles.headerInner}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 style={styles.title}>Design Archive</h2>
        </motion.div>
      </div>

      {/* ── Continuous Infinite Auto-Scroll Reel ── */}
      <div style={styles.reelOuter} className="designs-reel-wrapper">
        <div className="designs-reel-track">
          {marqueeFrames.map((frame, idx) => (
            <FrameCard
              key={`${frame.id}-${idx}`}
              frame={frame}
              onClick={() => setActiveArtwork(frame)}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeArtwork && (
          <motion.div
            style={styles.lightboxOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArtwork(null)}
          >
            <motion.div
              style={styles.lightboxContent}
              initial={{ scale: 0.93, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                style={styles.closeBtn}
                onClick={() => setActiveArtwork(null)}
                aria-label="Close"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
              <div style={styles.lightboxImgWrap}>
                <img
                  src={activeArtwork.image}
                  alt={activeArtwork.title}
                  style={styles.lightboxImg}
                />
              </div>
              <div style={styles.lightboxFooter}>
                <h3 style={styles.lbTitle}>{activeArtwork.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── Individual Frame Card ─────────────────────────────────────────────────
function FrameCard({ frame, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={styles.frameCard}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="design-frame-card"
    >
      {/* Image Wrap */}
      <div style={styles.frameImgWrap}>
        <img
          src={frame.image}
          alt={frame.title}
          style={{
            ...styles.frameImg,
            transform: hovered ? 'scale(1.035)' : 'scale(1)',
          }}
          loading="lazy"
          decoding="async"
          draggable="false"
        />

        {/* Hover overlay — slides up from bottom */}
        <div
          style={{
            ...styles.frameOverlay,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.22s ease',
          }}
          className="design-frame-overlay"
        >
          <div style={styles.overlayInner}>
            <span style={styles.frameTitleLabel}>{frame.title}</span>
          </div>
          <div style={styles.zoomCircle}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Clean Title Only (Zero muted text) */}
      <div style={styles.frameMeta}>
        <span style={styles.frameMetaTitle}>{frame.title}</span>
      </div>
    </div>
  );
}

const styles = {
  section: {
    width: '100%',
    paddingTop: 'clamp(70px, 8vh, 90px)',
    paddingBottom: 'clamp(70px, 8vh, 90px)',
    background: 'var(--bg)',
    position: 'relative',
    overflow: 'hidden',
  },
  headerContainer: {
    width: '100%',
    maxWidth: '100%',
    margin: '0 auto',
    padding: '0 48px 36px 48px',
    boxSizing: 'border-box',
  },
  headerInner: {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  title: {
    fontSize: 'clamp(1.5rem, 2.2vw, 1.95rem)',
    fontWeight: '500',
    color: 'var(--ink)',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.02em',
    margin: 0,
    lineHeight: 1.15,
  },

  // ── Auto-Scroll Reel Wrapper ─────────────────────────────────────────────
  reelOuter: {
    width: '100%',
    overflowX: 'hidden',
    position: 'relative',
  },

  // ── Frame Card ───────────────────────────────────────────────────────────
  frameCard: {
    flexShrink: 0,
    width: '360px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    cursor: 'pointer',
    transition: 'transform 0.25s ease',
  },
  frameImgWrap: {
    width: '100%',
    height: '260px',
    borderRadius: '16px',
    overflow: 'hidden',
    position: 'relative',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
  },
  frameImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    userSelect: 'none',
    transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  frameOverlay: {
    position: 'absolute',
    inset: 0,
    borderRadius: '16px',
    background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: '18px',
    pointerEvents: 'none',
  },
  overlayInner: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  frameTitleLabel: {
    fontSize: '0.88rem',
    fontWeight: '500',
    color: '#FFFFFF',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.01em',
  },
  zoomCircle: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.18)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    border: '1px solid rgba(255,255,255,0.2)',
  },
  frameMeta: {
    display: 'flex',
    flexDirection: 'column',
    paddingLeft: '2px',
  },
  frameMetaTitle: {
    fontSize: '0.88rem',
    fontWeight: '500',
    color: 'var(--ink)',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.01em',
    lineHeight: 1.3,
  },

  // ── Lightbox Overlay ─────────────────────────────────────────────────────
  lightboxOverlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    background: 'rgba(28, 28, 30, 0.88)',
    backdropFilter: 'blur(16px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
  },
  lightboxContent: {
    position: 'relative',
    maxWidth: '920px',
    maxHeight: '90vh',
    width: '100%',
    background: 'var(--surface)',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 32px 80px rgba(0, 0, 0, 0.4)',
    border: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
  },
  closeBtn: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    zIndex: 10,
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    background: 'rgba(0, 0, 0, 0.5)',
    border: 'none',
    color: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'background 0.2s ease',
  },
  lightboxImgWrap: {
    width: '100%',
    maxHeight: '75vh',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg)',
  },
  lightboxImg: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    maxHeight: '75vh',
  },
  lightboxFooter: {
    padding: '18px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'var(--surface)',
    borderTop: '1px solid var(--border)',
  },
  lbTitle: {
    fontSize: '1rem',
    fontWeight: '500',
    color: 'var(--ink)',
    margin: 0,
    fontFamily: "var(--font-family-heading)",
  },
};
