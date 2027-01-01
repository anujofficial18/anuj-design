import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import terraceWorkspace from '../assets/terrace-workspace.webp';
import Ticker from './Ticker';

const DRIFTING_LEAVES = [
  {
    id: 'leaf-1',
    top: '8%',
    left: '14%',
    size: 18,
    fill: '#c8d262',
    stroke: '#7e903a',
    duration: '13.5s',
    delay: '-2.4s',
  },
  {
    id: 'leaf-2',
    top: '14%',
    left: '6%',
    size: 15,
    fill: '#a6b84e',
    stroke: '#637530',
    duration: '16s',
    delay: '-7.2s',
  },
  {
    id: 'leaf-3',
    top: '4%',
    left: '22%',
    size: 16,
    fill: '#d5dc72',
    stroke: '#8a9c42',
    duration: '14.8s',
    delay: '-10.6s',
  },
  {
    id: 'leaf-4',
    top: '19%',
    left: '10%',
    size: 14,
    fill: '#97aa46',
    stroke: '#586a2a',
    duration: '17.2s',
    delay: '-13.8s',
  },
];

function CanopyBranchPrimary() {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      className="h-auto w-[220px] sm:w-[290px] lg:w-[340px]"
      aria-hidden="true"
    >
      <path
        d="M-8 14C44 36 96 62 152 84C192 99 226 108 264 112"
        stroke="#6a6042"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M66 48C94 34 120 24 152 18"
        stroke="#6a6042"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Sunlit olive-chartreuse leaves matching painting palette */}
      <path
        d="M36 28C22 14 26 -2 46 2C62 6 60 26 36 28Z"
        fill="#b2c254"
        opacity="0.88"
      />
      <path
        d="M78 46C68 24 88 10 104 24C116 35 100 54 78 46Z"
        fill="#c9d364"
        opacity="0.9"
      />
      <path
        d="M118 32C116 12 138 4 150 20C159 32 138 46 118 32Z"
        fill="#99ab48"
        opacity="0.86"
      />
      <path
        d="M148 19C154 2 178 4 182 22C185 36 160 40 148 19Z"
        fill="#d3dc72"
        opacity="0.88"
      />
      <path
        d="M126 74C108 58 122 40 142 50C158 58 148 80 126 74Z"
        fill="#7f933c"
        opacity="0.85"
      />
      <path
        d="M168 88C160 66 184 56 198 72C210 86 188 102 168 88Z"
        fill="#b8c85a"
        opacity="0.9"
      />
      <path
        d="M212 102C208 82 232 76 244 92C253 105 230 118 212 102Z"
        fill="#cfd96b"
        opacity="0.88"
      />
      <path
        d="M248 112C252 94 274 94 278 110C281 122 258 127 248 112Z"
        fill="#dbe27a"
        opacity="0.84"
      />
      <path
        d="M92 66C76 78 58 70 64 52C70 38 92 46 92 66Z"
        fill="#6e8234"
        opacity="0.82"
      />
    </svg>
  );
}

function CanopyBranchSecondary() {
  return (
    <svg
      viewBox="0 0 260 190"
      fill="none"
      className="h-auto w-[180px] sm:w-[235px] lg:w-[280px]"
      aria-hidden="true"
    >
      <path
        d="M-6 48C38 78 86 108 138 134C172 151 198 160 226 164"
        stroke="#6a6042"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M34 74C16 74 10 54 28 46C44 40 54 62 34 74Z"
        fill="#82963e"
        opacity="0.86"
      />
      <path
        d="M72 98C58 80 78 64 96 76C110 86 94 108 72 98Z"
        fill="#b9c95b"
        opacity="0.88"
      />
      <path
        d="M114 120C104 98 128 88 142 104C154 118 132 134 114 120Z"
        fill="#c8d364"
        opacity="0.86"
      />
      <path
        d="M156 142C152 122 174 116 186 132C194 144 172 156 156 142Z"
        fill="#d7df74"
        opacity="0.84"
      />
      <path
        d="M196 158C198 140 218 140 224 156C228 168 206 172 196 158Z"
        fill="#a3b54d"
        opacity="0.82"
      />
    </svg>
  );
}

function RightRailFoliage() {
  return (
    <svg
      viewBox="0 0 220 150"
      fill="none"
      className="h-auto w-[150px] sm:w-[195px] lg:w-[230px]"
      aria-hidden="true"
    >
      <path
        d="M226 132C176 112 128 96 76 92"
        stroke="#6a6042"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.58"
      />
      <path
        d="M178 112C174 90 198 82 210 98C218 110 194 124 178 112Z"
        fill="#c6d061"
        opacity="0.85"
      />
      <path
        d="M138 100C132 78 156 72 168 88C178 100 154 114 138 100Z"
        fill="#9fb14b"
        opacity="0.84"
      />
      <path
        d="M96 94C90 74 114 68 124 84C132 96 110 106 96 94Z"
        fill="#d6de74"
        opacity="0.82"
      />
      <path
        d="M154 124C144 138 124 130 128 112C132 98 154 106 154 124Z"
        fill="#758937"
        opacity="0.78"
      />
    </svg>
  );
}

