import React from 'react';
import { motion } from 'framer-motion';
import anujPortrait from '../assets/Anuj.png';

// Bespoke Isometric Stacked Layers Icon with '+' (Matching Reference Photo 1)
function StackedLayersIcon({ size = '0.88em' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        display: 'inline-block',
        verticalAlign: '-0.08em',
        margin: '0 0.12em',
        color: 'var(--ink)',
      }}
      aria-hidden="true"
    >
      {/* Top isometric layer */}
      <path d="M18 4.5L31 11L18 17.5L5 11L18 4.5Z" fill="none" />
      {/* Middle isometric layer chevron */}
      <path d="M5 17.5L18 24L24.5 20.8" />
      {/* Bottom isometric layer chevron */}
      <path d="M5 24L18 30.5L22.5 28.3" />
      {/* Attached plus indicator */}
      <path d="M29 24.5V31.5M25.5 28H32.5" strokeWidth="2.4" />
    </svg>
  );
}

export default function AboutEditorial() {
  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        {/* ================= HERO INTRO (Photo 1) ================= */}
        <motion.div
          style={styles.heroIntro}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Centered Circular Avatar */}
          <div style={styles.avatarWrapper}>
            <img
              src={anujPortrait}
              alt="Anuj Joshi"
              style={styles.avatarImage}
            />
          </div>

          {/* Name Label */}
          <div style={styles.nameLabel}>Anuj Joshi</div>

          {/* Large Bold Editorial Headline with Inline Layers Icon */}
          <h2 style={styles.mainHeadline}>
            Fintech & SaaS <StackedLayersIcon /> UX
            <br />
            & product designer
          </h2>
        </motion.div>

        {/* ================= EDITORIAL NARRATIVE (Photo 2) ================= */}
        <motion.div
          style={styles.editorialBody}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Friendly Greeting Header */}
          <p style={styles.greetingText}>
            Hi there 👋 ʕ•ᴥ•ʔ
          </p>

          {/* Paragraph 1: Experience & Current Focus */}
          <p style={styles.paragraph}>
            I'm a product designer with 3+ years of experience across design studios (
            <a 
              href="https://www.linkedin.com/company/pixela-ux-ui-studio/" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={styles.underlinedLink}
              className="editorial-link"
            >
              Pixela UX/UI Studio
            </a>
            ) and product teams (
            <a 
              href="https://www.codiotic.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={styles.underlinedLink}
              className="editorial-link"
            >
              Codiotic Technologies
            </a>
            ), building scalable fintech platforms and multi-tenant SaaS products.
          </p>

          {/* Paragraph 2: Domains & Products */}
          <p style={styles.paragraph}>
            Over the past years, I've designed and shipped complex digital systems across wealthtech, mutual fund onboarding, AI trade assistants (
            <span style={styles.underlinedHighlight}>Sarthi AI</span>
            ), enterprise authorization (
            <span style={styles.underlinedHighlight}>Pricing & Entitlements</span>
            ), biometric security, and identity verification (
            <span style={styles.underlinedHighlight}>ScholarShield</span>
            {' & '}
            <span style={styles.underlinedHighlight}>DigiLocker</span>
            ).
          </p>

          {/* Paragraph 3: Measurable Outcomes */}
          <p style={styles.paragraph}>
            My design architectures directly impact business metrics—delivering a{' '}
            <span style={styles.underlinedHighlight}>+40% task completion lift</span> in financial workflows, 95% design-to-development code precision, and zero-to-one design system adoption across high-velocity engineering pods.
          </p>

          {/* Paragraph 4: Current Role */}
          <p style={styles.paragraph}>
            Now I'm UX Designer @{' '}
            <a 
              href="https://www.linkedin.com/company/pixela-ux-ui-studio/" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={styles.underlinedLink}
              className="editorial-link"
            >
              Pixela UX/UI Studio
            </a>{' '}
            and continue to consult high-growth fintech startups on user research, interactive prototyping, and component token architecture.
          </p>

          {/* Paragraph 5: Craft & Methodology */}
          <p style={styles.paragraph}>
            I bridge complex backend logic with intuitive, human-centered UI—crafting entitlement matrices, data-dense analytics tables, frictionless checkout flows, and WCAG-accessible Figma libraries.
          </p>

          {/* Paragraph 6: Education & Certifications */}
          <p style={styles.paragraph}>
            B.Tech in Computer Science & Engineering (
            <span style={styles.underlinedHighlight}>IIST Indore</span>
            ), Google UX Design Certified, and{' '}
            <a 
              href="https://growthschool.io" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={styles.underlinedLink}
              className="editorial-link"
            >
              GrowthSchool
            </a>{' '}
            Product Design Fellow.
          </p>
        </motion.div>

        {/* ================= PAST EXPERIENCES ================= */}
        <motion.div
          id="experience"
          className="mt-14 w-full max-w-[640px] text-left"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 font-mono text-[12px] font-normal tracking-[0.1em] text-[#6B7280] uppercase">
            Experience
          </p>

          <div className="border-t border-[#E5E7EB]">
            {[
              {
                company: 'Pixela UX/UI Studio',
                href: 'https://www.linkedin.com/company/pixela-ux-ui-studio/',
                role: 'User Experience Designer',
                period: '2025–Present',
              },
              {
                company: 'Pixela UX/UI Studio',
                href: 'https://www.linkedin.com/company/pixela-ux-ui-studio/',
                role: 'UI/UX Design Trainee',
                period: '2024–25',
              },
              {
                company: 'Codiotic Technologies',
                href: 'https://www.codiotic.com',
                role: 'Product Designer',
                period: '2022–24',
              },
            ].map((item) => (
              <div
                key={`${item.company}-${item.role}`}
                className="grid grid-cols-1 gap-1 border-b border-[#E5E7EB] py-4 sm:grid-cols-[1.15fr_1.45fr_auto] sm:items-center sm:gap-4"
              >
                <div className="text-[15px] font-semibold text-[#0B1E36]">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#0B69D4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E36]"
                  >
                    {item.company}
                  </a>
                </div>
                <div className="text-[15px] font-normal text-[#6B7280]">
                  {item.role}
                </div>
                <div className="text-[15px] font-normal text-[#6B7280] tabular-nums sm:text-right">
                  {item.period}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: '100%',
    padding: 'clamp(90px, 12vh, 150px) 24px',
    backgroundColor: 'var(--bg)',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    maxWidth: '780px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },

  /* Hero Intro (Image 1) */
  heroIntro: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    width: '100%',
    marginBottom: 'clamp(48px, 7vh, 64px)',
  },
  avatarWrapper: {
    width: '92px',
    height: '92px',
    borderRadius: '50%',
    overflow: 'hidden',
    backgroundColor: 'var(--border)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
    marginBottom: '16px',
    border: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 15%',
    display: 'block',
  },
  nameLabel: {
    fontFamily: "var(--font-family-mono)",
    fontSize: '0.78rem',
    fontWeight: '400',
    color: 'var(--muted)',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    marginBottom: '20px',
  },
  mainHeadline: {
    fontFamily: "var(--font-family-heading)",
    fontSize: 'clamp(1.75rem, 3.4vw, 2.5rem)',
    lineHeight: 1.2,
    fontWeight: '450',
    color: 'var(--ink)',
    letterSpacing: '-0.025em',
    margin: 0,
    textAlign: 'center',
    maxWidth: '680px',
  },

  /* Editorial Narrative Body (Image 2) */
  editorialBody: {
    width: '100%',
    maxWidth: '640px',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
  },
  greetingText: {
    fontFamily: "var(--font-family-heading)",
    fontSize: '1.05rem',
    fontWeight: '500',
    color: 'var(--ink)',
    marginBottom: '20px',
    marginTop: 0,
    letterSpacing: '-0.01em',
  },
  paragraph: {
    fontFamily: 'var(--font-family-body), -apple-system, BlinkMacSystemFont, sans-serif',
    fontSize: '0.96rem',
    lineHeight: 1.68,
    color: 'var(--graphite)',
    marginTop: 0,
    marginBottom: '20px',
    letterSpacing: '-0.005em',
  },
  underlinedLink: {
    color: 'var(--ink)',
    textDecoration: 'underline',
    textDecorationColor: 'var(--accent)',
    textUnderlineOffset: '3.5px',
    textDecorationThickness: '1.2px',
    fontWeight: '450',
    transition: 'text-decoration-color 0.2s ease, color 0.2s ease',
  },
  underlinedHighlight: {
    color: 'var(--ink)',
    textDecoration: 'underline',
    textDecorationColor: 'var(--accent)',
    textUnderlineOffset: '3.5px',
    textDecorationThickness: '1.2px',
  },
};
