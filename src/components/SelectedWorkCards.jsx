import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

import terraceWorkspaceBg from '../assets/terrace-workspace.jpg';
import terraceLandscapeBg from '../assets/terrace-landscape.jpg';

import appTrackerPhoneImg from '../assets/Bison-portfolio-work/optimized/Untitled-mockup (10) 1.png';
import focusReadPhone1 from '../assets/phones/focusread-1.png';
import focusReadPhone2 from '../assets/phones/focusread-2.png';
import coursesPhone1 from '../assets/phones/courses-1.png';
import coursesPhone2 from '../assets/phones/courses-2.png';
import bulletinPhone1 from '../assets/phones/bulletin-1.png';
import bulletinPhone2 from '../assets/phones/bulletin-2.png';
import bulletinPhone3 from '../assets/phones/bulletin-3.png';
import libraryPhone1 from '../assets/phones/library-1.png';
import bookReservePhone1 from '../assets/phones/bookreserve-1.png';
import bookReservePhone2 from '../assets/phones/bookreserve-2.png';

const PROJECTS = [
  {
    id: 'sarthi-ai',
    number: '01',
    year: '2024',
    client: 'Swastika Investmart',
    role: 'Lead Product Designer',
    leadTitle: 'Sarthi AI Trade System.',
    introCopy:
      "AI-powered support assistant docked inside Swastika Investmart's live trading terminal—diagnosing margin deficits, order rejects, and account workflows in under 3 seconds across web and mobile.",
    highlights: ['42% fewer order reject tickets', '< 3s diagnostic response', '10,000+ active traders'],
    href: '/project/sarthi-ai',
    backdrop: {
      image: terraceWorkspaceBg,
      positionClass: 'object-[82%_46%]',
    },
    cover: {
      image: focusReadPhone1,
      alt: 'Sarthi AI mobile interface phone mockup',
    },
    insideScreens: [
      {
        title: 'Policy Guardrails & Margin Diagnostics',
        overview:
          'Replaced fragmented support queues with real-time rule checks inside the terminal that explain margin shortfalls and exact rejection causes before an order fails.',
        image: focusReadPhone2,
        alt: 'Sarthi AI diagnostics phone mockup',
      },
      {
        title: 'Mobile Access & Session Recovery',
        overview:
          'Paired conversational support with frictionless biometric authentication and quick session recovery so active traders never lose market timing.',
        image: bulletinPhone2,
        alt: 'Sarthi AI mobile access phone mockup',
      },
    ],
  },
  {
    id: 'zet-credit',
    number: '02',
    year: '2025',
    client: 'ZET',
    role: 'Product Designer',
    leadTitle: 'ZET Credit Simulator.',
    introCopy:
      'Goal-oriented credit score builder turning intimidating bureau reports into guided score simulations, actionable checklists, and daily progress milestones for first-time borrowers.',
    highlights: ['+42 pts average score lift', '50K+ active users', '88% feature retention'],
    href: '/project/zet-credit',
    backdrop: {
      image: terraceLandscapeBg,
      positionClass: 'object-[18%_62%]',
    },
    cover: {
      image: appTrackerPhoneImg,
      alt: 'ZET Credit score tracker phone mockup',
    },
    insideScreens: [
      {
        title: 'Linear Milestone Step Flow',
        overview:
          'Engineered a guided progression tracker that clearly separates unlocked and upcoming credit-building actions to prevent onboarding drop-off.',
        image: coursesPhone1,
        alt: 'ZET Credit milestone step phone mockup',
      },
      {
        title: 'Actionable Habit Loops',
        overview:
          'Designed interactive score feedback loops rewarding timely repayments and credit utilization habits with clear projected point gains.',
        image: coursesPhone2,
        alt: 'ZET Credit habit loop phone mockup',
      },
    ],
  },
  {
    id: 'moneyview-uxr',
    number: '03',
    year: '2024',
    client: 'Moneyview',
    role: 'UX Research Intern',
    leadTitle: 'Moneyview Field UXR.',
    introCopy:
      'Twelve-city Bharat field ethnography uncovering vernacular cognitive friction during instant loan disbursals—reshaping fee transparency and regional onboarding for Tier 2 and Tier 3 borrowers.',
    highlights: ['48% drop-off cut in Tier 2/3', '12 cities surveyed', '+35% trust index boost'],
    href: '/project/moneyview-uxr',
    backdrop: {
      image: terraceWorkspaceBg,
      positionClass: 'object-[22%_20%]',
    },
    cover: {
      image: bulletinPhone1,
      alt: 'Moneyview regional onboarding phone mockup',
    },
    insideScreens: [
      {
        title: 'Transparent Fee Breakdown',
        overview:
          'Synthesized 45+ in-home user interviews into plain-language repayment schedules and clear fee breakdowns that eliminated hidden-charge anxiety.',
        image: bulletinPhone2,
        alt: 'Moneyview transparent fee breakdown phone mockup',
      },
      {
        title: 'Localized Component Matrix',
        overview:
          'Standardized regional typography scales, iconography, and vernacular status cues across onboarding surfaces for rapid comprehension.',
        image: bulletinPhone3,
        alt: 'Moneyview localized component phone mockup',
      },
    ],
  },
  {
    id: 'moneyview-data',
    number: '04',
    year: '2024',
    client: 'Moneyview',
    role: 'UX Designer',
    leadTitle: 'Moneyview Consent Hub.',
    introCopy:
      'Privacy-first personal data control dashboard giving borrowers transparent, granular opt-in and revocation controls over bureau checks, SMS parsing, and bank statements under RBI guidelines.',
    highlights: ['92% opt-in comprehension', '100% RBI compliance', '-40% privacy support tickets'],
    href: '/project/moneyview-data',
    backdrop: {
      image: terraceLandscapeBg,
      positionClass: 'object-[78%_48%]',
    },
    cover: {
      image: libraryPhone1,
      alt: 'Moneyview Consent Hub phone mockup',
    },
    insideScreens: [
      {
        title: 'Granular Permission Controls',
        overview:
          'Replaced blanket consent walls with individual value-for-data permission cards explaining how each signal improves loan eligibility and rates.',
        image: bookReservePhone1,
        alt: 'Moneyview granular permission control phone mockup',
      },
      {
        title: 'Cross-Device Privacy Suite',
        overview:
          'Unified permission state and instant revocation logs seamlessly across desktop dashboards and mobile account settings.',
        image: bookReservePhone2,
        alt: 'Moneyview cross-device privacy phone mockup',
      },
    ],
  },
];

