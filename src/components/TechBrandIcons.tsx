import type { SkillItem } from '../data/portfolioConfig';

/**
 * Authentic, crisp SVG brand marks for technologies & social profiles.
 * Styled to sit cleanly inside reference-style rounded square icon tiles.
 */
export function XSocialIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function SkillBrandBadge({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  switch (iconKey) {
    case 'react':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#0D1117] border border-[#1E293B] shadow-sm flex items-center justify-center shrink-0">
          <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
            <circle cx="20" cy="20" r="3" fill="#61DAFB" />
            <ellipse cx="20" cy="20" rx="14.5" ry="5.5" stroke="#61DAFB" strokeWidth="1.9" />
            <ellipse
              cx="20"
              cy="20"
              rx="14.5"
              ry="5.5"
              stroke="#61DAFB"
              strokeWidth="1.9"
              transform="rotate(60 20 20)"
            />
            <ellipse
              cx="20"
              cy="20"
              rx="14.5"
              ry="5.5"
              stroke="#61DAFB"
              strokeWidth="1.9"
              transform="rotate(120 20 20)"
            />
          </svg>
        </div>
      );

    case 'nextjs':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#000000] border border-[#222222] shadow-sm flex items-center justify-center shrink-0">
          <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="nextSlash" x1="20" y1="14" x2="32" y2="33" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFFFF" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="nextStem" x1="27" y1="11" x2="27" y2="25" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFFFF" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle cx="20" cy="20" r="17" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
            <path d="M14 27V13L29.5 32.5" stroke="url(#nextSlash)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M27 12.5V23.5" stroke="url(#nextStem)" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'tailwind':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#0F172A] border border-[#1E293B] shadow-sm flex items-center justify-center shrink-0">
          <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
            <path
              d="M20 11C15.5 11 12.7 13.2 11.6 17.6C13.3 15.4 15.2 14.6 17.5 15.1C18.8 15.4 19.7 16.4 20.7 17.4C22.4 19.1 24.3 21 28.4 21C32.9 21 35.7 18.8 36.8 14.4C35.1 16.6 33.2 17.4 30.9 16.9C29.6 16.6 28.7 15.6 27.7 14.6C26 12.9 24.1 11 20 11ZM11.6 21C7.1 21 4.3 23.2 3.2 27.6C4.9 25.4 6.8 24.6 9.1 25.1C10.4 25.4 11.3 26.4 12.3 27.4C14 29.1 15.9 31 20 31C24.5 31 27.3 28.8 28.4 24.4C26.7 26.6 24.8 27.4 22.5 26.9C21.2 26.6 20.3 25.6 19.3 24.6C17.6 22.9 15.7 21 11.6 21Z"
              fill="#38BDF8"
            />
          </svg>
        </div>
      );

    case 'django':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#092E20] border border-[#14533B] shadow-sm flex items-center justify-center shrink-0">
          <span
            className="text-white font-extrabold text-[19px] tracking-[-0.06em] leading-none select-none"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            dj
          </span>
        </div>
      );

    case 'api':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#8F1119] border border-[#B91C1C] shadow-sm flex items-center justify-center shrink-0">
          <div className="flex flex-col items-center leading-none select-none">
            <span className="text-[10px] font-black tracking-[0.06em] text-white">DRF</span>
            <span className="text-[8px] font-bold tracking-[0.08em] text-red-100 mt-0.5">REST</span>
          </div>
        </div>
      );

    case 'database':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#336791] border border-[#285374] shadow-sm flex items-center justify-center shrink-0">
          <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" aria-hidden="true">
            <ellipse cx="20" cy="11.5" rx="11" ry="4.5" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M9 11.5V20C9 22.5 13.9 24.5 20 24.5C26.1 24.5 31 22.5 31 20V11.5" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M9 20V28.5C9 31 13.9 33 20 33C26.1 33 31 31 31 28.5V20" stroke="#FFFFFF" strokeWidth="2.2" />
            <ellipse cx="20" cy="11.5" rx="6" ry="2" fill="rgba(255,255,255,0.22)" />
          </svg>
        </div>
      );

    case 'nodes':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#EA4B71] border border-[#D43B60] shadow-sm flex items-center justify-center shrink-0">
          <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
            <path
              d="M9 20H18C20.2 20 20.8 14 23.8 14H28.5M18 20C20.2 20 20.8 26 23.8 26H28.5"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="8" cy="20" r="3" fill="#FFFFFF" />
            <circle cx="17.5" cy="20" r="2.6" fill="#FFFFFF" />
            <circle cx="30.5" cy="14" r="3" fill="#FFFFFF" />
            <circle cx="30.5" cy="26" r="3" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case 'sparkles':
      return (
        <div className="w-12 h-12 rounded-xl bg-[#111317] border border-[#272B35] shadow-sm flex items-center justify-center gap-0.5 shrink-0 px-1">
          {/* OpenAI stylized knot */}
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
            <path
              d="M12 2.8a4.6 4.6 0 0 1 4.1 2.5 4.6 4.6 0 0 1 4 4.2 4.6 4.6 0 0 1-1.3 4.8 4.6 4.6 0 0 1-2.5 4.2 4.6 4.6 0 0 1-4.3 2.7 4.6 4.6 0 0 1-4.1-2.5 4.6 4.6 0 0 1-4-4.2 4.6 4.6 0 0 1 1.3-4.8 4.6 4.6 0 0 1 2.5-4.2A4.6 4.6 0 0 1 12 2.8Z"
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
            <circle cx="12" cy="12" r="2.6" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
          {/* Gemini four-point sparkle */}
          <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="gemSpark" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4285F4" />
                <stop offset="0.55" stopColor="#9B72CB" />
                <stop offset="1" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
            <path
              d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z"
              fill="url(#gemSpark)"
            />
          </svg>
        </div>
      );

    case 'bot':
      return (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#0E4F4B] border border-[#0D9488]/40 shadow-sm flex items-center justify-center shrink-0">
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
            <line x1="18" y1="6.5" x2="18" y2="11" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="18" cy="5.5" r="2" fill="#5EEAD4" />
            <rect x="7" y="11" width="22" height="17" rx="5.5" stroke="#FFFFFF" strokeWidth="2.2" />
            <circle cx="13.5" cy="19.5" r="2.2" fill="#5EEAD4" />
            <circle cx="22.5" cy="19.5" r="2.2" fill="#5EEAD4" />
            <path d="M14.5 24H21.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'plug':
      return (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF6C37] to-[#E11D24] border border-[#F97316]/35 shadow-sm flex items-center justify-center shrink-0">
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
            <path d="M13 8V13M23 8V13" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            <path
              d="M10 13H26V18.5C26 22.9 22.4 26.5 18 26.5C13.6 26.5 10 22.9 10 18.5V13Z"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              fill="rgba(255,255,255,0.16)"
            />
            <path d="M18 26.5V30.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'workflow':
    default:
      return (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E11D24] to-[#9E1118] border border-[#DC2626]/40 shadow-sm flex items-center justify-center shrink-0">
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
            <rect x="5.5" y="7" width="9" height="8" rx="2.5" stroke="#FFFFFF" strokeWidth="2.2" />
            <rect x="21.5" y="7" width="9" height="8" rx="2.5" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="2.2" />
            <rect x="13.5" y="21.5" width="9" height="8" rx="2.5" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M14.5 11H21.5M26 15V17.5C26 19.7 24.2 21.5 22 21.5H18M10 15V17.5C10 19.7 11.8 21.5 14 21.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );
  }
}
