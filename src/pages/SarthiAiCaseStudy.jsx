import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Clock,
  ImageIcon
} from 'lucide-react';

/**
 * Reusable Image Placeholder Component
 * Adheres strictly to the existing typography and color system.
 */
function ImagePlaceholder({
  label,
  caption,
  aspectRatio = '16/9',
  height,
  isFullWidth = true,
  sublabel = 'High-Fidelity Figma Asset'
}) {
  return (
    <div style={{ ...styles.placeholderWrapper, width: isFullWidth ? '100%' : '100%' }}>
      <div
        style={{
          ...styles.placeholderCard,
          aspectRatio: height ? undefined : aspectRatio,
          minHeight: height || undefined
        }}
      >
        <div style={styles.placeholderWatermark}>
          <div style={styles.placeholderGridPattern} />
        </div>

        <div style={styles.placeholderContent}>
          <div style={styles.placeholderBadgeRow}>
            <span style={styles.placeholderTag}>[IMAGE PLACEHOLDER]</span>
            <span style={styles.placeholderRatio}>{aspectRatio.replace('/', ':')}</span>
          </div>

          <div style={styles.placeholderIconRing}>
            <ImageIcon size={22} style={styles.placeholderIcon} />
          </div>

          <p style={styles.placeholderLabel}>{label}</p>
          <span style={styles.placeholderSublabel}>{sublabel}</span>
        </div>
      </div>
      {caption && <p style={styles.placeholderCaption}>{caption}</p>}
    </div>
  );
}

