import React, { useEffect, useState } from 'react';
import { FileText, Mail, MessageCircle } from 'lucide-react';

function formatIndoreTime(date) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

function LinkedInSquareIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0A66C2"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 11v5" />
      <path d="M8 8v.01" />
      <path d="M12 16v-5" />
      <path d="M16 16v-3a2 2 0 0 0-4 0" />
    </svg>
  );
}

export default function Footer() {
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => setTimeString(formatIndoreTime(new Date()));
    updateTime();
    const id = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="w-full bg-white text-[#374151]">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E5E7EB] py-6 sm:flex-row sm:items-center sm:py-7">
          {/* Left: Live Local City & Time */}
          <p className="text-[13px] font-normal tracking-[0.02em] text-[#4B5563] tabular-nums">
            INDORE, MP{timeString ? ` ${timeString}` : ''}
          </p>

          {/* Right: Contact & Social Links with Colored Outline Icons (>= 44px tap targets) */}
          <nav
            aria-label="Footer contact links"
            className="flex flex-wrap items-center gap-x-5 gap-y-1 text-base font-normal text-[#374151] sm:text-[14px]"
          >
            <a
              href="mailto:anujofficial18@gmail.com"
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 transition-colors hover:text-[#0B1E36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E36]"
            >
              <Mail size={16} strokeWidth={1.8} className="shrink-0 text-[#EA580C]" aria-hidden="true" />
              <span className="break-all sm:break-normal">anujofficial18@gmail.com</span>
            </a>

            <a
              href="https://www.linkedin.com/in/ux-anuj"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 transition-colors hover:text-[#0B1E36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E36]"
            >
              <LinkedInSquareIcon />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://wa.me/916268366678"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 transition-colors hover:text-[#0B1E36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E36]"
            >
              <MessageCircle size={16} strokeWidth={1.8} className="shrink-0 text-[#16A34A]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href="/Anuj_Joshi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 transition-colors hover:text-[#0B1E36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E36]"
            >
              <FileText size={16} strokeWidth={1.8} className="shrink-0 text-[#8B5CF6]" aria-hidden="true" />
              <span>Résumé</span>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
