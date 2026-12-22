import { useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { SkillBrandBadge } from './TechBrandIcons';
import { Reveal } from './Reveal';
import { AppleGlassCard } from './AppleGlassCard';
import {
  KineticHeadline,
  MagneticWrap,
  ScrollDriftText,
  ScrollOpposingRow,
} from './MotionPrimitives';

type FilterOption = 'All' | SkillCategory;

const SKILL_ACCENTS: Record<SkillItem['iconKey'], { accent: string; glow: string }> = {
  workflow: { accent: '#E11D24', glow: 'rgba(225, 29, 36, 0.28)' },
  nodes: { accent: '#EA4B71', glow: 'rgba(234, 75, 113, 0.30)' },
  bot: { accent: '#0F9B8E', glow: 'rgba(15, 155, 142, 0.30)' },
  plug: { accent: '#FF6C37', glow: 'rgba(255, 108, 55, 0.30)' },
  sparkles: { accent: '#6366F1', glow: 'rgba(99, 102, 241, 0.30)' },
  react: { accent: '#06B6D4', glow: 'rgba(6, 182, 212, 0.30)' },
  nextjs: { accent: '#111317', glow: 'rgba(17, 19, 23, 0.24)' },
  tailwind: { accent: '#0284C7', glow: 'rgba(56, 189, 248, 0.34)' },
  django: { accent: '#15803D', glow: 'rgba(21, 128, 61, 0.28)' },
  api: { accent: '#B91C1C', glow: 'rgba(185, 28, 28, 0.28)' },
  database: { accent: '#336791', glow: 'rgba(51, 103, 145, 0.30)' },
};

export function SkillsSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].skills;
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filterOptions: { value: FilterOption; label: string }[] = [
    { value: 'All', label: t.filters.all },
    { value: 'AI & Automation', label: t.filters.ai },
    { value: 'Frontend', label: t.filters.frontend },
    { value: 'Backend & Data', label: t.filters.backend },
  ];

  const visibleSkills =
    selectedCategory === 'All'
      ? PORTFOLIO_CONFIG.skills
      : PORTFOLIO_CONFIG.skills.filter((skill) => skill.category === selectedCategory);

  const skillRows: SkillItem[][] = [];
  for (let i = 0; i < visibleSkills.length; i += 3) {
    skillRows.push(visibleSkills.slice(i, i + 3));
  }

  const marqueeItems = [...PORTFOLIO_CONFIG.skills, ...PORTFOLIO_CONFIG.skills];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#F5F6F9] border-y border-black/[0.05] py-20 md:py-24"
    >
      {/* Subtle scroll-drifting background typography */}
      <div className="pointer-events-none absolute top-28 inset-x-0 z-0 opacity-[0.02]">
        <ScrollDriftText
          text="SKILLS · STACK · AUTOMATION · AI AGENTS"
          direction="left"
          className="text-[clamp(4.5rem,11vw,9.5rem)] text-[#111317]"
        />
      </div>

      {/* Luminous refractive ambient light fields so Liquid Glass bends color visibly */}
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-1 absolute -top-24 left-[6%] w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(circle,rgba(225,29,36,0.16)_0%,rgba(234,75,113,0.06)_44%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-2 absolute bottom-[-5rem] right-[4%] w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(15,155,142,0.16)_0%,rgba(56,189,248,0.07)_44%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.09)_0%,transparent_70%)] will-change-transform"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Infinite Apple Liquid Glass Tech Marquee Strip */}
        <Reveal className="mb-14">
          <div className="apple-marquee-wrap apple-marquee-mask overflow-hidden py-2">
            <div className="apple-marquee-track gap-3.5 pr-3.5">
              {marqueeItems.map((skill, idx) => {
                const palette = SKILL_ACCENTS[skill.iconKey];
                return (
                  <div
                    key={`${skill.id}-${idx}`}
                    style={{ '--skill-glow': palette.glow } as CSSProperties}
                    className="apple-glass-pill group rounded-full pl-2 pr-4 py-1.5 flex items-center gap-2.5 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.06] hover:shadow-[0_14px_28px_-10px_var(--skill-glow)]"
                  >
                    <span className="scale-[0.72] -m-1.5 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-[-6deg]">
                      <SkillBrandBadge iconKey={skill.iconKey} />
                    </span>
                    <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-[#111317] whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Reveal>
              <div className="flex items-center gap-2.5 mb-3">
                <span
                  aria-hidden="true"
                  className="relative w-2 h-2 rounded-full bg-[#E11D24] text-[#E11D24] hype-pulse-dot"
                />
                <p className="text-[13px] font-bold tracking-[0.12em] uppercase text-[#E11D24]">
                  {t.kicker}
                </p>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={visibleSkills.length}
                    initial={{ opacity: 0, y: -6, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.85 }}
                    transition={{ duration: 0.2 }}
                    className="px-2 py-0.5 rounded-full bg-[#E11D24]/[0.09] text-[11px] font-extrabold tabular-nums text-[#E11D24]"
                  >
                    {String(visibleSkills.length).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
              </div>
            </Reveal>
            <h2 className="font-display text-[clamp(2.25rem,3.6vw,3.1rem)] font-extrabold leading-[1.09] tracking-[-0.035em] text-[#111317]">
              <KineticHeadline text={t.headingLine1} />
              <br />
              <KineticHeadline text={t.headingLine2} accentLastWord />
            </h2>
            <Reveal delay={120}>
              <p className="text-[16.5px] sm:text-[17px] leading-[1.68] text-[#5B636E] mt-5 max-w-sm">
                {t.subtitle}
              </p>
              <div className="mt-7">
                <MagneticWrap strength={0.2}>
                  <a
                    href="#projects"
                    className="group apple-gloss-sweep inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[#E11D24] apple-glass-pill hover:bg-[#E11D24] hover:text-white hover:border-[#E11D24] rounded-full transition-colors duration-300 hover:shadow-[0_14px_30px_-10px_rgba(225,29,36,0.45)] whitespace-nowrap"
                  >
                    <span>{t.ctaProjects}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </MagneticWrap>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Spring-gliding Apple Segmented Glass Filter + Hype 3D Brand-Glow Cards */}
          <div className="lg:col-span-8">
            <div className="mb-7 -mx-1 px-1 py-1 overflow-x-auto no-scrollbar">
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="inline-flex flex-nowrap items-center gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-full bg-black/[0.045] backdrop-blur-xl ring-1 ring-inset ring-black/[0.05] shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]"
              >
                {filterOptions.map((option) => {
                  const isActive = selectedCategory === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(option.value)}
                      className={`relative px-3.5 sm:px-4.5 py-2 text-[12.5px] sm:text-[13.5px] font-bold rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive ? 'text-[#111317]' : 'text-[#5B636E] hover:text-[#111317]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skills-filter-pill"
                          transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-white shadow-[0_6px_18px_-6px_rgba(17,19,23,0.18),inset_0_1px_0_rgba(255,255,255,1)] -z-10"
                        />
                      )}
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="skill-grid-spotlight space-y-4 sm:space-y-5"
              >
                {skillRows.map((row, rowIdx) => (
                  <ScrollOpposingRow
                    key={`${selectedCategory}-row-${rowIdx}`}
                    direction={rowIdx % 2 === 0 ? 'ltr' : 'rtl'}
                    distance={68}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                      {row.map((skill, colIdx) => {
                        const globalIdx = rowIdx * 3 + colIdx;
                        const localized = t.items[skill.id];
                        const palette = SKILL_ACCENTS[skill.iconKey];

                        return (
                          <div
                            key={skill.id}
                            className="skill-grid-item h-full transition-opacity duration-300"
                          >
                            <div
                              data-mobile-card
                              style={
                                {
                                  '--skill-glow': palette.glow,
                                  '--skill-accent': palette.accent,
                                } as CSSProperties
                              }
                              className="relative h-full group"
                            >
                              {/* Rotating conic brand-color energy border on hover */}
                              <div aria-hidden="true" className="hype-skill-ring" />

                              <AppleGlassCard
                                maxTilt={5.5}
                                className="skill-hype-card apple-gloss-sweep h-full apple-glass rounded-[28px] p-5.5 flex flex-col cursor-default"
                              >
                                <div
                                  aria-hidden="true"
                                  className="skill-orb-bloom pointer-events-none absolute -top-12 -left-12 w-40 h-40 rounded-full opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-110 z-0"
                                />
                                {/* Giant rising ghost index watermark on hover */}
                                <span
                                  aria-hidden="true"
                                  className="mobile-watermark-rise pointer-events-none select-none absolute -bottom-2.5 right-4 font-display text-[4.1rem] font-black leading-none opacity-0 translate-y-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-[0.075] group-hover:translate-y-0 z-0"
                                  style={{ color: palette.accent }}
                                >
                                  {String(globalIdx + 1).padStart(2, '0')}
                                </span>
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute -bottom-10 -right-10 w-28 h-28 rounded-full border-[12px] border-current opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-[0.06] group-hover:scale-100 z-0"
                                  style={{ color: palette.accent }}
                                />

                                <div className="relative z-10 flex items-center justify-between gap-3">
                                  <div className="skill-icon-bloom">
                                    <SkillBrandBadge iconKey={skill.iconKey} />
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <span
                                      className="w-1.5 h-1.5 rounded-full opacity-0 scale-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100"
                                      style={{ backgroundColor: palette.accent }}
                                      aria-hidden="true"
                                    />
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#666D76] group-hover:text-[#111317] transition-colors whitespace-nowrap">
                                      {t.categoryLabels[skill.category]}
                                    </span>
                                  </div>
                                </div>

                                <div className="relative z-10 mt-4 flex items-center justify-between gap-2">
                                  <h3 className="font-display text-[18.5px] font-bold tracking-[-0.02em] text-[#111317] leading-snug transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5">
                                    {skill.name}
                                  </h3>
                                  <ArrowUpRight
                                    aria-hidden="true"
                                    className="w-4 h-4 shrink-0 opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-80 group-hover:translate-x-0 group-hover:translate-y-0"
                                    style={{ color: palette.accent }}
                                  />
                                </div>

                                <p
                                  className="relative z-10 text-[13.5px] font-semibold mt-1 leading-snug transition-colors duration-300"
                                  style={{ color: palette.accent }}
                                >
                                  {localized?.discipline ?? skill.discipline}
                                </p>

                                <p className="relative z-10 text-[14.5px] leading-[1.62] text-[#5B636E] group-hover:text-[#3A404A] transition-colors duration-300 mt-3 flex-1">
                                  {localized?.description ?? skill.description}
                                </p>

                                <div
                                  aria-hidden="true"
                                  className="skill-beam pointer-events-none absolute inset-x-6 bottom-0 h-[2.5px] rounded-full opacity-0 z-10"
                                />
                              </AppleGlassCard>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </ScrollOpposingRow>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
