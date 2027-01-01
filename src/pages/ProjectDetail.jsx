import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id === 'sarthi' || id === 'sarthi-ai') {
      navigate('/project/sarthi-ai', { replace: true });
      return;
    }
    window.scrollTo(0, 0);
  }, [id, navigate]);

  const projectDetails = {
    'zet-journey': {
      company: 'ZET',
      title: 'ZET — Application Journey',
      subtitle: 'Streamlining credit card & loan application pipelines into clear guided steps.',
      role: 'Product Designer',
      category: 'Fintech product design',
      type: 'Full time',
      year: '2025',
      gradient: 'linear-gradient(135deg, var(--charcoal) 0%, var(--graphite) 100%)',
      overview: 'The old credit application was a tedious multi-step form with heavy drop-offs at the Aadhaar and employment detail stages. Users felt overwhelmed by the length of the pages and lacked feedback on their progression.',
      insights: 'We engineered an active application tracker journey that guides the user via linear step cards, clearly showing unlocked and locked stages. We reduced visual clutter, introduced quick-autofills, and embedded real-time progress indicators.',
      outcomes: [
        { label: 'Focus', value: 'Guided Stepper' },
        { label: 'Friction Cut', value: 'Quick Autofills' },
        { label: 'Clarity', value: 'Live Progress' }
      ]
    },
    'zet-credit': {
      company: 'ZET',
      title: 'ZET — Credit Score Builder',
      subtitle: 'Helping users understand credit reporting factors and build healthier score habits.',
      role: 'Product Designer',
      category: 'Fintech product design',
      type: 'Full time',
      year: '2025',
      gradient: 'linear-gradient(135deg, var(--charcoal) 0%, var(--graphite) 100%)',
      overview: 'Users often felt intimidated by credit reporting agencies and had little visibility into why their scores fluctuated or how specific actions affected their financial credit limits.',
      insights: 'Designed a goal-oriented credit builder module with actionable recommendations, real-time credit monitoring alerts, and simulated score impact calculators.',
      outcomes: [
        { label: 'Focus', value: 'Score Simulation' },
        { label: 'Guidance', value: 'Action Checklists' },
        { label: 'Clarity', value: 'Bureau Breakdown' }
      ]
    },
    'moneyview-uxr': {
      company: 'moneyview',
      title: 'Moneyview — UX Research Study',
      subtitle: 'Understanding financial literacy and loan adoption in Tier 2 Indian cities.',
      role: 'UX Research Intern',
      category: 'Financial app design',
      type: 'Internship',
      year: '2024',
      gradient: 'linear-gradient(135deg, var(--charcoal) 0%, var(--graphite) 100%)',
      overview: 'First-time borrowers in regional markets struggled with complex financial jargon, leading to mistrust during instant loan application disbursements.',
      insights: 'Conducted field interviews and usability sessions, synthesizing localized vernacular interfaces and transparent fee breakdowns to improve clarity and borrower confidence.',
      outcomes: [
        { label: 'Method', value: 'Field Interviews' },
        { label: 'Market', value: 'Tier 2 & 3 India' },
        { label: 'Deliverable', value: 'Fee Transparency' }
      ]
    },
    'moneyview-data': {
      company: 'moneyview',
      title: 'Moneyview — Personal Data Controls',
      subtitle: 'Designing privacy-first permission flows and data transparency dashboards.',
      role: 'UX Designer',
      category: 'Financial app design',
      type: 'Internship',
      year: '2024',
      gradient: 'linear-gradient(135deg, var(--charcoal) 0%, var(--graphite) 100%)',
      overview: 'With stricter RBI privacy guidelines, users needed granular control over what financial data (SMS, credit bureau queries, bank statements) was accessed by loan algorithms.',
      insights: 'Created a centralized Privacy & Permission Hub allowing instant opt-in/opt-out of data sharing with clear explanations of why each permission is requested.',
      outcomes: [
        { label: 'Standard', value: 'RBI-Aligned Flows' },
        { label: 'Control', value: 'Granular Opt-In' },
        { label: 'Design', value: 'Revocation Logs' }
      ]
    }
  };

  const project = projectDetails[id] || projectDetails['zet-journey'];

  return (
    <div className="project-detail-page" style={styles.container}>
      {/* Header Banner */}
      <div className="project-detail-hero" style={{ ...styles.heroBanner, background: project.gradient }}>
        <div className="grid-container" style={styles.heroInner}>
          <button onClick={() => navigate(-1)} className="project-detail-back-btn" style={styles.backBtn}>
            <ArrowLeft size={16} /> Back to Projects
          </button>
          
          <span className="mobile-label-12" style={styles.tag}>{project.company} · {project.category}</span>
          <h1 style={styles.title}>{project.title}</h1>
          <p className="mobile-body-16" style={styles.subtitle}>{project.subtitle}</p>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid-container project-detail-content-grid" style={styles.contentGrid}>
        {/* Left Column: Meta */}
        <div className="project-detail-meta-col" style={styles.metaColumn}>
          <div style={styles.metaBox}>
            <span className="mobile-label-12" style={styles.metaLabel}>Role</span>
            <span className="mobile-body-16" style={styles.metaVal}>{project.role}</span>
          </div>
          <div style={styles.metaBox}>
            <span className="mobile-label-12" style={styles.metaLabel}>Timeline</span>
            <span className="mobile-body-16" style={styles.metaVal}>{project.year} ({project.type})</span>
          </div>
          <div style={styles.metaBox}>
            <span className="mobile-label-12" style={styles.metaLabel}>Company</span>
            <span className="mobile-body-16" style={styles.metaVal}>{project.company}</span>
          </div>
        </div>

        {/* Right Column: Case Study Sections */}
        <div className="project-detail-text-column" style={styles.textColumn}>
          <div style={styles.textSection}>
            <h3 style={styles.sectionHeading}>01 / Problem & Overview</h3>
            <p className="mobile-body-16" style={styles.paragraph}>{project.overview}</p>
          </div>

          <div style={styles.textSection}>
            <h3 style={styles.sectionHeading}>02 / Design Strategy & Insights</h3>
            <p className="mobile-body-16" style={styles.paragraph}>{project.insights}</p>
          </div>

          <div style={styles.textSection}>
            <h3 style={styles.sectionHeading}>03 / Key Focus Areas</h3>
            <div className="project-detail-metrics-grid" style={styles.metricsGrid}>
              {project.outcomes.map((m, idx) => (
                <div key={idx} style={styles.metricCard}>
                  <span style={{ ...styles.metricVal, fontSize: '1.15rem' }}>{m.value}</span>
                  <span className="mobile-label-12" style={styles.metricLabel}>{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    paddingBottom: '120px',
    background: 'var(--bg)',
    minHeight: '100svh',
    overflowWrap: 'anywhere',
  },
  heroBanner: {
    padding: '140px 0 80px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
  },
  heroInner: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    alignItems: 'flex-start',
  },
  backBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: 'var(--charcoal)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    padding: '10px 18px',
    minHeight: '44px',
    minWidth: '44px',
    borderRadius: '100px',
    fontSize: '0.85rem',
    fontWeight: '600',
    cursor: 'pointer',
    color: '#FFFFFF',
    marginBottom: '10px',
    transition: 'all 0.2s ease',
  },
  tag: {
    fontSize: '0.8rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: 'var(--accent)',
    fontFamily: 'var(--font-family-mono)',
  },
  title: {
    fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)',
    lineHeight: '1.2',
    fontWeight: '500',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.02em',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: '1rem',
    color: 'rgba(250, 249, 247, 0.85)',
    maxWidth: '700px',
    fontWeight: '400',
    lineHeight: '1.6',
    fontFamily: 'var(--font-family-body)',
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '0.6fr 1.4fr',
    gap: '60px',
    paddingTop: '80px',
  },
  metaColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  metaBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '20px',
  },
  metaLabel: {
    fontSize: '0.68rem',
    fontWeight: '500',
    textTransform: 'uppercase',
    color: 'var(--muted)',
    letterSpacing: '0.06em',
    fontFamily: 'var(--font-family-mono)',
  },
  metaVal: {
    fontSize: '0.92rem',
    fontWeight: '500',
    color: 'var(--ink)',
  },
  textColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '60px',
  },
  textSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  sectionHeading: {
    fontSize: '1.3rem',
    fontWeight: '500',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.015em',
    color: 'var(--ink)',
  },
  paragraph: {
    fontSize: '0.96rem',
    color: 'var(--graphite)',
    lineHeight: '1.68',
    fontFamily: 'var(--font-family-body)',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    marginTop: '10px',
  },
  metricCard: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    padding: '20px',
    borderRadius: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  metricVal: {
    fontSize: '2rem',
    fontWeight: '600',
    fontFamily: 'var(--font-family-heading)',
    color: 'var(--ink)',
  },
  metricLabel: {
    fontSize: '0.8rem',
    color: 'var(--muted)',
    fontWeight: '500',
    fontFamily: 'var(--font-family-body)',
  }
};