export default function SarthiAiCaseStudy() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={styles.pageContainer}>

      {/* =========================================================
          1. HOOK / HEADER
      ========================================================= */}
      <header style={styles.headerSection}>
        <div className="grid-container" style={styles.headerInner}>

          {/* Top Navigation Row */}
          <div style={styles.navRow}>
            <button
              onClick={() => navigate(-1)}
              style={styles.backButton}
              className="case-study-back-btn"
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>

            <div style={styles.categoryPill}>
              <Sparkles size={13} style={{ color: 'var(--state-joy)' }} />
              <span>Fintech & AI Case Study</span>
            </div>
          </div>

          {/* Project Title */}
          <motion.h1
            style={styles.projectTitle}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Sarthi AI Chatbot
          </motion.h1>

          {/* One-Line Role / Summary */}
          <motion.p
            style={styles.projectSummary}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            AI-powered support assistant for Swastika Investmart's trading platform — designed end-to-end conversational and UI flows.
          </motion.p>

          {/* Meta Row */}
          <motion.div
            style={styles.metaRow}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Role</span>
              <span style={styles.metaValue}>Lead Product Designer</span>
            </div>

            <div style={styles.metaDivider} />

            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Timeline</span>
              <span style={styles.metaValue}>2024 · 4 Months</span>
            </div>

            <div style={styles.metaDivider} />

            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Platform</span>
              <span style={styles.metaValue}>Web Terminal & Mobile (iOS / Android)</span>
            </div>

            <div style={styles.metaDivider} />

            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Client</span>
              <span style={styles.metaValue}>Swastika Investmart</span>
            </div>
          </motion.div>

          {/* [PLACEHOLDER IMAGE: hero banner, full-width, 16:9] */}
          <motion.div
            style={styles.heroImageWrap}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <ImagePlaceholder
              label="Hero Banner: Sarthi AI In-App Chatbot Interface docked inside Swastika's active trading dashboard"
              caption="Fig 1.0 — Sarthi AI docked companion panel providing non-intrusive market guidance and account diagnostics."
              aspectRatio="16/9"
              isFullWidth={true}
              sublabel="Full-Width Hero Showcase (1920 × 1080)"
            />
          </motion.div>

        </div>
      </header>


      {/* =========================================================
          MAIN EDITORIAL CONTENT CONTAINER
      ========================================================= */}
      <div className="grid-container" style={styles.contentContainer}>

        {/* =========================================================
            2. CONTEXT & PROBLEM
        ========================================================= */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHeaderRow}>
            <span style={styles.sectionEyebrow}>01 / Context & Problem</span>
            <h2 style={styles.sectionHeading}>The Problem</h2>
          </div>

          <div style={styles.textStack}>
            <p style={styles.bodyParagraph}>
              During high-volatility market hours, retail traders on Swastika Investmart frequently hit operational roadblocks — from ledger balances and margin shortfall alerts to order rejection questions. Even basic inquiries required users to pause trading, leave the active terminal, and navigate external FAQs or wait in telephone support queues.
            </p>
            <p style={styles.bodyParagraph}>
              This disjointed support loop created severe cognitive friction for active traders and generated high ticket overhead for internal desk agents handling repetitive tier-1 questions. Every minute spent waiting on hold eroded user confidence during rapid market movements.
            </p>
            <p style={styles.bodyParagraph}>
              Swastika needed an in-app conversational AI assistant capable of instantly diagnosing account states, explaining execution mechanics, and resolving common queries natively in seconds without leaving the trading screen.
            </p>
          </div>

          {/* [PLACEHOLDER IMAGE: before-state screenshot or diagram of old support flow] */}
          <div style={styles.sectionMediaWrap}>
            <ImagePlaceholder
              label="Before-State Support Journey: Fragmented phone waitlines, email tickets, and disconnected help documentation"
              caption="Fig 2.0 — Previous support journey mapping showing trader drop-off and support desk bottleneck during market hours."
              aspectRatio="21/9"
              isFullWidth={true}
              sublabel="Process Flow Diagram / Audit (1400 × 600)"
            />
          </div>
        </section>


        {/* =========================================================
            3. CONSTRAINTS
        ========================================================= */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHeaderRow}>
            <span style={styles.sectionEyebrow}>02 / Boundaries</span>
            <h2 style={styles.sectionHeading}>Constraints</h2>
          </div>

          <div style={styles.constraintsGrid}>
            <div style={styles.constraintCard}>
              <div style={styles.constraintNumber}>01</div>
              <h3 style={styles.constraintTitle}>Fintech Compliance & SEBI Mandates</h3>
              <p style={styles.constraintText}>
                Zero tolerance for generative hallucinations. The AI assistant was strictly prohibited from dispensing speculative stock advice, requiring deterministic guardrails on margin calls, trade executions, and ledger reporting.
              </p>
            </div>

            <div style={styles.constraintCard}>
              <div style={styles.constraintNumber}>02</div>
              <h3 style={styles.constraintTitle}>Legacy Design System Limitations</h3>
              <p style={styles.constraintText}>
                The trading terminal utilized high-density data tables and legacy components. The conversational widget had to integrate seamlessly into existing desktop viewports and mobile apps without occluding order entry or live chart canvases.
              </p>
            </div>

            <div style={styles.constraintCard}>
              <div style={styles.constraintNumber}>03</div>
              <h3 style={styles.constraintTitle}>Tight Production Timeline</h3>
              <p style={styles.constraintText}>
                A fast 8-week design-to-engineering sprint from initial conversational mapping to live production MVP, necessitating close synchronization with backend AI engineers and API teams.
              </p>
            </div>

            <div style={styles.constraintCard}>
              <div style={styles.constraintNumber}>04</div>
              <h3 style={styles.constraintTitle}>Multi-Stakeholder Sign-Offs</h3>
              <p style={styles.constraintText}>
                Mandatory approvals from compliance, legal, risk management, and customer support leads on all conversation branches, disclaimer prompts, and human escalation workflows.
              </p>
            </div>
          </div>
        </section>


        {/* =========================================================
            4. PROCESS & KEY DECISIONS
        ========================================================= */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHeaderRow}>
            <span style={styles.sectionEyebrow}>03 / Process & Iteration</span>
            <h2 style={styles.sectionHeading}>Approach</h2>
          </div>

          <div style={styles.subBlock}>
            <h3 style={styles.subHeading}>Exploring the conversation flow</h3>
            <div style={styles.textStack}>
              <p style={styles.bodyParagraph}>
                We mapped trader inquiries across three distinct market states: pre-market preparation, active intra-day execution, and post-market reconciliation. Early user testing revealed that traders in active sessions behave very differently from casual banking app users — they operate under time stress and cannot afford lengthy dialogue.
              </p>
              <p style={styles.bodyParagraph}>
                Our initial iteration tested an open, unconstrained conversational text input. Traders experienced prompt paralysis, typed vague queries like "why stock fell?", or asked for speculative stock tips that triggered compliance rejections.
              </p>
              <p style={styles.bodyParagraph}>
                Our second iteration pivoted to a rigid nested button tree. While 100% compliant, it felt robotic and forced users through 4–5 clicks just to check margin deficits. We synthesized these learnings into a hybrid contextual model: smart predictive action chips based on the trader's active screen, backed by natural-language query resolution.
              </p>
            </div>

            {/* [PLACEHOLDER IMAGE: process sketches / wireframe comparison, side-by-side layout] */}
            <div style={styles.sideBySideGrid}>
              <ImagePlaceholder
                label="Iteration 1 vs Iteration 2: Open Text Box vs Rigid Nested Button Tree"
                caption="Fig 3.1 — Early flow wireframes comparing prompt friction vs menu navigation bottlenecks."
                aspectRatio="4/3"
                isFullWidth={false}
                sublabel="Comparative Wireframe A"
              />
              <ImagePlaceholder
                label="Iteration 3: Hybrid Contextual Action-Chip Model with Smart Fallback"
                caption="Fig 3.2 — Final wireframe architecture balancing 1-tap intent chips with natural-language parsing."
                aspectRatio="4/3"
                isFullWidth={false}
                sublabel="Comparative Wireframe B"
              />
            </div>
          </div>

          {/* Subheading: Key decision */}
          <div style={styles.decisionCard}>
            <div style={styles.decisionBadge}>
              <CheckCircle2 size={15} style={{ color: 'var(--state-joy)' }} />
              <span>Architectural Turning Point</span>
            </div>
            <h3 style={styles.decisionTitle}>
              Key decision: Structured action chips over open-ended text input
            </h3>
            <p style={styles.bodyParagraph}>
              When designing conversational fintech interfaces, the default instinct is to offer a blank chat bar. However, our usability evaluations proved that active traders under live market pressure strongly prefer 1-tap contextual chips (e.g. <em>"Why did my order reject?"</em>, <em>"Check available margin"</em>, <em>"Download contract note"</em>).
            </p>
            <p style={styles.bodyParagraph}>
              By promoting structured intent chips directly tied to the user's active viewport, we eliminated typing latency, prevented compliance-violating speculative queries, and reduced average time-to-resolution by over 60% compared to free-form prompts. The open text field was retained as a secondary assistant for long-tail inquiries.
            </p>
          </div>
        </section>


        {/* =========================================================
            5. SOLUTION
        ========================================================= */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHeaderRow}>
            <span style={styles.sectionEyebrow}>04 / The Experience</span>
            <h2 style={styles.sectionHeading}>The Solution</h2>
          </div>

          <div style={styles.solutionsStack}>

            {/* Subsection 1 */}
            <div style={styles.solutionItem}>
              <div style={styles.solutionTextContent}>
                <span style={styles.solutionStep}>01 / Surface Architecture</span>
                <h3 style={styles.solutionTitle}>Non-Intrusive Docked Chat Interface</h3>
                <p style={styles.bodyParagraph}>
                  Designed a collapsible side drawer on desktop trading screens and a fluid bottom-sheet modal on mobile apps. Traders can summon Sarthi with a single shortcut, review diagnostic answers, and close the drawer without losing line-of-sight on their live charts and order books.
                </p>
              </div>
              <ImagePlaceholder
                label="Final UI Screen 1: Non-intrusive docked side drawer on desktop and mobile bottom sheet"
                caption="Fig 4.1 — Responsive Sarthi chat UI docked alongside high-density candlestick chart."
                aspectRatio="16/9"
                isFullWidth={true}
                sublabel="Desktop & Mobile UI Showcase (1600 × 900)"
              />
            </div>

            {/* Subsection 2 */}
            <div style={styles.solutionItem}>
              <div style={styles.solutionTextContent}>
                <span style={styles.solutionStep}>02 / Structured Interaction</span>
                <h3 style={styles.solutionTitle}>Instant Financial Query Resolution Cards</h3>
                <p style={styles.bodyParagraph}>
                  Rather than rendering walls of text, Sarthi outputs structured, actionable micro-cards. For instance, when a trader inquires about a rejected order, Sarthi parses the exchange error code in real-time, displays the exact margin deficit, and presents a 1-tap "Add Funds" button inline.
                </p>
              </div>
              <ImagePlaceholder
                label="Final UI Screen 2: Interactive resolution card with real-time margin breakdown & 1-tap fund transfer"
                caption="Fig 4.2 — Margin shortfall diagnostic card with instant UPI payment gateway link."
                aspectRatio="16/9"
                isFullWidth={true}
                sublabel="High-Fidelity Interaction Card (1600 × 900)"
              />
            </div>

            {/* Subsection 3 */}
            <div style={styles.solutionItem}>
              <div style={styles.solutionTextContent}>
                <span style={styles.solutionStep}>03 / Fail-Safe Routing</span>
                <h3 style={styles.solutionTitle}>Graceful Escalation to Human Support</h3>
                <p style={styles.bodyParagraph}>
                  When Sarthi detects complex grievances or user dissatisfaction, it initiates an automated handoff. The full session transcript, client trading ID, and error telemetry are bundled and forwarded directly to dedicated relationship managers, eliminating the need for users to repeat their problem.
                </p>
              </div>
              <ImagePlaceholder
                label="Final UI Screen 3: Context-rich human agent escalation state with live queue timer and diagnostic bundle"
                caption="Fig 4.3 — Seamless transition from automated assistant to live human relationship manager."
                aspectRatio="16/9"
                isFullWidth={true}
                sublabel="Escalation Flow UI (1600 × 900)"
              />
            </div>

            {/* Subsection 4 */}
            <div style={styles.solutionItem}>
              <div style={styles.solutionTextContent}>
                <span style={styles.solutionStep}>04 / Robust Recovery</span>
                <h3 style={styles.solutionTitle}>Edge Cases & Guardrailed Error Recovery</h3>
                <p style={styles.bodyParagraph}>
                  Built tailored states for after-market hours, network timeouts, and unauthenticated sessions. When users ask out-of-scope regulatory questions, Sarthi politely enforces boundaries while suggesting compliant alternatives and verified knowledge-base documentation.
                </p>
              </div>
              <ImagePlaceholder
                label="Final UI Screen 4: Off-market resolution state, compliance disclaimers, and out-of-scope fallback"
                caption="Fig 4.4 — Comprehensive edge case states handling regulatory boundaries and after-hours settlements."
                aspectRatio="16/9"
                isFullWidth={true}
                sublabel="Edge Case Matrix (1600 × 900)"
              />
            </div>

          </div>
        </section>


        {/* =========================================================
            6. IMPACT
        ========================================================= */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHeaderRow}>
            <span style={styles.sectionEyebrow}>05 / Outcomes</span>
            <h2 style={styles.sectionHeading}>Impact</h2>
          </div>

          <div style={styles.textStack}>
            <p style={styles.bodyParagraph}>
              By shifting tier-1 inquiries directly into the trading workflow, Sarthi fundamentally reshaped how Swastika's clients experience operational support:
            </p>
          </div>

          {/* Qualitative Impact Cards */}
          <div style={styles.impactGrid}>
            <div style={styles.impactCard}>
              <div style={styles.impactIconWrap}>
                <Clock size={20} style={{ color: 'var(--state-joy)' }} />
              </div>
              <h3 style={styles.impactCardTitle}>Instant Query Resolution</h3>
              <p style={styles.impactCardBody}>
                Replaced multi-minute telephone hold times with instant, in-app answers for critical margin checks and trade rejections during high-stakes volatility.
              </p>
            </div>

            <div style={styles.impactCard}>
              <div style={styles.impactIconWrap}>
                <HelpCircle size={20} style={{ color: 'var(--state-joy)' }} />
              </div>
              <h3 style={styles.impactCardTitle}>Reduced Support Overhead</h3>
              <p style={styles.impactCardBody}>
                Substantially decreased repetitive tier-1 support tickets, freeing human relationship managers to focus on high-priority portfolio and institutional consultations.
              </p>
            </div>

            <div style={styles.impactCard}>
              <div style={styles.impactIconWrap}>
                <Sparkles size={20} style={{ color: 'var(--state-joy)' }} />
              </div>
              <h3 style={styles.impactCardTitle}>Pioneering Market Positioning</h3>
              <p style={styles.impactCardBody}>
                Positioned Swastika Investmart as an early innovator among Indian retail brokerages, proving that AI support can be compliant, dependable, and genuinely useful.
              </p>
            </div>
          </div>

          {/* Pull-Quote Callout */}
          <div style={styles.pullQuoteContainer}>
            <div style={styles.pullQuoteBar} />
            <blockquote style={styles.pullQuoteText}>
              "Sarthi transformed high-friction support tickets into instantaneous micro-interactions, establishing trust at the moment of highest trading anxiety."
            </blockquote>
          </div>
        </section>


        {/* =========================================================
            7. REFLECTION
        ========================================================= */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHeaderRow}>
            <span style={styles.sectionEyebrow}>06 / Retrospective</span>
            <h2 style={styles.sectionHeading}>What I'd do differently</h2>
          </div>

          <div style={styles.reflectionCard}>
            <p style={styles.bodyParagraph}>
              If starting this project today, I would initiate moderated usability testing with senior demographic traders much earlier in the wireframing phase. While digital-native traders adopted contextual action chips immediately, older users tended to search for full-sentence FAQ queries and required clearer visual signposting.
            </p>
            <p style={styles.bodyParagraph}>
              Additionally, I would establish an automated compliance-copy validation matrix inside Figma to allow legal and risk teams to review conversational copy changes asynchronously, eliminating manual review bottlenecks during late-stage design sprints.
            </p>
          </div>
        </section>


        {/* =========================================================
            8. NEXT PROJECT NAVIGATION
        ========================================================= */}
        <nav style={styles.nextProjectNav} aria-label="Next Case Study">
          <Link
            to="/project/zet-credit"
            style={styles.nextProjectCard}
            className="next-project-link"
          >
            <div style={styles.nextProjectTextWrap}>
              <span style={styles.nextProjectEyebrow}>Next Project →</span>
              <h3 style={styles.nextProjectTitle}>ZET — Credit Score Simulator</h3>
              <p style={styles.nextProjectDescription}>
                Empowering users to build a 700+ credit score with gamified impact simulation.
              </p>
            </div>
            <div style={styles.nextProjectArrowCircle}>
              <ArrowRight size={20} style={{ color: 'var(--text-primary)' }} />
            </div>
          </Link>
        </nav>

      </div>
    </div>
  );
}

