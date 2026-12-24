import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  X,
} from 'lucide-react';
import { BOOKS_COLLECTION, type BookEntry } from '../data/booksData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { AppleGlassCard } from './AppleGlassCard';
import { KineticHeadline, MagneticWrap } from './MotionPrimitives';
import { Reveal } from './Reveal';

interface BooksPageProps {
  onBack: () => void;
}

function BookCoverFrame({
  book,
  lang,
  compact = false,
}: {
  book: BookEntry;
  lang: 'en' | 'bn';
  compact?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const copy = book[lang];
  const isBn = lang === 'bn';

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-[#EFECE5] shadow-[0_26px_54px_-20px_rgba(17,19,23,0.34),0_6px_14px_-6px_rgba(17,19,23,0.12)] ring-1 ring-inset ring-black/[0.06] select-none">
      {!imgFailed ? (
        <img
          src={book.coverImage}
          alt={`${copy.displayTitle} (${copy.versionLabel})`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#F7F4ED] via-[#EFEAE0] to-[#E6DFD3] flex items-center justify-center">
          <BookOpen className="w-12 h-12 text-[#E11D24]/45" />
        </div>
      )}

      {/* Real embossed-style typography positioned cleanly in the upper blank linen cover zone */}
      <div
        className={`pointer-events-none absolute inset-x-[15%] ${
          isBn ? 'top-[17%]' : 'top-[18%]'
        } flex flex-col items-center text-center`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={lang}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`flex flex-col items-center text-center ${
              compact ? 'gap-1' : 'gap-1.5 sm:gap-2'
            }`}
          >
            <p
              className={`font-name font-bold text-[#111317] ${
                isBn
                  ? `tracking-normal leading-[1.12] ${
                      compact
                        ? 'text-[1.18rem] sm:text-[1.3rem]'
                        : 'text-[clamp(1.6rem,2.85vw,2.35rem)]'
                    }`
                  : `tracking-[-0.02em] leading-[0.94] ${
                      compact
                        ? 'text-[1.2rem] sm:text-[1.35rem]'
                        : 'text-[clamp(1.65rem,3vw,2.5rem)]'
                    }`
              }`}
            >
              {copy.coverLines.map((line, i) => (
                <span
                  key={line}
                  className={
                    i === 1
                      ? isBn
                        ? 'block text-[#E11D24] font-bold'
                        : 'block text-[#E11D24] italic font-semibold'
                      : 'block'
                  }
                >
                  {line}
                </span>
              ))}
            </p>
            <span
              aria-hidden="true"
              className={`rounded-full bg-[#E11D24]/70 ${compact ? 'w-6 h-[1.5px] my-0.5' : 'w-9 h-[2px] my-1'}`}
            />
            <p
              className={`font-display font-semibold text-[#3B4048] ${
                isBn
                  ? compact
                    ? 'text-[9.5px] tracking-normal leading-[1.25]'
                    : 'text-[11.5px] sm:text-[12.5px] tracking-normal leading-[1.25]'
                  : compact
                    ? 'uppercase tracking-[0.14em] text-[8.5px]'
                    : 'uppercase tracking-[0.14em] text-[10px] sm:text-[11px]'
              }`}
            >
              {copy.authorLine}
            </p>
            <p
              className={`font-semibold text-[#0F766E] ${
                isBn
                  ? compact
                    ? 'text-[8.5px] tracking-normal leading-tight mt-0.5'
                    : 'text-[10.5px] sm:text-[11.5px] tracking-normal leading-tight mt-0.5'
                  : compact
                    ? 'uppercase tracking-[0.12em] text-[7.5px] mt-0.5'
                    : 'uppercase tracking-[0.12em] text-[9px] sm:text-[9.5px] mt-0.5'
              }`}
            >
              {copy.coverVersion}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle optical top rim highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent"
      />
    </div>
  );
}

export function BooksPage({ onBack }: BooksPageProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].books;

  const [selectedBook, setSelectedBook] = useState<BookEntry | null>(null);

  useEffect(() => {
    if (!selectedBook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedBook(null);
      }
    };
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedBook]);

  const featuredBook = BOOKS_COLLECTION[0];
  const featuredCopy = featuredBook ? featuredBook[lang] : null;
  const selectedCopy = selectedBook ? selectedBook[lang] : null;

  return (
    <section
      id="books-page"
      className="relative flex-1 overflow-hidden bg-[#F7F8FA] pt-8 pb-20 sm:pt-12 md:pb-28"
    >
      {/* Subtle refractive pearl-crimson & sky-teal ambient orbs matching the portfolio canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-1 absolute -top-24 right-[-8rem] w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(225,29,36,0.09)_0%,rgba(225,29,36,0.025)_44%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-2 absolute bottom-10 left-[-8rem] w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(circle,rgba(15,155,142,0.09)_0%,rgba(56,189,248,0.03)_44%,transparent_72%)] will-change-transform"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Back Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 sm:mb-10"
        >
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#5B636E] hover:text-[#E11D24] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backHome}</span>
          </button>
        </motion.div>

        {/* Page Header */}
        <Reveal className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-[13px] font-bold tracking-[0.12em] uppercase text-[#E11D24] mb-3">
            {t.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.45rem,4.8vw,3.85rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#111317] text-balance">
            <KineticHeadline text={t.heading} accentLastWord />
          </h1>
          <p className="text-[16.5px] sm:text-[18px] leading-[1.68] text-[#5B636E] mt-4 max-w-[60ch]">
            {t.subtitle}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#5B636E]">
            <span className="tabular-nums text-[#111317]">
              {String(BOOKS_COLLECTION.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.countLabel(BOOKS_COLLECTION.length)}</span>
            <span aria-hidden="true">·</span>
            <span>{t.freeShareNote}</span>
          </div>
        </Reveal>

        {/* Featured First Book Release Spotlight (Atomic Habits) */}
        {featuredBook && featuredCopy && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <AppleGlassCard
              tilt={false}
              className="rounded-[32px] apple-glass-strong p-6 sm:p-9 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left: Interactive Clickable Hardcover Book Cover */}
              <div className="relative z-10 lg:col-span-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setSelectedBook(featuredBook)}
                  aria-label={`${t.openBookLabel}: ${featuredBook.title}`}
                  className="group w-full max-w-[330px] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D24] rounded-[24px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
                >
                  <BookCoverFrame book={featuredBook} lang={lang} />
                  <p className="mt-3.5 text-center text-[12.5px] font-semibold text-[#5B636E] group-hover:text-[#E11D24] transition-colors flex items-center justify-center gap-1.5">
                    <span>{t.clickCoverHint}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </p>
                </button>
              </div>

              {/* Right: Editorial Details & Primary PDF Download Action */}
              <div className="relative z-10 lg:col-span-7 flex flex-col items-start">
                <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold text-[#5B636E] mb-4">
                  <span className="tabular-nums font-bold text-[#E11D24]">
                    {featuredBook.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredCopy.editionLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredCopy.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredCopy.formatLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{featuredCopy.pageCountLabel}</span>
                </div>

                <h2 className="font-name text-[clamp(2.25rem,4vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#111317]">
                  {featuredCopy.displayTitle}
                </h2>
                <p className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#0F766E] mt-1.5">
                  {featuredCopy.versionLabel}
                </p>
                <p className="font-display text-[16.5px] sm:text-[18px] font-semibold text-[#E11D24] mt-1">
                  {t.byPrefix} {featuredCopy.authorLine}
                </p>
                {featuredCopy.translatorLine && (
                  <p className="text-[13.5px] font-medium text-[#5B636E] mt-1">
                    {featuredCopy.translatorLine}
                  </p>
                )}

                <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#4E5560] mt-5 max-w-[58ch]">
                  {featuredCopy.summary}
                </p>

                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#111317]/82 mt-3.5 max-w-[58ch]">
                  {featuredCopy.personalNote}
                </p>

                {/* Concise Key Takeaways */}
                <div className="w-full mt-7 pt-6 border-t border-black/[0.06]">
                  <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#111317] mb-3.5">
                    {featuredCopy.whyReadHeading}
                  </p>
                  <ul className="space-y-2.5">
                    {featuredCopy.takeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-[#4E5560]"
                      >
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#0F9B8E] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  {featuredBook.pdfUrl ? (
                    <>
                      <MagneticWrap strength={0.18}>
                        <a
                          href={featuredBook.pdfUrl}
                          download={featuredBook.pdfFileName}
                          className="apple-gloss-sweep inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_14px_30px_-10px_rgba(225,29,36,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                        >
                          <Download className="w-4 h-4" />
                          <span>{t.downloadPdf}</span>
                        </a>
                      </MagneticWrap>
                      <button
                        type="button"
                        onClick={() => setSelectedBook(featuredBook)}
                        className="apple-glass-pill inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#111317] hover:text-[#E11D24] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <FileText className="w-4 h-4" />
                        <span>{t.viewDetails}</span>
                      </button>
                    </>
                  ) : (
                    <MagneticWrap strength={0.18}>
                      <button
                        type="button"
                        onClick={() => setSelectedBook(featuredBook)}
                        className="apple-gloss-sweep inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#111317] hover:bg-[#E11D24] rounded-full shadow-[0_14px_30px_-10px_rgba(17,19,23,0.42)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>{t.downloadOptions}</span>
                      </button>
                    </MagneticWrap>
                  )}

                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5B636E]">
                    {featuredBook.pdfUrl ? (
                      <>
                        <FileText className="w-3.5 h-3.5 text-[#0F9B8E]" />
                        <span>{t.readyToDownload}</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5 text-[#E11D24]" />
                        <span>{t.pdfPendingShort}</span>
                      </>
                    )}
                  </span>
                </div>
              </div>
            </AppleGlassCard>
          </motion.div>
        )}

        {/* Curated Books Shelf (Upcoming Releases Ready to Grow) */}
        <div className="mt-16 pt-12 border-t border-black/[0.06]">
          <div className="mb-8 max-w-2xl">
            <h3 className="font-display text-[clamp(1.65rem,3vw,2.2rem)] font-bold tracking-[-0.025em] text-[#111317]">
              {t.shelfHeading}
            </h3>
            <p className="text-[15.5px] text-[#5B636E] mt-2">{t.shelfSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {/* Released Book Card (01) */}
            {featuredBook && featuredCopy && (
              <div data-mobile-card className="h-full">
                <button
                  type="button"
                  onClick={() => setSelectedBook(featuredBook)}
                  className="group mobile-card-elevate h-full w-full text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D24] rounded-[26px]"
                >
                  <div className="w-full p-4 rounded-[26px] apple-glass transition-shadow duration-300 group-hover:shadow-[0_26px_52px_-22px_rgba(225,29,36,0.2),inset_0_1.5px_0_rgba(255,255,255,1)]">
                    <div className="max-w-[230px] mx-auto">
                      <BookCoverFrame book={featuredBook} lang={lang} compact />
                    </div>
                  </div>
                  <div className="pt-4 px-1 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#5B636E]">
                      <span className="tabular-nums font-bold text-[#E11D24]">
                        {featuredBook.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredCopy.formatLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{featuredCopy.pageCountLabel}</span>
                    </div>
                    <h4 className="font-name text-[20px] font-bold text-[#111317] mt-1 group-hover:text-[#E11D24] transition-colors">
                      {featuredCopy.displayTitle}
                    </h4>
                    <p className="text-[12.5px] font-semibold text-[#0F766E] mt-0.5">
                      {featuredCopy.versionLabel}
                    </p>
                    <p className="text-[13.5px] font-medium text-[#5B636E] mt-0.5">
                      {featuredCopy.authorLine}
                    </p>
                  </div>
                </button>
              </div>
            )}

            {/* Honest Upcoming Library Slots matching portfolio aesthetic */}
            {t.upcomingSlots.map((slot) => (
              <div key={slot.index} className="flex flex-col">
                <div className="flex-1 min-h-[300px] rounded-[26px] bg-white/60 border border-dashed border-[#D6DBE4] p-6 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#5B636E]">
                    <span className="tabular-nums font-bold text-[#E11D24]">{slot.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>PDF</span>
                  </div>

                  <div className="flex flex-col items-center text-center gap-3 my-8">
                    <span className="w-14 h-14 rounded-full bg-white ring-1 ring-inset ring-black/[0.05] text-[#111317]/35 flex items-center justify-center shadow-[0_8px_20px_-10px_rgba(17,19,23,0.16)]">
                      <BookOpen className="w-5 h-5" />
                    </span>
                    <p className="text-[12px] font-semibold tracking-[0.04em] text-[#5B636E]">
                      {t.upcomingBadge}
                    </p>
                  </div>

                  <div className="h-3" aria-hidden="true" />
                </div>

                <div className="pt-4 px-1">
                  <p className="font-display text-[17px] font-bold text-[#111317]">
                    {slot.title}
                  </p>
                  <p className="text-[13.5px] text-[#5B636E] mt-0.5">{slot.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Book Detail & PDF Download Modal */}
      <AnimatePresence>
        {selectedBook && selectedCopy && (
          <motion.div
            key="book-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selectedBook.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedBook(null);
            }}
            className="fixed inset-0 z-[75] bg-[#0A0D12]/68 backdrop-blur-xl p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              key="book-modal-panel"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[780px] rounded-[30px] bg-white p-6 sm:p-9 shadow-[0_38px_90px_-20px_rgba(0,0,0,0.52)] ring-1 ring-white/80 my-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                aria-label={t.closeModal}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-[#E11D24] text-[#111317] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-7 items-center">
                <div className="sm:col-span-5 flex justify-center">
                  <div className="w-full max-w-[230px]">
                    <BookCoverFrame book={selectedBook} lang={lang} compact />
                  </div>
                </div>

                <div className="sm:col-span-7 flex flex-col items-start pr-2 sm:pr-4">
                  <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-[#5B636E] mb-2">
                    <span className="tabular-nums font-bold text-[#E11D24]">
                      {selectedBook.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedCopy.formatLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedCopy.pageCountLabel}</span>
                  </div>

                  <h3 className="font-name text-[2rem] sm:text-[2.3rem] font-bold leading-[1.08] text-[#111317]">
                    {selectedCopy.displayTitle}
                  </h3>
                  <p className="text-[13px] font-semibold text-[#0F766E] mt-1">
                    {selectedCopy.versionLabel}
                  </p>
                  <p className="font-display text-[15.5px] font-semibold text-[#E11D24] mt-0.5">
                    {t.byPrefix} {selectedCopy.authorLine}
                  </p>
                  {selectedCopy.translatorLine && (
                    <p className="text-[13px] font-medium text-[#5B636E] mt-0.5">
                      {selectedCopy.translatorLine}
                    </p>
                  )}

                  <p className="text-[14.5px] sm:text-[15px] leading-[1.68] text-[#4E5560] mt-4">
                    {selectedCopy.tagline} {selectedCopy.personalNote}
                  </p>

                  {selectedBook.pdfUrl ? (
                    <div className="mt-6 w-full flex flex-wrap items-center gap-3">
                      <a
                        href={selectedBook.pdfUrl}
                        download={selectedBook.pdfFileName}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_12px_26px_-10px_rgba(225,29,36,0.55)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                      >
                        <Download className="w-4 h-4" />
                        <span>{t.downloadPdf}</span>
                      </a>
                      <a
                        href={selectedBook.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#111317] bg-[#F5F5F7] hover:bg-[#E8EBF0] rounded-full transition-colors whitespace-nowrap"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                        <span>{t.openPdf}</span>
                      </a>
                    </div>
                  ) : (
                    <div className="mt-6 w-full rounded-[18px] bg-[#F5F5F7] p-4 ring-1 ring-inset ring-black/[0.05]">
                      <div className="flex items-center gap-2 text-[13.5px] font-bold text-[#111317]">
                        <Clock className="w-4 h-4 text-[#E11D24] shrink-0" />
                        <span>{t.pdfPendingTitle}</span>
                      </div>
                      <p className="text-[13px] leading-[1.58] text-[#5B636E] mt-1.5">
                        {t.pdfPendingDesc}
                      </p>
                      <button
                        type="button"
                        disabled
                        className="mt-3.5 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-bold text-[#5B636E] bg-white rounded-full ring-1 ring-inset ring-black/[0.08] cursor-not-allowed"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.downloadSoonBtn}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