const CARD_EASE = [0.23, 1, 0.32, 1];

function ProjectShowcaseCard({ project }) {
  // Step 0 is always Intro; steps 1..insideScreens.length show inside screens + overview
  const [step, setStep] = useState(0);
  const reduceMotion = useReducedMotion();

  const totalSteps = 1 + project.insideScreens.length;
  const isIntro = step === 0;
  const activeInside = !isIntro ? project.insideScreens[step - 1] : null;
  const activeMedia = isIntro ? project.cover : activeInside;

  const handlePrev = () => {
    setStep((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStep((prev) => (prev + 1 < totalSteps ? prev + 1 : 0));
  };

  const contentTransition = reduceMotion
    ? { duration: 0.18, ease: 'easeOut' }
    : { duration: 0.28, ease: CARD_EASE };

  return (
    <article className="relative w-full overflow-hidden rounded-[28px] border border-[#E5EAF0] bg-white p-6 shadow-[0_14px_40px_-22px_rgba(11,30,54,0.14)] sm:p-10 lg:p-12">
      {/* ── Blurred Scenery Backdrop Related to Hero Image ── */}
      <div className="pointer-events-none absolute inset-0 select-none" aria-hidden="true">
        <img
          src={project.backdrop.image}
          alt=""
          loading="lazy"
          draggable="false"
          className={`h-full w-full scale-110 object-cover opacity-55 blur-[22px] saturate-[1.08] ${project.backdrop.positionClass}`}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.72) 45%, rgba(255, 255, 255, 0.84) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* ── Left Column: Standalone Phone Mockup (no bounding box, no text) ── */}
        <div className="flex items-center justify-center lg:col-span-5">
          <div className="relative flex h-[360px] w-full items-center justify-center sm:h-[420px]">
            <AnimatePresence initial={false} mode="wait">
              <motion.img
                key={`${project.id}-step-${step}`}
                src={activeMedia.image}
                alt={activeMedia.alt}
                loading="lazy"
                draggable="false"
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'scale(0.985)' }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, transform: 'scale(1)' }
                }
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'scale(0.985)' }
                }
                transition={contentTransition}
                className="h-full w-auto max-w-[220px] object-contain drop-shadow-[0_22px_36px_rgba(11,30,54,0.18)] sm:max-w-[240px]"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* ── Right Column: Step 0 = Intro → Arrow → Steps 1..N = Inside Screens & Overview ── */}
        <div className="flex min-h-[260px] flex-col justify-between gap-6 lg:col-span-7 lg:min-h-[300px]">
          <AnimatePresence initial={false} mode="wait">
            {isIntro ? (
              <motion.div
                key="step-intro"
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'translateX(-10px)' }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, transform: 'translateX(0px)' }
                }
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'translateX(-10px)' }
                }
                transition={contentTransition}
              >
                <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[#334155]">
                  <span>{project.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.role}</span>
                </div>

                <p className="text-[18px] leading-[1.58] tracking-[-0.015em] text-[#334155] sm:text-[21px]">
                  <strong className="font-semibold text-[#0B1E36]">
                    {project.leadTitle}
                  </strong>{' '}
                  {project.introCopy}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full border border-[#DCE8F5] bg-white/85 px-3 py-1 text-xs font-medium text-[#0B1E36] backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`step-inside-${step}`}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'translateX(10px)' }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, transform: 'translateX(0px)' }
                }
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'translateX(10px)' }
                }
                transition={contentTransition}
              >
                <h3 className="text-xl font-medium tracking-tight text-[#0B1E36] sm:text-2xl">
                  {activeInside.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#334155] sm:text-[17px]">
                  {activeInside.overview}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Persistent Bottom Bar: Arrows + Dots on Left, Open Case Study on Right ── */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={isIntro}
                aria-label={step === 1 ? 'Back to intro' : 'Previous screen'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE8F5] bg-white/85 text-[#0B1E36] backdrop-blur-sm transition-colors hover:border-[#0B1E36] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#DCE8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36]"
              >
                <ChevronLeft size={15} aria-hidden="true" />
              </button>

              <div
                role="tablist"
                aria-label={`${project.leadTitle} step indicator`}
                className="flex items-center gap-1.5"
              >
                {Array.from({ length: totalSteps }).map((_, idx) => {
                  const active = idx === step;
                  const label =
                    idx === 0
                      ? 'Intro'
                      : `Screen ${idx}: ${project.insideScreens[idx - 1].title}`;
                  return (
                    <button
                      key={label}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={label}
                      onClick={() => setStep(idx)}
                      className={`h-1.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E36] ${
                        active
                          ? 'w-5 bg-[#0B1E36]'
                          : 'w-1.5 bg-[#94A3B8]/70 hover:bg-[#475569]'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label={
                  isIntro
                    ? `View inside screens for ${project.leadTitle}`
                    : step === totalSteps - 1
                      ? 'Back to intro'
                      : 'Next screen'
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE8F5] bg-white/85 text-[#0B1E36] backdrop-blur-sm transition-colors hover:border-[#0B69D4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36]"
              >
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>

            <Link
              to={project.href}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1E36] transition-colors hover:text-[#0B69D4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E36]"
            >
              <span>Open case study</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function SelectedWorkCards() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="w-full bg-white py-16 sm:py-24"
    >
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-12">
        <h2
          id="selected-work-heading"
          className="mb-10 text-4xl font-medium tracking-[-0.03em] text-[#0B1E36] sm:mb-14 sm:text-5xl lg:text-6xl"
        >
          Selected work
        </h2>

        <div className="flex flex-col gap-8 sm:gap-10">
          {PROJECTS.map((project) => (
            <ProjectShowcaseCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
