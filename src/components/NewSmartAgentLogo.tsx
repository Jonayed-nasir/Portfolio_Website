import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

interface NewSmartAgentLogoProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
}

export function NewSmartAgentLogo({
  size = 'md',
  tone = 'dark',
}: NewSmartAgentLogoProps) {
  const { logoUrl, name } = PORTFOLIO_CONFIG.featuredProduct;

  const boxSizes = {
    sm: 'w-9 h-9 rounded-lg',
    md: 'w-11 h-11 rounded-xl',
    lg: 'w-14 h-14 rounded-xl',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const isDarkSurface = tone === 'dark';

  return (
    <div className="inline-flex items-center gap-3.5 shrink-0">
      {logoUrl && (
        <div
          className={`${boxSizes[size]} bg-white overflow-hidden flex items-center justify-center shrink-0 ${
            isDarkSurface
              ? 'ring-1 ring-white/15 shadow-sm'
              : 'border border-[#E2E2DC] shadow-xs'
          }`}
        >
          <img
            src={logoUrl}
            alt={`${name} logo`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain scale-[1.48]"
          />
        </div>
      )}
      <span
        className={`font-semibold tracking-[-0.025em] whitespace-nowrap leading-none ${textSizes[size]} ${
          isDarkSurface ? 'text-white' : 'text-[#0E1718]'
        }`}
      >
        {name}
      </span>
    </div>
  );
}
