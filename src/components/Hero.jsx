import React from 'react';
import { motion } from 'framer-motion';
import anujPhoto from '../assets/Anuj.png';

const CitronGradient = React.lazy(() => import('./Citron'));

// Spring preset: critically damped, interruptible (Apple §4)
const uiSpring = { type: 'spring', bounce: 0, duration: 0.3 };

// ─── Main Hero Component ──────────────────────────────────────────────────────
export default function Hero() {
  return (
    <>
      <section id="home" style={styles.heroSection}>

        {/* ── SILK PATTERN: light-blue (top) → white (bottom) ── */}
        <div style={styles.gradientWrap} aria-hidden="true">
          <React.Suspense fallback={null}>
            <CitronGradient
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', aspectRatio: 'unset' }}
            />
          </React.Suspense>
        </div>
        {/* Glassmorphic frosted diffusion & specular light reflections */}
        <div style={styles.glassmorphicOverlay} aria-hidden="true" />
        {/* White fade overlay: transparent at top, solid white at bottom */}
        <div style={styles.gradientOverlay} aria-hidden="true" />

        {/* ── HERO CONTENT ── */}
        <div style={styles.heroContainer} className="hero-container-flex">

          {/* ── LEFT COLUMN: Text Content ── */}
          <motion.div
            style={styles.leftCol}
            className="hero-left-col"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* H1 Headline */}
            <motion.h1
              style={styles.headline}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              Designing{' '}
              <span style={styles.italicAccent}>AI-native</span>{' '}
              fintech experiences with intention,{' '}
              <span style={styles.italicDecoration}>not decoration.</span>
            </motion.h1>

            {/* Bio without tags */}
            <motion.p
              style={styles.bio}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              I'm Anuj Joshi, a product designer with 3+ years shipping high-stakes interfaces at{' '}
              <span style={styles.companyHighlight}>Pixela Studio</span>{' '}
              and{' '}
              <span style={styles.companyHighlight}>Codiotic</span>.
              I've designed the{' '}
              <span style={styles.companyHighlight}>Sarthi AI</span>{' '}
              trade assistant, mutual fund onboarding platforms, and enterprise SaaS systems serving{' '}
              <span style={styles.companyHighlight}>10,000+ active traders</span>.
            </motion.p>

            {/* Action Row */}
            <motion.div
              style={styles.ctaRow}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.a
                href="/Anuj_Joshi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.primaryCta}
                className="hero-cta-primary"
                whileHover={{
                  y: -3,
                  boxShadow: '0 14px 32px -4px rgba(10, 26, 47, 0.45)',
                  background: 'var(--graphite)',
                }}
                whileTap={{ scale: 0.96, y: 0 }}
                transition={uiSpring}
              >
                <span>Download résumé</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 6 }}>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN: Framed Portrait Card with Signature ── */}
          <motion.div
            style={styles.rightCol}
            className="hero-right-col"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={styles.photoCard} className="hero-photo-card">
              <img
                src={anujPhoto}
                alt="Anuj Joshi — Product Designer"
                style={styles.photoImg}
                draggable="false"
              />
              {/* Elegant handwritten script signature overlay */}
              <div style={styles.signatureOverlay} aria-hidden="true">
                <span style={styles.signatureText}>Anuj Joshi</span>
                <svg
                  style={styles.signatureFlourish}
                  viewBox="0 0 160 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M 6 13 C 36 6, 95 4, 154 11 C 122 17, 72 17, 44 15"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity="0.9"
                  />
                </svg>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}