export default function TerraceHeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="terrace-showcase-heading"
      className="relative w-full overflow-hidden bg-white text-[#171614]"
    >
      {/* ── Painted Terrace Workspace Landscape ── */}
      <div className="pointer-events-none absolute inset-0 select-none bg-white" aria-hidden="true">
        <div
          className="absolute inset-x-0 top-10 bottom-0 sm:top-14 lg:top-16"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.75) 10%, black 22%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.75) 10%, black 22%)',
          }}
        >
          <img
            src={terraceWorkspace}
            alt=""
            className="h-full w-full object-cover object-[24%_70%] sm:object-[center_65%]"
            loading="eager"
            decoding="async"
            draggable="false"
          />

          {/* Soft warm sunlit glow breathing over the distant sun */}
          <div
            className="terrace-sun-glow absolute right-[-4%] top-[36%] h-64 w-64 rounded-full sm:h-80 sm:w-80"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 243, 198, 0.72) 0%, rgba(255, 232, 168, 0.25) 45%, rgba(255, 232, 168, 0) 75%)',
            }}
          />
        </div>

        {/* Top edge transition from Hero & luminous sky halo behind centered typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.72) 11%, rgba(255, 255, 255, 0.22) 28%, rgba(255, 255, 255, 0) 48%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 38% at 50% 23%, rgba(255, 255, 255, 0.86) 0%, rgba(255, 255, 255, 0.48) 54%, rgba(255, 255, 255, 0) 100%)',
          }}
        />

        {/* Animated Upper-Left Swaying Canopy Sprigs (off-main-thread CSS keyframes) */}
        <div
          className="terrace-leaf-sway absolute top-8 -left-2 sm:top-12 lg:top-14"
          style={{ transformOrigin: '0% 0%' }}
        >
          <CanopyBranchPrimary />
        </div>
        <div
          className="terrace-leaf-sway-alt absolute top-14 -left-3 sm:top-18 lg:top-20"
          style={{ transformOrigin: '0% 10%' }}
        >
          <CanopyBranchSecondary />
        </div>

        {/* Animated Lower-Right Terrace Rail Foliage */}
        <div
          className="terrace-leaf-sway-alt absolute right-[-8px] bottom-[52px]"
          style={{ transformOrigin: '100% 100%' }}
        >
          <RightRailFoliage />
        </div>

        {/* Gentle Sunlit Drifting Leaves */}
        {DRIFTING_LEAVES.map((leaf) => (
          <svg
            key={leaf.id}
            viewBox="0 0 24 16"
            fill="none"
            className="terrace-leaf-drift absolute"
            style={{
              top: `calc(${leaf.top} + 2.5rem)`,
              left: leaf.left,
              width: `${leaf.size}px`,
              height: 'auto',
              animationDuration: leaf.duration,
              animationDelay: leaf.delay,
            }}
          >
            <path
              d="M2 8C7 1 16 1 22 7C17 14 8 15 2 8Z"
              fill={leaf.fill}
              stroke={leaf.stroke}
              strokeWidth="0.9"
            />
            <path
              d="M3 8C9 7.8 15 7.5 21 7"
              stroke={leaf.stroke}
              strokeWidth="0.8"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        ))}
      </div>

      {/* ── Main Content Stage ── */}
      <div className="relative z-10 flex min-h-[680px] flex-col justify-between sm:min-h-[760px] lg:min-h-[840px]">
        {/* Upper Centered Editorial Block — padded for safe-area + mobile floating nav */}
        <div
          className="terrace-hero-stage mx-auto flex w-full max-w-4xl flex-col items-center px-5 pt-28 pb-40 text-center sm:px-8 sm:pt-28 sm:pb-56 lg:pt-32 lg:pb-72"
        >
          {/* Eyebrow */}
          <p className="mb-4 text-xs font-medium tracking-[0.06em] text-[#3d3b36] uppercase sm:text-[13px]">
            Anuj Joshi · Product Designer · Indore, India
          </p>

          {/* Centered Serif Headline */}
          <h1
            id="terrace-showcase-heading"
            style={{ fontFamily: 'var(--font-family-serif)' }}
            className="max-w-3xl break-words text-[2.2rem] leading-[1.08] font-normal tracking-[-0.025em] text-[#171614] sm:text-[3.5rem] lg:text-[4.35rem]"
          >
            I design AI and fintech products that make complex trading feel clear.
          </h1>

          {/* Subheading (16px minimum on mobile) */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#3d3b36] sm:text-[17px]">
            3+ years in fintech and SaaS. Designed Sarthi AI, a support assistant inside Swastika
            Investmart&apos;s trading terminal.
          </p>

          {/* Primary & Secondary Actions (>= 44px tap targets) */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/project/sarthi-ai"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#171614] px-6 py-3 text-sm font-medium text-white shadow-[0_14px_34px_-10px_rgba(23,22,20,0.32)] transition-colors hover:bg-[#2c2a26] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171614]"
            >
              <span>View Sarthi AI case study</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            <a
              href="/Anuj_Joshi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#171614]/18 bg-white/85 px-6 py-3 text-sm font-medium text-[#171614] shadow-[0_6px_18px_-8px_rgba(23,22,20,0.14)] backdrop-blur-sm transition-colors hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171614]"
            >
              <span>Download résumé</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Lower Marquee Strip */}
        <div className="ticker-full-bleed">
          <Ticker embedded />
        </div>
      </div>
    </section>
  );
}
