import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Globe, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { Reveal } from './Reveal';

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
    <section id="contact" className="bg-white pb-20 md:pb-24 pt-4">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Exact Reference Midnight Charcoal CTA Banner with Bold Crimson Corner Geometry */}
        <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-[#0A0D12] text-white px-7 py-10 sm:px-12 sm:py-12 md:px-14 md:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_24px_60px_-24px_rgba(10,13,18,0.45)]">
          {/* Bold geometric crimson shapes matching reference banner corners */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-10 w-36 h-36 rounded-[2rem] rotate-[28deg] bg-[#E11D24]/85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-6 -bottom-16 w-44 h-28 rounded-[2rem] rotate-[-14deg] bg-[#9E1118]/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-14 w-52 h-44 rounded-[2.5rem] rotate-[22deg] bg-[#E11D24]/90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-24 -top-14 w-32 h-24 rounded-[1.5rem] rotate-[-18deg] bg-[#E11D24]/30"
          />

          <div className="relative z-10 max-w-xl">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-white/75 mb-2.5">
              {t.bannerKicker}
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white">
              {t.bannerHeading}
            </h2>
            <p className="text-sm md:text-[15px] text-white/75 mt-3 leading-[1.68]">
              {t.bannerSubtext}
            </p>
          </div>

          <a
            href="#inquiry-form"
            className="relative z-10 inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_12px_26px_-8px_rgba(225,29,36,0.55)] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            {t.bannerCta}
            <ArrowRight className="w-4 h-4" />
          </a>
        </Reveal>

        {/* Contact Details + Inquiry Form */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111317]">
              {t.headingLead}{' '}
              <span className="text-[#E11D24]">{t.headingAccent}</span>
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#666D76] mt-4 max-w-sm">
              {t.availability}
            </p>

            <div className="mt-8 space-y-3">
              <div className="rounded-2xl bg-[#F7F8FA] border border-[#ECEEF2] px-4 py-3.5 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#FFF1F2] text-[#E11D24] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#666D76]">
                    {t.emailLabel}
                  </p>
                  {owner.email ? (
                    <a
                      href={`mailto:${owner.email}`}
                      className="text-sm font-bold text-[#111317] hover:text-[#E11D24] transition-colors truncate block"
                    >
                      {owner.email}
                    </a>
                  ) : (
                    <p className="text-sm text-[#666D76]">{t.emailPlaceholder}</p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-[#F7F8FA] border border-[#ECEEF2] px-4 py-3.5 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#FFF1F2] text-[#E11D24] flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#666D76]">
                    {t.websiteLabel}
                  </p>
                  <a
                    href={featuredProduct.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#111317] hover:text-[#E11D24] transition-colors"
                  >
                    {featuredProduct.domainLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F7F8FA] border border-[#ECEEF2] px-4 py-3.5 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#FFF1F2] text-[#E11D24] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#666D76]">
                    {t.locationLabel}
                  </p>
                  <p className="text-sm text-[#666D76]">{t.locationPlaceholder}</p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#666D76] mb-3">
                {t.socialHeading}
              </p>
              <div className="flex flex-wrap gap-2 text-sm">
                {socialSlots.map((slot) =>
                  slot.href ? (
                    <a
                      key={slot.id}
                      href={slot.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-[#F7F8FA] border border-[#ECEEF2] font-bold text-[#111317] hover:border-[#E11D24] hover:text-[#E11D24] transition-colors"
                    >
                      {slot.label}
                    </a>
                  ) : (
                    <span
                      key={slot.id}
                      className="px-4 py-2 rounded-full bg-[#F7F8FA] border border-[#ECEEF2] text-[#666D76] text-xs font-medium"
                      title={t.notAdded}
                    >
                      {slot.label}
                    </span>
                  )
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-7">
            <div
              id="inquiry-form"
              className="rounded-2xl bg-[#F7F8FA] border border-[#ECEEF2] p-7 md:p-9 scroll-mt-24"
            >
              <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#111317] mb-6">
                {t.formTitle}
              </h3>

              {submittedDraft ? (
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F9B8E] mb-2">
                    <Check className="w-4 h-4" />
                    <span>{t.draftReady}</span>
                  </div>
                  <p className="text-xs text-[#666D76] mb-4">{t.draftNote}</p>
                  <pre className="whitespace-pre-wrap text-sm text-[#111317] bg-white border border-[#ECEEF2] rounded-xl p-4 font-sans leading-relaxed">
                    {submittedDraft}
                  </pre>
                  <div className="mt-5 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full transition-colors cursor-pointer"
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
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[#111317] mb-1.5">
                        {t.labelName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.placeholderName}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-[#DCE1E8] bg-white text-[#111317] focus:border-[#E11D24] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#111317] mb-1.5">
                        {t.labelEmail}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.placeholderEmail}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-[#DCE1E8] bg-white text-[#111317] focus:border-[#E11D24] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-[#111317] mb-1.5">
                      {t.labelMessage}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.placeholderMessage}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-[#DCE1E8] bg-white text-[#111317] focus:border-[#E11D24] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                      {error}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_12px_26px_-8px_rgba(225,29,36,0.48)] transition-colors cursor-pointer"
                    >
                      {t.sendBtn}
                      <ArrowRight className="w-4 h-4" />
                    </button>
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
