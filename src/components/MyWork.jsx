import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

// Real High-Fidelity Project Visual Assets (Optimized for instant decoding & zero GPU memory bloat)
import sarthiAsset from '../assets/Bison-portfolio-work/optimized/Pricing Editor Entitlement Hierarchy.webp';
import zetCreditAsset from '../assets/Bison-portfolio-work/optimized/LEAP.webp';
import moneyviewUxrAsset from '../assets/Bison-portfolio-work/optimized/Frame 1321316411.webp';
import moneyviewDataAsset from '../assets/Bison-portfolio-work/optimized/Mockuuups Free Macbook Pro Space Gray mockup on the wooden table.webp';

// ─── Bespoke Domain-Tailored Project Card ─────────────────────────────────────
function ProjectCard({ proj, index, onClick }) {
  const isDark = proj.theme === 'dark';

  return (
    <motion.article
      style={styles.card}
      onClick={onClick}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985, y: -2 }}
      className={`bespoke-project-card bespoke-card-${proj.id}`}
    >
      {/* ── Top Canvas: Unique Background, Pattern, Typographic Badge & Positioning ── */}
      <div
        style={{
          ...styles.imageFrame,
          backgroundColor: proj.canvasBg,
          borderColor: proj.canvasBorder,
        }}
        className="bespoke-canvas"
      >
        {/* Domain-specific background texture / pattern */}
        <div style={{ ...styles.canvasPattern, ...proj.patternStyle }} />

        {/* Top-Left Domain Label */}
        <div style={{ ...styles.topLabel, color: proj.topLabelColor }}>
          {proj.topIcon && <span style={{ marginRight: 6 }}>{proj.topIcon}</span>}
          {proj.label}
        </div>

        {/* Bottom-Left Typographic Role Statement */}
        <div style={styles.roleBlock}>
          <div
            style={{
              ...styles.roleMainText,
              color: isDark ? '#FFFFFF' : '#0e0e0f',
            }}
          >
            {proj.rolePrefix}{' '}
            <span
              style={{
                ...styles.roleHighlightTag,
                backgroundColor: proj.highlightBg,
                color: proj.highlightColor,
                border: proj.highlightBorder ? `1px solid ${proj.highlightBorder}` : 'none',
              }}
            >
              {proj.roleHighlight}
            </span>
          </div>
          <div
            style={{
              ...styles.roleSub,
              color: proj.roleSubColor,
            }}
          >
            {proj.roleSub}
          </div>
        </div>

        {/* Floating Product UI Mockup (Custom positioning per project) */}
        <div
          style={{
            ...styles.mockupWrapper,
            ...proj.mockupStyle,
          }}
          className="bespoke-mockup-wrap"
        >
          <img
            src={proj.image}
            alt={proj.name}
            style={styles.mockupImg}
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </div>

        {/* Subtle Frame Edge Highlight */}
        <div
          style={{
            ...styles.frameInnerBorder,
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* ── Content Below Canvas ── */}
      <div style={styles.cardContent}>
        {/* Line 1: Project Name + Status Pill (Chips, tags and status pills: --ink text on --chip, 1px --border. No color variants.) */}
        <div style={styles.nameRow}>
          <span style={styles.projectName}>{proj.name}</span>
          <span style={styles.statusPill}>
            {proj.status}
          </span>
        </div>

        {/* Line 2: High-Impact Metric Headline */}
        <h3 style={styles.metricHeadline}>{proj.metricHeadline}</h3>

        {/* Line 3: 1-line contextual explanation */}
        <p style={styles.contextSubtext}>{proj.contextSubtext}</p>

        {/* Line 4: Action link in --accent-text with underline in --accent */}
        <div style={styles.linkRow}>
          <span style={styles.linkText} className="bespoke-link-text">
            Read the case study
          </span>
          <span style={styles.arrowIcon}>↗</span>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MyWork() {
  const navigate = useNavigate();

  const projects = [
    // ── 01. Sarthi AI: Dark Obsidian Matrix + Cyan Glow Terminal ─────────────
    {
      id: 'sarthi-ai',
      theme: 'dark',
      label: 'CONVERSATIONAL AI',
      topIcon: '✦',
      topLabelColor: '#38BDF8',
      rolePrefix: 'AI Terminal',
      roleHighlight: 'Designer',
      roleSub: 'IN-APP TRADING TERMINAL ASSISTANT',
      roleSubColor: '#94A3B8',
      canvasBg: '#0B0F19',
      canvasBorder: 'rgba(56, 189, 248, 0.2)',
      patternStyle: {
        backgroundImage: 'radial-gradient(rgba(56, 189, 248, 0.18) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      },
      highlightBg: 'rgba(56, 189, 248, 0.18)',
      highlightColor: '#38BDF8',
      highlightBorder: 'rgba(56, 189, 248, 0.4)',
      mockupStyle: {
        top: '10%',
        right: '-4%',
        width: '58%',
        height: '92%',
        transform: 'rotate(-4deg)',
        boxShadow: '0 20px 48px -8px rgba(0, 0, 0, 0.7), 0 0 24px rgba(56, 189, 248, 0.12)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '12px',
      },
      name: 'Sarthi AI',
      status: 'Live on Terminal',
      pillBg: '#E0F2FE',
      pillColor: '#0284C7',
      pillBorder: '#BAE6FD',
      metricHeadline: 'In-app margin & order reject diagnostics',
      contextSubtext: 'Explains margin shortfalls, rejected orders and account issues without the trader leaving the screen.',
      accentColor: '#0284C7',
      image: sarthiAsset,
    },

    // ── 02. ZET Credit: Warm Cream Isometric + Tangerine Score Pill ──────────
    {
      id: 'zet-credit',
      theme: 'light',
      label: 'BEHAVIORAL UX',
      topIcon: '◈',
      topLabelColor: '#C2410C',
      rolePrefix: 'Gamified',
      roleHighlight: 'UX Lead',
      roleSub: 'PROGRESS CHECKLISTS & SCORE LOOPS',
      roleSubColor: '#78716C',
      canvasBg: '#FAF7F2',
      canvasBorder: 'rgba(234, 88, 12, 0.15)',
      patternStyle: {
        backgroundImage: 'repeating-linear-gradient(45deg, rgba(234, 88, 12, 0.04) 0px, rgba(234, 88, 12, 0.04) 1px, transparent 0px, transparent 14px)',
      },
      highlightBg: '#FFEDD5',
      highlightColor: '#C2410C',
      highlightBorder: '#FDBA74',
      mockupStyle: {
        top: '12%',
        right: '2%',
        width: '52%',
        height: '96%',
        transform: 'rotate(2deg) translateY(4px)',
        boxShadow: '0 18px 40px -6px rgba(194, 65, 12, 0.14), 0 2px 8px rgba(0, 0, 0, 0.05)',
        border: '1px solid rgba(234, 88, 12, 0.12)',
        borderRadius: '14px',
      },
      name: 'ZET Credit Simulator',
      status: 'Behavioral UX',
      pillBg: '#FFEDD5',
      pillColor: '#C2410C',
      pillBorder: '#FED7AA',
      metricHeadline: 'Guided score checklists and habit loops',
      contextSubtext: 'Turned punitive credit score anxieties into actionable, rewarding game loops.',
      accentColor: '#EA580C',
      image: zetCreditAsset,
    },

    // ── 03. Moneyview UXR: Fresh Sage Blueprint + Forest Stamp ───────────────
    {
      id: 'moneyview-uxr',
      theme: 'light',
      label: 'FIELD ETHNOGRAPHY',
      topIcon: '◎',
      topLabelColor: '#15803D',
      rolePrefix: 'Bharat',
      roleHighlight: 'Field Lead',
      roleSub: 'IN-HOME BHARAT RESEARCH SPRINT',
      roleSubColor: '#4B5563',
      canvasBg: '#F2FAF5',
      canvasBorder: 'rgba(22, 163, 74, 0.18)',
      patternStyle: {
        backgroundImage: 'linear-gradient(rgba(22, 163, 74, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(22, 163, 74, 0.06) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      },
      highlightBg: '#DCFCE7',
      highlightColor: '#15803D',
      highlightBorder: '#86EFAC',
      mockupStyle: {
        top: '8%',
        right: '-3%',
        width: '57%',
        height: '92%',
        transform: 'rotate(-3deg)',
        boxShadow: '0 16px 36px -6px rgba(21, 128, 61, 0.15), 0 2px 8px rgba(0, 0, 0, 0.04)',
        border: '1px solid rgba(22, 163, 74, 0.14)',
        borderRadius: '14px',
      },
      name: 'Moneyview Field UXR',
      status: 'Shipped Funnel',
      pillBg: '#DCFCE7',
      pillColor: '#15803D',
      pillBorder: '#86EFAC',
      metricHeadline: 'Clearer fee breakdown in Tier 2/3 regions',
      contextSubtext: 'Discovered vernacular cognitive friction at final loan disbursal through direct visits.',
      accentColor: '#16A34A',
      image: moneyviewUxrAsset,
    },

    // ── 04. Moneyview Consent: Precision Silver Slate + Indigo Shield ─────────
    {
      id: 'moneyview-data',
      theme: 'light',
      label: 'REGULATORY SYSTEMS',
      topIcon: '◆',
      topLabelColor: '#4338CA',
      rolePrefix: 'Systems',
      roleHighlight: 'Architect',
      roleSub: 'RBI-ALIGNED CONSENT ARCHITECTURE',
      roleSubColor: '#64748B',
      canvasBg: '#F8FAFC',
      canvasBorder: 'rgba(99, 102, 241, 0.18)',
      patternStyle: {
        backgroundImage: 'radial-gradient(rgba(79, 70, 229, 0.12) 1.5px, transparent 1.5px)',
        backgroundSize: '16px 16px',
      },
      highlightBg: '#EEF2FF',
      highlightColor: '#4338CA',
      highlightBorder: '#C7D2FE',
      mockupStyle: {
        top: '12%',
        right: '0%',
        width: '60%',
        height: '88%',
        transform: 'rotate(0deg)',
        boxShadow: '0 18px 40px -6px rgba(67, 56, 202, 0.16), 0 0 0 1px rgba(99, 102, 241, 0.12)',
        border: '1px solid rgba(99, 102, 241, 0.15)',
        borderRadius: '12px',
      },
      name: 'Moneyview Consent Hub',
      status: 'RBI Verified',
      pillBg: '#EEF2FF',
      pillColor: '#4338CA',
      pillBorder: '#C7D2FE',
      metricHeadline: 'Granular RBI-aligned permission controls',
      contextSubtext: 'Transformed coercive blanket permissions into transparent value-for-data trade-offs.',
      accentColor: '#4F46E5',
      image: moneyviewDataAsset,
    },
  ];

  return (
    <section id="work" style={styles.section}>
      <div style={styles.container}>

        {/* Section Header — Title only, without line below */}
        <motion.div
          style={styles.headerBlock}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 style={styles.sectionTitle}>Selected Work</h2>
        </motion.div>

        {/* 2x2 Projects Grid with Bespoke Personalities */}
        <div style={styles.gridContainer} className="projects-2x2-grid">
          {projects.map((proj, idx) => (
            <ProjectCard
              key={proj.id}
              proj={proj}
              index={idx}
              onClick={() => navigate(`/project/${proj.id}`)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

const styles = {
  section: {
    position: 'relative',
    width: '100%',
    background: 'var(--bg)',
    paddingTop: '80px',
    paddingBottom: '100px',
    boxSizing: 'border-box',
    overflow: 'hidden',
  },
  container: {
    position: 'relative',
    zIndex: 1,
    width: '100%',
    maxWidth: '100%',
    margin: '0 auto',
    padding: '0 48px',
    boxSizing: 'border-box',
  },
  headerBlock: {
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: 'clamp(1.5rem, 2.2vw, 1.95rem)',
    fontWeight: '500',
    color: 'var(--ink)',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.02em',
    margin: 0,
    lineHeight: 1.15,
  },

  // ── 2x2 Grid Container ────────────────────────────────────────────────────
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    columnGap: '36px',
    rowGap: '52px',
    width: '100%',
  },

  // ── Card ──────────────────────────────────────────────────────────────────
  card: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
    backgroundColor: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    padding: '16px',
    boxSizing: 'border-box',
    boxShadow: '0 2px 8px rgba(20, 20, 20, 0.02)',
    transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
  },

  // Visual Image Frame
  imageFrame: {
    width: '100%',
    aspectRatio: '16 / 10',
    borderRadius: '18px',
    overflow: 'hidden',
    position: 'relative',
    border: '1px solid rgba(14, 14, 15, 0.08)',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)',
    contain: 'paint',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
  },
  canvasPattern: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
  },
  topLabel: {
    position: 'absolute',
    top: '18px',
    left: '22px',
    fontSize: '10.5px',
    fontWeight: '400',
    letterSpacing: '0.09em',
    fontFamily: "var(--font-family-mono)",
    textTransform: 'uppercase',
    zIndex: 2,
    display: 'flex',
    alignItems: 'center',
    opacity: 0.85,
  },
  roleBlock: {
    position: 'absolute',
    bottom: '20px',
    left: '22px',
    zIndex: 2,
    maxWidth: '52%',
  },
  roleMainText: {
    fontSize: 'clamp(18px, 1.9vw, 22px)',
    fontWeight: '400',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.015em',
    lineHeight: '1.25',
  },
  roleHighlightTag: {
    padding: '2px 7px',
    borderRadius: '4px',
    display: 'inline-block',
    fontSize: '0.94em',
    fontWeight: '550',
    letterSpacing: '-0.01em',
  },
  roleSub: {
    fontSize: '9.5px',
    fontWeight: '400',
    letterSpacing: '0.07em',
    fontFamily: "var(--font-family-mono)",
    textTransform: 'uppercase',
    marginTop: '5px',
    opacity: 0.75,
  },
  mockupWrapper: {
    position: 'absolute',
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s ease',
    willChange: 'transform',
    transform: 'translateZ(0)',
    zIndex: 1,
  },
  mockupImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  frameInnerBorder: {
    position: 'absolute',
    inset: 0,
    borderRadius: '18px',
    border: '1px solid rgba(0, 0, 0, 0.04)',
    pointerEvents: 'none',
    zIndex: 3,
  },

  // ── Card Content Below Canvas (Clear Typographic Hierarchy) ──
  cardContent: {
    display: 'flex',
    flexDirection: 'column',
    marginTop: '16px',
    padding: '0 4px 4px 4px',
  },
  nameRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  projectName: {
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--ink)',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.01em',
  },
  statusPill: {
    fontSize: '10.5px',
    fontWeight: '500',
    backgroundColor: 'var(--chip)',
    color: 'var(--ink)',
    border: '1px solid var(--border)',
    padding: '2px 8px',
    borderRadius: '100px',
    letterSpacing: '0.02em',
    fontFamily: "var(--font-family-mono)",
  },
  metricHeadline: {
    fontSize: 'clamp(18px, 1.85vw, 22px)',
    fontWeight: '550',
    color: 'var(--ink)',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.025em',
    lineHeight: '1.3',
    margin: '8px 0 0 0',
  },
  contextSubtext: {
    fontSize: '13.5px',
    fontWeight: '400',
    color: 'var(--muted)',
    fontFamily: "var(--font-family-body)",
    lineHeight: '1.6',
    margin: '6px 0 0 0',
  },
  linkRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    marginTop: '12px',
    width: 'fit-content',
  },
  linkText: {
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--accent-text)',
    fontFamily: "var(--font-family-body)",
    textDecoration: 'underline',
    textDecorationColor: 'var(--accent)',
    textUnderlineOffset: '4px',
    textDecorationThickness: '1.5px',
    transition: 'color 0.2s ease, text-decoration-color 0.2s ease',
  },
  arrowIcon: {
    fontSize: '13px',
    lineHeight: '1',
    color: 'var(--accent-text)',
    transition: 'transform 0.2s ease',
  },
};