const styles = {
  heroSection: {
    position: 'relative',
    width: '100%',
    minHeight: 'calc(100vh - 4vw)',
    background: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    boxSizing: 'border-box',
    paddingTop: '96px',
    paddingBottom: '56px',
    margin: 0,
  },
  gradientWrap: {
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    opacity: 1,
    pointerEvents: 'none',
    userSelect: 'none',
    overflow: 'hidden',
  },
  glassmorphicOverlay: {
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    pointerEvents: 'none',
    userSelect: 'none',
    /* Frosted optical diffusion + specular diagonal glass glare */
    backdropFilter: 'blur(7px) saturate(135%)',
    WebkitBackdropFilter: 'blur(7px) saturate(135%)',
    background: 'linear-gradient(130deg, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0.10) 22%, rgba(255, 255, 255, 0) 48%, rgba(255, 255, 255, 0.16) 78%, rgba(255, 255, 255, 0) 100%)',
    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,0) 95%)',
    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,0) 95%)',
  },
  gradientOverlay: {
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    pointerEvents: 'none',
    /* Completely clear across top and mid (glass pattern fully visible) → smooth transition to solid white at bottom */
    background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 45%, rgba(255,255,255,0.45) 75%, rgba(255,255,255,1.00) 100%)',
  },
  heroContainer: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 48px',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 390px',
    gap: '48px',
    alignItems: 'center',
    boxSizing: 'border-box',
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '28px',
    maxWidth: '680px',
  },
  headline: {
    fontSize: 'clamp(2.1rem, 3.4vw, 3.1rem)',
    lineHeight: 1.15,
    fontWeight: '550',
    color: 'var(--ink)',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.025em',
    margin: 0,
  },
  italicAccent: {
    fontStyle: 'italic',
    fontWeight: '550',
    color: 'var(--accent-text)',
    fontFamily: "var(--font-family-heading)",
  },
  italicDecoration: {
    fontStyle: 'italic',
    fontWeight: '550',
    color: 'var(--ink)',
    fontFamily: "var(--font-family-heading)",
  },
  bio: {
    fontSize: 'clamp(1.04rem, 1.28vw, 1.14rem)',
    lineHeight: 1.7,
    color: '#2E4A6A',
    margin: 0,
    fontFamily: "var(--font-family-body)",
    fontWeight: '400',
    maxWidth: '640px',
  },
  companyHighlight: {
    color: 'var(--ink)',
    fontWeight: '600',
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '14px',
    alignItems: 'center',
    marginTop: '6px',
  },
  primaryCta: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '12px 26px',
    background: 'var(--charcoal)',
    color: '#FFFFFF',
    border: '1px solid rgba(255, 255, 255, 0.18)',
    borderRadius: '100px',
    fontSize: '0.88rem',
    fontWeight: '600',
    fontFamily: "var(--font-family-heading)",
    textDecoration: 'none',
    letterSpacing: '-0.01em',
    boxShadow: '0 8px 24px -4px rgba(10, 26, 47, 0.35)',
    transition: 'all 0.25s var(--ease-fluid)',
    cursor: 'pointer',
  },
  rightCol: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  photoCard: {
    position: 'relative',
    width: '100%',
    maxWidth: '390px',
    aspectRatio: '4 / 4.9',
    borderRadius: '26px',
    overflow: 'hidden',
    boxShadow: '0 24px 60px -12px rgba(20, 20, 20, 0.18), 0 8px 24px -6px rgba(20, 20, 20, 0.1)',
    border: '1px solid var(--border)',
    background: 'var(--surface)',
  },
  photoImg: {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 20%',
    userSelect: 'none',
  },
  signatureOverlay: {
    position: 'absolute',
    bottom: '22px',
    left: '24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    userSelect: 'none',
    pointerEvents: 'none',
    transform: 'rotate(-5deg)',
    transformOrigin: 'bottom left',
    zIndex: 3,
  },
  signatureText: {
    color: '#FFFFFF',
    fontFamily: "'Alex Brush', 'Caveat', cursive",
    fontSize: '2.8rem',
    fontWeight: '400',
    lineHeight: 0.9,
    letterSpacing: '0.02em',
    textShadow: '0 2px 14px rgba(0, 0, 0, 0.85), 0 1px 4px rgba(0, 0, 0, 0.9)',
    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.6))',
  },
  signatureFlourish: {
    width: '135px',
    height: '16px',
    marginTop: '-4px',
    marginLeft: '6px',
    filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.7))',
  },
};
