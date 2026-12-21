import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type SkillCategory,
} from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { SkillBrandBadge } from './TechBrandIcons';
import { Reveal } from './Reveal';

type FilterOption = 'All' | SkillCategory;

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

  return (
    <section id="skills" className="bg-white border-y border-[#ECEEF2] py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro Column matching Mohsin Zahoor Reference */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#E11D24] mb-3">
              {t.kicker}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.03em] text-[#111317]">
              {t.headingLine1}
              <br />
              {t.headingLine2}
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-[#666D76] mt-4 max-w-sm">
              {t.subtitle}
            </p>
            <a
              href="#projects"
              className="mt-7 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[#E11D24] bg-white hover:bg-[#E11D24] hover:text-white border border-[#E11D24]/60 rounded-full transition-colors duration-200 whitespace-nowrap"
            >
              {t.ctaProjects}
              <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>

          {/* Right Column: Filter Pills + Crisp Reference-Style Brand Icon Cards */}
          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-2 mb-6"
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
                    className={`px-4 py-2 text-[12.5px] font-bold rounded-full border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#111317] text-white border-[#111317] shadow-xs'
                        : 'bg-[#F7F8FA] text-[#666D76] border-[#ECEEF2] hover:border-[#E11D24]/40 hover:text-[#111317]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {visibleSkills.map((skill, idx) => {
                const localized = t.items[skill.id];

                return (
                  <Reveal
                    key={skill.id}
                    delay={Math.min(idx * 28, 170)}
                    className="group relative overflow-hidden rounded-2xl bg-white border border-[#E8EBF0] hover:border-[#E11D24]/40 shadow-[0_14px_34px_-22px_rgba(17,19,23,0.16)] hover:shadow-[0_20px_42px_-20px_rgba(225,29,36,0.18)] hover:-translate-y-1 transition-all duration-200 p-5 flex flex-col"
                  >
                    {/* Top micro red reveal bar on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-[#E11D24] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    />

                    <div className="flex items-start justify-between gap-3">
                      <SkillBrandBadge iconKey={skill.iconKey} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.04em] text-[#666D76] bg-[#F7F8FA] border border-[#ECEEF2] px-2.5 py-1 rounded-full whitespace-nowrap">
                        {t.categoryLabels[skill.category]}
                      </span>
                    </div>

                    <h3 className="font-display text-[16px] font-bold tracking-[-0.02em] text-[#111317] mt-4 leading-snug">
                      {skill.name}
                    </h3>
                    <p className="text-[12.5px] font-semibold text-[#E11D24] mt-1 leading-snug">
                      {localized?.discipline ?? skill.discipline}
                    </p>
                    <p className="text-[13px] leading-[1.65] text-[#5B636E] mt-2 flex-1">
                      {localized?.description ?? skill.description}
                    </p>

                    {/* Clean reference-style bottom accent track (zero fake %) */}
                    <div className="mt-4 pt-3 border-t border-[#F2F4F7]">
                      <div className="h-[3.5px] w-full rounded-full bg-[#F1F3F6] overflow-hidden">
                        <div className="h-full w-12 group-hover:w-full rounded-full bg-[#E11D24] transition-all duration-300" />
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