/* =========================================================
   STYLES: Derived 100% from Project Design Tokens
========================================================= */
const styles = {
  pageContainer: {
    minHeight: '100vh',
    background: 'var(--bg-primary)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-family-body)',
    paddingBottom: '120px',
  },
  headerSection: {
    paddingTop: '130px',
    paddingBottom: '60px',
    borderBottom: '1px solid var(--border-light)',
    background: 'linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 100%)',
  },
  headerInner: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  navRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: '8px',
  },
  backButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: '#FFFFFF',
    border: '1px solid var(--border-light)',
    padding: '8px 16px',
    borderRadius: '100px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    transition: 'all 0.2s var(--ease-fluid)',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
  },
  categoryPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    background: 'var(--state-joy-light)',
    border: '1px solid rgba(31, 144, 255, 0.2)',
    padding: '6px 14px',
    borderRadius: '100px',
    fontSize: '0.74rem',
    fontWeight: '500',
    color: 'var(--state-joy)',
    letterSpacing: '0.02em',
  },
  projectTitle: {
    fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
    fontWeight: '400',
    fontFamily: "var(--font-family-heading)",
    lineHeight: '1.25',
    letterSpacing: '-0.02em',
    color: 'var(--text-primary)',
    margin: 0,
  },
  projectSummary: {
    fontSize: '0.92rem',
    lineHeight: '1.65',
    color: 'var(--text-secondary)',
    maxWidth: '740px',
    margin: 0,
    fontWeight: '400',
  },
  metaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '20px',
    padding: '20px 24px',
    background: '#FFFFFF',
    border: '1px solid var(--border-light)',
    borderRadius: '14px',
    marginTop: '8px',
    boxShadow: '0 4px 16px -8px rgba(0, 0, 0, 0.05)',
  },
  metaItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  metaLabel: {
    fontSize: '0.68rem',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: 'var(--text-tertiary)',
    fontFamily: 'var(--font-family-mono)',
  },
  metaValue: {
    fontSize: '0.88rem',
    fontWeight: '500',
    color: 'var(--text-primary)',
  },
  metaDivider: {
    width: '1px',
    height: '28px',
    background: 'var(--border-light)',
    display: 'none', // Handled via responsive or subtle spacing
  },
  heroImageWrap: {
    width: '100%',
    marginTop: '20px',
  },

  /* Content Layout */
  contentContainer: {
    maxWidth: '920px',
    margin: '0 auto',
    padding: '80px 24px 0 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '90px',
  },
  sectionBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  sectionHeaderRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  sectionEyebrow: {
    fontSize: '0.74rem',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: 'var(--state-joy)',
    fontFamily: 'var(--font-family-mono)',
  },
  sectionHeading: {
    fontSize: 'clamp(1.15rem, 1.8vw, 1.35rem)',
    fontWeight: '450',
    fontFamily: "var(--font-family-heading)",
    letterSpacing: '-0.015em',
    lineHeight: '1.25',
    color: 'var(--text-primary)',
    margin: 0,
  },
  textStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  bodyParagraph: {
    fontSize: '0.92rem',
    lineHeight: '1.65',
    color: 'var(--text-secondary)',
    margin: 0,
    fontWeight: '400',
  },
  sectionMediaWrap: {
    marginTop: '12px',
    width: '100%',
  },

  /* Constraints Grid */
  constraintsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
    marginTop: '8px',
  },
  constraintCard: {
    background: '#FFFFFF',
    border: '1px solid var(--border-light)',
    borderRadius: '16px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    boxShadow: '0 4px 12px -6px rgba(0, 0, 0, 0.03)',
  },
  constraintNumber: {
    fontSize: '0.74rem',
    fontWeight: '500',
    color: 'var(--state-joy)',
    background: 'var(--state-joy-light)',
    padding: '3px 8px',
    borderRadius: '6px',
    alignSelf: 'flex-start',
    fontFamily: 'var(--font-family-mono)',
  },
  constraintTitle: {
    fontSize: '0.94rem',
    fontWeight: '500',
    color: 'var(--text-primary)',
    margin: 0,
  },
  constraintText: {
    fontSize: '0.88rem',
    lineHeight: '1.6',
    color: 'var(--text-secondary)',
    margin: 0,
  },

  /* Process & Iterations */
  subBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  subHeading: {
    fontSize: '1.05rem',
    fontWeight: '500',
    fontFamily: "var(--font-family-heading)",
    color: 'var(--text-primary)',
    margin: 0,
  },
  sideBySideGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '20px',
    marginTop: '8px',
    width: '100%',
  },
  decisionCard: {
    marginTop: '16px',
    background: 'linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 100%)',
    border: '1px solid var(--border-light)',
    borderLeft: '4px solid var(--state-joy)',
    borderRadius: '16px',
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    boxShadow: '0 6px 20px -8px rgba(0, 0, 0, 0.05)',
  },
  decisionBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.74rem',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: 'var(--state-joy)',
    fontFamily: 'var(--font-family-mono)',
  },
  decisionTitle: {
    fontSize: '1.05rem',
    fontWeight: '500',
    color: 'var(--text-primary)',
    margin: 0,
    lineHeight: '1.3',
  },

  /* Solution Items */
  solutionsStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '60px',
    marginTop: '8px',
  },
  solutionItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  solutionTextContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  solutionStep: {
    fontSize: '0.72rem',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    color: 'var(--text-tertiary)',
    fontFamily: 'var(--font-family-mono)',
  },
  solutionTitle: {
    fontSize: '1.05rem',
    fontWeight: '500',
    fontFamily: "var(--font-family-heading)",
    color: 'var(--text-primary)',
    margin: 0,
  },

  /* Impact Section */
  impactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '20px',
    marginTop: '8px',
  },
  impactCard: {
    background: '#FFFFFF',
    border: '1px solid var(--border-light)',
    borderRadius: '16px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    boxShadow: '0 4px 12px -6px rgba(0, 0, 0, 0.03)',
  },
  impactIconWrap: {
    width: '42px',
    height: '42px',
    borderRadius: '10px',
    background: 'var(--state-joy-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  impactCardTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: 0,
  },
  impactCardBody: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: 'var(--text-secondary)',
    margin: 0,
  },
  pullQuoteContainer: {
    display: 'flex',
    gap: '20px',
    padding: '28px',
    background: 'var(--state-joy-light)',
    border: '1px solid rgba(31, 144, 255, 0.2)',
    borderRadius: '16px',
    marginTop: '16px',
  },
  pullQuoteBar: {
    width: '4px',
    borderRadius: '4px',
    background: 'var(--state-joy)',
    flexShrink: 0,
  },
  pullQuoteText: {
    fontSize: 'clamp(1.15rem, 2.5vw, 1.35rem)',
    fontFamily: "'Instrument Serif', Georgia, serif",
    fontStyle: 'italic',
    lineHeight: '1.45',
    color: 'var(--text-primary)',
    margin: 0,
  },

  /* Reflection Section */
  reflectionCard: {
    background: '#FFFFFF',
    border: '1px solid var(--border-light)',
    borderRadius: '16px',
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    boxShadow: '0 4px 14px -6px rgba(0, 0, 0, 0.04)',
  },

  /* Next Project Navigation */
  nextProjectNav: {
    marginTop: '40px',
    paddingTop: '50px',
    borderTop: '1px solid var(--border-light)',
    width: '100%',
  },
  nextProjectCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '32px',
    background: 'linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 100%)',
    border: '1px solid var(--border-light)',
    borderRadius: '20px',
    textDecoration: 'none',
    transition: 'all 0.3s var(--ease-fluid)',
    boxShadow: '0 4px 16px -6px rgba(0, 0, 0, 0.04)',
  },
  nextProjectTextWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  nextProjectEyebrow: {
    fontSize: '0.8rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: 'var(--state-joy)',
  },
  nextProjectTitle: {
    fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)',
    fontWeight: '400',
    fontFamily: "var(--font-family-heading)",
    color: 'var(--text-primary)',
    margin: 0,
  },
  nextProjectDescription: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    margin: 0,
    maxWidth: '560px',
  },
  nextProjectArrowCircle: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: '#FFFFFF',
    border: '1px solid var(--border-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'transform 0.3s var(--ease-spring)',
  },

  /* Placeholder Component Styles */
  placeholderWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  placeholderCard: {
    width: '100%',
    background: '#FAFAFA',
    border: '1.5px dashed var(--border-light)',
    borderRadius: '16px',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '32px 24px',
    transition: 'border-color 0.2s ease',
  },
  placeholderWatermark: {
    position: 'absolute',
    inset: 0,
    opacity: 0.04,
    pointerEvents: 'none',
  },
  placeholderGridPattern: {
    width: '100%',
    height: '100%',
    backgroundImage: 'radial-gradient(var(--text-primary) 1px, transparent 1px)',
    backgroundSize: '16px 16px',
  },
  placeholderContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '10px',
    position: 'relative',
    zIndex: 1,
    maxWidth: '560px',
  },
  placeholderBadgeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  placeholderTag: {
    fontSize: '0.72rem',
    fontWeight: '700',
    letterSpacing: '0.06em',
    color: 'var(--text-tertiary)',
    background: '#FFFFFF',
    border: '1px solid var(--border-light)',
    padding: '4px 8px',
    borderRadius: '6px',
    fontFamily: 'monospace',
  },
  placeholderRatio: {
    fontSize: '0.72rem',
    fontWeight: '600',
    color: 'var(--text-tertiary)',
    background: 'rgba(0, 0, 0, 0.03)',
    padding: '4px 8px',
    borderRadius: '6px',
  },
  placeholderIconRing: {
    width: '46px',
    height: '46px',
    borderRadius: '50%',
    background: '#FFFFFF',
    border: '1px solid var(--border-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '4px',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)',
  },
  placeholderIcon: {
    color: 'var(--text-tertiary)',
  },
  placeholderLabel: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    lineHeight: '1.45',
    margin: 0,
  },
  placeholderSublabel: {
    fontSize: '0.78rem',
    color: 'var(--text-tertiary)',
    margin: 0,
  },
  placeholderCaption: {
    fontSize: '0.82rem',
    color: 'var(--text-tertiary)',
    margin: 0,
    fontStyle: 'italic',
    paddingLeft: '4px',
  },
};
