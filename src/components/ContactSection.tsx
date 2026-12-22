import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Globe, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { Reveal } from './Reveal';
import { AppleGlassCard } from './AppleGlassCard';
import { ConstellationSphere } from './ConstellationSphere';
import {
  KineticHeadline,
  MagneticWrap,
  ScrollStage3D,
} from './MotionPrimitives';

export function ContactSection() {
  const { owner, featuredProduct, socialSlots } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].contact;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedDraft, setSubmittedDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError(t.errRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(t.errEmail);
      return;
    }

    setError(null);
    setSubmittedDraft(`From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`);
    setCopied(false);
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(submittedDraft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F7F8FA] pb-20 md:pb-24 pt-12 border-t border-black/[0.04]"
    >
      {/* Refractive ambient pearl-rose & sky-teal light fields behind glass cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-1 absolute bottom-[-4rem] left-[-6rem] w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(circle,rgba(225,29,36,0.11)_0%,rgba(225,29,36,0.035)_42%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-2 absolute bottom-10 right-[-6rem] w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(circle,rgba(15,155,142,0.11)_0%,rgba(56,189,248,0.04)_44%,transparent_72%)] will-change-transform"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Midnight Charcoal CTA Banner with Interactive 3D Constellation Sphere & Hollow Marquee */}
        <ScrollStage3D tiltAngle={6}>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0A0D12] text-white px-7 pt-11 pb-16 sm:px-12 sm:pt-14 sm:pb-20 md:px-14 md:pt-16 md:pb-24 shadow-[0_32px_74px_-24px_rgba(10,13,18,0.52)] ring-1 ring-inset ring-white/10">
          {/* Gentle breathing internal crimson aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none apple-aura-1 absolute -right-12 -top-16 w-[26rem] h-[26rem] rounded-full bg-[radial-gradient(circle,rgba(225,29,36,0.34)_0%,transparent_66%)] will-change-transform"
          />
          {/* Bold geometric crimson corner accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-10 w-36 h-36 rounded-[2rem] rotate-[28deg] bg-[#E11D24]/80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-6 -bottom-16 w-44 h-28 rounded-[2rem] rotate-[-14deg] bg-[#9E1118]/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-28 -top-14 w-32 h-24 rounded-[1.5rem] rotate-[-18deg] bg-[#E11D24]/25"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span
                  aria-hidden="true"
                  className="relative w-2 h-2 rounded-full bg-[#E11D24] text-[#E11D24] hype-pulse-dot"
                />
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-white/75">
                  {t.bannerKicker}
                </p>
              </div>
              <h2 className="font-display text-[clamp(2.25rem,4.1vw,3.3rem)] font-extrabold leading-[1.09] tracking-[-0.035em] text-white text-balance">
                <KineticHeadline text={t.bannerHeading} />
              </h2>
              <p className="text-[16px] md:text-[17.5px] text-white/80 mt-4 leading-[1.68] max-w-xl">
                {t.bannerSubtext}
              </p>

              <div className="mt-7">
                <MagneticWrap strength={0.2}>
                  <a
                    href="#inquiry-form"
                    className="apple-gloss-sweep inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_14px_30px_-8px_rgba(225,29,36,0.58),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    {t.bannerCta}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </MagneticWrap>
              </div>
            </div>

            {/* Interactive 3D Orbiting Glowing Constellation Sphere */}
            <div className="hidden lg:flex lg:col-span-5 items-center justify-end">
              <div className="relative w-[260px] h-[260px] xl:w-[290px] xl:h-[290px]">
                <div
                  aria-hidden="true"
                  className="hero-orbit-ring pointer-events-none absolute -inset-3 rounded-full border border-dashed border-white/15"
                />
                <ConstellationSphere />
              </div>
            </div>
          </div>

          {/* Giant Hollow Outlined Scrolling Name Marquee along bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 -bottom-2 sm:-bottom-3 overflow-hidden opacity-85"
          >
            <div className="kinetic-outline-track items-center gap-10 pr-10">
              {[0, 1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  className="kinetic-outline-text font-display font-black uppercase text-[clamp(3.2rem,7vw,5.6rem)] leading-none whitespace-nowrap"
                >
                  {owner.displayName}
                </span>
              ))}
            </div>
          </div>
          </div>
        </ScrollStage3D>

        {/* Contact Details + Liquid Glass Inquiry Form */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <h3 className="font-display text-[clamp(2.25rem,3.9vw,3.15rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#111317]">
              {t.headingLead}{' '}
              <span className="text-[#E11D24]">{t.headingAccent}</span>
            </h3>
            <p className="text-[16.5px] leading-[1.68] text-[#5B636E] mt-4.5 max-w-sm">
              {t.availability}
            </p>

            <div className="mt-8 space-y-3.5">
              <motion.a
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.48, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                href={`mailto:${owner.email}`}
                data-mobile-card
                className="block rounded-[24px] focus-visible:outline-none"
              >
                <AppleGlassCard
                  maxTilt={3.5}
                  className="group mobile-card-elevate apple-glass apple-gloss-sweep rounded-[24px] px-5 py-4 flex items-center gap-4 transition-shadow duration-300 hover:shadow-[0_24px_48px_-22px_rgba(225,29,36,0.22),inset_0_1.5px_0_rgba(255,255,255,1)]"
                >
                  <span className="relative z-10 w-11 h-11 rounded-[14px] bg-white/90 text-[#E11D24] flex items-center justify-center shrink-0 shadow-[0_6px_14px_-6px_rgba(17,19,23,0.14),inset_0_1px_0_rgba(255,255,255,1)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:rotate-[-4deg] group-hover:bg-[#E11D24] group-hover:text-white">
                    <Mail className="w-4.5 h-4.5" />
                  </span>
                  <div className="relative z-10 min-w-0 flex-1">
                    <p className="text-[11px] font-semibold tracking-[0.04em] text-[#5B636E]">
                      {t.emailLabel}
                    </p>
                    <p className="text-[14.5px] font-bold text-[#111317] group-hover:text-[#E11D24] transition-colors truncate">
                      {owner.email ?? t.emailPlaceholder}
                    </p>
                  </div>
                  <ArrowUpRight className="relative z-10 w-4 h-4 text-[#A1A8B3] group-hover:text-[#E11D24] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  <div
                    aria-hidden="true"
                    className="skill-beam pointer-events-none absolute inset-x-5 bottom-0 h-[2px] rounded-full opacity-0 z-10"
                  />
                </AppleGlassCard>
              </motion.a>

              <motion.a
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.48, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                href={featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                data-mobile-card
                className="block rounded-[24px] focus-visible:outline-none"
              >
                <AppleGlassCard
                  maxTilt={3.5}
                  className="group mobile-card-elevate apple-glass apple-gloss-sweep rounded-[24px] px-5 py-4 flex items-center gap-4 transition-shadow duration-300 hover:shadow-[0_24px_48px_-22px_rgba(15,155,142,0.24),inset_0_1.5px_0_rgba(255,255,255,1)]"
                >
                  <span className="relative z-10 w-11 h-11 rounded-[14px] bg-white/90 text-[#0F9B8E] flex items-center justify-center shrink-0 shadow-[0_6px_14px_-6px_rgba(17,19,23,0.14),inset_0_1px_0_rgba(255,255,255,1)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:rotate-[-4deg] group-hover:bg-[#0A3A3A] group-hover:text-white">
                    <Globe className="w-4.5 h-4.5" />
                  </span>
                  <div className="relative z-10 min-w-0 flex-1">
                    <p className="text-[11px] font-semibold tracking-[0.04em] text-[#5B636E]">
                      {t.websiteLabel}
                    </p>
                    <p className="text-[14.5px] font-bold text-[#111317] group-hover:text-[#0F9B8E] transition-colors truncate">
                      {featuredProduct.domainLabel}
                    </p>
                  </div>
                  <ArrowUpRight className="relative z-10 w-4 h-4 text-[#A1A8B3] group-hover:text-[#0F9B8E] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  <div
                    aria-hidden="true"
                    className="nsa-beam pointer-events-none absolute inset-x-5 bottom-0 h-[2px] rounded-full opacity-0 z-10"
                  />
                </AppleGlassCard>
              </motion.a>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.48, delay: 0.23, ease: [0.16, 1, 0.3, 1] }}
                data-mobile-card
              >
                <AppleGlassCard
                  maxTilt={3.5}
                  className="group mobile-card-elevate apple-glass apple-gloss-sweep rounded-[24px] px-5 py-4 flex items-center gap-4"
                >
                  <span className="relative z-10 w-11 h-11 rounded-[14px] bg-white/90 text-[#E11D24] flex items-center justify-center shrink-0 shadow-[0_6px_14px_-6px_rgba(17,19,23,0.14),inset_0_1px_0_rgba(255,255,255,1)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110">
                    <MapPin className="w-4.5 h-4.5" />
                  </span>
                  <div className="relative z-10 min-w-0 flex-1">
                    <p className="text-[11px] font-semibold tracking-[0.04em] text-[#5B636E]">
                      {t.locationLabel}
                    </p>
                    <p className="text-[14.5px] font-bold text-[#111317] truncate">
                      {t.locationPlaceholder}
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className="skill-beam pointer-events-none absolute inset-x-5 bottom-0 h-[2px] rounded-full opacity-0 z-10"
                  />
                </AppleGlassCard>
              </motion.div>
            </div>

            <div className="mt-8">
              <p className="text-[11.5px] font-semibold tracking-[0.06em] text-[#5B636E] mb-3">
                {t.socialHeading}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px]">
                {socialSlots.map((slot, idx) => (
                  <span key={slot.id} className="inline-flex items-center gap-4">
                    {slot.href ? (
                      <a
                        href={slot.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#111317] hover:text-[#E11D24] transition-colors"
                      >
                        {slot.label}
                      </a>
                    ) : (
                      <span
                        className="font-medium text-[#8B929E]"
                        title={t.notAdded}
                      >
                        {slot.label}
                      </span>
                    )}
                    {idx < socialSlots.length - 1 && (
                      <span aria-hidden="true" className="text-[#D4D8E0]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-7">
            <div
              id="inquiry-form"
              className="apple-glass-strong rounded-[30px] p-7 sm:p-9 md:p-10 scroll-mt-24"
            >
              <h3 className="font-display text-[25px] font-bold tracking-[-0.025em] text-[#111317] mb-7">
                {t.formTitle}
              </h3>

              {submittedDraft ? (
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F9B8E] mb-2">
                    <Check className="w-4 h-4" />
                    <span>{t.draftReady}</span>
                  </div>
                  <p className="text-xs text-[#666D76] mb-4">{t.draftNote}</p>
                  <pre className="whitespace-pre-wrap text-sm text-[#111317] bg-white rounded-[18px] p-5 font-sans leading-relaxed shadow-[0_8px_20px_-14px_rgba(17,19,23,0.16)]">
                    {submittedDraft}
                  </pre>
                  <div className="mt-6 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_12px_26px_-10px_rgba(225,29,36,0.55)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? t.copiedDraft : t.copyDraft}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedDraft(null);
                        setName('');
                        setEmail('');
                        setMessage('');
                        setCopied(false);
                      }}
                      className="text-sm font-semibold text-[#666D76] hover:text-[#111317] cursor-pointer"
                    >
                      {t.writeAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-[12px] font-semibold text-[#4E5560] mb-2">
                        {t.labelName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.placeholderName}
                        className="w-full px-4 py-3.5 text-sm rounded-[14px] bg-white text-[#111317] shadow-[0_2px_8px_-4px_rgba(17,19,23,0.08)] ring-1 ring-inset ring-black/5 focus:ring-2 focus:ring-[#E11D24] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[12px] font-semibold text-[#4E5560] mb-2">
                        {t.labelEmail}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.placeholderEmail}
                        className="w-full px-4 py-3.5 text-sm rounded-[14px] bg-white text-[#111317] shadow-[0_2px_8px_-4px_rgba(17,19,23,0.08)] ring-1 ring-inset ring-black/5 focus:ring-2 focus:ring-[#E11D24] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[12px] font-semibold text-[#4E5560] mb-2">
                      {t.labelMessage}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.placeholderMessage}
                      className="w-full px-4 py-3.5 text-sm rounded-[14px] bg-white text-[#111317] shadow-[0_2px_8px_-4px_rgba(17,19,23,0.08)] ring-1 ring-inset ring-black/5 focus:ring-2 focus:ring-[#E11D24] focus:outline-none transition-all resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-700 bg-red-50/90 rounded-[14px] px-4 py-3 ring-1 ring-inset ring-red-200/80">
                      {error}
                    </p>
                  )}

                  <div className="pt-2">
                    <MagneticWrap strength={0.18}>
                      <button
                        type="submit"
                        className="apple-gloss-sweep inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#111317] hover:bg-[#E11D24] rounded-full shadow-[0_14px_28px_-12px_rgba(17,19,23,0.45)] hover:shadow-[0_14px_28px_-10px_rgba(225,29,36,0.5)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      >
                        {t.sendBtn}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </MagneticWrap>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
